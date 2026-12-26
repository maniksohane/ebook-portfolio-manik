import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen, Clock3, BriefcaseBusiness, ClipboardList, GraduationCap, LifeBuoy, MessageCircle, Newspaper } from "lucide-react";
import Navbar from "../components/Navbar";
import SiteFooter from "../components/SiteFooter";
import FeaturedEbooks from "../components/FeaturedEbooks";
import CoverMarquee from "../components/CoverMarquee";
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

// Bento layout: each service gets a tile size and a look.
const services = [
  { tile: "lg:col-span-2", tone: "dark", icon: BriefcaseBusiness, title: "Consultancy", text: "Advice on solution design, implementation choices and getting more from Dynamics 365." },
  { tile: "", tone: "light", icon: ClipboardList, title: "Project discussions", text: "Talk through requirements, architecture and delivery risks before they become problems." },
  { tile: "", tone: "light", icon: MessageCircle, title: "One-to-one discussions", text: "Focused sessions on development, customization and the problem in front of you." },
  { tile: "", tone: "light", icon: GraduationCap, title: "Learning guidance", text: "A clear path from the basics to confident, real-project work." },
  { tile: "lg:col-span-2", tone: "red", icon: LifeBuoy, title: "Job support", text: "Hands-on help in your current role, and preparation for a new job or job change." },
  { tile: "", tone: "light", icon: BookOpen, title: "E-books", text: "Eleven practical guides, from Power Apps fundamentals to plug-ins and interview prep." },
];

const highlights = [
  { value: "11", label: "practical e-books" },
  { value: "370", label: "interview questions" },
  { value: "Beginner to pro", label: "learning paths" },
  { value: "Mon–Sat", label: "10 am–7 pm IST support" },
];

const tileTone = {
  dark: "bg-ink text-white border-ink",
  red: "bg-gradient-to-br from-brand-500 to-brand-600 text-white border-brand-500",
  light: "bg-white text-ink border-line",
};

export default function HomePage() {
  const latest = blogPosts.slice(0, 3);
  return (
    <main className="min-h-screen text-ink">
      <Navbar />
      <section className="px-3 pt-3 sm:px-5 sm:pt-4">
        <div className="hero-night relative isolate mx-auto max-w-[96rem] overflow-hidden rounded-[1.75rem] text-white sm:rounded-[2.25rem]">
          <div className="relative mx-auto max-w-7xl px-5 pb-8 pt-28 sm:px-8 sm:pt-36 lg:pb-10">
            <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_.8fr] lg:gap-14">
              <div>
                <p className="glass-card inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-white/85 sm:text-[0.7rem] sm:tracking-[0.17em]">
                  <span className="h-2 w-2 rounded-full bg-brand-400" aria-hidden="true" />
                  Microsoft Dynamics 365 &amp; Power Platform
                </p>
                <h1 className="mt-6 text-[2.75rem] font-black leading-[1.02] tracking-[-0.055em] sm:text-6xl xl:text-7xl">
                  Expert help for your <span className="text-gradient-brand">Dynamics 365</span> projects and career.
                </h1>
                <p className="mt-6 max-w-2xl text-base leading-7 text-white/70 sm:text-xl sm:leading-8">
                  Consultancy, project discussions, one-to-one sessions, learning guidance and job support for Dynamics 365 CE, Dataverse and Power Platform, plus practical e-books from beginner to pro.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href="/consulting#book-a-call" className="inline-flex items-center gap-2 rounded-full bg-brand-500 px-5 py-3.5 text-sm font-bold text-white shadow-[0_12px_30px_-8px_rgba(223,21,52,0.65)] transition hover:-translate-y-0.5 hover:bg-brand-600">Book a call <ArrowRight size={17} aria-hidden="true" /></Link>
                  <Link href="/ebooks" className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-3.5 text-sm font-bold text-white backdrop-blur transition hover:bg-white/15">Browse the e-books</Link>
                </div>
              </div>
              <aside className="glass-card relative rounded-[1.5rem] p-6 sm:p-8">
                <p className="flex items-center gap-2 text-xs font-semibold text-white/70">
                  <span className="live-dot h-2.5 w-2.5 rounded-full bg-[#25D366]" aria-hidden="true" />
                  Replies on WhatsApp, Mon–Sat
                </p>
                <h2 className="mt-4 text-2xl font-bold tracking-tight">Need job support or a quick answer?</h2>
                <p className="mt-3 text-base leading-7 text-white/70">Stuck on a plug-in, a flow, a deployment or an interview? Message us and we&apos;ll tell you how we can help.</p>
                <ul className="mt-6 space-y-2.5 text-sm text-white/85">
                  <li className="flex items-center gap-2.5"><LifeBuoy size={16} className="text-brand-300" aria-hidden="true" />Support in your current D365 or Power Platform role</li>
                  <li className="flex items-center gap-2.5"><GraduationCap size={16} className="text-brand-300" aria-hidden="true" />Interview and job-change preparation</li>
                  <li className="flex items-center gap-2.5"><Clock3 size={16} className="text-brand-300" aria-hidden="true" />Mon–Sat, 10 am–7 pm IST</li>
                </ul>
                <div className="mt-7 flex flex-wrap gap-3">
                  <a href={business.whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-bold text-[#0b2e17] transition hover:bg-[#3ee07c]">WhatsApp us</a>
                  <Link href="/consulting#book-a-call" className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10">Send an enquiry</Link>
                </div>
              </aside>
            </div>

            <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 lg:grid-cols-4">
              {highlights.map((item) => (
                <div key={item.label} className="bg-[#121011]/70 px-5 py-5 backdrop-blur sm:px-6">
                  <dt className="sr-only">{item.label}</dt>
                  <dd>
                    <span className="block text-xl font-black tracking-tight sm:text-3xl">{item.value}</span>
                    <span className="mt-1 block text-xs text-white/60 sm:text-sm">{item.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative pb-10">
            <CoverMarquee />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.17em] text-brand-500">Services</p>
            <h2 className="mt-3 text-3xl font-black tracking-[-0.04em] sm:text-5xl">What we do</h2>
          </div>
          <Link href="/consulting" className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold text-ink transition hover:border-brand-500/40 hover:text-brand-600">All services <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </div>
        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ icon: Icon, title, text, tile, tone }) => (
            <article key={title} className={`lift relative isolate overflow-hidden rounded-3xl border p-5 sm:p-7 ${tileTone[tone]} ${tile}`}>
              {tone !== "light" && <div aria-hidden="true" className="absolute -right-14 -top-14 -z-10 h-48 w-48 rounded-full border-[30px] border-white/10" />}
              <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${tone === "light" ? "bg-brand-100 text-brand-600" : "bg-white/12 text-white ring-1 ring-white/20"}`}><Icon size={22} aria-hidden="true" /></div>
              <h3 className={`mt-4 font-bold sm:mt-6 tracking-tight ${tile ? "text-2xl" : "text-xl"}`}>{title}</h3>
              <p className={`mt-2 max-w-md leading-7 ${tone === "light" ? "text-muted" : "text-white/75"}`}>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-6">
        <p className="text-xs font-bold uppercase tracking-[0.17em] text-brand-500">The library</p>
        <h2 className="mt-3 text-3xl font-black tracking-[-0.04em] sm:text-5xl">Popular e-books</h2>
        <p className="mt-3 max-w-2xl text-lg text-muted">Practical guides written around Microsoft&apos;s recommendations and real project work.</p>
        <FeaturedEbooks />
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-24 pt-14 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.17em] text-brand-500">Insights</p>
            <h2 className="mt-3 text-3xl font-black tracking-[-0.04em] sm:text-5xl">From the blog</h2>
          </div>
          <Link href="/blog" className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold text-ink transition hover:border-brand-500/40 hover:text-brand-600">All articles <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </div>
        <div className="mt-9 grid gap-5 lg:grid-cols-3">
          {latest.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="lift group flex flex-col rounded-3xl border border-line bg-white p-6 sm:p-7">
              <span className="inline-flex w-fit items-center gap-2 rounded-full bg-brand-100 px-3 py-1 text-[0.7rem] font-bold uppercase tracking-wider text-brand-600"><Newspaper size={13} aria-hidden="true" /> {post.category}</span>
              <h3 className="mt-4 text-lg font-bold leading-snug tracking-tight group-hover:text-brand-600">{post.title}</h3>
              <p className="mt-3 line-clamp-3 text-sm leading-6 text-muted">{post.summary}</p>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-brand-600">Read article <ArrowRight size={15} className="transition group-hover:translate-x-1" aria-hidden="true" /></span>
            </Link>
          ))}
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
