const express = require("express");
const rateLimit = require("express-rate-limit");
const { validateEnquiry, buildEnquiryEmail } = require("../services/enquiry");
const { sendEnquiryEmail } = require("../services/emailService");

const router = express.Router();
const enquiryLimit = rateLimit({ windowMs: 60 * 60 * 1000, limit: 5, standardHeaders: true, legacyHeaders: false,
  message: { success: false, message: "Too many enquiries from this connection. Please try again later or message us on WhatsApp." } });

router.post("/", enquiryLimit, async (req, res) => {
  const result = validateEnquiry(req.body);
  if (result.spam) return res.json({ success: true });
  if (result.error) return res.status(400).json({ success: false, message: result.error });
  try {
    await sendEnquiryEmail({ replyTo: result.enquiry.email, ...buildEnquiryEmail(result.enquiry) });
    res.json({ success: true });
  } catch (error) {
    console.error("Enquiry email failed:", error?.code || "", error?.message || error);
    res.status(502).json({ success: false, message: "We couldn't send your enquiry just now. Please message us on WhatsApp or try again in a few minutes." });
  }
});

module.exports = router;
