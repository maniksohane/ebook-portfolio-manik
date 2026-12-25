import "./globals.css";
import { siteOrigin } from "../lib/site.mjs";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata = {
  metadataBase: new URL(siteOrigin),
  title: "Ebooks by Manik! | Technical E-Books",
  description:
    "Practical Microsoft Dynamics 365 CE, Dataverse and Power Platform e-books by Manikya Sohane.",
  icons: {
    icon: "/ebooks-by-manik-logo.png",
    apple: "/ebooks-by-manik-logo.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
