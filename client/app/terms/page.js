import LegalPage from "../../components/LegalPage";
import { business } from "../../lib/business.mjs";

export const metadata = {
  title: "Terms and Conditions | Consultancy Services",
  description: "Terms for using consultancyservices.in, buying e-books and engaging Consultancy Services for consulting work.",
  alternates: { canonical: "/terms" },
};

const sections = [
  { heading: "Who we are", body: [
    `This website, consultancyservices.in, is owned and operated by ${business.name}, a ${business.nature.toLowerCase()} registered under the Madhya Pradesh Shops and Establishments Act (registration ${business.shopsRegistration}) and with the Ministry of MSME (${business.udyamRegistration}). Our registered address is ${business.addressLines.join(", ")}.`,
    "By using this website, creating an account, buying an e-book or booking our consulting services, you agree to these terms. If you do not agree, please do not use the website.",
  ]},
  { heading: "Our services", body: [[
    "Digital e-books and learning material on Microsoft Dynamics 365, Dataverse and Power Platform.",
    "Consultancy, project discussions, one-to-one sessions, learning guidance and job support, provided under a separate quote, invoice or engagement letter.",
    "Free articles and resources published on our blog.",
  ]]},
  { heading: "Job support and one-to-one sessions", body: [
    "Job support means guidance, explanation and review that help you do your own work and grow your skills. You stay responsible for the work you deliver to your employer or client. We do not attend interviews, assessments or meetings on your behalf, or pretend to be you.",
    "Do not share your employer's or client's passwords, personal data or confidential information with us unless you are allowed to. Where possible, use sample or masked data in sessions. We keep anything you share confidential and use it only to help you.",
  ]},
  { heading: "Accounts", body: [
    "You are responsible for keeping your login details safe and for all activity under your account. Give us accurate details when you buy, so that your download link and invoice reach you.",
  ]},
  { heading: "Prices and payment", body: [
    "Prices are shown in your local currency based on your location; the base price is set in Indian rupees. Prices include any applicable taxes and there are no hidden charges: the amount shown at checkout is the amount you pay. Payments are processed securely by Razorpay; we never see or store your card or bank details. Any bank or currency-conversion charges from your card issuer are yours.",
    "Consulting fees are as stated in the quote or monthly invoice for your engagement and are payable by the due date shown on it.",
  ]},
  { heading: "E-book licence", body: [
    "When you buy an e-book you get a personal, non-transferable, non-exclusive licence to download and read it on your own devices. You may not:",
    [
      "share, upload, resell, lend or distribute the file or its contents, in whole or part;",
      "remove copyright notices or claim the work as your own;",
      "use the content to train, build or sell other courses, books or AI datasets without our written permission.",
    ],
    "Short quotations with credit for review or teaching are fine. Breaking this licence ends it and may lead to legal action.",
  ]},
  { heading: "Intellectual property", body: [
    "All text, diagrams, covers, logos and code samples on this website and in our e-books belong to Consultancy Services or its licensors and are protected by copyright. Microsoft, Dynamics 365, Power Platform and related names are trademarks of the Microsoft group of companies; we are not affiliated with or endorsed by Microsoft.",
  ]},
  { heading: "Acceptable use", body: [
    "Do not misuse the website: no attempts to break security, scrape paid content, share download links, make fraudulent payments or post unlawful material.",
  ]},
  { heading: "Limitation of liability", body: [
    "Our content is educational guidance written with Microsoft's recommended practices in mind, but platforms change and every project is different. Test any change in a non-production environment first. To the extent the law allows, we are not liable for indirect or consequential losses, and our total liability for any purchase is limited to the amount you paid for it. Nothing in these terms limits liability that cannot be limited by law.",
  ]},
  { heading: "Refunds, delivery and privacy", body: [
    "Refunds are covered by our Refund and Cancellation Policy, delivery by our Delivery Policy, and personal data by our Privacy Policy. These form part of these terms.",
  ]},
  { heading: "Changes", body: [
    "We may update these terms from time to time. The date at the top shows the latest version, which applies from the time it is posted.",
  ]},
  { heading: "Governing law", body: [
    `These terms are governed by the laws of India. Courts at ${business.jurisdiction} have exclusive jurisdiction over any dispute. This does not take away any right you have as a consumer, including the right to file a complaint where you live under the Consumer Protection Act, 2019, or the mandatory consumer laws of your own country.`,
  ]},
  { heading: "Contact", body: [
    `Questions about these terms: ${business.email}, ${business.phone}.`,
  ]},
];

export default function TermsPage() {
  return <LegalPage title="Terms and Conditions" sections={sections} />;
}
