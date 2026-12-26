import { Mail, MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import Navbar from "../../components/Navbar";
import SiteFooter from "../../components/SiteFooter";
import { business, socialLinks } from "../../lib/business.mjs";

export const metadata = {
  title: "Contact Us | Consultancy Services",
  description: "Contact Consultancy Services in Indore for Dynamics 365 and Power Platform consulting, e-book orders and support.",
  alternates: { canonical: "/contact" },
};

const channels = [
  { icon: Mail, label: "Email", value: business.email, href: `mailto:${business.email}` },
  { icon: Phone, label: "Phone", value: business.phone, href: business.phoneHref },
  { icon: MessageCircle, label: "WhatsApp", value: business.phone, href: business.whatsappHref },
];

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-paper text-ink">
      <Navbar />
      <section className="mx-auto max-w-5xl px-5 pb-20 pt-28 sm:px-6 sm:pt-36">
        <p className="text-xs font-bold uppercase tracking-[0.17em] text-brand-500">Contact Us</p>
        <h1 className="mt-5 text-4xl font-black leading-[1.05] tracking-[-0.04em] sm:text-6xl">Let&apos;s talk.</h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
          Questions about a project, a consulting engagement or an e-book order? We usually reply within one working day (Monday to Saturday, 10 am to 7 pm IST).
        </p>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {channels.map(({ icon: Icon, label, value, href }) => (
            <a key={label} href={href} className="rounded-2xl border border-line bg-white p-6 transition hover:-translate-y-0.5 hover:shadow-md">
              <Icon size={22} className="text-brand-500" aria-hidden="true" />
              <p className="mt-4 text-sm font-bold">{label}</p>
              <p className="mt-1 break-words text-muted">{value}</p>
            </a>
          ))}
        </div>

        {socialLinks.length > 0 && (
          <div className="mt-5 flex flex-wrap items-center gap-3 rounded-2xl border border-line bg-white p-6">
            <p className="text-sm font-bold">Follow us</p>
            {socialLinks.map((link) => (
              <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer me" className="rounded-full border border-line px-4 py-2 text-sm font-semibold text-muted transition hover:border-brand-500/40 hover:text-brand-600">
                {link.label} · {link.handle}
              </a>
            ))}
          </div>
        )}

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-line bg-white p-6">
            <MapPin size={22} className="text-brand-500" aria-hidden="true" />
            <p className="mt-4 text-sm font-bold">Registered office</p>
            <address className="mt-1 not-italic leading-7 text-muted">
              {business.name}
              {business.addressLines.map((line) => (<span key={line}><br />{line}</span>))}
            </address>
          </div>
          <div className="rounded-2xl border border-line bg-white p-6">
            <ShieldCheck size={22} className="text-brand-500" aria-hidden="true" />
            <p className="mt-4 text-sm font-bold">Grievance Officer</p>
            <p className="mt-1 leading-7 text-muted">
              {business.grievanceOfficer}<br />
              <a href={`mailto:${business.email}`} className="hover:text-brand-500">{business.email}</a> · {business.phone}<br />
              Complaints are acknowledged within 48 hours and resolved within one month.
            </p>
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
