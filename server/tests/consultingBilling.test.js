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

function service() {
  return load("../services/consultingBillingService.js", {
    "../config/supabase": {},
    "./razorpayService": {},
    "./emailService": {},
  });
}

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
