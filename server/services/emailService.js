const nodemailer = require("nodemailer");
const emailPattern = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;

function emailError(code, message) {
  return Object.assign(new Error(message), { code });
}

function escapeHtml(value = "") {
  return String(value).replace(/[&<>'"]/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;",
  }[char]));
}

function getEmailConfig() {
  const user = String(process.env.SMTP_USER || "").trim().toLowerCase();
  // Google displays app passwords in groups separated by spaces.
  const pass = String(process.env.SMTP_APP_PASSWORD || "").replace(/\s/g, "");
  if (!emailPattern.test(user) || !pass || /^YOUR_|^placeholder$|^changeme$/i.test(pass)) {
    throw emailError("EMAIL_NOT_CONFIGURED", "Set SMTP_USER and SMTP_APP_PASSWORD in server/.env. Use a Google App Password, not your Gmail login password.");
  }
  if (pass.length !== 16) {
    throw emailError("EMAIL_NOT_CONFIGURED", "SMTP_APP_PASSWORD must be the 16-character Google App Password (spaces are ignored).");
  }
  const configuredFrom = String(process.env.EMAIL_FROM || user).trim();
  const fromAddress = (configuredFrom.match(/<([^<>]+)>$/)?.[1] || configuredFrom).trim().toLowerCase();
  // Customers always see the business name, whatever display name EMAIL_FROM carries.
  const from = `"Consultancy Services" <${fromAddress}>`;
  if (/[\r\n]/.test(configuredFrom) || fromAddress !== user) {
    throw emailError("EMAIL_NOT_CONFIGURED", "EMAIL_FROM must use the same email address as SMTP_USER.");
  }
  const bcc = String(process.env.OWNER_NOTIFICATION_EMAIL || "").trim();
  if (bcc && !emailPattern.test(bcc)) {
    throw emailError("EMAIL_NOT_CONFIGURED", "OWNER_NOTIFICATION_EMAIL must be a single email address or empty.");
  }
  return { user, pass, from, bcc };
}

function createTransport(config) {
  return nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user: config.user, pass: config.pass },
    dnsTimeout: 5000,
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
    disableFileAccess: true,
    disableUrlAccess: true,
    logger: false,
    debug: false,
  });
}

function smtpError(error) {
  // Do not store SMTP responses containing recipient details or credentials.
  if (error.code === "EAUTH") {
    return emailError("EMAIL_AUTH_FAILED", "Gmail authentication failed. Check the App Password and that 2-Step Verification is enabled for SMTP_USER.");
  }
  if (["ETIMEDOUT", "ECONNECTION", "ESOCKET", "EDNS"].includes(error.code)) {
    return emailError("EMAIL_UNAVAILABLE", "Could not connect to Gmail SMTP. Check network access to smtp.gmail.com:465 and retry.");
  }
  return emailError("EMAIL_DELIVERY_FAILED", "Gmail did not accept the purchase email. Check the sender account and recipient before retrying.");
}

async function sendPurchaseEmail({ transaction, ebook, download }) {
  const config = getEmailConfig();
  const recipient = String(transaction.customer_email || "").trim().toLowerCase();
  if (!emailPattern.test(recipient)) throw emailError("EMAIL_DELIVERY_FAILED", "The purchase email address is invalid.");
  const url = new URL(download.url);
  if (!["http:", "https:"].includes(url.protocol)) throw emailError("EMAIL_DELIVERY_FAILED", "The download link must use HTTP or HTTPS.");
  const expiryDate = new Date(download.expiresAt);
  if (!Number.isFinite(expiryDate.getTime()) || expiryDate <= new Date()) {
    throw emailError("EMAIL_DELIVERY_FAILED", "The download link has expired. Generate a new link before resending.");
  }
  const firstName = escapeHtml(transaction.customer_first_name || transaction.customer_name || "there");
  const title = escapeHtml(ebook.title);
  const amount = `${transaction.currency || "INR"} ${(Number(transaction.amount_paise) / 100).toFixed(2)}`;
  const expiry = `${expiryDate.toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" })} IST`;
  const html = `<div style="font-family:Arial,sans-serif;max-width:620px;margin:auto;color:#172033"><h1 style="color:#2563eb">Your ebook is ready, ${firstName}.</h1><p>Thank you for purchasing <strong>${title}</strong>.</p><p><a href="${escapeHtml(url.href)}" style="display:inline-block;background:#2563eb;color:#fff;padding:14px 22px;border-radius:8px;text-decoration:none;font-weight:700">Download your ebook</a></p><p style="color:#667085">This private link expires ${escapeHtml(expiry)} and allows a limited number of downloads.</p><hr style="border:0;border-top:1px solid #e4e7ec"><p><strong>Payment receipt</strong><br>Book: ${title}<br>Amount paid: ${escapeHtml(amount)}<br>Order ID: ${escapeHtml(transaction.razorpay_order_id)}</p><p style="color:#667085">Questions? Reply to this email.</p></div>`;
  const text = `Your ebook is ready.\n\nThank you for purchasing ${ebook.title}.\nDownload: ${url.href}\nLink expires: ${expiry}. Limited downloads apply.\n\nPayment receipt\nAmount paid: ${amount}\nOrder ID: ${transaction.razorpay_order_id}\n\nQuestions? Reply to this email.`;
  const transport = createTransport(config);
  try {
    const info = await transport.sendMail({
      from: config.from,
      replyTo: config.user,
      to: recipient,
      ...(config.bcc ? { bcc: config.bcc } : {}),
      subject: `Your ebook: ${String(ebook.title).replace(/[\r\n]/g, " ")}`,
      text,
      html,
    });
    // A BCC acceptance alone must not mark the customer's email as sent.
    if (!info.accepted?.some((address) => String(address).toLowerCase() === recipient)) {
      throw emailError("EMAIL_DELIVERY_FAILED", "The customer email was not accepted.");
    }
    return { id: info.messageId, provider: "gmail" };
  } catch (error) {
    throw smtpError(error);
  } finally {
    transport.close();
  }
}

async function verifyEmailConnection() {
  const config = getEmailConfig();
  const transport = createTransport(config);
  try {
    await transport.verify();
    return { provider: "gmail", sender: config.user };
  } catch (error) {
    throw smtpError(error);
  } finally {
    transport.close();
  }
}

async function sendConsultingEmail({ to, subject, text, html }) {
  const config = getEmailConfig();
  const recipient = String(to || "").trim().toLowerCase();
  if (!emailPattern.test(recipient)) throw emailError("EMAIL_DELIVERY_FAILED", "The consulting client email address is invalid.");
  const transport = createTransport(config);
  try {
    const info = await transport.sendMail({
      from: `Consultancy Services <${config.user}>`,
      replyTo: config.user,
      to: recipient,
      ...(config.bcc ? { bcc: config.bcc } : {}),
      subject: String(subject || "Consulting invoice").replace(/[\r\n]/g, " "),
      text,
      html,
    });
    if (!info.accepted?.some((address) => String(address).toLowerCase() === recipient)) {
      throw emailError("EMAIL_DELIVERY_FAILED", "The consulting client email was not accepted.");
    }
    return { id: info.messageId, provider: "gmail" };
  } catch (error) {
    throw smtpError(error);
  } finally {
    transport.close();
  }
}

async function sendConsultingInvoiceReminder({ agreement, invoice }) {
  const test = invoice.payment_gateway === "checkout_test";
  const paymentUrl = new URL(invoice.payment_url);
  if (paymentUrl.protocol !== "https:") throw emailError("EMAIL_DELIVERY_FAILED", "The Razorpay invoice link must use HTTPS.");
  const amount = `${invoice.currency} ${(Number(invoice.amount_paise) / 100).toFixed(2)}`;
  const dueDate = new Date(`${invoice.due_date}T12:00:00+05:30`).toLocaleDateString("en-IN", { dateStyle: "long", timeZone: "Asia/Kolkata" });
  const servicePeriod = `${invoice.service_period_start} to ${invoice.service_period_end}`;
  const name = escapeHtml(agreement.client_name);
  const description = escapeHtml(agreement.service_description);
  const hourlyDetails = invoice.billable_hours != null
    ? `${invoice.billable_hours} hours × ${invoice.currency} ${(Number(invoice.hourly_rate_paise) / 100).toFixed(2)}/hour`
    : "";
  const html = `<div style="font-family:Arial,sans-serif;max-width:620px;margin:auto;color:#172033"><h1 style="color:#2563eb">Monthly consulting payment</h1><p>Hello ${name},</p><p>Your invoice for <strong>${description}</strong> is ready.</p><p><strong>Amount:</strong> ${escapeHtml(amount)}<br><strong>Service period:</strong> ${escapeHtml(servicePeriod)}<br><strong>Due date:</strong> ${escapeHtml(dueDate)}<br><strong>GST:</strong> Not applicable</p><p><a href="${escapeHtml(paymentUrl.href)}" style="display:inline-block;background:#2563eb;color:#fff;padding:14px 22px;border-radius:8px;text-decoration:none;font-weight:700">Pay securely with Razorpay</a></p><p style="color:#667085">You can also view this invoice in your consulting client portal.</p></div>`;
  const text = `Hello ${agreement.client_name},\n\nYour monthly consulting invoice is ready.\nAmount: ${amount}\nService period: ${servicePeriod}\nDue date: ${dueDate}\nGST: Not applicable\n\nPay securely with Razorpay: ${paymentUrl.href}\n\nYou can also view this invoice in your consulting client portal.`;
  return sendConsultingEmail({
    to: agreement.client_email,
    subject: `${test ? "[TEST] " : ""}Consultancy Services invoice due ${dueDate}`,
    text: (test ? "TEST INVOICE — no real payment will be collected.\n\n" : "") + (hourlyDetails ? text + "\nBilling details: " + hourlyDetails : text),
    html: (test ? '<p style="font-weight:bold;color:#b42318">TEST INVOICE — no real payment will be collected.</p>' : "") + (hourlyDetails ? html.replace("</div>", `<p>Billing details: ${escapeHtml(hourlyDetails)}</p></div>`) : html),
  });
}

async function sendConsultingPaymentReceipt({ agreement, invoice }) {
  const test = invoice.payment_gateway === "checkout_test";
  const amount = `${invoice.currency} ${(Number(invoice.amount_paise) / 100).toFixed(2)}`;
  const paidAt = new Date(invoice.paid_at || Date.now()).toLocaleString("en-IN", { dateStyle: "long", timeStyle: "short", timeZone: "Asia/Kolkata" });
  const invoiceLabel = invoice.razorpay_invoice_number || invoice.razorpay_invoice_id;
  const invoiceUrl = new URL(invoice.payment_url);
  if (invoiceUrl.protocol !== "https:") throw emailError("EMAIL_DELIVERY_FAILED", "The Razorpay invoice link must use HTTPS.");
  const name = escapeHtml(agreement.client_name);
  const html = `<div style="font-family:Arial,sans-serif;max-width:620px;margin:auto;color:#172033"><h1 style="color:#059669">Payment received</h1><p>Hello ${name},</p><p>Thank you. Your monthly consulting payment has been received.</p><p><strong>Amount paid:</strong> ${escapeHtml(amount)}<br><strong>Invoice:</strong> ${escapeHtml(invoiceLabel)}<br><strong>Paid on:</strong> ${escapeHtml(paidAt)}<br><strong>GST:</strong> Not applicable</p><p><a href="${escapeHtml(invoiceUrl.href)}" style="display:inline-block;background:#2563eb;color:#fff;padding:12px 20px;border-radius:8px;text-decoration:none;font-weight:700">View paid invoice</a></p><p>Your paid invoice also remains available in the consulting client portal.</p></div>`;
  const text = `Hello ${agreement.client_name},\n\nThank you. Your monthly consulting payment has been received.\nAmount paid: ${amount}\nInvoice: ${invoiceLabel}\nPaid on: ${paidAt}\nGST: Not applicable\n\nView paid invoice: ${invoiceUrl.href}\n\nYour paid invoice also remains available in the consulting client portal.`;
  return sendConsultingEmail({
    to: agreement.client_email, subject: `${test ? "[TEST] " : ""}Payment received - ${invoiceLabel}`,
    text: (test ? "TEST PAYMENT — no real funds were collected.\n\n" : "") + text,
    html: (test ? '<p style="font-weight:bold;color:#b42318">TEST PAYMENT — no real funds were collected.</p>' : "") + html,
  });
}

async function sendEnquiryEmail({ replyTo, subject, text, html }) {
  const config = getEmailConfig();
  const transport = createTransport(config);
  try {
    const info = await transport.sendMail({
      from: `Consultancy Services website <${config.user}>`,
      to: (process.env.ENQUIRY_EMAIL || "admin@consultancyservices.in").trim(),
      cc: config.user,
      ...(config.bcc ? { bcc: config.bcc } : {}),
      replyTo,
      subject,
      text,
      html,
    });
    if (!info.accepted?.length) throw emailError("EMAIL_DELIVERY_FAILED", "The enquiry email was not accepted.");
    return { id: info.messageId, provider: "gmail" };
  } catch (error) {
    throw smtpError(error);
  } finally {
    transport.close();
  }
}

module.exports = {
  sendEnquiryEmail,
  sendPurchaseEmail,
  verifyEmailConnection,
  sendConsultingInvoiceReminder,
  sendConsultingPaymentReceipt,
};
