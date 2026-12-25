import LegalPage from "../../components/LegalPage";
import { business } from "../../lib/business.mjs";

export const metadata = {
  title: "Privacy Policy | Consultancy Services",
  description: "How Consultancy Services collects, uses and protects your personal data.",
  alternates: { canonical: "/privacy" },
};

const sections = [
  { heading: "Who is responsible for your data", body: [
    `${business.name} (proprietor: ${business.proprietor}), ${business.addressLines.join(", ")}, decides how your personal data is used on consultancyservices.in. This policy follows India's Digital Personal Data Protection Act, 2023 and the Information Technology Act, 2000.`,
  ]},
  { heading: "What we collect", body: [[
    "Details you give us: name, email address, phone number and, for consulting clients, billing and company details.",
    "Order details: what you bought, the amount, currency and payment status. Card, UPI and bank details are collected by Razorpay, not by us.",
    "Account data: your login email and download history.",
    "Technical data: your approximate country (to show prices in your currency), browser type and basic usage logs needed to run and secure the site.",
  ]]},
  { heading: "Why we use it", body: [[
    "To process your payment and email your download link and invoice.",
    "To give you access to your purchases and your consulting account.",
    "To answer your questions and provide support.",
    "To meet legal, tax and accounting duties and to prevent fraud.",
    "To send product updates only if you have agreed; you can opt out at any time.",
  ]], },
  { heading: "Who we share it with", body: [
    "We never sell your data. We share it only with service providers who help us run the business, under their own privacy and security terms:",
    [
      "Razorpay (payments)",
      "Supabase (accounts, database and secure file storage)",
      "Vercel (website hosting)",
      "Google (email delivery)",
    ],
    "We may also disclose data when the law or a government authority requires it.",
  ]},
  { heading: "How long we keep it", body: [
    "We keep order and invoice records for as long as tax and accounting law requires (usually 8 years). Account data is kept while your account is active and deleted or anonymised within a reasonable time after you ask us to close it.",
  ]},
  { heading: "Your rights", body: [
    "You can ask us to access, correct, update or erase your personal data, withdraw consent you have given, or nominate someone to act for you. Email us and we will respond within 30 days. If you are not satisfied, you may complain to the Data Protection Board of India.",
  ]},
  { heading: "Security", body: [
    "We use encrypted connections (HTTPS), private storage for paid files, time-limited download links and access controls. No system is perfectly secure, but we take reasonable steps to protect your data.",
  ]},
  { heading: "Cookies", body: [
    "We use only the cookies and local storage needed to keep you signed in and to run checkout. We do not use advertising cookies.",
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
