const express = require("express");
const { requireUser } = require("../middleware/auth");
const { getConsultingPortal, runConsultingReminders, createConsultingPaymentOrder, verifyConsultingPaymentSignature } = require("../controllers/consultingController");

const router = express.Router();
router.get("/portal", requireUser, getConsultingPortal);
router.post("/create-order", requireUser, createConsultingPaymentOrder);
router.post("/verify-payment", requireUser, verifyConsultingPaymentSignature);
router.get("/reminders/run", runConsultingReminders);

module.exports = router;
