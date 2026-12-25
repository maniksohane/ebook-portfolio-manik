const crypto = require("node:crypto");
const supabase = require("../config/supabase");
const { currentInvoiceLink } = require("./consultingPortal");
const { getCheckoutGateway } = require("./consultingGateway");
const { sendConsultingPaymentReceipt } = require("./emailService");

const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const orderPattern = /^order_[A-Za-z0-9]+$/;
const paymentPattern = /^pay_[A-Za-z0-9]+$/;
const invoiceSelect = "*,consulting_agreements!inner(*)";

function checkoutError(message, status = 400) {
  return Object.assign(new Error(message), { status });
}

function hmacMatches(value, signature, secret) {
  if (typeof signature !== "string" || !/^[a-f0-9]{64}$/i.test(signature) || !secret) return false;
  const expected = crypto.createHmac("sha256", secret).update(value).digest();
  return crypto.timingSafeEqual(expected, Buffer.from(signature, "hex"));
}

function validSignature(orderId, paymentId, signature, secret) {
  return orderPattern.test(orderId) && paymentPattern.test(paymentId) &&
    hmacMatches(`${orderId}|${paymentId}`, signature, secret);
}

function receiptFor(invoiceId) {
  return `cs_${invoiceId.replace(/-/g, "")}`;
}

function orderMatches(invoice, order) {
  return orderPattern.test(order?.id || "") &&
    (!invoice.razorpay_order_id || order.id === invoice.razorpay_order_id) &&
    order.receipt === receiptFor(invoice.id) &&
    Number(order.amount) === Number(invoice.amount_paise) && order.currency === invoice.currency;
}

function capturedPaymentMatches(invoice, payment, paymentId) {
  return payment?.id === paymentId && payment.order_id === invoice.razorpay_order_id &&
    Number(payment.amount) === Number(invoice.amount_paise) && payment.currency === invoice.currency &&
    payment.status === "captured" && Number(payment.amount_refunded || 0) === 0 &&
    (!invoice.razorpay_payment_id || invoice.razorpay_payment_id === paymentId);
}

async function providerRequest(operation) {
  try {
    return await operation();
  } catch (error) {
    if (Number(error.statusCode) === 401) throw checkoutError("Consulting payment gateway authentication failed.", 401);
    throw checkoutError("Consulting payment gateway could not complete the request.", 500);
  }
}

async function loadClientInvoice(invoiceId, user) {
  if (!uuidPattern.test(String(invoiceId || ""))) throw checkoutError("A valid consulting invoice is required.");
  if (!user?.id || user.is_anonymous || !user.email_confirmed_at) throw checkoutError("A confirmed client account is required.", 403);
  const { data, error } = await supabase.from("consulting_invoices")
    .select(invoiceSelect).eq("id", invoiceId).eq("consulting_agreements.client_user_id", user.id).maybeSingle();
  if (error) throw error;
  if (!data) throw checkoutError("Consulting invoice not found.", 404);
  return data;
}

async function completePayment(invoice, payment) {
  if (!capturedPaymentMatches(invoice, payment, payment.id)) {
    throw checkoutError("The payment is not captured or does not match this invoice.", 409);
  }
  if (invoice.status === "paid") return { paid: true, test: invoice.payment_gateway === "checkout_test" };
  // A payment already open in Razorpay can finish after portal deletion.
  const lateCapture = invoice.status === "cancelled" && invoice.consulting_agreements?.deleted_at;
  if (invoice.status !== "issued" && !lateCapture) throw checkoutError("This invoice cannot be marked paid.", 409);
  const paidAt = new Date().toISOString();
  const { data: paid, error } = await supabase.from("consulting_invoices").update({
    status: "paid", provider_status: "captured", razorpay_payment_id: payment.id, paid_at: paidAt,
  }).eq("id", invoice.id).eq("status", invoice.status).eq("razorpay_order_id", invoice.razorpay_order_id)
    .select(invoiceSelect).maybeSingle();
  if (error) throw error;
  if (!paid) {
    if (invoice.status === "issued") {
      const latest = await supabase.from("consulting_invoices").select(invoiceSelect).eq("id", invoice.id).single();
      if (latest.error) throw latest.error;
      if (latest.data.status === "cancelled" && latest.data.consulting_agreements?.deleted_at) {
        return completePayment(latest.data, payment);
      }
    }
    const result = await supabase.from("consulting_invoices").select("status,razorpay_payment_id").eq("id", invoice.id).single();
    if (result.error || result.data?.status !== "paid" || result.data.razorpay_payment_id !== payment.id) {
      throw checkoutError("The invoice changed while confirming payment. Refresh the portal.", 409);
    }
    return { paid: true, test: invoice.payment_gateway === "checkout_test" };
  }
  try {
    await sendConsultingPaymentReceipt({ agreement: paid.consulting_agreements, invoice: currentInvoiceLink(paid) });
    await supabase.from("consulting_invoices").update({ receipt_sent_at: new Date().toISOString(), last_email_error: null }).eq("id", paid.id);
  } catch (error) {
    await supabase.from("consulting_invoices").update({ last_email_error: error.message }).eq("id", paid.id);
  }
  return { paid: true, test: paid.payment_gateway === "checkout_test" };
}

async function getOrCreateOrder(invoice, gateway) {
  if (invoice.razorpay_order_id) {
    return providerRequest(() => gateway.razorpay.orders.fetch(invoice.razorpay_order_id));
  }
  const claimedAt = new Date().toISOString();
  const staleAt = new Date(Date.now() - 120000).toISOString();
  const { data: claimed, error } = await supabase.from("consulting_invoices").update({ checkout_claimed_at: claimedAt })
    .eq("id", invoice.id).eq("status", "issued").is("razorpay_order_id", null)
    .or(`checkout_claimed_at.is.null,checkout_claimed_at.lt.${staleAt}`).select("id").maybeSingle();
  if (error) throw error;
  if (!claimed) throw checkoutError("Checkout is being prepared. Please try again shortly.", 409);
  try {
    const receipt = receiptFor(invoice.id);
    const orders = await providerRequest(() => gateway.razorpay.orders.all({ receipt }));
    const matches = (orders.items || []).filter((order) => order.receipt === receipt);
    if (matches.length > 1) throw checkoutError("Multiple orders match this invoice. Contact Consultancy Services.", 409);
    const order = matches[0] || await providerRequest(() => gateway.razorpay.orders.create({
      amount: Number(invoice.amount_paise), currency: invoice.currency, receipt, partial_payment: false,
      notes: { consulting_invoice_id: invoice.id, agreement_id: invoice.agreement_id },
    }));
    if (!orderMatches(invoice, order)) throw checkoutError("The gateway returned an order that does not match this invoice.", 500);
    const result = await supabase.from("consulting_invoices").update({
      razorpay_order_id: order.id, provider_status: order.status, checkout_claimed_at: null,
    }).eq("id", invoice.id).eq("checkout_claimed_at", claimedAt).eq("status", "issued").select("id").maybeSingle();
    if (result.error) throw result.error;
    if (!result.data) throw checkoutError("The invoice changed while creating checkout. Please refresh.", 409);
    return order;
  } catch (error) {
    await supabase.from("consulting_invoices").update({ checkout_claimed_at: null }).eq("id", invoice.id).eq("checkout_claimed_at", claimedAt);
    throw error;
  }
}

async function createConsultingOrder(invoiceId, user) {
  const invoice = await loadClientInvoice(invoiceId, user);
  if (invoice.consulting_agreements?.deleted_at) throw checkoutError("This agreement has been deleted.", 409);
  const gateway = getCheckoutGateway(invoice.payment_gateway);
  if (invoice.status === "paid") return { alreadyPaid: true, test: gateway.mode === "test" };
  if (invoice.status !== "issued") throw checkoutError("This invoice is not payable.", 409);
  if (!Number.isSafeInteger(Number(invoice.amount_paise)) || Number(invoice.amount_paise) < 100) throw checkoutError("Invoice amount must be at least 100 minor units.");
  const order = await getOrCreateOrder(invoice, gateway);
  if (!orderMatches(invoice, order)) throw checkoutError("The gateway order does not match this invoice.", 409);
  if (order.status === "paid") {
    const payments = await providerRequest(() => gateway.razorpay.orders.fetchPayments(order.id));
    const local = { ...invoice, razorpay_order_id: order.id };
    const payment = (payments.items || []).find(item => capturedPaymentMatches(local, item, item.id));
    if (!payment) throw checkoutError("Payment is under review. Please refresh later.", 409);
    await completePayment(local, payment);
    return { alreadyPaid: true, test: gateway.mode === "test" };
  }
  if (!["created", "attempted"].includes(order.status)) throw checkoutError("This order is not ready for payment.", 409);
  return {
    order_id: order.id, amount: Number(invoice.amount_paise), currency: invoice.currency, key_id: gateway.keyId,
    test: gateway.mode === "test",
  };
}

async function verifyConsultingPayment(input, user) {
  const { invoiceId, razorpay_order_id: orderId, razorpay_payment_id: paymentId, razorpay_signature: signature } = input || {};
  if (!invoiceId || !orderId || !paymentId || !signature) throw checkoutError("Invoice, order, payment and signature are required.");
  const invoice = await loadClientInvoice(invoiceId, user);
  const gateway = getCheckoutGateway(invoice.payment_gateway);
  if (orderId !== invoice.razorpay_order_id || !validSignature(orderId, paymentId, signature, gateway.keySecret)) {
    throw checkoutError("Payment signature verification failed.");
  }
  const payment = await providerRequest(() => gateway.razorpay.payments.fetch(paymentId));
  return completePayment(invoice, payment);
}

async function processConsultingCheckoutWebhook(raw, signature) {
  if (!Buffer.isBuffer(raw)) throw checkoutError("Invalid webhook body.");
  const gateways = [
    ["checkout_live", process.env.CONSULTING_RAZORPAY_WEBHOOK_SECRET],
    ["checkout_test", process.env.CONSULTING_RAZORPAY_TEST_WEBHOOK_SECRET],
  ].filter(([, secret]) => hmacMatches(raw, signature, secret)).map(([gateway]) => gateway);
  if (!gateways.length) throw checkoutError("Invalid consulting webhook signature.", 401);
  let event;
  try { event = JSON.parse(raw.toString("utf8")); }
  catch { throw checkoutError("Invalid webhook body."); }
  if (event.event !== "payment.captured") return;
  const payload = event.payload?.payment?.entity;
  if (!paymentPattern.test(payload?.id || "") || !orderPattern.test(payload?.order_id || "")) throw checkoutError("Invalid webhook payment.");
  const { data: invoice, error } = await supabase.from("consulting_invoices").select(invoiceSelect)
    .eq("razorpay_order_id", payload.order_id).in("payment_gateway", gateways).maybeSingle();
  if (error) throw error;
  if (!invoice) return;
  const gateway = getCheckoutGateway(invoice.payment_gateway);
  const payment = await providerRequest(() => gateway.razorpay.payments.fetch(payload.id));
  await completePayment(invoice, payment);
}

module.exports = { createConsultingOrder, verifyConsultingPayment, processConsultingCheckoutWebhook, validSignature, capturedPaymentMatches, orderMatches };
