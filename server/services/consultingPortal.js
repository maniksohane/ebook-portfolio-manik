const defaultPortal = "https://consultancyservices.in/consulting/account";

function portalLink(invoiceId) {
  const url = new URL(process.env.CONSULTING_PORTAL_URL || defaultPortal);
  if (url.protocol !== "https:" || url.username || url.password) {
    throw new Error("Consulting portal URL must use HTTPS without embedded credentials.");
  }
  url.hash = `invoice-${invoiceId}`;
  return url.href;
}

// Previously issued Standard Checkout invoices store the original site URL.
// Rebuild those links on read, preserving provider-hosted payment URLs.
function currentInvoiceLink(invoice) {
  if (!invoice.payment_url || !invoice.id || !["checkout_live", "checkout_test"].includes(invoice.payment_gateway)) return invoice;
  return { ...invoice, payment_url: portalLink(invoice.id) };
}

module.exports = { portalLink, currentInvoiceLink };
