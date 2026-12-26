import { ebookAnchor } from "../../../lib/ebookShare.mjs";
import { bookPath } from "../../../lib/bookPages.mjs";
import SiteFooter from "../../../components/SiteFooter";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CalendarDays, Clock3, ExternalLink } from "lucide-react";
import Navbar from "../../../components/Navbar";
import BlogShare from "../../../components/BlogShare";
import JsonLd from "../../../components/JsonLd";
import { breadcrumbJsonLd, organizationId } from "../../../lib/structuredData.mjs";
import { blogBaseUrl, blogDate, blogPosts, blogReadingTime, blogSocialImage, getBlogPost } from "../../../lib/blogPosts";

export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();
  const url = `${blogBaseUrl}/${post.slug}`;
  const image = blogSocialImage(post.slug);
  return {
    title: `${post.title} | Consultancy Services`,
    description: post.summary,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.summary,
      url,
      siteName: "Consultancy Services",
      publishedTime: `${post.publishedAt}T00:00:00+05:30`,
      images: [{ url: image, width: 1200, height: 630, alt: post.title }],
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.summary, images: [image] },
  };
}

export default async function BlogArticle({ params }) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();
  const url = `${blogBaseUrl}/${post.slug}`;
  const related = blogPosts.filter((entry) => entry.slug !== post.slug).slice(0, 2);
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.summary,
    image: blogSocialImage(post.slug),
    datePublished: `${post.publishedAt}T00:00:00+05:30`,
    dateModified: `${post.updatedAt || post.publishedAt}T00:00:00+05:30`,
    mainEntityOfPage: url,
    articleSection: post.category,
    inLanguage: "en",
    author: { "@id": organizationId, "@type": "Organization", name: "Consultancy Services" },
    publisher: { "@id": organizationId },
  };

  return (
    <main className="min-h-screen bg-paper text-ink">
      <Navbar />
      <JsonLd data={articleJsonLd} />
      <JsonLd data={breadcrumbJsonLd([["Home", "/"], ["Blog", "/blog"], [post.title, `/blog/${post.slug}`]])} />
      <article className="mx-auto max-w-4xl px-5 pb-16 pt-28 sm:px-6 sm:pt-36">
        <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-500 hover:text-brand-600"><ArrowLeft size={16} aria-hidden="true" /> All blogs</Link>
        <header className="mt-9 border-b border-line pb-9">
          <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-wider">
            <span className="text-brand-500">{post.category}</span>
            <span className="text-muted">{post.status}</span>
          </div>
          <h1 className="mt-5 text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">{post.title}</h1>
          <p className="mt-6 text-lg leading-8 text-muted sm:text-xl">{post.summary}</p>
          <div className="mt-6 flex flex-wrap gap-4 text-sm text-muted">
            <span>Consultancy Services</span>
            <span className="flex items-center gap-1.5"><CalendarDays size={16} aria-hidden="true" /><time dateTime={post.publishedAt}>{blogDate(post.publishedAt)}</time></span>
            <span className="flex items-center gap-1.5"><Clock3 size={16} aria-hidden="true" />{blogReadingTime(post)} min read</span>
          </div>
          <div className="mt-7"><BlogShare url={url} title={post.title} /></div>
        </header>
        <div className="mt-9 space-y-10 rounded-2xl border border-line bg-white p-6 text-base leading-relaxed text-[#363331] shadow-sm sm:p-9 sm:text-lg sm:leading-8">
          <p>{post.intro}</p>
          {post.sections.map((section) => (
            <section key={section.title}>
              <h2 className="mb-4 text-2xl font-bold tracking-tight text-ink sm:text-3xl">{section.title}</h2>
              <div className="space-y-5">{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
            </section>
          ))}
          <aside className="rounded-xl border-l-4 border-brand-500 bg-brand-100/60 p-6">
            <h2 className="text-lg font-bold text-brand-600">Practical takeaway</h2>
            <p className="mt-2 text-ink">{post.takeaway}</p>
          </aside>
          {post.ebook && (
            <aside className="flex flex-col gap-5 rounded-2xl bg-ink p-6 text-white sm:flex-row sm:items-center sm:justify-between sm:p-8">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.17em] text-brand-300">Go deeper with the e-book</p>
                <h2 className="mt-2 text-xl font-bold sm:text-2xl">{post.ebook.title}</h2>
                <p className="mt-2 max-w-xl text-base leading-7 text-white/75">{post.ebook.why}</p>
              </div>
              <Link href={bookPath(post.ebook) || `/ebooks#${ebookAnchor(post.ebook)}`} className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl bg-brand-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-brand-500 sm:self-center">
                Get the e-book <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </aside>
          )}
          <section>
            <h2 className="text-2xl font-bold text-ink">Microsoft sources</h2>
            <ul className="mt-4 space-y-3">
              {post.sources.map((source) => (
                <li key={source.url}>
                  <a href={source.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-start gap-2 text-base font-medium text-brand-500 underline underline-offset-4 hover:text-brand-600">
                    {source.label}<ExternalLink size={16} className="mt-1 shrink-0" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>
        <div className="mt-12 border-t border-line pt-8">
          <h2 className="mb-4 text-xl font-bold">Share this article</h2>
          <BlogShare url={url} title={post.title} />
        </div>
      </article>
      <section className="mx-auto max-w-4xl px-5 pb-20 sm:px-6">
        <h2 className="mb-5 text-2xl font-bold">More from the blog</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {related.map((entry) => (
            <Link key={entry.slug} href={`/blog/${entry.slug}`} className="flex flex-col gap-3 rounded-2xl border border-line bg-white p-5 shadow-sm transition hover:border-brand-500/50">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-500">{entry.category}</span>
              <span className="font-semibold leading-6">{entry.title}</span>
              <span className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-brand-500">Read article <ArrowRight size={16} aria-hidden="true" /></span>
            </Link>
          ))}
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
