import "./globals.css";
import { siteOrigin } from "../lib/site.mjs";
import { Inter } from "next/font/google";
import WhatsAppButton from "../components/WhatsAppButton";
import { Analytics } from "@vercel/analytics/next";
import JsonLd from "../components/JsonLd";
import { organizationJsonLd } from "../lib/structuredData.mjs";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata = {
  metadataBase: new URL(siteOrigin),
  title: "Consultancy Services | Dynamics 365 & Power Platform E-Books",
  description:
    "Practical Microsoft Dynamics 365 CE, Dataverse and Power Platform e-books by Consultancy Services.",
  icons: {
    icon: [{ url: "/favicon-48.png", sizes: "48x48", type: "image/png" }, { url: "/brand-mark.png", sizes: "512x512", type: "image/png" }],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    siteName: "Consultancy Services",
    type: "website",
    images: [{ url: "/og-ebooks.png", width: 1200, height: 630, alt: "Consultancy Services: Dynamics 365 and Power Platform e-books from beginner to pro" }],
  },
  twitter: { card: "summary_large_image", images: ["/og-ebooks.png"] },
};

export const viewport = {
  themeColor: "#121011",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <JsonLd data={organizationJsonLd()} />
        {children}
        <WhatsAppButton />
        <Analytics />
      </body>
    </html>
  );
}
