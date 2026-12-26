import Link from "next/link";
import JsonLd from "../../../components/JsonLd";
import { breadcrumbJsonLd, organizationId } from "../../../lib/structuredData.mjs";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CircleCheck, FileText, ShieldCheck } from "lucide-react";
import Navbar from "../../../components/Navbar";
import SiteFooter from "../../../components/SiteFooter";
import BookBuyBox from "../../../components/BookBuyBox";
import { bookPages, bookPath } from "../../../lib/bookPages.mjs";
import { ebookAnchor } from "../../../lib/ebookShare.mjs";
import { siteOrigin } from "../../../lib/site.mjs";

export const revalidate = 300;

const PUBLIC_FIELDS = ["id", "title", "slug", "description", "price", "currency", "pages", "category", "coverImage"];

async function loadCatalogue() {
  const api = (process.env.NEXT_PUBLIC_API_URL || "https://api.consultancyservices.in").replace(/\/$/, "");
  try {
    const response = await fetch(`${api}/api/ebooks`, { next: { revalidate } });
    if (!response.ok) return [];
    const data = await response.json();
    return (data.ebooks || []).map((ebook) => Object.fromEntries(PUBLIC_FIELDS.map((key) => [key, ebook[key] ?? null])));
  } catch {
    return [];
  }
}

export function generateStaticParams() {
  return Object.keys(bookPages).map((slug) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const ebook = (await loadCatalogue()).find((book) => book.slug === slug);
  const extra = bookPages[slug];
  if (!extra) return {};
  const title = ebook?.title || "E-book";
  const description = `${extra.tagline} ${ebook?.pages ? `${ebook.pages} pages. ` : ""}By Consultancy Services.`;
  return {
    title: `${title} | Consultancy Services`,
    description,
    alternates: { canonical: `/ebooks/${slug}` },
    openGraph: { title, description, url: `/ebooks/${slug}`, type: "book", ...(ebook?.coverImage ? { images: [{ url: ebook.coverImage, alt: `${title} cover` }] } : {}) },
    twitter: { card: "summary_large_image", title, description, ...(ebook?.coverImage ? { images: [ebook.coverImage] } : {}) },
  };
}

export default async function BookPage({ params }) {
  const { slug } = await params;
  const extra = bookPages[slug];
  const catalogue = await loadCatalogue();
  const ebook = catalogue.find((book) => book.slug === slug);
  if (!extra || !ebook) notFound();
  const related = extra.related.map((s) => catalogue.find((book) => book.slug === s)).filter(Boolean);
  let chapterNumber = 0;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Book",
    name: ebook.title,
    description: extra.tagline,
    inLanguage: "en",
    bookFormat: "https://schema.org/EBook",
    numberOfPages: ebook.pages || undefined,
    image: ebook.coverImage || undefined,
    url: `${siteOrigin}/ebooks/${slug}`,
    publisher: { "@type": "Organization", "@id": organizationId, name: "Consultancy Services" },
    offers: { "@type": "Offer", price: ebook.price, priceCurrency: ebook.currency || "INR", availability: "https://schema.org/InStock", url: `${siteOrigin}/ebooks/${slug}` },
  };

  return (
    <main className="min-h-screen bg-paper text-ink">
      <Navbar />
      <JsonLd data={jsonLd} />
      <JsonLd data={breadcrumbJsonLd([["Home", "/"], ["E-books", "/ebooks"], [ebook.title, `/ebooks/${slug}`]])} />
      <section className="mx-auto max-w-7xl px-5 pb-12 pt-20 sm:px-6 sm:pt-32">
        <Link href="/ebooks" className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted hover:text-brand-500"><ArrowLeft size={15} aria-hidden="true" /> All e-books</Link>
        <div className="mt-3 grid items-start gap-5 sm:mt-5 sm:gap-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-14">
          <div className="relative hidden items-center justify-center overflow-hidden rounded-[1.75rem] bg-[#ede9e7] p-12 sm:flex">
            <div aria-hidden="true" className="absolute -right-14 -top-14 h-44 w-44 rounded-full border-[30px] border-white/50" />
            {ebook.coverImage && <img src={ebook.coverImage} alt={`${ebook.title} cover`} className="relative z-10 w-[34%] max-w-[340px] sm:w-[50%] drop-shadow-[8px_14px_14px_rgba(23,23,23,0.28)] lg:w-[80%]" />}
          </div>
          <div>
            <div className="flex gap-4 sm:block">
            {ebook.coverImage && <img src={ebook.coverImage} alt="" aria-hidden="true" className="w-24 shrink-0 self-start rounded shadow-[4px_8px_12px_rgba(23,23,23,0.25)] sm:hidden" />}
            <div>
            <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-muted">
              <span className="rounded-md bg-brand-100 px-2.5 py-1 font-bold text-brand-600">{ebook.category || "E-book"}</span>
              {ebook.pages > 0 && <span className="inline-flex items-center gap-1"><FileText size={13} aria-hidden="true" />{ebook.pages} pages</span>}
              <span className="hidden sm:inline">{extra.edition || "2026 edition, revised December 2026"}</span>
            </div>
            <h1 className="mt-3 text-2xl font-black leading-[1.08] tracking-[-0.04em] sm:text-5xl sm:leading-[1.05]">{ebook.title}</h1>
            </div>
            </div>
            <p className="mt-3 text-base leading-7 text-muted sm:text-xl sm:leading-8">{extra.tagline}</p>
            <BookBuyBox ebook={ebook} />
            <p className="mt-3 flex items-start gap-2 text-xs text-muted"><ShieldCheck size={15} className="shrink-0 text-brand-500" aria-hidden="true" /><span>Secure payment through Razorpay. See our <Link href="/refund-policy" className="underline">refund policy</Link>.</span></p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-10 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <h2 className="text-2xl font-bold tracking-[-0.03em] sm:text-3xl">About this book</h2>
            <p className="mt-4 leading-8 text-muted">{ebook.description}</p>
            <ul className="mt-6 space-y-3">
              {extra.highlights.map((item) => (
                <li key={item} className="flex gap-3 leading-7"><CircleCheck size={20} className="mt-1 shrink-0 text-brand-500" aria-hidden="true" />{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-bold tracking-[-0.03em] sm:text-3xl">Who it&apos;s for</h2>
            <div className="mt-5 space-y-3">
              {extra.audience.map(({ who, why }) => (
                <div key={who} className="rounded-2xl border border-line bg-white p-5">
                  <h3 className="font-bold">{who}</h3>
                  <p className="mt-1 text-sm leading-6 text-muted">{why}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-10 sm:px-6">
        <h2 className="text-2xl font-bold tracking-[-0.03em] sm:text-3xl">What&apos;s inside</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {extra.parts.map((part) => (
            <div key={part.title} className="rounded-2xl border border-line bg-white p-6">
              <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-brand-600">{part.title}</h3>
              <ol className="mt-4 space-y-2.5">
                {part.chapters.map((chapter) => {
                  chapterNumber += 1;
                  return (
                    <li key={chapter} className="flex gap-3 text-sm leading-6">
                      <span className="w-6 shrink-0 font-bold text-muted">{String(chapterNumber).padStart(2, "0")}</span>
                      <span>{chapter}</span>
                    </li>
                  );
                })}
              </ol>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-10 sm:px-6">
        <h2 className="text-2xl font-bold tracking-[-0.03em] sm:text-3xl">Look inside</h2>
        <p className="mt-2 text-muted">Real pages from the book. Tap a page to open it full size.</p>
        <div className="-mx-5 mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 lg:grid-cols-5">
          {extra.samples.map((sample) => (
            <a key={sample.src} href={sample.src} target="_blank" rel="noopener noreferrer" className="w-[70%] shrink-0 snap-start sm:w-auto">
              <img src={sample.src} alt={`${ebook.title}: ${sample.caption}`} loading="lazy" className="w-full rounded-lg border border-line bg-white shadow-sm transition hover:shadow-md" />
              <span className="mt-2 block text-xs leading-5 text-muted">{sample.caption}</span>
            </a>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-10 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-5 rounded-[1.75rem] bg-ink p-7 text-white sm:flex-row sm:items-center sm:p-9">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Ready to start?</h2>
            <p className="mt-1 text-white/70">{ebook.title}, delivered to your email in minutes.</p>
          </div>
          <div className="w-full sm:w-auto sm:min-w-[340px] [&>div]:mt-0"><BookBuyBox ebook={ebook} /></div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 pb-20 pt-10 sm:px-6">
          <h2 className="text-2xl font-bold tracking-[-0.03em] sm:text-3xl">Readers also look at</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-3">
            {related.map((book) => (
              <Link key={book.slug} href={bookPath(book) || `/ebooks#${ebookAnchor(book)}`} className="group flex gap-4 rounded-2xl border border-line bg-white p-4 shadow-sm transition hover:shadow-md">
                {book.coverImage && <img src={book.coverImage} alt="" loading="lazy" className="w-20 shrink-0 rounded shadow" />}
                <div>
                  <h3 className="font-bold leading-snug group-hover:text-brand-600">{book.title}</h3>
                  <p className="mt-1 text-xs text-muted">{book.pages} pages</p>
                  <span className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-brand-500">View <ArrowUpRight size={14} aria-hidden="true" /></span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
      <SiteFooter />
    </main>
  );
}
