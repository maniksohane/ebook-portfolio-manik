import { siteOrigin } from "./site.mjs";
import { business } from "./business.mjs";
import { jsPDF } from "jspdf";

const red = [204, 20, 42];
const ink = [25, 28, 34];
const muted = [95, 98, 105];

function formatDate(value) {
  if (!value) return "—";
  return new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeZone: "Asia/Kolkata" })
    .format(new Date(value.length === 10 ? `${value}T12:00:00+05:30` : value));
}

function amount(paise, currency) {
  return `${currency} ${new Intl.NumberFormat("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(Number(paise) / 100)}`;
}

export function buildConsultingInvoice(agreement, invoice) {
  const pdf = new jsPDF({ format: "a4", unit: "mm" });
  const paid = invoice.status === "paid";
  const test = invoice.payment_gateway === "checkout_test";
  const number = invoice.razorpay_invoice_number || invoice.razorpay_invoice_id || invoice.id;
  const total = amount(invoice.amount_paise, invoice.currency);
  pdf.setProperties({ title: `Consultancy Services - Invoice ${number}`, author: "Consultancy Services" });

  function text(value, x, y, { size = 10, bold = false, color = ink, align = "left" } = {}) {
    pdf.setFont("helvetica", bold ? "bold" : "normal");
    pdf.setFontSize(size);
    pdf.setTextColor(...color);
    pdf.text(String(value ?? ""), x, y, { align });
  }

  pdf.setFillColor(...red);
  pdf.rect(0, 0, 210, 5, "F");
  text("CONSULTANCY SERVICES", 15, 20, { size: 19, bold: true });
  text("101, Risi Kuteer, Plot No. ED 36, Sch. 94", 15, 27, { color: muted });
  text("Near Noble Public School, Ring Road, Khajrana, Indore", 15, 32, { color: muted });
  text(`Phone: ${business.phone}  ·  ${business.email}`, 15, 37, { color: muted });
  text("INVOICE", 195, 20, { size: 23, bold: true, color: red, align: "right" });
  text(paid ? "PAID" : "PAYMENT DUE", 195, 30, { size: 12, bold: true, color: paid ? [0, 110, 75] : red, align: "right" });
  if (test) text("TEST ONLY - NO REAL PAYMENT", 195, 39, { size: 9, bold: true, color: red, align: "right" });
  pdf.setDrawColor(220, 220, 220);
  pdf.line(15, 45, 195, 45);
  text("BILL TO", 15, 54, { bold: true, color: muted });
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(12);
  const name = pdf.splitTextToSize(agreement.client_name, 85);
  pdf.text(name, 15, 62);
  const nameBottom = 62 + name.length * 5;
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(10);
  const billTo = [
    agreement.client_company,
    ...(agreement.client_billing_address ? String(agreement.client_billing_address).split(/\r?\n/) : []),
    agreement.client_email,
    agreement.client_gstin ? `GSTIN: ${agreement.client_gstin}` : null,
  ].filter(Boolean).flatMap(line => pdf.splitTextToSize(line, 85));
  const email = billTo;
  pdf.text(billTo, 15, nameBottom);
  text("Invoice number", 112, 54, { color: muted });
  text(number, 112, 60, { size: String(number).length > 20 ? 8 : 11, bold: true });
  text(`Issued: ${formatDate(invoice.issued_at)}`, 112, 68);
  text(`Due: ${formatDate(invoice.due_date)}`, 112, 74);
  const headerY = Math.max(86, nameBottom + email.length * 5 + 7);
  text(`Service period: ${formatDate(invoice.service_period_start)} - ${formatDate(invoice.service_period_end)}`, 15, headerY - 2);

  const tableY = headerY + 5;
  pdf.setFillColor(...ink);
  pdf.rect(15, tableY, 180, 10, "F");
  text("DESCRIPTION", 19, tableY + 6.5, { size: 10, bold: true, color: [255, 255, 255] });
  text("AMOUNT", 191, tableY + 6.5, { size: 10, bold: true, color: [255, 255, 255], align: "right" });
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(10);
  pdf.setTextColor(...ink);
  const description = pdf.splitTextToSize(agreement.service_description, 117);
  pdf.text(description, 19, tableY + 17);
  text(total, 191, tableY + 17, { bold: true, align: "right" });
  let bottom = tableY + 17 + description.length * 5;
  if (invoice.billable_hours != null) {
    text(`${invoice.billable_hours} hours x ${amount(invoice.hourly_rate_paise, invoice.currency)}/hour`, 19, bottom, { size: 9, color: muted });
    bottom += 6;
  }
  pdf.line(15, bottom + 2, 195, bottom + 2);
  text("GST", 119, bottom + 11, { color: muted });
  text("Not applicable", 195, bottom + 11, { align: "right" });
  text(paid ? "TOTAL PAID" : "TOTAL DUE", 119, bottom + 22, { bold: true });
  text(total, 195, bottom + 22, { size: 16, bold: true, align: "right", color: red });
  if (paid) {
    text(`Paid on ${formatDate(invoice.paid_at)} via Razorpay`, 15, bottom + 34, { bold: true, color: [0, 110, 75] });
    if (invoice.razorpay_payment_id) text(`Payment reference: ${invoice.razorpay_payment_id}`, 15, bottom + 40, { size: 9, color: muted });
  }
  pdf.line(15, 268, 195, 268);
  text("Thank you for choosing Consultancy Services.", 15, 276, { color: muted });
  text(new URL("/consulting/account", siteOrigin).href, 195, 276, { color: muted, size: 9, align: "right" });
  return pdf;
}

export function downloadConsultingInvoice(agreement, invoice) {
  const number = invoice.razorpay_invoice_number || invoice.razorpay_invoice_id || invoice.id;
  buildConsultingInvoice(agreement, invoice).save(`Consultancy-Services-Invoice-${number.replace(/[^a-z0-9_-]/gi, "_")}.pdf`);
}
