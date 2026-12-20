import Link from "next/link";
import { ArrowRight, CalendarDays, Clock3 } from "lucide-react";
import Navbar from "../../components/Navbar";
import { blogBaseUrl, blogDate, blogPosts, blogReadingTime } from "../../lib/blogPosts";

const title = "Dynamics 365 & Power Platform Blogs | Ebooks by Manik!";
const description = "Microsoft Dynamics 365 CRM, Dataverse and Power Platform release updates, practical guides and technology insights.";

export const metadata = {
  title,
  description,
  alternates: { canonical: blogBaseUrl },
  openGraph: {
    title,
    description,
    url: blogBaseUrl,
    siteName: "Ebooks by Manik!",
    type: "website",
    images: [{ url: blogBaseUrl + "/" + blogPosts[0].slug + "/social-image", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image", title, description, images: [blogBaseUrl + "/" + blogPosts[0].slug + "/social-image"] },
};

function BlogCard({ post, featured = false }) {
  return (
    <article className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#0b1016] p-6 transition hover:border-blue-500/45 sm:p-8 ${featured ? "lg:col-span-2 lg:p-10" : ""}`}>
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1" style={{ background: post.accent }} />
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-xs font-bold uppercase tracking-wider" style={{ color: post.accent }}>{post.category}</span>
        <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/65">{post.status}</span>
      </div>
      <Link href={`/blog/${post.slug}`} className="mt-5 block">
        <h2 className={`font-bold leading-tight tracking-tight transition group-hover:text-blue-300 ${featured ? "text-3xl sm:text-4xl" : "text-2xl"}`}>{post.title}</h2>
        <p className="mt-4 max-w-3xl leading-7 text-white/65">{post.summary}</p>
        <span className="absolute inset-0" aria-hidden="true" />
      </Link>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-8 text-xs text-white/50">
        <div className="flex flex-wrap items-center gap-4">
          <span className="flex items-center gap-1.5"><CalendarDays size={15} aria-hidden="true" /> <time dateTime={post.publishedAt}>{blogDate(post.publishedAt)}</time></span>
          <span className="flex items-center gap-1.5"><Clock3 size={15} aria-hidden="true" /> {blogReadingTime(post)} min read</span>
        </div>
        <span className="flex items-center gap-2 font-semibold text-blue-300">Read article <ArrowRight size={16} aria-hidden="true" /></span>
      </div>
    </article>
  );
}

export default function BlogPage() {
  const [featured, ...posts] = blogPosts;
  return (
    <main className="min-h-screen bg-[#020304] text-white">
      <Navbar />
      <section className="mx-auto max-w-6xl px-5 pb-24 pt-32 sm:px-6 sm:pt-40">
        <header className="max-w-4xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-400">Ebooks by Manik!</p>
          <h1 className="mt-4 text-5xl font-black tracking-tight sm:text-6xl">Dynamics 365 &amp; Power Platform Blogs</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-white/65">Product releases, upcoming features and practical insights for CRM developers, makers and consultants.</p>
        </header>
        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          <BlogCard post={featured} featured />
          {posts.map((post) => <BlogCard key={post.slug} post={post} />)}
        </div>
      </section>
    </main>
  );
}
