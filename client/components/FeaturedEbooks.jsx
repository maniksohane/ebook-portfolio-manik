"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getEbooks } from "../lib/api";
import EbookCard from "./EbookCard";

export default function FeaturedEbooks({ count = 3 }) {
  const [ebooks, setEbooks] = useState(null);

  useEffect(() => {
    let active = true;
    getEbooks().then((r) => { if (active) setEbooks(r.ebooks || []); }).catch(() => { if (active) setEbooks([]); });
    return () => { active = false; };
  }, []);

  return (
    <>
      {ebooks === null ? (
        <p role="status" className="mt-8 rounded-2xl border border-line bg-white p-10 text-center text-muted">Loading e-books...</p>
      ) : ebooks.length > 0 ? (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ebooks.slice(0, count).map((ebook) => <EbookCard key={ebook.id} ebook={ebook} />)}
        </div>
      ) : null}
      <Link href="/ebooks" className="mt-6 inline-flex items-center gap-2 font-semibold text-brand-500">See all {ebooks?.length || ""} e-books <ArrowUpRight size={17} aria-hidden="true" /></Link>
    </>
  );
}
