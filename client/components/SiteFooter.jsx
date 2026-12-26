import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { business, legalLinks, socialLinks } from "../lib/business.mjs";

const exploreLinks = [
  { label: "Home", href: "/" },
  { label: "E-Books", href: "/ebooks" },
  { label: "Consulting", href: "/consulting" },
  { label: "Book a call", href: "/consulting#book-a-call" },
  { label: "Blogs", href: "/blog" },
];

function SocialIcon({ name }) {
  if (name === "Instagram") {
    return (
      <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
      </svg>
    );
  }
  if (name === "Facebook") {
    return (
      <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" fill="currentColor">
        <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3Z" />
      </svg>
    );
  }
  return null;
}

export default function SiteFooter() {
  return (
    <footer className="relative isolate overflow-hidden bg-[#121011] px-5 pb-24 pt-14 text-sm text-white/65 sm:px-6 sm:pb-10">
      <div aria-hidden="true" className="absolute -top-40 right-[-10%] -z-10 h-80 w-[36rem] rounded-full bg-brand-500/20 blur-3xl" />
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 border-b border-white/10 pb-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-3xl font-black tracking-[-0.04em] text-white sm:text-4xl">Let&apos;s build something that works.</p>
            <p className="mt-3 max-w-xl text-base leading-7 text-white/60">Dynamics 365 and Power Platform consulting, job support and e-books, from Indore to clients worldwide.</p>
          </div>
          <Link href="/consulting#book-a-call" className="inline-flex w-fit items-center gap-2 rounded-full bg-brand-500 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-brand-600">
            Book a call <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 pt-10 lg:grid-cols-[1.4fr_.8fr_1.2fr]">
          <div className="col-span-2 space-y-3 lg:col-span-1">
            <p className="flex items-center gap-3 text-base font-black text-white">
              <span aria-hidden="true" className="flex h-10 w-10 items-center justify-center rounded-xl bg-white p-1.5"><span className="brand-logo block h-full w-full" /></span>
              {business.name}
            </p>
            <p className="flex items-start gap-2"><MapPin size={16} className="mt-0.5 shrink-0 text-brand-400" aria-hidden="true" />{business.addressLines.join(", ")}</p>
            <p className="flex items-center gap-2"><Mail size={16} className="shrink-0 text-brand-400" aria-hidden="true" /><a href={`mailto:${business.email}`} className="hover:text-white">{business.email}</a></p>
            <p className="flex items-center gap-2"><Phone size={16} className="shrink-0 text-brand-400" aria-hidden="true" /><a href={business.phoneHref} className="hover:text-white">{business.phone}</a></p>
            {socialLinks.length > 0 && (
              <ul aria-label="Follow us" className="flex flex-wrap gap-2 pt-1">
                {socialLinks.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} target="_blank" rel="noopener noreferrer me" aria-label={`${business.name} on ${link.label}`} className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3.5 py-2 text-xs font-semibold text-white/80 transition hover:border-white/40 hover:text-white">
                      <SocialIcon name={link.label} />{link.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
            <p className="text-xs text-white/45">MSME (Udyam) registered · {business.udyamRegistration}</p>
          </div>
          <nav aria-label="Explore">
            <p className="text-xs font-bold uppercase tracking-[0.17em] text-white/40">Explore</p>
            <ul className="mt-4 space-y-2.5">
              {exploreLinks.map((link) => (
                <li key={link.href}><Link href={link.href} className="transition hover:text-white">{link.label}</Link></li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Company and legal">
            <p className="text-xs font-bold uppercase tracking-[0.17em] text-white/40">Company and legal</p>
            <ul className="mt-4 grid grid-cols-1 gap-x-8 gap-y-2.5 sm:grid-cols-2">
              {legalLinks.map((link) => (
                <li key={link.href}><Link href={link.href} className="transition hover:text-white">{link.label}</Link></li>
              ))}
            </ul>
          </nav>
        </div>

        <p className="mt-10 border-t border-white/10 pt-6 text-xs leading-5 text-white/40">
          © {new Date().getFullYear()} {business.name}. All rights reserved. Microsoft, Dynamics 365 and Power Platform are trademarks of the Microsoft group of companies; this site is not affiliated with or endorsed by Microsoft.
        </p>
      </div>
    </footer>
  );
}
