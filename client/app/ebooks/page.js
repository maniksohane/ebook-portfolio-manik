import Navbar from "../../components/Navbar";
import EbookRoadmap from "../../components/EbookRoadmap";
import EbookShowcase from "../../components/EbookShowcase";

export const metadata = {
  alternates: { canonical: "/ebooks" },
  title: "E-Books | Ebooks by Manik!",
  description:
    "Practical Microsoft Dynamics 365 CE, Dataverse and Power Platform e-books by Manikya Sohane.",
};

export default function Page() {
  return (
    <main className="min-h-screen bg-paper text-ink">
      <Navbar />
      <EbookShowcase showAll />
      <EbookRoadmap />
      <footer className="border-t border-line px-5 py-8 text-center text-sm text-muted sm:px-6">
        © {new Date().getFullYear()} Ebooks by Manik! All rights reserved.
      </footer>
    </main>
  );
}
