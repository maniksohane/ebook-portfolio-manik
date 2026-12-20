import Link from "next/link";
import { BriefcaseBusiness, MessageCircle, Users, ClipboardList } from "lucide-react";
import Navbar from "../../components/Navbar";

export const metadata = {
  title: "Consultancy Services | Ebooks by Manik",
  description: "Consultancy, project discussions, one-to-one conversations and knowledge exchange around Dynamics 365 and Power Platform.",
};

const features = [
  { icon: BriefcaseBusiness, title: "Consultancy", text: "Advisory discussions on business applications, solution planning and implementation decisions." },
  { icon: ClipboardList, title: "Project discussions", text: "Talk through requirements, design choices and implementation approaches." },
  { icon: MessageCircle, title: "One-to-one discussions", text: "Focused conversations on development, architecture and practical solutions." },
  { icon: Users, title: "Knowledge exchange", text: "Share perspectives on CRM, Dataverse and business applications." },
];

export default function ConsultingPage() {
  return (
    <main className="min-h-screen bg-[#101010] text-white">
      <Navbar />
      <section className="mx-auto max-w-6xl px-5 pb-20 pt-36 sm:px-6 sm:pt-44">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-brand-400">Microsoft business applications</p>
          <h1 className="mt-5 text-4xl font-black leading-tight sm:text-6xl">Consultancy <span className="text-brand-400">Services</span></h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/60">Consultancy, project discussions, knowledge exchange and one-to-one conversations around Dynamics 365 CRM, Dataverse and Power Platform.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/consulting/account" className="rounded-full bg-brand-500 px-6 py-3 font-semibold text-white transition hover:bg-brand-600">Client login</Link>
          </div>
        </div>
        <div className="mt-16 grid gap-4 sm:grid-cols-2">
          {features.map(({ icon: Icon, title, text }) => (
            <article key={title} className="rounded-3xl border border-white/10 bg-white/[.03] p-6">
              <Icon className="text-brand-400" aria-hidden="true" />
              <h2 className="mt-5 text-xl font-bold">{title}</h2>
              <p className="mt-2 leading-7 text-white/55">{text}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
