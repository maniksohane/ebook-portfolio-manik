import SiteFooter from "../../components/SiteFooter";
import Link from "next/link";
import { ArrowRight, CalendarDays, Clock3 } from "lucide-react";
import Navbar from "../../components/Navbar";
import { blogBaseUrl, blogDate, blogPosts, blogReadingTime, blogSocialImage } from "../../lib/blogPosts";

const title = "Dynamics 365 & Power Platform Blogs | Consultancy Services";
const description = "Microsoft Dynamics 365 CRM, Dataverse and Power Platform release updates, practical guides and technology insights.";

export const metadata = {
  title,
  description,
  alternates: { canonical: blogBaseUrl },
  openGraph: {
    title,
    description,
    url: blogBaseUrl,
    siteName: "Consultancy Services",
    type: "website",
    images: [{ url: blogSocialImage(blogPosts[0].slug), width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image", title, description, images: [blogSocialImage(blogPosts[0].slug)] },
};

function BlogCard({ post, featured = false }) {
  return (
    <article className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md sm:p-8 ${featured ? "border-transparent bg-ink text-white lg:col-span-2 lg:p-10" : "border-line bg-white text-ink hover:border-brand-500/35"}`}>
      {featured && <div aria-hidden="true" className="absolute -right-16 -top-20 h-72 w-72 rounded-full border-[42px] border-brand-500/15" />}
      <div className="flex flex-wrap items-center gap-3">
        <span className={`text-xs font-bold uppercase tracking-wider ${featured ? "text-brand-300" : "text-brand-600"}`}>{post.category}</span>
        <span className={`rounded-md border px-2.5 py-1 text-xs font-medium ${featured ? "border-white/20 text-white/80" : "border-line text-muted"}`}>{post.status}</span>
      </div>
      <Link href={`/blog/${post.slug}`} className="mt-5 block">
        <h2 className={`font-bold leading-tight tracking-tight transition ${featured ? "max-w-3xl text-3xl group-hover:text-brand-300 sm:text-4xl" : "text-2xl group-hover:text-brand-500"}`}>{post.title}</h2>
        <p className={`mt-4 max-w-3xl leading-7 ${featured ? "text-white/72" : "text-muted"}`}>{post.summary}</p>
        <span className="absolute inset-0" aria-hidden="true" />
      </Link>
      <div className={`mt-auto flex flex-wrap items-center justify-between gap-4 pt-8 text-xs ${featured ? "text-white/70" : "text-muted"}`}>
        <div className="flex flex-wrap items-center gap-4">
          <span className="flex items-center gap-1.5"><CalendarDays size={15} aria-hidden="true" /> <time dateTime={post.publishedAt}>{blogDate(post.publishedAt)}</time></span>
          <span className="flex items-center gap-1.5"><Clock3 size={15} aria-hidden="true" /> {blogReadingTime(post)} min read</span>
        </div>
        <span className={`flex items-center gap-2 font-bold ${featured ? "text-brand-300" : "text-brand-500"}`}>Read article <ArrowRight size={16} aria-hidden="true" /></span>
      </div>
    </article>
  );
}

export default function BlogPage() {
  const [featured, ...posts] = blogPosts;
  return (
    <main className="min-h-screen bg-paper text-ink">
      <Navbar />
      <section className="mx-auto max-w-7xl px-5 pb-24 pt-28 sm:px-6 sm:pt-36">
        <header className="max-w-4xl">
          <p className="text-xs font-bold uppercase tracking-[0.17em] text-brand-500">Dynamics 365 &amp; Power Platform</p>
          <h1 className="mt-5 text-5xl font-black leading-[1.04] tracking-[-0.05em] sm:text-7xl">The <span className="text-brand-500">blog.</span></h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">Product releases, upcoming features and practical insights for CRM developers, makers and consultants.</p>
        </header>
        <div className="mt-9 grid gap-5 lg:grid-cols-2">
          <BlogCard post={featured} featured />
          {posts.map((post) => <BlogCard key={post.slug} post={post} />)}
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
