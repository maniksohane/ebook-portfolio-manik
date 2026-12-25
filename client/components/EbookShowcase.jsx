"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, BookOpen, CircleCheck, Download, ShieldCheck } from "lucide-react";
import { getEbooks } from "../lib/api";
import { ebookAnchor } from "../lib/ebookShare.mjs";
import EbookCard from "./EbookCard";

export default function EbookShowcase({ showAll = false }) {
  const [ebooks, setEbooks] = useState([]);
  const [status, setStatus] = useState("loading");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);
    setStatus("loading");
    getEbooks({ signal: controller.signal })
      .then((response) => {
        if (!active) return;
        setEbooks(response.ebooks);
        setStatus("ready");
      })
      .catch(() => { if (active) setStatus("error"); })
      .finally(() => clearTimeout(timer));
    return () => { active = false; clearTimeout(timer); controller.abort(); };
  }, [attempt]);

  useEffect(() => {
    if (status !== "ready" || !window.location.hash) return;
    const target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
    target?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [status, ebooks]);

  const heroBooks = ebooks.filter((ebook) => ebook.coverImage).slice(0, 3);
  const coverPositions = [
    "z-30 left-1/2 top-[17%] w-[43%] -translate-x-1/2 rotate-[-3deg]",
    "z-10 left-[9%] top-[23%] w-[36%] -rotate-[13deg]",
    "z-20 right-[7%] top-[24%] w-[36%] rotate-[13deg]",
  ];

  return (
    <>
      <section className="mx-auto max-w-7xl px-5 pb-9 pt-28 sm:px-6 sm:pt-32 lg:pt-36">
        <div className="grid items-center gap-9 lg:grid-cols-[1.04fr_1fr] lg:gap-14">
          <div className="py-2 sm:py-8">
            <p className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.17em] text-brand-500">
              <span className="h-2 w-2 rounded-full bg-brand-500" aria-hidden="true" />
              Microsoft Dynamics 365 &amp; Power Platform
            </p>
            <h1 className="mt-6 text-5xl font-black leading-[1.02] tracking-[-0.055em] sm:text-6xl xl:text-[4.6rem]">
              Build your<br />
              <span className="text-brand-500">Dynamics 365</span><br />
              expertise.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-muted sm:text-xl">
              Practical e-books for every stage of your Dynamics 365, Dataverse and Power Platform journey, from fundamentals to solution architecture.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#library" className="inline-flex items-center gap-3 rounded-lg bg-brand-500 px-6 py-3.5 text-sm font-bold text-white shadow-[0_10px_25px_rgba(223,21,52,0.20)] transition hover:bg-brand-600">
                Explore e-books <ArrowDown size={17} aria-hidden="true" />
              </a>
              <a href="#roadmap-heading" className="inline-flex items-center gap-2 rounded-lg border border-line bg-white px-5 py-3.5 text-sm font-bold text-ink transition hover:border-brand-500/50 hover:text-brand-500">
                Learning roadmap <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="cover-stage relative isolate aspect-[6/5] overflow-hidden rounded-[1.75rem] sm:aspect-[5/4] lg:aspect-[6/5]">
            <div aria-hidden="true" className="absolute -right-16 -top-24 h-80 w-80 rounded-full border-[48px] border-brand-500/15" />
            <div aria-hidden="true" className="absolute bottom-[11%] left-[12%] h-6 w-[76%] rounded-full bg-black/65 blur-2xl" />
            {heroBooks.length > 0 ? heroBooks.map((ebook, index) => (
              <a key={ebook.id} href={`#${ebookAnchor(ebook)}`} aria-label={`View ${ebook.title}`} className={`absolute aspect-[3/4] overflow-hidden rounded-sm border border-white/20 bg-[#252525] shadow-[7px_18px_45px_rgba(0,0,0,.5)] transition-transform duration-500 hover:scale-[1.04] focus-visible:ring-2 focus-visible:ring-brand-300 ${coverPositions[index]}`}>
                <img src={ebook.coverImage} alt={ebook.title + " cover"} className="h-full w-full object-contain" />
              </a>
            )) : (
              <div className="absolute inset-0 z-10 flex items-center justify-center">
                <BookOpen size={100} strokeWidth={0.85} className="text-white/35" aria-hidden="true" />
              </div>
            )}
            <div className="absolute inset-x-6 bottom-5 z-40 flex items-center justify-between text-white/80 sm:inset-x-8 sm:bottom-6">
              <p className="text-xs font-semibold">The e-book collection</p>
              {status === "ready" && <span className="text-xs text-white/65">{ebooks.length} titles</span>}
            </div>
          </div>
        </div>
        <div className="mt-9 grid grid-cols-1 gap-3 rounded-2xl border border-line bg-white px-5 py-5 text-sm font-medium text-muted sm:grid-cols-3 sm:gap-6 sm:px-7">
          <span className="flex items-center gap-3"><CircleCheck size={18} className="text-brand-500" aria-hidden="true" /> Practical, structured learning</span>
          <span className="flex items-center gap-3 sm:justify-center"><Download size={18} className="text-brand-500" aria-hidden="true" /> Digital e-books</span>
          <span className="flex items-center gap-3 sm:justify-end"><ShieldCheck size={18} className="text-brand-500" aria-hidden="true" /> Secure payment via Razorpay</span>
        </div>
      </section>

      <section id="library" className="mx-auto max-w-7xl px-5 pb-16 pt-10 sm:px-6 sm:pb-20 sm:pt-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.17em] text-brand-500">The library</p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.04em] sm:text-5xl">Find your next chapter.</h2>
            <p className="mt-3 text-base leading-7 text-muted">Choose a guide tailored to the skills you want to develop.</p>
          </div>
          {status === "ready" && <span className="rounded-md border border-line bg-white px-4 py-2 text-sm font-semibold text-muted">{ebooks.length} e-books</span>}
        </div>

        {status === "loading" ? (
          <p role="status" className="mt-8 rounded-2xl border border-line bg-white p-10 text-center text-muted">Loading e-books...</p>
        ) : status === "error" ? (
          <div role="alert" className="mt-8 rounded-2xl border border-line bg-white p-10 text-center">
            <p className="font-semibold text-ink">We couldn't load the e-books right now.</p>
            <p className="mt-2 text-sm text-muted">Please check your connection and try again.</p>
            <button type="button" onClick={() => setAttempt((value) => value + 1)} className="mt-5 rounded-lg bg-ink px-5 py-3 text-sm font-semibold text-white">Try again</button>
          </div>
        ) : ebooks.length > 0 ? (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
            {(showAll ? ebooks : ebooks.slice(0, 3)).map((ebook) => (
              <EbookCard key={ebook.id} ebook={ebook} />
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-dashed border-line bg-white px-6 py-16 text-center">
            <BookOpen size={28} className="mx-auto text-muted" aria-hidden="true" />
            <p className="mt-5 text-lg font-bold">New technical publications are coming soon.</p>
          </div>
        )}
        {!showAll && <Link href="/ebooks" className="mt-6 inline-flex items-center gap-2 font-semibold text-brand-500">View all e-books <ArrowUpRight size={17} aria-hidden="true" /></Link>}

        <div className="mt-12 grid gap-5 rounded-2xl border border-line bg-white p-6 sm:p-8 md:grid-cols-[1fr_auto] md:items-center">
          <div className="flex items-start gap-4 sm:gap-6">
            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full bg-paper sm:h-20 sm:w-20">
              <img src="/manikya-sohane-author.png" alt="Manikya Sohane" className="h-full w-full object-cover object-top" loading="lazy" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-brand-500">A note from Manik</p>
              <p className="mt-2 max-w-3xl text-base leading-7 text-muted sm:text-lg">I wrote the guides I wish I had when I started. Each one turns concepts and real project experience into a practical, connected learning path.</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-3 md:flex-col md:items-end">
            <Link href="/about" className="inline-flex items-center gap-2 text-sm font-bold text-brand-500 hover:text-brand-600">Meet the author <ArrowUpRight size={17} aria-hidden="true" /></Link>
            <a href="mailto:admin@consultancyservices.in?subject=Dynamics%20365%20discussion" className="inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-brand-500">Start a conversation <ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
        </div>
      </section>
    </>
  );
}
