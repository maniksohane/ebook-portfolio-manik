import Navbar from "../../components/Navbar";
import EbookRoadmap from "../../components/EbookRoadmap";
import EbookShowcase from "../../components/EbookShowcase";

const title = "Dynamics 365 & Power Platform E-Books | Consultancy Services";
const description =
  "Beginner-to-pro e-books on Dynamics 365 Sales, Customer Service, Field Service, Customer Insights, Power Apps, plug-ins, Power Pages, Copilot Studio and SharePoint, plus a 370-question interview bank. By Manikya Sohane.";

export const metadata = {
  title,
  description,
  alternates: { canonical: "/ebooks" },
  openGraph: {
    title,
    description,
    url: "/ebooks",
    siteName: "Consultancy Services",
    type: "website",
    images: [{ url: "/og-ebooks.png", width: 1200, height: 630, alt: "Eleven Dynamics 365 and Power Platform e-book covers" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og-ebooks.png"] },
};

export default function Page() {
  return (
    <main className="min-h-screen bg-paper text-ink">
      <Navbar />
      <EbookShowcase showAll />
      <EbookRoadmap />
      <footer className="border-t border-line px-5 py-8 text-center text-sm text-muted sm:px-6">
        © {new Date().getFullYear()} Consultancy Services. All rights reserved.
      </footer>
    </main>
  );
}
