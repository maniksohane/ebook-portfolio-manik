const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { portalLink, currentInvoiceLink } = require("../services/consultingPortal");

test("portal migration preserves invoice anchors and hosted Razorpay payment links", () => {
  const invoice = { id: "abc-123", payment_gateway: "checkout_live", payment_url: "https://previous.example/consulting/account#invoice-abc-123" };
  const expected = "https://consultancyservices.in/consulting/account#invoice-abc-123";
  const previous = process.env.CONSULTING_PORTAL_URL;
  try {
    delete process.env.CONSULTING_PORTAL_URL;
    assert.equal(portalLink(invoice.id), expected);
    assert.equal(currentInvoiceLink(invoice).payment_url, expected);
    assert.equal(currentInvoiceLink({ ...invoice, payment_gateway: "checkout_test" }).payment_url, expected);
    const hosted = { ...invoice, payment_gateway: "hosted_invoice", payment_url: "https://rzp.io/i/example" };
    assert.equal(currentInvoiceLink(hosted), hosted);
    process.env.CONSULTING_PORTAL_URL = "https://preview.example/consulting/account";
    assert.equal(currentInvoiceLink(invoice).payment_url, "https://preview.example/consulting/account#invoice-abc-123");
    process.env.CONSULTING_PORTAL_URL = "http://example.test/";
    assert.throws(() => portalLink(invoice.id), /HTTPS/);
  } finally {
    if (previous === undefined) delete process.env.CONSULTING_PORTAL_URL;
    else process.env.CONSULTING_PORTAL_URL = previous;
  }
});

function load(file, dependencies, globals = {}) {
  const context = { module: { exports: {} }, console, process, Buffer, Intl, URL, ...globals, require(name) {
    if (!(name in dependencies)) throw new Error(`Unexpected dependency: ${name}`);
    return dependencies[name];
  } };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, file), "utf8"), context);
  return context.module.exports;
}

function service(overrides = {}, globals = {}) {
  return load("../services/consultingBillingService.js", {
    "node:crypto": require("node:crypto"),
    "./consultingPortal": require("../services/consultingPortal"),
    "../config/supabase": {},
    "./razorpayService": {},
    "./consultingGateway": { chooseConsultingGateway: () => "hosted_invoice" },
    "./emailService": {},
    ...overrides,
  }, globals);
}

const client = {
  clientName: "Example Company", clientEmail: "billing@example.com", clientPhone: "+91 98765 43210",
  serviceDescription: "Project support", startMonth: "2026-12", durationMonths: "",
};

test("fixed, hourly and manual invoices use the correct amount and calendar month", () => {
  const billing = service();
  const input = { billingMonth: "2027-01", dueDate: "2027-02-10" };
  const engagement = (options) => ({ ...billing.validateEngagement({ ...client, ...options }), id: "example", status: "active" });
  const hourly = billing.buildReleasedInvoice(engagement({ billingMode: "hourly", hourlyRate: 1250 }), { ...input, hours: 28.5 });
  assert.equal(hourly.amount_paise, 3562500);
  assert.equal(hourly.billable_hours, 28.5);
  assert.equal(hourly.service_period_start, "2027-01-01");
  assert.equal(hourly.service_period_end, "2027-01-31");
  assert.equal(hourly.cycle_number, 2);
  assert.equal(billing.buildReleasedInvoice(engagement({ billingMode: "fixed", monthlyFee: 35000 }), input).amount_paise, 3500000);
  assert.equal(billing.buildReleasedInvoice(engagement({ billingMode: "manual" }), { ...input, amount: 50000 }).amount_paise, 5000000);
  assert.throws(() => billing.buildReleasedInvoice(engagement({ billingMode: "hourly", hourlyRate: 1250 }), { ...input, hours: -1 }), /hours/);
  assert.throws(() => billing.buildReleasedInvoice(engagement({ billingMode: "fixed", monthlyFee: 1000, durationMonths: 1 }), input), /outside/);
  assert.throws(() => billing.validateEngagement({ ...client, billingMode: "hourly", hourlyRate: 1.001 }), /valid hourly/);
});

test("CAD and USD amounts use their own minor units and unsupported currencies are rejected", () => {
  const billing = service();
  const agreement = (options) => ({ ...billing.validateEngagement({ ...client, ...options }), id: "example", status: "active" });
  const payload = { billingMonth: "2026-12", dueDate: "2027-01-10" };
  const hourly = billing.buildReleasedInvoice(agreement({ billingMode: "hourly", currency: "CAD", hourlyRate: 80.5 }), { ...payload, hours: 35.5 });
  assert.equal(hourly.currency, "CAD");
  assert.equal(hourly.amount_paise, 285775);
  assert.equal(billing.buildReleasedInvoice(agreement({ billingMode: "fixed", currency: "USD", monthlyFee: 5000 }), payload).amount_paise, 500000);
  assert.equal(billing.buildReleasedInvoice(agreement({ billingMode: "manual", currency: "CAD" }), { ...payload, amount: 1200.25 }).amount_paise, 120025);
  assert.throws(() => agreement({ billingMode: "manual", currency: "JPY" }), /currency/);
});

test("INR estimates use a dated valid reference rate and allow manual fallback", async () => {
  let called = 0;
  const billing = service({}, { AbortSignal, fetch: async (url) => {
    called++;
    assert.match(url, /base=CAD&symbols=INR$/);
    return { ok: true, async json() { return { amount: 1, base: "CAD", date: "2026-12-17", rates: { INR: 63.925 } }; } };
  } });
  const now = new Date("2026-12-18T10:00:00Z");
  const quote = await billing.getInrExchangeRate("CAD", { now });
  assert.equal(quote.rate, 63.925);
  assert.equal(quote.date, "2026-12-17");
  assert.equal(quote.source, "reference");
  assert.equal((await billing.getInrExchangeRate("CAD", { now, manualRate: "64.25" })).source, "manual");
  assert.equal((await billing.getInrExchangeRate("INR", { now })).rate, 1);
  assert.equal(called, 1);
  await assert.rejects(billing.getInrExchangeRate("CAD", { now, manualRate: "-1" }), /positive/);
  await assert.rejects(billing.getInrExchangeRate("CAD", { now: new Date("2027-01-10T10:00:00Z") }), /unavailable/);
});

test("client invoice response excludes internal INR reference data", async () => {
  const invoice = { id: "invoice", cycle_number: 1, currency: "CAD", amount_paise: 10000, inr_exchange_rate: 63.925, inr_exchange_rate_date: "2026-12-17", inr_exchange_rate_source: "reference" };
  const billing = service({ "../config/supabase": { from() {
    return {
      select() { return this; }, is() { return this; }, eq(key) { return key === "client_email" ? Promise.resolve({ data: [] }) : this; },
      async order() { return { data: [{ id: "agreement", consulting_invoices: [invoice] }] }; }
    };
  } } });
  const result = await billing.getClientPortal({ id: "user", email: "billing@example.com", email_confirmed_at: "2026-12-18" });
  assert.equal(result[0].invoices[0].currency, "CAD");
  assert.equal(result[0].invoices[0].inr_exchange_rate, undefined);
  assert.equal(result[0].invoices[0].inr_exchange_rate_date, undefined);
  assert.equal(result[0].invoices[0].inr_exchange_rate_source, undefined);
});

test("client provisioning generates a strong password and uses the server admin SDK", async () => {
  let attributes;
  const billing = service({ "../config/supabase": { auth: { admin: { async createUser(value) { attributes = value; return { data: { user: { id: "new-id" } } }; } } } } });
  const account = await billing.provisionClient({ name: "Example client", email: "CLIENT@example.com" });
  assert.equal(account.email, "client@example.com");
  assert.equal(attributes.email_confirm, true);
  assert.equal(attributes.password, account.password);
  assert.ok(account.password.length >= 32);
  assert.match(account.password, new RegExp(`^Example@${billing.todayInIndia().replace(/-/g, "")}-`));
  assert.equal(attributes.user_metadata.full_name, "Example client");
  assert.equal(attributes.user_metadata.role, undefined);
});

test("client password reset updates only the identified consulting account", async () => {
  const changes = [];
  let role = "customer";
  const billing = service({ "../config/supabase": {
    from(table) {
      return { select() { return this; }, eq() { return this; }, is() { return this; }, order() { return this; }, limit() { return this; },
        async maybeSingle() { return { data: table === "profiles" ? { role } : { client_name: "Shireen Client" } }; },
      };
    },
    auth: { admin: {
      async listUsers() { return { data: { users: [{ id: "client-id", email: "client@example.com" }] } }; },
      async updateUserById(id, attributes) { changes.push({ id, ...attributes }); return {}; },
    } },
  } });
  const result = await billing.resetClientPassword({ email: "CLIENT@example.com", password: "Custom@1234" }, "admin-id");
  assert.equal(result.email, "client@example.com");
  assert.equal(result.password, "Custom@1234");
  assert.equal(changes[0].id, "client-id");
  assert.equal(changes[0].password, "Custom@1234");
  await assert.rejects(billing.resetClientPassword({ email: "client@example.com", password: "short" }, "admin-id"), /at least 8/);
  role = "admin";
  await assert.rejects(billing.resetClientPassword({ email: "client@example.com" }, "admin-id"), { status: 403 });
  assert.equal(changes.length, 1);
});

test("agreement deletion checks the confirmed invoice list and Razorpay before changing billing", async () => {
  const id = "12345678-1234-1234-1234-123456789012";
  const invoice = { id: "fedcba98-7654-3210-9876-123456789012", status: "issued", payment_gateway: "checkout_live", razorpay_order_id: "order_sample" };
  const calls = [];
  let payments = [];
  const billing = service({
    "../config/supabase": {
      from() {
        return {
          select() { return this; }, eq() { return this; }, is() { return this; },
          async maybeSingle() { return { data: { id, consulting_invoices: [invoice] } }; },
        };
      },
      async rpc(name, params) { calls.push({ name, params }); return { data: 1 }; },
    },
    "./consultingGateway": { getCheckoutGateway: () => ({ razorpay: { orders: {
      async fetch(orderId) { return { id: orderId, amount_paid: 0, status: "created" }; },
      async fetchPayments() { return { items: payments }; },
    } } }) },
  });
  await assert.rejects(billing.deleteAgreement(id, []), /invoice list changed/);
  payments = [{ status: "authorized" }];
  await assert.rejects(billing.deleteAgreement(id, [invoice.id]), /pending attempt/);
  payments = [];
  invoice.status = "paid";
  await assert.rejects(billing.deleteAgreement(id, [invoice.id]), /payment on record/);
  invoice.status = "issued";
  assert.equal(calls.length, 0);
  assert.equal((await billing.deleteAgreement(id, [invoice.id])).cancelledInvoices, 1);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].name, "delete_consulting_agreement");
  assert.equal(calls[0].params.p_agreement_id, id);
  assert.equal(calls[0].params.p_order_ids[0], invoice.razorpay_order_id);
});

test("duplicate release cannot generate a second payable invoice", async () => {
  let providerCalls = 0;
  const agreement = { ...service().validateEngagement({ ...client, billingMode: "fixed", monthlyFee: 35000 }), id: "12345678-1234-1234-1234-123456789012", status: "active" };
  const billing = service({
    "../config/supabase": { from(table) {
      if (table === "consulting_agreements") return { select() { return this; }, eq() { return this; }, async maybeSingle() { return { data: agreement }; } };
      return { insert() { return this; }, select() { return this; }, async single() { return { error: { code: "23505" } }; } };
    } },
    "./razorpayService": { invoices: { async create() { providerCalls++; } } },
  });
  await assert.rejects(billing.releaseInvoice(agreement.id, { billingMonth: "2026-12", dueDate: "2026-12-31" }), /already exists/);
  assert.equal(providerCalls, 0);
});

test("successful CAD hourly release preserves payable currency, stores INR reference, and emails client", async () => {
  const id = "12345678-1234-1234-1234-123456789012";
  const invoiceId = "fedcba98-7654-3210-9876-123456789012";
  const agreement = { ...service().validateEngagement({ ...client, billingMode: "hourly", currency: "CAD", hourlyRate: 100 }), id, status: "active" };
  let row;
  let payload;
  let sent;
  const supabase = { from(table) {
    let action = "read";
    let values;
    const query = {
      select() { return this; }, eq() { return this; },
      insert(data) { action = "insert"; values = data; return this; },
      update(data) { action = "update"; values = data; return this; },
      async maybeSingle() { return this.single(); },
      async single() {
        if (table === "consulting_agreements") return { data: agreement };
        if (action === "insert") row = { ...values, id: invoiceId };
        if (action === "update") row = { ...row, ...values };
        return { data: { ...row, consulting_agreements: agreement } };
      },
    };
    return query;
  } };
  const billing = service({
    "../config/supabase": supabase,
    "./razorpayService": { invoices: {
      async all() { return { items: [] }; },
      async create(data) {
        payload = data;
        return { id: "inv_example", receipt: data.receipt, status: "issued", amount: data.line_items[0].amount, currency: data.currency, short_url: "https://rzp.io/i/example", invoice_number: "CS-1" };
      },
    } },
    "./emailService": { async sendConsultingInvoiceReminder(data) { sent = data; } },
  });
  const result = await billing.releaseInvoice(id, { billingMonth: "2026-12", dueDate: "2027-01-10", hours: 35.5, manualInrRate: 63.925 });
  assert.equal(result.emailSent, true);
  assert.equal(result.invoice.status, "issued");
  assert.equal(payload.line_items[0].amount, 355000);
  assert.equal(payload.currency, "CAD");
  assert.equal(payload.line_items[0].currency, "CAD");
  assert.match(payload.line_items[0].description, /35.5 hours at CAD 100.00/);
  assert.equal(row.inr_exchange_rate, 63.925);
  assert.equal(row.inr_exchange_rate_source, "manual");
  assert.equal(sent.invoice.currency, "CAD");
  assert.equal(payload.partial_payment, false);
  assert.equal(sent.agreement.client_email, client.clientEmail);
  assert.equal(sent.invoice.payment_url, "https://rzp.io/i/example");
  assert.ok(row.reminder_sent_at);
});

test("unconfirmed and anonymous users cannot access a client portal", async () => {
  const billing = service();
  await assert.rejects(billing.getClientPortal({ id: "user", email: "billing@example.com" }), /confirmed/);
  await assert.rejects(billing.getClientPortal({ id: "user", email_confirmed_at: "2026-12-18", is_anonymous: true }), /confirmed/);
});

test("consulting agreements accept a custom fee, one-to-four months and an exact first reminder date", () => {
  const billing = service();
  const agreement = billing.validateAgreement({
    clientName: "CRM Client",
    clientEmail: "CLIENT@example.com",
    clientPhone: "+91 98765 43210",
    monthlyFee: 17500,
    durationMonths: 4,
    firstDueDate: "2027-01-10",
    firstReminderDate: "2027-01-05",
    serviceDescription: "Dynamics 365 support",
  });
  assert.equal(agreement.client_email, "client@example.com");
  assert.equal(agreement.monthly_fee_paise, 1750000);
  assert.equal(agreement.duration_months, 4);
  assert.equal(agreement.reminder_days_before, 5);
  assert.equal(agreement.currency, "INR");
});

test("consulting billing handles month ends and rejects reminders after the due date", () => {
  const billing = service();
  assert.equal(billing.addMonths("2027-01-31", 1), "2027-02-28");
  assert.equal(billing.addMonths("2028-01-31", 1), "2028-02-29");
  assert.throws(() => billing.validateAgreement({
    clientName: "Client", clientEmail: "client@example.com", clientPhone: "9876543210",
    monthlyFee: 10000, durationMonths: 2, firstDueDate: "2027-01-10", firstReminderDate: "2027-01-11",
  }), /reminder date/i);
});

test("daily reminder endpoint fails closed without the configured scheduler secret", async () => {
  let runs = 0;
  const controller = load("../controllers/consultingController.js", {
    "../services/consultingBillingService": {
      createAgreement() {}, getClientPortal() {}, listAgreements() {}, sendReminder() {},
      async processDueReminders() { runs++; return [{ sent: true }]; },
      async generateAutomaticInvoices() { return [{ created: true }, { created: false }]; },
    },
  });
  const previous = process.env.CRON_SECRET;
  process.env.CRON_SECRET = "a-secure-cron-value";
  try {
    const invoke = async (authorization) => {
      const result = { status: 200 };
      const res = { status(code) { result.status = code; return this; }, json(body) { result.body = body; return this; } };
      await controller.runConsultingReminders({ headers: { authorization } }, res, error => { throw error; });
      return result;
    };
    assert.equal((await invoke()).status, 401);
    assert.equal((await invoke("Bearer wrong")).status, 401);
    const accepted = await invoke("Bearer a-secure-cron-value");
    assert.equal(accepted.status, 200);
    assert.equal(accepted.body.sent, 1);
    assert.equal(accepted.body.generated, 1);
    assert.equal(runs, 1);
  } finally {
    if (previous === undefined) delete process.env.CRON_SECRET; else process.env.CRON_SECRET = previous;
  }
});

test("automatic invoices start on the chosen day, stay inside the term and use payment terms", () => {
  const billing = service();
  const agreement = { auto_invoice: true, status: "active", billing_mode: "fixed", first_due_date: "2027-01-01", duration_months: 3, invoice_day: 5, payment_terms_days: 10 };
  assert.equal(billing.automaticInvoiceFor(agreement, "2027-01-04"), null);
  assert.deepEqual({ ...billing.automaticInvoiceFor(agreement, "2027-01-05") }, { billingMonth: "2027-01", dueDate: "2027-01-15" });
  assert.deepEqual({ ...billing.automaticInvoiceFor(agreement, "2027-03-28") }, { billingMonth: "2027-03", dueDate: "2027-04-07" });
  assert.equal(billing.automaticInvoiceFor(agreement, "2027-04-05"), null);
  assert.equal(billing.automaticInvoiceFor(agreement, "2026-12-20"), null);
  assert.equal(billing.automaticInvoiceFor({ ...agreement, auto_invoice: false }, "2027-01-05"), null);
  assert.equal(billing.automaticInvoiceFor({ ...agreement, deleted_at: "2027-01-02" }, "2027-01-05"), null);
  assert.equal(billing.automaticInvoiceFor({ ...agreement, billing_mode: "hourly" }, "2027-01-05"), null);
  assert.ok(billing.automaticInvoiceFor({ ...agreement, duration_months: null }, "2029-06-05"));
});

test("automation settings are validated and only allowed for fixed fees", () => {
  const billing = service();
  assert.deepEqual({ ...billing.validateAutomation({ billingMode: "fixed", autoInvoice: true, invoiceDay: "3", paymentTermsDays: "14" }) }, { auto_invoice: true, invoice_day: 3, payment_terms_days: 14 });
  assert.deepEqual({ ...billing.validateAutomation({ billingMode: "hourly" }) }, { auto_invoice: false, invoice_day: 1, payment_terms_days: 7 });
  assert.throws(() => billing.validateAutomation({ billingMode: "hourly", autoInvoice: true }), /fixed monthly/);
  assert.throws(() => billing.validateAutomation({ billingMode: "fixed", autoInvoice: true, invoiceDay: 31 }), /invoice day/);
  assert.throws(() => billing.validateAutomation({ billingMode: "fixed", autoInvoice: true, paymentTermsDays: 90 }), /Payment terms/);
});

test("client details are normalised and GSTIN is checked", () => {
  const billing = service();
  const valid = billing.validateClient({ name: " Asha ", email: "Billing@Example.COM", phone: "+91 98765 43210", company: " Example Pvt Ltd ", gstin: "27aapfu0939f1zv" });
  assert.equal(valid.name, "Asha");
  assert.equal(valid.email, "billing@example.com");
  assert.equal(valid.company, "Example Pvt Ltd");
  assert.equal(valid.gstin, "27AAPFU0939F1ZV");
  assert.equal(valid.billing_address, null);
  assert.throws(() => billing.validateClient({ name: "A", email: "a@example.com", phone: "9876543210", gstin: "1234" }), /GSTIN/);
  assert.throws(() => billing.validateClient({ name: "A", email: "nope", phone: "9876543210" }), /email/);
  // The phone is optional on the account, so a login-only form still works,
  // and spaces, dashes and brackets are accepted.
  assert.equal(billing.validateClient({ name: "A", email: "a@example.com" }).phone, null);
  for (const phone of ["+91 98765 43210", "9876543210", "+91-98765-43210", "(0731) 255 1234"]) assert.equal(billing.validateClient({ name: "A", email: "a@example.com", phone }).phone, phone);
  assert.throws(() => billing.validateClient({ name: "A", email: "a@example.com", phone: "abc" }), /phone/);
});

test("a login-only request (no phone) creates just the login, as the earlier admin page sends it", async () => {
  let inserted = false;
  const billing = service({ "../config/supabase": {
    auth: { admin: { async createUser() { return { data: { user: { id: "user-1" } }, error: null }; } } },
    from() { inserted = true; throw new Error("no table write expected"); },
  } });
  const result = await billing.createClient({ name: "Example client", email: "client@example.com" }, "admin-1");
  assert.equal(result.client, null);
  assert.equal(result.credentials.email, "client@example.com");
  assert.equal(inserted, false);
  await assert.rejects(billing.createClient({ name: "A", email: "a@example.com", createLogin: false }, "admin-1"), /phone number/);
});
