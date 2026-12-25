export const metadata = {
  title: "Client invoices | Consultancy Services",
  description: "Sign in to view, download and pay your consulting invoices.",
  robots: { index: false, follow: false },
  openGraph: { title: "Client invoices", siteName: "Consultancy Services", url: "/consulting/account" },
  twitter: { card: "summary", title: "Client invoices | Consultancy Services" },
};

export default function ConsultingAccountLayout({ children }) {
  return children;
}
