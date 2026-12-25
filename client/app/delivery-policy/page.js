import LegalPage from "../../components/LegalPage";
import { business } from "../../lib/business.mjs";

export const metadata = {
  title: "Delivery Policy | Consultancy Services",
  description: "How e-books and consulting services from Consultancy Services are delivered.",
  alternates: { canonical: "/delivery-policy" },
};

const sections = [
  { heading: "Nothing is shipped", body: [
    "All our products are digital. We do not ship any physical goods, so there are no shipping charges and no delivery address is needed.",
  ]},
  { heading: "E-books", body: [
    "As soon as your payment is confirmed, a secure download link is sent to the email address you entered at checkout, usually within a few minutes. Your purchases also stay available in your account on this website. Download links are time-limited for security; if one expires, sign in to your account or contact us for a fresh link.",
    "If the email has not arrived within 2 hours, check your spam or promotions folder, then contact us with your payment reference.",
  ]},
  { heading: "Consulting and training", body: [
    "Sessions are delivered online (video call) or as agreed with you, on the date and time confirmed by email. Project work is delivered as described in your quote or engagement letter.",
  ]},
  { heading: "Contact", body: [
    `Delivery problems: ${business.email}, ${business.phone}.`,
  ]},
];

export default function DeliveryPage() {
  return <LegalPage title="Delivery Policy" sections={sections} />;
}
