const test = require("node:test");
const assert = require("node:assert/strict");
const { validateEnquiry, buildEnquiryEmail } = require("../services/enquiry");

const good = { name: "Asha Rao", email: "Asha@Example.com", phone: "+91 98765 43210", service: "Project discussion", preferredTime: "Weekday evenings", message: "We need help planning a Dynamics 365 rollout." };

test("accepts a valid enquiry and normalises the email", () => {
  const { enquiry, error } = validateEnquiry(good);
  assert.equal(error, undefined);
  assert.equal(enquiry.email, "asha@example.com");
});

test("treats a filled honeypot as spam", () => {
  assert.deepEqual(validateEnquiry({ ...good, website: "http://spam.test" }), { spam: true });
});

test("rejects bad input with a helpful message", () => {
  assert.match(validateEnquiry({ ...good, email: "nope" }).error, /email/);
  assert.match(validateEnquiry({ ...good, service: "Hacking" }).error, /choose/);
  assert.match(validateEnquiry({ ...good, message: "hi" }).error, /10 characters/);
  assert.match(validateEnquiry({ ...good, phone: "call me" }).error, /phone/);
});

test("escapes HTML and strips newlines from the subject", () => {
  const { subject, html } = buildEnquiryEmail({ ...validateEnquiry(good).enquiry, name: "Eve\n<script>", message: "<b>hello there</b>" });
  assert.doesNotMatch(subject, /\n/);
  assert.doesNotMatch(html, /<script>|<b>hello/);
});
