"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Check, Copy, ExternalLink, Share2, X } from "lucide-react";
import { siteOrigin } from "../lib/site.mjs";
import { buildEbookShare } from "../lib/ebookShare.mjs";

const SERVICES = [
  { key: "whatsapp", label: "WhatsApp", mark: "WA", color: "bg-emerald-500/15 text-emerald-700" },
  { key: "linkedin", label: "LinkedIn", mark: "in", color: "bg-sky-500/15 text-sky-700" },
  { key: "telegram", label: "Telegram", mark: "TG", color: "bg-cyan-500/15 text-cyan-700" },
  { key: "twitter", label: "X / Twitter", mark: "X", color: "bg-paper text-ink" },
  { key: "email", label: "Email", mark: "@", color: "bg-amber-500/15 text-amber-700" },
  { key: "outlook", label: "Outlook", mark: "O", color: "bg-sky-500/15 text-sky-700" },
  { key: "facebook", label: "Facebook", mark: "f", color: "bg-indigo-500/15 text-indigo-700" },
];

async function copyText(value) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(value);
    return;
  }

  const input = document.createElement("textarea");
  input.value = value;
  input.setAttribute("readonly", "");
  input.style.position = "fixed";
  input.style.opacity = "0";
  document.body.appendChild(input);
  input.select();
  document.execCommand("copy");
  input.remove();
}

export default function EbookShare({ ebook }) {
  const [open, setOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const closeButton = useRef(null);
  const share = useMemo(
    () => open && typeof window !== "undefined"
      ? buildEbookShare(ebook, siteOrigin)
      : null,
    [ebook, open],
  );

  useEffect(() => {
    if (!open) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  async function copyLink(message = "Link copied") {
    try {
      await copyText(share.url);
      setNotice(message);
    } catch {
      setNotice("Copy failed. Select and copy the link below.");
    }
  }

  async function nativeShare() {
    if (!navigator.share) {
      await copyLink("Link copied — share it in your preferred app");
      return;
    }
    try {
      await navigator.share({ title: share.title, text: share.text, url: share.url });
      setNotice("Shared successfully");
    } catch (error) {
      if (error?.name !== "AbortError") setNotice("Sharing was not available. Try copying the link.");
    }
  }

  async function shareToInstagram() {
    if (navigator.share) {
      await nativeShare();
      return;
    }
    const instagramWindow = window.open("https://www.instagram.com/", "_blank", "noopener,noreferrer");
    await copyLink("Link copied — paste it into your Instagram story or message");
    if (!instagramWindow) setNotice("Link copied — open Instagram and paste it into your story or message");
  }

  return (
    <>
      <button
        type="button"
        onClick={() => { setNotice(""); setOpen(true); }}
        className="inline-flex items-center gap-2 rounded-xl border border-line px-4 py-3 text-sm font-semibold text-ink transition hover:border-brand-400/50 hover:bg-brand-500/10 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
        aria-label={`Share ${ebook.title}`}
      >
        <Share2 size={16} aria-hidden="true" />
        Share
      </button>

      {open && share && createPortal(
        <div
          className="fixed inset-0 z-[100] flex items-end justify-center bg-black/75 p-0 backdrop-blur-sm sm:items-center sm:p-6"
          onMouseDown={(event) => { if (event.target === event.currentTarget) setOpen(false); }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby={`share-title-${ebook.id}`}
            className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-3xl border border-line bg-white p-5 shadow-2xl sm:rounded-3xl sm:p-7"
          >
            <div className="flex items-start justify-between gap-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-600">Share this ebook</p>
                <h2 id={`share-title-${ebook.id}`} className="mt-2 text-xl font-bold leading-snug text-ink">
                  {ebook.title}
                </h2>
              </div>
              <button
                ref={closeButton}
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-xl border border-line p-2 text-muted transition hover:bg-paper hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
                aria-label="Close sharing options"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <button
              type="button"
              onClick={nativeShare}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-brand-500 px-4 py-3 font-semibold text-white transition hover:bg-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-300"
            >
              <Share2 size={18} aria-hidden="true" />
              Share with an app
            </button>

            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {SERVICES.map((service) => (
                <a
                  key={service.key}
                  href={share.services[service.key]}
                  target={service.key === "email" ? undefined : "_blank"}
                  rel={service.key === "email" ? undefined : "noopener noreferrer"}
                  className="flex min-h-24 flex-col items-center justify-center gap-2 rounded-2xl border border-line bg-paper p-3 text-center text-xs font-semibold text-ink transition hover:border-brand-400/35 hover:bg-paper hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
                >
                  <span className={`flex h-9 w-9 items-center justify-center rounded-xl text-sm font-black ${service.color}`} aria-hidden="true">
                    {service.mark}
                  </span>
                  {service.label}
                </a>
              ))}
              <button
                type="button"
                onClick={shareToInstagram}
                className="flex min-h-24 flex-col items-center justify-center gap-2 rounded-2xl border border-line bg-paper p-3 text-center text-xs font-semibold text-ink transition hover:border-pink-400/35 hover:bg-paper hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-pink-500/15 text-sm font-black text-pink-700" aria-hidden="true">IG</span>
                Instagram
              </button>
            </div>

            <div className="mt-5 flex items-center gap-2 rounded-xl border border-line bg-paper p-2">
              <input
                readOnly
                value={share.url}
                aria-label="Ebook share link"
                onFocus={(event) => event.currentTarget.select()}
                className="min-w-0 flex-1 bg-transparent px-2 text-sm text-muted outline-none"
              />
              <button
                type="button"
                onClick={() => copyLink()}
                className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-white px-3 py-2 text-sm font-semibold text-black transition hover:bg-brand-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
              >
                {notice.startsWith("Link copied") ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                Copy
              </button>
            </div>

            {notice && <p role="status" className="mt-3 text-center text-sm text-brand-600">{notice}</p>}
            <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-xs leading-5 text-muted">
              <ExternalLink size={13} aria-hidden="true" />
              Instagram uses your device share sheet, or copies the link for pasting.
            </p>
          </section>
        </div>,
        document.body,
      )}
    </>
  );
}
