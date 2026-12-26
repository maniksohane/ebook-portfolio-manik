"use client";

import PriceTag from "./PriceTag";
import RazorpayCheckout from "./RazorpayCheckout";
import EbookShare from "./EbookShare";

export default function BookBuyBox({ ebook }) {
  return (
    <div className="mt-5 rounded-2xl border border-line bg-white p-5 shadow-sm sm:p-6">
      <PriceTag ebook={ebook} size="text-3xl" />
      <p className="mt-1 text-sm text-muted">PDF e-book · instant download link by email after payment</p>
      <div className="mt-5 flex flex-wrap items-center gap-2">
        <RazorpayCheckout ebook={ebook} />
        <EbookShare ebook={ebook} />
      </div>
    </div>
  );
}
