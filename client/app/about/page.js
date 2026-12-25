import Link from "next/link";
import Image from "next/image";
import { ArrowRight, BadgeCheck, BookOpen, Briefcase, GraduationCap, Globe2, Wrench, Target } from "lucide-react";
import Navbar from "../../components/Navbar";
import SiteFooter from "../../components/SiteFooter";
import { business } from "../../lib/business.mjs";

export const metadata = {
  alternates: { canonical: "/about" },
  title: "About Us | Consultancy Services",
  description:
    "Consultancy Services is an Indore-based Microsoft Dynamics 365 CE and Power Platform consultancy offering consulting, training and practical e-books.",
};

const services = [
  {
    icon: Briefcase,
    title: "Consulting and delivery",
    description:
      "Dynamics 365 CE and Dataverse design, customisation, plug-ins, integrations, ALM and troubleshooting for live projects.",
  },
  {
    icon: GraduationCap,
    title: "Training and mentoring",
    description:
      "One-to-one and team sessions that take developers and consultants from the basics to confident, real-project work.",
  },
  {
    icon: BookOpen,
    title: "The e-book library",
    description:
      "Eleven beginner-to-pro guides covering Sales, Customer Service, Field Service, Power Apps, Copilot Studio, SharePoint and more.",
  },
];

const principles = [
  { icon: Target, title: "Microsoft best practice first", description: "Every recommendation is grounded in Microsoft's documented guidance, not shortcuts that break at the next release." },
  { icon: Wrench, title: "Built from real projects", description: "Our advice comes from hands-on delivery, so it explains the why as well as the how." },
  { icon: Globe2, title: "Clients in India and abroad", description: "We work with teams worldwide and bill in your currency, with secure online payments." },
];

const registrations = [
  `Sole proprietorship registered under the Madhya Pradesh Shops and Establishments Act (Gumasta) · ${business.shopsRegistration}`,
  `MSME (Udyam) registered micro enterprise · ${business.udyamRegistration}`,
  "Importer-Exporter Code (IEC) holder, issued by DGFT, for serving international clients",
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-paper text-ink">
      <Navbar />

      <section className="px-5 pb-16 pt-28 sm:px-6 sm:pt-36">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-bold uppercase tracking-[0.17em] text-brand-500">About Us</p>
          <h1 className="mt-6 max-w-5xl text-5xl font-black leading-[0.98] tracking-[-0.05em] sm:text-6xl lg:text-7xl">
            Consultancy <span className="text-brand-500">Services</span>
          </h1>
          <p className="mt-7 max-w-3xl text-xl leading-8 text-muted sm:text-2xl sm:leading-9">
            A Microsoft Dynamics 365 CE and Power Platform consultancy based in Indore, India. We help businesses build and run better CRM solutions, and help professionals grow the skills to deliver them.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link href="/consulting" className="inline-flex items-center gap-3 rounded-xl bg-brand-600 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-brand-500">
              Our consulting services <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link href="/ebooks" className="inline-flex items-center gap-3 rounded-xl border border-line bg-white px-6 py-3.5 text-sm font-bold transition hover:border-brand-500">
              Explore the e-books
            </Link>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {services.map(({ icon: Icon, title, description }) => (
              <article key={title} className="rounded-2xl border border-line bg-white p-7">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-100 text-brand-600"><Icon size={21} aria-hidden="true" /></div>
                <h2 className="mt-6 text-xl font-bold">{title}</h2>
                <p className="mt-3 text-sm leading-6 text-muted">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-white px-5 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-bold uppercase tracking-[0.17em] text-brand-500">How we work</p>
          <h2 className="mt-5 max-w-3xl text-3xl font-black tracking-[-0.035em] sm:text-5xl">Practical, current and done properly.</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {principles.map(({ icon: Icon, title, description }) => (
              <article key={title} className="rounded-2xl border border-line bg-paper p-7">
                <Icon size={22} className="text-brand-500" aria-hidden="true" />
                <h3 className="mt-5 text-lg font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line px-5 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.6fr_1.4fr] lg:items-center lg:gap-16">
          <div className="relative mx-auto aspect-[3/4] w-full max-w-xs overflow-hidden rounded-[1.5rem] border border-line bg-ink">
            <Image src="/manikya-sohane-author.png" alt={`Portrait of ${business.principalConsultant}, Principal Consultant at ${business.name}`} fill sizes="(max-width: 1024px) 70vw, 320px" className="object-cover object-center" />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.17em] text-brand-500">Principal Consultant</p>
            <h2 className="mt-4 text-3xl font-black tracking-[-0.035em] sm:text-5xl">{business.principalConsultant}</h2>
            <div className="mt-6 max-w-2xl space-y-4 text-base leading-7 text-muted sm:text-lg sm:leading-8">
              <p>Microsoft Dynamics 365 CE and Power Platform consultant whose work spans Dataverse, JavaScript customisation, plug-ins and Azure-based integrations. He leads our consulting engagements and writes our e-book series.</p>
              <p>The books grew out of a simple idea: give learners the clear, connected path that was missing when he started, from the first environment to real-project delivery and interviews.</p>
            </div>
            <a href={business.linkedin} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-brand-600 hover:text-brand-500">
              Connect on LinkedIn <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-white px-5 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-bold uppercase tracking-[0.17em] text-brand-500">A registered business</p>
          <h2 className="mt-5 max-w-3xl text-3xl font-black tracking-[-0.035em] sm:text-4xl">Transparent and accountable.</h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {registrations.map((item) => (
              <li key={item} className="flex gap-3 rounded-2xl border border-line bg-paper p-6 text-sm leading-6 text-muted">
                <BadgeCheck size={20} className="mt-0.5 shrink-0 text-brand-500" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-muted">
            Registered office: {business.addressLines.join(", ")}. <Link href="/contact" className="font-semibold text-brand-600 hover:text-brand-500">Contact us</Link>
          </p>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
