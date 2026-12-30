const {
  createAgreement,
  deleteAgreement,
  getClientPortal,
  listAgreements,
  processDueReminders,
  sendReminder,
  releaseInvoice,
  resetClientPassword,
  getInrExchangeRate,
  listClients,
  createClient,
  updateClient,
  generateAutomaticInvoices,
} = require("../services/consultingBillingService");

async function createConsultingClient(req, res, next) {
  try {
    res.set("Cache-Control", "no-store");
    res.status(201).json({ success: true, ...await createClient(req.body, req.user.id) });
  } catch (error) { next(error); }
}

async function getConsultingClients(req, res, next) {
  try {
    res.set("Cache-Control", "no-store");
    res.json({ success: true, clients: await listClients() });
  } catch (error) { next(error); }
}

async function updateConsultingClient(req, res, next) {
  try {
    res.json({ success: true, client: await updateClient(req.params.clientId, req.body) });
  } catch (error) { next(error); }
}

async function resetConsultingClientPassword(req, res, next) {
  try {
    res.set("Cache-Control", "no-store");
    const credentials = await resetClientPassword(req.body, req.user.id);
    res.json({ success: true, credentials });
  } catch (error) { next(error); }
}

async function releaseConsultingInvoice(req, res, next) {
  try {
    const result = await releaseInvoice(req.params.agreementId, req.body);
    res.status(201).json({ success: true, ...result });
  } catch (error) { next(error); }
}

async function getConsultingExchangeRate(req, res, next) {
  try {
    res.json({ success: true, quote: await getInrExchangeRate(req.params.currency) });
  } catch (error) { next(error); }
}

async function createConsultingAgreement(req, res, next) {
  try {
    const agreement = await createAgreement(req.body, req.user.id);
    res.status(201).json({ success: true, agreement });
  } catch (error) { next(error); }
}

async function getAdminConsultingAgreements(req, res, next) {
  try {
    res.json({ success: true, agreements: await listAgreements() });
  } catch (error) { next(error); }
}

async function deleteConsultingAgreement(req, res, next) {
  try {
    const result = await deleteAgreement(req.params.agreementId, req.body?.invoiceIds);
    res.json({ success: true, ...result });
  } catch (error) { next(error); }
}

async function getConsultingPortal(req, res, next) {
  try {
    res.json({ success: true, agreements: await getClientPortal(req.user) });
  } catch (error) { next(error); }
}

async function createConsultingPaymentOrder(req, res, next) {
  try {
    const { createConsultingOrder } = require("../services/consultingCheckoutService");
    res.set("Cache-Control", "no-store");
    res.json({ success: true, ...await createConsultingOrder(req.body?.invoiceId, req.user) });
  } catch (error) { next(error); }
}

async function verifyConsultingPaymentSignature(req, res, next) {
  try {
    const { verifyConsultingPayment } = require("../services/consultingCheckoutService");
    res.set("Cache-Control", "no-store");
    res.json({ success: true, ...await verifyConsultingPayment(req.body, req.user) });
  } catch (error) { next(error); }
}

async function getConsultingGatewaySettings(req, res, next) {
  try {
    const { consultingCheckoutAvailability } = require("../services/consultingGateway");
    res.json({ success: true, ...consultingCheckoutAvailability() });
  } catch (error) { next(error); }
}

async function resendConsultingReminder(req, res, next) {
  try {
    const invoice = await sendReminder(req.params.invoiceId, { force: true });
    res.json({ success: true, invoice, message: "Payment reminder sent." });
  } catch (error) { next(error); }
}

async function runConsultingReminders(req, res, next) {
  try {
    const secret = String(process.env.CRON_SECRET || "");
    if (!secret || /^YOUR_|^placeholder/i.test(secret) || req.headers.authorization !== `Bearer ${secret}`) {
      return res.status(401).json({ success: false, message: "Invalid reminder scheduler authorization." });
    }
    // Create this month's automatic invoices first; releasing one also emails it.
    const generated = await generateAutomaticInvoices();
    const results = await processDueReminders();
    res.json({
      success: true,
      generated: generated.filter((item) => item.created).length,
      processed: results.length,
      sent: results.filter((item) => item.sent).length,
    });
  } catch (error) { next(error); }
}

module.exports = {
  createConsultingAgreement,
  deleteConsultingAgreement,
  getAdminConsultingAgreements,
  getConsultingPortal,
  resendConsultingReminder,
  runConsultingReminders,
  createConsultingClient,
  getConsultingClients,
  updateConsultingClient,
  resetConsultingClientPassword,
  releaseConsultingInvoice,
  getConsultingExchangeRate,
  createConsultingPaymentOrder,
  verifyConsultingPaymentSignature,
  getConsultingGatewaySettings,
};
