"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getEbooks } from "../lib/api";
import { bookPath } from "../lib/bookPages.mjs";

// An endless, slowly moving row of every e-book cover. Each cover links to the
// book's own page. The second copy exists only to make the loop seamless, so
// it is hidden from screen readers and keyboard focus.
export default function CoverMarquee() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    let active = true;
    getEbooks()
      .then((r) => { if (active) setBooks((r.ebooks || []).filter((b) => b.coverImage)); })
      .catch(() => {});
    return () => { active = false; };
  }, []);

  if (books.length === 0) return <div className="h-[13.5rem] sm:h-[16.5rem]" aria-hidden="true" />;

  const row = (copy) =>
    books.map((book) => {
      const href = bookPath(book) || "/ebooks";
      return (
        <Link
          key={`${copy}-${book.id}`}
          href={href}
          aria-hidden={copy === 1 ? "true" : undefined}
          tabIndex={copy === 1 ? -1 : undefined}
          className="group relative block w-36 shrink-0 sm:w-44"
        >
          <img
            src={book.coverImage}
            alt={copy === 1 ? "" : `${book.title} cover`}
            loading="lazy"
            decoding="async"
            className="aspect-[3/4] w-full rounded-md border border-white/15 bg-[#1d1a1b] object-cover shadow-[0_18px_40px_-12px_rgba(0,0,0,0.7)] transition duration-500 group-hover:-translate-y-2 group-hover:rotate-[-1.5deg]"
          />
        </Link>
      );
    });

  return (
    <div className="marquee overflow-hidden py-4" aria-label="All e-book covers">
      <div className="marquee-track flex w-max">
        <div className="flex gap-5 pr-5 sm:gap-7 sm:pr-7">{row(0)}</div>
        <div className="flex gap-5 pr-5 sm:gap-7 sm:pr-7">{row(1)}</div>
      </div>
    </div>
  );
}
