import Navbar from "./Navbar";
import SiteFooter from "./SiteFooter";
import { business } from "../lib/business.mjs";

export default function LegalPage({ eyebrow = "Legal", title, intro, sections }) {
  return (
    <main className="min-h-screen bg-paper text-ink">
      <Navbar />
      <article className="mx-auto max-w-3xl px-5 pb-20 pt-28 sm:px-6 sm:pt-36">
        <p className="text-xs font-bold uppercase tracking-[0.17em] text-brand-500">{eyebrow}</p>
        <h1 className="mt-5 text-4xl font-black leading-[1.05] tracking-[-0.04em] sm:text-5xl">{title}</h1>
        <p className="mt-4 text-sm text-muted">Last updated: {business.legalUpdated}</p>
        {intro && <p className="mt-6 text-lg leading-8 text-muted">{intro}</p>}
        <div className="mt-10 space-y-10">
          {sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-xl font-bold tracking-tight sm:text-2xl">{section.heading}</h2>
              <div className="mt-3 space-y-3 text-base leading-7 text-muted">
                {section.body.map((item, i) =>
                  Array.isArray(item) ? (
                    <ul key={i} className="list-disc space-y-2 pl-5">
                      {item.map((li) => <li key={li}>{li}</li>)}
                    </ul>
                  ) : (
                    <p key={i}>{item}</p>
                  ),
                )}
              </div>
            </section>
          ))}
        </div>
      </article>
      <SiteFooter />
    </main>
  );
}
