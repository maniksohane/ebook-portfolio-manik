"use client";

import { useState } from "react";
import { Check, Link2, Share2 } from "lucide-react";

export default function BlogShare({ url, title }) {
  const [copyStatus, setCopyStatus] = useState("");
  const encodedUrl = encodeURIComponent(url);
  const encodedMessage = encodeURIComponent(`${title}\n${url}`);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setCopyStatus("Link copied");
    } catch {
      setCopyStatus("Copy the article link below.");
    }
  }

  const buttonStyle = "inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-sm font-semibold text-white/85 transition hover:border-brand-400 hover:text-brand-300";

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={copyLink} className={buttonStyle}>
          {copyStatus === "Link copied" ? <Check size={16} aria-hidden="true" /> : <Link2 size={16} aria-hidden="true" />}
          {copyStatus === "Link copied" ? "Copied" : "Copy link"}
        </button>
        <a className={buttonStyle} href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`} target="_blank" rel="noopener noreferrer">
          <Share2 size={16} aria-hidden="true" /> LinkedIn
        </a>
        <a className={buttonStyle} href={`https://wa.me/?text=${encodedMessage}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
      </div>
      <p className="sr-only" aria-live="polite">{copyStatus}</p>
      {copyStatus === "Copy the article link below." && <input aria-label="Article link" readOnly value={url} onFocus={(event) => event.target.select()} className="mt-3 w-full rounded-lg border border-white/20 bg-black px-3 py-2 text-sm text-white" />}
    </div>
  );
}
