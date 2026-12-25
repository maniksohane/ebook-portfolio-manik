import Link from "next/link";
import { business, legalLinks } from "../lib/business.mjs";

export default function SiteFooter() {
  return (
    <footer className="border-t border-line bg-white px-5 py-10 text-sm text-muted sm:px-6">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-md space-y-1">
          <p className="font-bold text-ink">{business.name}</p>
          <p>{business.addressLines.join(", ")}</p>
          <p>
            <a href={`mailto:${business.email}`} className="hover:text-brand-500">{business.email}</a>
            {" · "}
            <a href={business.phoneHref} className="hover:text-brand-500">{business.phone}</a>
          </p>
          <p className="text-xs">MSME (Udyam) registered · {business.udyamRegistration}</p>
        </div>
        <nav aria-label="Company and legal" className="grid grid-cols-2 gap-x-8 gap-y-2 sm:grid-cols-3">
          {legalLinks.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-brand-500">
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
      <p className="mx-auto mt-8 max-w-7xl border-t border-line pt-6 text-xs">
        © {new Date().getFullYear()} {business.name}. All rights reserved. Microsoft, Dynamics 365 and Power Platform are trademarks of the Microsoft group of companies; this site is not affiliated with or endorsed by Microsoft.
      </p>
    </footer>
  );
}
