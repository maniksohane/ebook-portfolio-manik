"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, BookOpen, Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";

const navigation = [
  { label: "Consulting", href: "/consulting" },
  { label: "Blogs", href: "/blog" },
  { label: "About Us", href: "/about" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const isActive = (href) => pathname === href || pathname.startsWith(href + "/");

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  return (
    <nav className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div className="mx-auto max-w-7xl rounded-2xl border border-white/60 bg-white/80 shadow-[0_10px_35px_-12px_rgba(18,16,17,0.25)] ring-1 ring-ink/5 backdrop-blur-xl backdrop-saturate-150">
      <div className="flex items-center justify-between gap-3 px-3 py-2.5 sm:px-5 md:py-3">
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="flex min-w-0 items-center gap-2 whitespace-nowrap text-sm font-black tracking-tight text-ink sm:gap-3 sm:text-base"
        >
          <span
            aria-hidden="true"
            className="brand-logo h-8 w-8 shrink-0 sm:h-9 sm:w-9"
          />

          <span>Consultancy <span className="text-brand-500">Services</span></span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition hover:bg-ink/5 hover:text-ink ${
                isActive(item.href) ? "bg-brand-500/10 text-brand-600" : "text-muted"
              }`}
            >
              {item.label}
            </Link>
          ))}

          <Link
            href="/ebooks"
            aria-current={pathname === "/ebooks" ? "page" : undefined}
            className="ml-3 flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_-8px_rgba(18,16,17,0.6)] transition hover:bg-brand-500"
          >
            E-Books
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <div className="flex shrink-0 items-center gap-2 md:hidden">
          <Link
            href="/ebooks"
            onClick={() => setMenuOpen(false)}
            aria-current={pathname === "/ebooks" ? "page" : undefined}
            className={`flex h-10 items-center gap-2 rounded-full border px-3 text-xs font-bold transition active:scale-[0.98] min-[400px]:px-4 ${
              pathname === "/ebooks"
                ? "border-brand-500 bg-brand-500 text-white"
                : "border-ink bg-ink text-white"
            }`}
            aria-label="Browse E-Books"
          >
            <BookOpen size={16} aria-hidden="true" />
            <span className="hidden min-[400px]:inline">E-Books</span>
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-ink transition hover:border-brand-500/40"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-navigation"
        className={`overflow-hidden border-t transition-[max-height,opacity] duration-300 md:hidden ${
          menuOpen
            ? "max-h-[420px] border-line opacity-100"
            : "max-h-0 border-transparent opacity-0"
        }`}
      >
        <div className="px-4 py-2 sm:px-5">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              aria-current={isActive(item.href) ? "page" : undefined}
              className="group flex min-h-12 items-center justify-between border-b border-line py-3 text-sm font-semibold text-ink transition last:border-b-0 hover:text-brand-500"
            >
              <span>{item.label}</span>
              <ArrowUpRight size={15} className="text-brand-500" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </div>
      </div>
    </nav>
  );
}
