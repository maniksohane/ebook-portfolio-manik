import SiteFooter from "../../components/SiteFooter";
import Link from "next/link";
import { ArrowUpRight, BriefcaseBusiness, ClipboardList, FileText, GraduationCap, LifeBuoy, LockKeyhole, MessageCircle, Users } from "lucide-react";
import Navbar from "../../components/Navbar";

export const metadata = {
  alternates: { canonical: "/consulting" },
  title: "Consultancy Services | Dynamics 365 and Power Platform",
  openGraph: {
    title: "Consultancy Services",
    siteName: "Consultancy Services",
    url: "/consulting",
    description: "Consultancy, project discussions, one-to-one sessions, learning guidance and job support for Dynamics 365 and Power Platform.",
  },
  twitter: { card: "summary", title: "Consultancy Services" },
  description: "Consultancy, project discussions, one-to-one conversations, learning guidance and job support around Dynamics 365 and Power Platform.",
};

const features = [
  { icon: BriefcaseBusiness, title: "Consultancy", text: "Advisory discussions on business applications, solution planning and implementation decisions." },
  { icon: ClipboardList, title: "Project discussions", text: "Talk through requirements, design choices and implementation approaches." },
  { icon: MessageCircle, title: "One-to-one discussions", text: "Focused conversations on development, architecture and practical solutions." },
  { icon: Users, title: "Knowledge exchange", text: "Share perspectives on CRM, Dataverse and business applications." },
  { icon: GraduationCap, title: "Learning guidance", text: "A clear learning path from the basics to confident, real-project work." },
  { icon: LifeBuoy, title: "Job support", text: "Hands-on help in your current Dynamics 365 or Power Platform role, and preparation for a new job or job change." },
];

export default function ConsultingPage() {
  return (
    <main className="min-h-screen bg-paper text-ink">
      <Navbar />
      <section className="mx-auto max-w-7xl px-5 pb-24 pt-28 sm:px-6 sm:pt-36">
        <div className="grid items-stretch gap-8 lg:grid-cols-[1.2fr_.8fr] lg:gap-14">
          <div className="flex flex-col justify-center py-5">
            <p className="text-xs font-bold uppercase tracking-[0.17em] text-brand-500">Microsoft business applications</p>
            <h1 className="mt-5 text-5xl font-black leading-[1.04] tracking-[-0.05em] sm:text-6xl lg:text-7xl">Consultancy <span className="text-brand-500">Services</span></h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted sm:text-xl">Consultancy, project discussions, knowledge exchange and one-to-one conversations around Dynamics 365 CRM, Dataverse and Power Platform.</p>
          </div>
          <aside className="relative isolate flex flex-col justify-between overflow-hidden rounded-[1.75rem] border-t-4 border-brand-500 bg-ink p-7 text-white sm:p-9">
            <div aria-hidden="true" className="absolute -right-16 -top-16 h-64 w-64 rounded-full border-[38px] border-brand-500/15" />
            <div className="relative">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-500/15 text-brand-300"><LockKeyhole size={23} aria-hidden="true" /></div>
              <h2 className="mt-6 text-3xl font-bold tracking-tight">Client portal</h2>
              <p className="mt-3 max-w-sm text-base leading-7 text-white/70">Access your consulting account, view monthly invoices and manage payments securely.</p>
            </div>
            <div className="relative mt-9 flex flex-wrap items-center gap-4">
              <Link href="/consulting/account" className="inline-flex items-center gap-3 rounded-lg bg-brand-500 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-brand-600">Client login <ArrowUpRight size={17} aria-hidden="true" /></Link>
              <span className="flex items-center gap-1.5 text-xs text-white/65"><FileText size={16} aria-hidden="true" /> Monthly invoices</span>
            </div>
          </aside>
        </div>
        <div className="mt-12 border-t border-line pt-10 sm:mt-16 sm:pt-12">
          <h2 className="text-3xl font-bold tracking-[-0.04em] sm:text-4xl">Areas of focus</h2>
          <div className="mt-7 grid gap-5 sm:grid-cols-2">
            {features.map(({ icon: Icon, title, text }) => (
              <article key={title} className="rounded-2xl border border-line bg-white p-6 shadow-sm transition hover:border-brand-500/30 hover:shadow-md sm:p-7">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-100 text-brand-600"><Icon size={22} aria-hidden="true" /></div>
                <h3 className="mt-5 text-xl font-bold tracking-tight">{title}</h3>
                <p className="mt-2 leading-7 text-muted">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
