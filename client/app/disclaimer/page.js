import LegalPage from "../../components/LegalPage";
import { business } from "../../lib/business.mjs";

export const metadata = {
  title: "Disclaimer | Consultancy Services",
  description: "Important information about the content, trademarks and advice on consultancyservices.in.",
  alternates: { canonical: "/disclaimer" },
};

const sections = [
  { heading: "Not affiliated with Microsoft", body: [
    `${business.name} is an independent business. Microsoft, Dynamics 365, Dataverse, Power Platform, Power Apps, Power Automate, Power Pages, Copilot Studio, SharePoint and Azure are trademarks of the Microsoft group of companies. They are used only to describe the subject of our content. We are not affiliated with, sponsored by or endorsed by Microsoft.`,
  ]},
  { heading: "Educational content", body: [
    "Our e-books, blog posts and sessions are written with Microsoft's documentation and recommended practices in mind and are reviewed for accuracy. Microsoft updates its products often, so features, licences, limits and names may change after publication. Always check current Microsoft documentation and test in a non-production environment before changing a live system.",
  ]},
  { heading: "No guarantee of results", body: [
    "We do not guarantee any job, interview result, certification pass or project outcome. Case studies and company names in our books are fictional examples.",
  ]},
  { heading: "External links", body: [
    "Links to other websites are provided for convenience. We are not responsible for their content or privacy practices.",
  ]},
];

export default function DisclaimerPage() {
  return <LegalPage title="Disclaimer" sections={sections} />;
}
