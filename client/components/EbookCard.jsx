"use client";

import { useEffect, useState } from "react";
import { BookOpen, FileText } from "lucide-react";
import RazorpayCheckout from "./RazorpayCheckout";
import EbookShare from "./EbookShare";
import { ebookAnchor } from "../lib/ebookShare.mjs";
import { formatLocalPrice, loadVisitorPrice } from "../lib/localPrice.mjs";

const DESCRIPTION_PREVIEW_LENGTH = 190;

function descriptionPreview(description) {
  if (description.length <= DESCRIPTION_PREVIEW_LENGTH) return description;

  const preview = description.slice(0, DESCRIPTION_PREVIEW_LENGTH);
  const lastSpace = preview.lastIndexOf(" ");
  const safeEnd = lastSpace > 130 ? lastSpace : DESCRIPTION_PREVIEW_LENGTH;

  return `${preview.slice(0, safeEnd).trimEnd()}...`;
}

export default function EbookCard({ ebook }) {
  const [visitor, setVisitor] = useState(null);
  useEffect(() => {
    let active = true;
    loadVisitorPrice().then((data) => { if (active) setVisitor(data); });
    return () => { active = false; };
  }, []);
  const localPrice = visitor && visitor.currency !== "INR" ? formatLocalPrice(ebook.price, visitor.currency, visitor.rate) : "";

  const [failedCover, setFailedCover] = useState(null);
  const [descriptionExpanded, setDescriptionExpanded] = useState(false);
  const showCover = ebook.coverImage && failedCover !== ebook.coverImage;
  const description = ebook.description?.trim() || "";
  const hasLongDescription = description.length > DESCRIPTION_PREVIEW_LENGTH;
  const descriptionId = `ebook-description-${ebook.id}`;

  return (
    <article id={ebookAnchor(ebook)} className="group flex h-full min-w-0 scroll-mt-24 flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-sm transition-shadow duration-300 hover:shadow-[0_14px_35px_rgba(23,23,23,0.09)] target:ring-2 target:ring-brand-500">
      <div className="relative flex aspect-[4/3] w-full shrink-0 items-center justify-center overflow-hidden border-b border-line bg-[#ede9e7] p-6 sm:p-8">
        <div aria-hidden="true" className="absolute -right-12 -top-12 h-36 w-36 rounded-full border-[26px] border-white/50" />
        {showCover ? (
          <img
            src={ebook.coverImage}
            alt={`${ebook.title} — ebook cover`}
            loading="lazy"
            decoding="async"
            onError={() => setFailedCover(ebook.coverImage)}
            className="relative z-10 h-full max-w-[76%] object-contain drop-shadow-[6px_10px_10px_rgba(23,23,23,0.25)] transition duration-300 group-hover:scale-[1.035]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-5 text-muted">
            <BookOpen size={40} aria-hidden="true" />
            <p className="text-sm">Cover unavailable</p>
          </div>
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col p-5 text-left sm:p-6">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-muted">
          <span className="rounded-md bg-brand-100 px-2.5 py-1 font-bold text-brand-600">{ebook.category || "E-book"}</span>
          {ebook.pages > 0 && <span className="inline-flex items-center gap-1"><FileText size={13} aria-hidden="true" />{ebook.pages} pages</span>}
        </div>
        <h3 className="break-words text-xl font-bold leading-snug tracking-tight text-ink">
          {ebook.title}
        </h3>

        {description && (
          <div className="mt-3">
            <p
              id={descriptionId}
              className="break-words text-sm leading-6 text-muted"
            >
              {descriptionExpanded ? description : descriptionPreview(description)}
            </p>

            {hasLongDescription && (
              <button
                type="button"
                aria-expanded={descriptionExpanded}
                aria-controls={descriptionId}
                onClick={() => setDescriptionExpanded((current) => !current)}
                className="mt-2 rounded-md text-sm font-semibold text-brand-500 transition hover:text-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
              >
                {descriptionExpanded ? "Show less" : "... Read more"}
              </button>
            )}
          </div>
        )}

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
          <div>
            {localPrice ? (
              <div className="flex items-baseline gap-1.5">
                <p className="text-2xl font-black tracking-tight text-ink">{localPrice}</p>
                {!localPrice.includes(visitor.currency) && (
                  <span className="text-xs font-medium text-muted">{visitor.currency}</span>
                )}
              </div>
            ) : (
              <div className="flex items-baseline gap-1.5">
                <p className="text-2xl font-black tracking-tight text-ink">
                  ₹{Number(ebook.price).toLocaleString("en-IN", { maximumFractionDigits: 2 })}
                </p>
                <span className="text-xs font-medium text-muted">INR</span>
              </div>
            )}
          </div>
          <div className="flex flex-wrap justify-end gap-2">
            <EbookShare ebook={ebook} />
            <RazorpayCheckout ebook={ebook} />
          </div>
        </div>
      </div>
    </article>
  );
}
