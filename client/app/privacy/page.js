import LegalPage from "../../components/LegalPage";
import { business } from "../../lib/business.mjs";

export const metadata = {
  title: "Privacy Policy | Consultancy Services",
  description: "How Consultancy Services collects, uses and protects your personal data.",
  alternates: { canonical: "/privacy" },
};

const sections = [
  { heading: "Who is responsible for your data", body: [
    `${business.name}, ${business.addressLines.join(", ")}, decides how your personal data is used on consultancyservices.in. This policy follows India's Digital Personal Data Protection Act, 2023 and the Information Technology Act, 2000.`,
  ]},
  { heading: "What we collect", body: [[
    "Details you give us: name, email address, phone number and, for consulting clients, billing and company details. This includes what you write in our \"Book a call\" form or send us by email or WhatsApp.",
    "Order details: what you bought, the amount, currency and payment status. Card, UPI and bank details are collected by Razorpay, not by us.",
    "Account data: your login email and download history.",
    "Technical data: your approximate country (to show prices in your currency), browser type and basic usage logs needed to run and secure the site.",
    "Visit statistics: we use Vercel Web Analytics, which counts page views and countries in aggregate without cookies and without identifying you.",
  ]]},
  { heading: "Why we use it", body: [[
    "To process your payment and email your download link and invoice.",
    "To give you access to your purchases and your consulting account.",
    "To answer your questions and provide support.",
    "To meet legal, tax and accounting duties and to prevent fraud.",
    "To send product updates only if you have agreed; you can opt out at any time.",
    "We do not use your data for automated decisions about you, and we do not sell or rent it.",
  ]], },
  { heading: "Who we share it with", body: [
    "We never sell your data. We share it only with service providers who help us run the business, under their own privacy and security terms:",
    [
      "Razorpay (payments)",
      "Supabase (accounts, database and secure file storage)",
      "Vercel (website hosting)",
      "Google (email delivery)",
      "WhatsApp, run by Meta (only if you choose to message us there)",
    ],
    "Some of these providers store or process data outside India, including in the United States and the European Union. We use providers that protect data with encryption and contractual safeguards, and we do not transfer data to any country the Government of India has restricted.",
    "We may also disclose data when the law or a government authority requires it.",
  ]},
  { heading: "How long we keep it", body: [
    "We keep order and invoice records for as long as tax and accounting law requires (usually 8 years). Account data is kept while your account is active and deleted or anonymised within a reasonable time after you ask us to close it.",
  ]},
  { heading: "Your rights", body: [
    "You can ask us to access, correct, update or erase your personal data, withdraw consent you have given, or nominate someone to act for you. Email us and we will respond within 30 days. If you are not satisfied, you may complain to the Data Protection Board of India.",
  ]},
  { heading: "Visitors outside India", body: [
    "If you are in the European Union, the United Kingdom or another country with its own data protection law, you have the rights that law gives you, such as access, correction, erasure, objection and data portability. We use your data to perform our contract with you (orders, downloads, consulting), to meet legal duties (tax records), for our legitimate interest in running and securing the site, and with your consent where we ask for it. You may also complain to your local data protection authority.",
  ]},
  { heading: "Security", body: [
    "We use encrypted connections (HTTPS), private storage for paid files, time-limited download links and access controls. No system is perfectly secure, but we take reasonable steps to protect your data.",
  ]},
  { heading: "Cookies", body: [
    "We use only the cookies and local storage needed to keep you signed in and to run checkout. Our visit statistics do not use cookies. We do not use advertising or tracking cookies, so we do not show a cookie banner.",
  ]},
  { heading: "Children", body: [
    "Our services are meant for adults. We do not knowingly collect data from anyone under 18.",
  ]},
  { heading: "Grievance Officer", body: [
    `${business.grievanceOfficer}, Grievance Officer, ${business.name}, ${business.addressLines.join(", ")}. Email: ${business.email}. Phone: ${business.phone}. We acknowledge complaints within 48 hours and aim to resolve them within one month.`,
  ]},
];

export default function PrivacyPage() {
  return <LegalPage title="Privacy Policy" sections={sections} />;
}
