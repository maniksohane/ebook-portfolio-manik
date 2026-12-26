// Validates a "Book a call" enquiry from the website and builds the email
// that is sent to the business inbox.
const emailPattern = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;
const SERVICES = [
  "Consultancy",
  "Project discussion",
  "One-to-one discussion",
  "Learning guidance",
  "Job support",
  "E-books",
  "Something else",
];

function clean(value, max) {
  return String(value ?? "").replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "").trim().slice(0, max);
}

function validateEnquiry(body = {}) {
  if (clean(body.website, 200)) return { spam: true };
  const enquiry = {
    name: clean(body.name, 120),
    email: clean(body.email, 200).toLowerCase(),
    phone: clean(body.phone, 30),
    service: clean(body.service, 60),
    preferredTime: clean(body.preferredTime, 120),
    message: clean(body.message, 3000),
  };
  if (enquiry.name.length < 2) return { error: "Please enter your name." };
  if (!emailPattern.test(enquiry.email)) return { error: "Please enter a valid email address." };
  if (enquiry.phone && !/^[+\d][\d\s()-]{6,24}$/.test(enquiry.phone)) return { error: "Please enter a valid phone number." };
  if (!SERVICES.includes(enquiry.service)) return { error: "Please choose what you would like to discuss." };
  if (enquiry.message.length < 10) return { error: "Please tell us a little about what you need (at least 10 characters)." };
  return { enquiry };
}

function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}

function buildEnquiryEmail(enquiry) {
  const rows = [
    ["Name", enquiry.name],
    ["Email", enquiry.email],
    ["Phone / WhatsApp", enquiry.phone || "Not given"],
    ["Interested in", enquiry.service],
    ["Preferred time", enquiry.preferredTime || "Not given"],
  ];
  const subject = `New enquiry: ${enquiry.service} from ${enquiry.name}`.replace(/[\r\n]/g, " ");
  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nMessage:\n${enquiry.message}\n\nReply to this email to answer ${enquiry.name} directly.`;
  const html = `<h2 style="font-family:Arial,sans-serif">New website enquiry</h2><table style="font-family:Arial,sans-serif;border-collapse:collapse">${rows
    .map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#666">${escapeHtml(k)}</td><td style="padding:4px 0"><b>${escapeHtml(v)}</b></td></tr>`)
    .join("")}</table><p style="font-family:Arial,sans-serif;white-space:pre-wrap">${escapeHtml(enquiry.message)}</p><p style="font-family:Arial,sans-serif;color:#666">Reply to this email to answer ${escapeHtml(enquiry.name)} directly.</p>`;
  return { subject, text, html };
}

module.exports = { validateEnquiry, buildEnquiryEmail, SERVICES };
