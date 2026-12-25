const test = require("node:test");
const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const invoiceId = "12345678-1234-1234-1234-123456789012";
const orderId = "order_example";
const paymentId = "pay_example";
const receipt = "cs_" + invoiceId.replace(/-/g, "");
const secret = "fake-consulting-signing-key";
const user = { id: "client", email_confirmed_at: "2026-12-20" };
const invoice = {
  id: invoiceId, agreement_id: "agreement", amount_paise: 3500000, currency: "INR",
  payment_gateway: "checkout_live", status: "issued", razorpay_order_id: orderId,
  consulting_agreements: { client_user_id: user.id },
};
const payment = { id: paymentId, order_id: orderId, amount: 3500000, currency: "INR", status: "captured", amount_refunded: 0 };
const signature = () => crypto.createHmac("sha256", secret).update(`${orderId}|${paymentId}`).digest("hex");

function service({ row = invoice, provider = {}, updates = [], sent = [], mode = "live" } = {}) {
  const supabase = {
    from() {
      let action = "read", values, owner;
      return {
        select() { return this; },
        eq(key, value) { if (key === "consulting_agreements.client_user_id") owner = value; return this; },
        is() { return this; }, or() { return this; },
        update(value) { action = "update"; values = value; updates.push(value); return this; },
        async maybeSingle() {
          if (action === "update") return { data: { ...row, ...values } };
          return { data: owner && owner !== row.consulting_agreements.client_user_id ? null : row };
        },
        async single() { return { data: row }; },
        then(resolve) { return Promise.resolve({ data: row }).then(resolve); },
      };
    },
  };
  const dependencies = {
    "node:crypto": crypto,
    "./consultingPortal": require("../services/consultingPortal"),
    "../config/supabase": supabase,
    "./consultingGateway": { getCheckoutGateway: () => ({ keyId: `rzp_${mode}_example`, keySecret: secret, mode, razorpay: provider }) },
    "./emailService": { async sendConsultingPaymentReceipt(data) { sent.push(data); } },
  };
  const context = { module: { exports: {} }, console, process, Buffer, require(name) { return dependencies[name]; } };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, "../services/consultingCheckoutService.js"), "utf8"), context);
  return context.module.exports;
}

test("consulting signatures require exactly the stored order, payment and secret", () => {
  const checkout = service();
  assert.equal(checkout.validSignature(orderId, paymentId, signature(), secret), true);
  assert.equal(checkout.validSignature(orderId, paymentId, signature(), "ebook-secret"), false);
  assert.equal(checkout.validSignature(orderId, paymentId, "not-a-signature", secret), false);
  assert.equal(checkout.validSignature("order_other", paymentId, signature(), secret), false);
});

test("consulting payment must be captured and match the invoice currency and amount", () => {
  const checkout = service();
  assert.equal(checkout.capturedPaymentMatches(invoice, payment, paymentId), true);
  for (const modified of [{ status: "authorized" }, { amount: 100 }, { currency: "CAD" }, { order_id: "order_wrong" }, { amount_refunded: 100 }]) {
    assert.equal(checkout.capturedPaymentMatches(invoice, { ...payment, ...modified }, paymentId), false);
  }
});

test("a deleted agreement rejects checkout even from an old client portal tab", async () => {
  const row = { ...invoice, consulting_agreements: { client_user_id: user.id, deleted_at: new Date().toISOString() } };
  await assert.rejects(service({ row }).createConsultingOrder(invoiceId, user), { status: 409 });
});

test("a previously opened checkout can still reconcile a verified late capture", async () => {
  const row = { ...invoice, status: "cancelled", consulting_agreements: { client_user_id: user.id, deleted_at: new Date().toISOString() } };
  const updates = [];
  const checkout = service({ row, updates, provider: { payments: { async fetch() { return payment; } } } });
  const result = await checkout.verifyConsultingPayment({
    invoiceId, razorpay_order_id: orderId, razorpay_payment_id: paymentId, razorpay_signature: signature(),
  }, user);
  assert.equal(result.paid, true);
  assert.equal(updates[0].razorpay_payment_id, paymentId);
});

test("client cannot create checkout for another client's invoice", async () => {
  const checkout = service();
  await assert.rejects(checkout.createConsultingOrder(invoiceId, { ...user, id: "other" }), error => error.status === 404);
  await assert.rejects(checkout.createConsultingOrder(invoiceId, { ...user, is_anonymous: true }), error => error.status === 403);
});

test("checkout reuses the existing matched order and exposes only its public key", async () => {
  const checkout = service({ provider: { orders: { async fetch(id) {
    assert.equal(id, orderId);
    return { id, amount: invoice.amount_paise, currency: invoice.currency, receipt, status: "created" };
  } } } });
  const result = await checkout.createConsultingOrder(invoiceId, user);
  assert.equal(result.order_id, orderId);
  assert.equal(result.amount, invoice.amount_paise);
  assert.equal(result.currency, "INR");
  assert.equal(result.key_id, "rzp_live_example");
  assert.equal(result.keySecret, undefined);
});

test("new checkout order derives amount and currency from the invoice", async () => {
  const row = { ...invoice, razorpay_order_id: null };
  const updates = [];
  let payload;
  const checkout = service({ row, updates, provider: { orders: {
    async all() { return { items: [] }; },
    async create(value) { payload = value; return { ...value, id: orderId, status: "created" }; },
  } } });
  const order = await checkout.createConsultingOrder(invoiceId, user);
  assert.equal(payload.amount, invoice.amount_paise);
  assert.equal(payload.currency, invoice.currency);
  assert.equal(payload.partial_payment, false);
  assert.equal(order.order_id, orderId);
  assert.equal(updates.some(value => value.razorpay_order_id === orderId), true);
});

test("missing or invalid signature never fetches payment or marks invoice paid", async () => {
  const updates = [];
  let fetches = 0;
  const checkout = service({ updates, provider: { payments: { async fetch() { fetches++; return payment; } } } });
  const input = { invoiceId, razorpay_order_id: orderId, razorpay_payment_id: paymentId };
  await assert.rejects(checkout.verifyConsultingPayment(input, user), error => error.status === 400);
  await assert.rejects(checkout.verifyConsultingPayment({ ...input, razorpay_signature: "wrong" }, user), error => error.status === 400);
  assert.equal(fetches, 0);
  assert.equal(updates.length, 0);
});

test("captured consulting payment verifies, updates invoice and sends receipt once", async () => {
  const updates = [], sent = [];
  const checkout = service({ updates, sent, provider: { payments: { async fetch() { return payment; } } } });
  const payload = { invoiceId, razorpay_order_id: orderId, razorpay_payment_id: paymentId, razorpay_signature: signature() };
  const result = await checkout.verifyConsultingPayment(payload, user);
  assert.equal(result.paid, true);
  assert.equal(updates[0].status, "paid");
  assert.equal(updates[0].razorpay_payment_id, paymentId);
  assert.equal(sent.length, 1);
  const duplicate = service({ row: { ...invoice, status: "paid", razorpay_payment_id: paymentId }, sent, provider: { payments: { async fetch() { return payment; } } } });
  assert.equal((await duplicate.verifyConsultingPayment(payload, user)).paid, true);
  assert.equal(sent.length, 1);
});
