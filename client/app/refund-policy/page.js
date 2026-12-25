import LegalPage from "../../components/LegalPage";
import { business } from "../../lib/business.mjs";

export const metadata = {
  title: "Refund and Cancellation Policy | Consultancy Services",
  description: "When e-book purchases and consulting bookings with Consultancy Services can be cancelled or refunded.",
  alternates: { canonical: "/refund-policy" },
};

const sections = [
  { heading: "E-books (digital downloads)", body: [
    "E-books are delivered instantly as digital files, so purchases cannot be cancelled or returned once the download link has been sent. We will give a full refund or a replacement if:",
    [
      "you were charged but did not receive a working download link and we cannot fix it within 3 working days;",
      "you were charged twice for the same order;",
      "the file you received is damaged or is not the book you paid for.",
    ],
    "Please write to us within 7 days of purchase with your order email and payment reference.",
  ]},
  { heading: "Consulting and training", body: [[
    "Sessions cancelled or rescheduled at least 24 hours before the start time get a full refund or a free reschedule.",
    "Sessions cancelled with less than 24 hours' notice, or missed, are not refundable.",
    "For monthly or project engagements, fees for work already delivered are payable; any prepaid amount for work not yet started is refunded on cancellation, unless your engagement letter says otherwise.",
    "If we have to cancel a session, you get a full refund or a new time of your choice.",
  ]]},
  { heading: "How refunds are paid", body: [
    "Approved refunds go back to the original payment method through Razorpay within 5 to 7 working days of approval. The time your bank takes to show the credit may vary. Foreign-currency refunds are made in the currency you paid; exchange-rate differences charged by your bank are outside our control.",
  ]},
  { heading: "How to ask", body: [
    `Email ${business.email} or call ${business.phone} with your name, order email and payment reference. We reply within 48 hours.`,
  ]},
];

export default function RefundPage() {
  return <LegalPage title="Refund and Cancellation Policy" sections={sections} />;
}
