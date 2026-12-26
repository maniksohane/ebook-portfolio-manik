"use client";

import { usePathname } from "next/navigation";
import { business } from "../lib/business.mjs";

export default function WhatsAppButton() {
  const pathname = usePathname() || "";
  if (pathname.startsWith("/admin")) return null;
  const href = `${business.whatsappHref}?text=${encodeURIComponent(business.whatsappMessage)}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Consultancy Services on WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-bold text-white shadow-[0_10px_30px_rgba(0,0,0,0.22)] transition hover:-translate-y-0.5 hover:bg-[#1ebe5b] sm:bottom-6 sm:right-6"
    >
      <svg viewBox="0 0 32 32" width="22" height="22" aria-hidden="true" fill="currentColor">
        <path d="M16.04 3C9.4 3 4 8.36 4 14.97c0 2.3.65 4.53 1.9 6.47L4 29l7.77-1.86a12.1 12.1 0 0 0 4.27.78C22.68 27.92 28 22.56 28 15.95 28 9.36 22.68 3 16.04 3Zm0 21.85c-1.35 0-2.68-.27-3.92-.8l-.28-.12-4.6 1.1 1.13-4.39-.18-.29a9.86 9.86 0 0 1-1.6-5.38c0-5.46 4.48-9.9 9.45-9.9 5.48 0 9.95 4.44 9.95 9.88 0 5.46-4.47 9.9-9.95 9.9Zm5.45-7.41c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.76-1.66-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.48.71.31 1.27.49 1.7.63.71.23 1.36.2 1.88.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
      </svg>
      <span className="hidden sm:inline">Chat on WhatsApp</span>
    </a>
  );
}
