const express = require("express");
const { requireUser, requireAdmin } = require("../middleware/auth");
const { createEbook, listAdminEbooks, updateEbook, createUploadUrl } = require("../controllers/ebookController");
const { deleteEbook } = require("../controllers/deleteEbookController");
const { uploadCover, importCover } = require("../controllers/coverController");
const {
  createConsultingAgreement,
  deleteConsultingAgreement,
  getAdminConsultingAgreements,
  resendConsultingReminder,
  createConsultingClient,
  getConsultingClients,
  updateConsultingClient,
  resetConsultingClientPassword,
  releaseConsultingInvoice,
  getConsultingGatewaySettings,
  getConsultingExchangeRate,
} = require("../controllers/consultingController");

const router = express.Router();
router.use(requireUser, requireAdmin);
router.post("/covers", express.raw({ type: "application/octet-stream", limit: "10mb" }), uploadCover);
router.post("/covers/import", importCover);
router.get("/ebooks", listAdminEbooks);
router.post("/ebooks", createEbook);
router.patch("/ebooks/:id", updateEbook);
router.delete("/ebooks/:id", deleteEbook);
router.post("/uploads/signed-url", createUploadUrl);
router.get("/consulting/agreements", getAdminConsultingAgreements);
router.get("/consulting/gateway", getConsultingGatewaySettings);
router.post("/consulting/agreements", createConsultingAgreement);
router.delete("/consulting/agreements/:agreementId", deleteConsultingAgreement);
router.get("/consulting/clients", getConsultingClients);
router.post("/consulting/clients", createConsultingClient);
router.patch("/consulting/clients/:clientId", updateConsultingClient);
router.post("/consulting/clients/reset-password", resetConsultingClientPassword);
router.get("/consulting/exchange-rate/:currency", getConsultingExchangeRate);
router.post("/consulting/agreements/:agreementId/invoices", releaseConsultingInvoice);
router.post("/consulting/invoices/:invoiceId/remind", resendConsultingReminder);

module.exports = router;
