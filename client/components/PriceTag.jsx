"use client";

import { useEffect, useState } from "react";
import { formatLocalPrice, loadVisitorPrice } from "../lib/localPrice.mjs";

// Shows the price in the visitor's own currency, or in rupees in India.
export default function PriceTag({ ebook, size = "text-2xl" }) {
  const [visitor, setVisitor] = useState(null);
  useEffect(() => {
    let active = true;
    loadVisitorPrice().then((data) => { if (active) setVisitor(data); });
    return () => { active = false; };
  }, []);
  const localPrice = visitor && visitor.currency !== "INR" ? formatLocalPrice(ebook.price, visitor.currency, visitor.rate) : "";
  return localPrice ? (
    <div className="flex items-baseline gap-1.5">
      <p className={`${size} font-black tracking-tight text-ink`}>{localPrice}</p>
      {!localPrice.includes(visitor.currency) && <span className="text-xs font-medium text-muted">{visitor.currency}</span>}
    </div>
  ) : (
    <div className="flex items-baseline gap-1.5">
      <p className={`${size} font-black tracking-tight text-ink`}>₹{Number(ebook.price).toLocaleString("en-IN", { maximumFractionDigits: 2 })}</p>
      <span className="text-xs font-medium text-muted">INR</span>
    </div>
  );
}
