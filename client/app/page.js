import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen, BriefcaseBusiness, ClipboardList, GraduationCap, LifeBuoy, MessageCircle, Newspaper } from "lucide-react";
import Navbar from "../components/Navbar";
import SiteFooter from "../components/SiteFooter";
import FeaturedEbooks from "../components/FeaturedEbooks";
import { blogPosts } from "../lib/blogPosts";
import { business } from "../lib/business.mjs";

export const metadata = {
  alternates: { canonical: "/" },
  title: "Consultancy Services | Dynamics 365 & Power Platform consulting, job support and e-books",
  description: "Dynamics 365 CE, Dataverse and Power Platform consultancy, project discussions, one-to-one sessions, learning guidance, job support and practical e-books, from Indore to clients worldwide.",
  openGraph: {
    title: "Consultancy Services | Dynamics 365 & Power Platform",
    url: "/",
    description: "Consultancy, job support, learning guidance and practical e-books for Dynamics 365 and Power Platform.",
  },
};

const services = [
  { icon: BriefcaseBusiness, title: "Consultancy", text: "Advice on solution design, implementation choices and getting more from Dynamics 365." },
  { icon: ClipboardList, title: "Project discussions", text: "Talk through requirements, architecture and delivery risks before they become problems." },
  { icon: MessageCircle, title: "One-to-one discussions", text: "Focused sessions on development, customization and the problem in front of you." },
  { icon: GraduationCap, title: "Learning guidance", text: "A clear path from the basics to confident, real-project work." },
  { icon: LifeBuoy, title: "Job support", text: "Hands-on help in your current role, and preparation for a new job or job change." },
  { icon: BookOpen, title: "E-books", text: "Eleven practical guides, from Power Apps fundamentals to plug-ins and interview prep." },
];

export default function HomePage() {
  const latest = blogPosts.slice(0, 3);
  return (
    <main className="min-h-screen bg-paper text-ink">
      <Navbar />
      <section className="mx-auto max-w-7xl px-5 pb-16 pt-28 sm:px-6 sm:pt-36">
        <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_.85fr] lg:gap-14">
          <div>
            <p className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.17em] text-brand-500">
              <span className="h-2 w-2 rounded-full bg-brand-500" aria-hidden="true" />
              Microsoft Dynamics 365 &amp; Power Platform
            </p>
            <h1 className="mt-6 text-5xl font-black leading-[1.03] tracking-[-0.055em] sm:text-6xl xl:text-7xl">
              Expert help for your <span className="text-brand-500">Dynamics 365</span> projects and career.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted sm:text-xl">
              Consultancy, project discussions, one-to-one sessions, learning guidance and job support for Dynamics 365 CE, Dataverse and Power Platform, plus practical e-books from beginner to pro.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/consulting#book-a-call" className="inline-flex items-center gap-2 rounded-xl bg-brand-500 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-brand-600">Book a call <ArrowRight size={17} aria-hidden="true" /></Link>
              <Link href="/ebooks" className="inline-flex items-center gap-2 rounded-xl border border-ink/15 bg-white px-6 py-3.5 text-sm font-bold text-ink transition hover:border-ink/35">Browse the e-books</Link>
            </div>
          </div>
          <aside className="relative isolate overflow-hidden rounded-[1.75rem] border-t-4 border-brand-500 bg-ink p-7 text-white sm:p-9">
            <div aria-hidden="true" className="absolute -right-16 -top-16 h-64 w-64 rounded-full border-[38px] border-brand-500/15" />
            <h2 className="relative text-2xl font-bold tracking-tight">Need job support or a quick answer?</h2>
            <p className="relative mt-3 text-base leading-7 text-white/70">Stuck on a plug-in, a flow, a deployment or an interview? Message us and we&apos;ll tell you how we can help.</p>
            <ul className="relative mt-6 space-y-2.5 text-sm text-white/85">
              <li>Support in your current D365 or Power Platform role</li>
              <li>Interview and job-change preparation</li>
              <li>Mon–Sat, 10 am–7 pm IST</li>
            </ul>
            <div className="relative mt-7 flex flex-wrap gap-3">
              <a href={business.whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-[#25D366] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#1ebe5b]">WhatsApp us</a>
              <Link href="/consulting#book-a-call" className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10">Send an enquiry</Link>
            </div>
          </aside>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-3xl font-bold tracking-[-0.04em] sm:text-4xl">What we do</h2>
          <Link href="/consulting" className="inline-flex items-center gap-2 font-semibold text-brand-500">All services <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ icon: Icon, title, text }) => (
            <article key={title} className="rounded-2xl border border-line bg-white p-6 shadow-sm sm:p-7">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-100 text-brand-600"><Icon size={22} aria-hidden="true" /></div>
              <h3 className="mt-5 text-xl font-bold tracking-tight">{title}</h3>
              <p className="mt-2 leading-7 text-muted">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-6">
        <h2 className="text-3xl font-bold tracking-[-0.04em] sm:text-4xl">Popular e-books</h2>
        <p className="mt-3 max-w-2xl text-lg text-muted">Practical guides written around Microsoft&apos;s recommendations and real project work.</p>
        <FeaturedEbooks />
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-20 pt-14 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-3xl font-bold tracking-[-0.04em] sm:text-4xl">From the blog</h2>
          <Link href="/blog" className="inline-flex items-center gap-2 font-semibold text-brand-500">All articles <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </div>
        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {latest.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="group flex flex-col rounded-2xl border border-line bg-white p-6 shadow-sm transition hover:border-brand-500/30 hover:shadow-md">
              <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-600"><Newspaper size={14} aria-hidden="true" /> {post.category}</span>
              <h3 className="mt-3 text-lg font-bold leading-snug tracking-tight group-hover:text-brand-600">{post.title}</h3>
              <p className="mt-3 line-clamp-3 text-sm leading-6 text-muted">{post.summary}</p>
            </Link>
          ))}
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
