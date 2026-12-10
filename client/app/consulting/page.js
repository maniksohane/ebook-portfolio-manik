import Link from "next/link";
import { CalendarCheck, FileText, ShieldCheck, WalletCards } from "lucide-react";
import Navbar from "../../components/Navbar";

export const metadata = {
  title: "Dynamics 365 Consulting | Manikya Sohane",
  description: "Monthly Microsoft Dynamics 365 CRM, Dataverse and Power Platform consulting support.",
};

const features = [
  { icon: CalendarCheck, title: "Flexible agreements", text: "Choose an agreed support period of one to four months." },
  { icon: WalletCards, title: "Monthly payments", text: "Pay the agreed consulting fee securely through Razorpay each month." },
  { icon: FileText, title: "Invoice history", text: "View every monthly invoice and payment status from your private portal." },
  { icon: ShieldCheck, title: "Private client access", text: "Your agreements and invoices are visible only after secure sign-in." },
];

export default function ConsultingPage() {
  return (
    <main className="min-h-screen bg-[#020304] text-white">
      <Navbar />
      <section className="mx-auto max-w-6xl px-5 pb-20 pt-36 sm:px-6 sm:pt-44">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-blue-400">Microsoft business applications</p>
          <h1 className="mt-5 text-4xl font-black leading-tight sm:text-6xl">Dynamics 365 CRM consulting, available month by month.</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/60">Ongoing technical guidance for Dynamics 365 CE, Dataverse and Power Platform. Every client receives an individually agreed monthly fee, clear payment dates and a private invoice history.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/consulting/account" className="rounded-full bg-blue-500 px-6 py-3 font-semibold transition hover:bg-blue-400">Open client portal</Link>
            <a href="mailto:maniksohane@gmail.com?subject=Dynamics%20365%20consulting" className="rounded-full border border-white/15 px-6 py-3 font-semibold text-white/80 transition hover:border-white/35 hover:text-white">Discuss consulting support</a>
          </div>
        </div>
        <div className="mt-16 grid gap-4 sm:grid-cols-2">
          {features.map(({ icon: Icon, title, text }) => (
            <article key={title} className="rounded-3xl border border-white/10 bg-white/[.03] p-6">
              <Icon className="text-blue-400" aria-hidden="true" />
              <h2 className="mt-5 text-xl font-bold">{title}</h2>
              <p className="mt-2 leading-7 text-white/55">{text}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
