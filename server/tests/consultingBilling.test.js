const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

function load(file, dependencies, globals = {}) {
  const context = { module: { exports: {} }, console, process, Intl, URL, ...globals, require(name) {
    if (!(name in dependencies)) throw new Error(`Unexpected dependency: ${name}`);
    return dependencies[name];
  } };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, file), "utf8"), context);
  return context.module.exports;
}

function service(overrides = {}) {
  return load("../services/consultingBillingService.js", {
    "node:crypto": require("node:crypto"),
    "../config/supabase": {},
    "./razorpayService": {},
    "./emailService": {},
    ...overrides,
  });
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

test("client provisioning generates a strong password and uses the server admin SDK", async () => {
  let attributes;
  const billing = service({ "../config/supabase": { auth: { admin: { async createUser(value) { attributes = value; return { data: { user: { id: "new-id" } } }; } } } } });
  const account = await billing.provisionClient({ name: "Example client", email: "CLIENT@example.com" });
  assert.equal(account.email, "client@example.com");
  assert.equal(attributes.email_confirm, true);
  assert.equal(attributes.password, account.password);
  assert.ok(account.password.length >= 32);
  assert.equal(attributes.user_metadata.full_name, "Example client");
  assert.equal(attributes.user_metadata.role, undefined);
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

test("successful hourly release issues one matching provider invoice and emails the client", async () => {
  const id = "12345678-1234-1234-1234-123456789012";
  const invoiceId = "fedcba98-7654-3210-9876-123456789012";
  const agreement = { ...service().validateEngagement({ ...client, billingMode: "hourly", hourlyRate: 1000 }), id, status: "active" };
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
  const result = await billing.releaseInvoice(id, { billingMonth: "2026-12", dueDate: "2027-01-10", hours: 35.5 });
  assert.equal(result.emailSent, true);
  assert.equal(result.invoice.status, "issued");
  assert.equal(payload.line_items[0].amount, 3550000);
  assert.match(payload.line_items[0].description, /35.5 hours/);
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
    assert.equal(runs, 1);
  } finally {
    if (previous === undefined) delete process.env.CRON_SECRET; else process.env.CRON_SECRET = previous;
  }
});
