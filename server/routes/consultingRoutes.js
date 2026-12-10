const express = require("express");
const { requireUser } = require("../middleware/auth");
const { getConsultingPortal, runConsultingReminders } = require("../controllers/consultingController");

const router = express.Router();
router.get("/portal", requireUser, getConsultingPortal);
router.get("/reminders/run", runConsultingReminders);

module.exports = router;
