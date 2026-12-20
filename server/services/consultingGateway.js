const Razorpay = require("razorpay");

function gatewayConfig(mode) {
  const prefix = mode === "test" ? "CONSULTING_RAZORPAY_TEST" : "CONSULTING_RAZORPAY";
  const keyId = String(process.env[`${prefix}_KEY_ID`] || "").trim();
  const keySecret = String(process.env[`${prefix}_KEY_SECRET`] || "").trim();
  if (!keyId && !keySecret) return null;
  if (!new RegExp(`^rzp_${mode}_[A-Za-z0-9]+$`).test(keyId) || !keySecret || /^YOUR_|^placeholder/i.test(keySecret)) {
    throw Object.assign(new Error(`Consulting Razorpay ${mode} credentials are incomplete.`), { status: 503 });
  }
  return { mode, keyId, keySecret };
}

function chooseConsultingGateway(testPayment) {
  if (testPayment === true) {
    if (!gatewayConfig("test")) throw Object.assign(new Error("Consulting test checkout is not configured."), { status: 503 });
    return "checkout_test";
  }
  return gatewayConfig("live") ? "checkout_live" : "hosted_invoice";
}

function getCheckoutGateway(paymentGateway) {
  const mode = paymentGateway === "checkout_live" ? "live" : paymentGateway === "checkout_test" ? "test" : null;
  if (!mode) throw Object.assign(new Error("This invoice uses its original hosted payment link."), { status: 409 });
  const config = gatewayConfig(mode);
  if (!config) throw Object.assign(new Error("Consulting checkout is not configured for this invoice."), { status: 503 });
  return { ...config, razorpay: new Razorpay({ key_id: config.keyId, key_secret: config.keySecret }) };
}

function consultingCheckoutAvailability() {
  return { live: Boolean(gatewayConfig("live")), test: Boolean(gatewayConfig("test")) };
}

module.exports = { chooseConsultingGateway, getCheckoutGateway, consultingCheckoutAvailability };
