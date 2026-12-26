"use client";

import { useState } from "react";
import { CalendarCheck, CircleCheck, Loader2 } from "lucide-react";
import { requestJson } from "../lib/apiTransport.mjs";
import { business } from "../lib/business.mjs";

const services = ["Consultancy", "Project discussion", "One-to-one discussion", "Learning guidance", "Job support", "E-books", "Something else"];
const field = "mt-1.5 w-full rounded-xl border border-line bg-white px-4 py-3 text-base text-ink outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20";

export default function BookCallForm({ defaultService = "Consultancy" }) {
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  async function submit(event) {
    event.preventDefault();
    setStatus("sending");
    setError("");
    const data = Object.fromEntries(new FormData(event.currentTarget).entries());
    try {
      const response = await requestJson("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (response?.success === false) throw new Error(response.message);
      setStatus("sent");
    } catch (err) {
      setError(err?.message || "We couldn't send your enquiry. Please try WhatsApp instead.");
      setStatus("idle");
    }
  }

  if (status === "sent") {
    return (
      <div className="rounded-2xl border border-line bg-white p-8 text-center shadow-sm">
        <CircleCheck size={40} className="mx-auto text-brand-500" aria-hidden="true" />
        <h3 className="mt-4 text-2xl font-bold">Thank you, we&apos;ve got it.</h3>
        <p className="mt-2 text-muted">We&apos;ll reply within one working day to arrange a time. For anything urgent, message us on <a className="font-semibold text-brand-600" href={business.whatsappHref} target="_blank" rel="noopener noreferrer">WhatsApp</a>.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="rounded-2xl border border-line bg-white p-6 shadow-sm sm:p-8" noValidate={false}>
      <div className="flex items-center gap-3">
        <CalendarCheck size={24} className="text-brand-500" aria-hidden="true" />
        <h3 className="text-2xl font-bold tracking-tight">Book a call</h3>
      </div>
      <p className="mt-2 text-sm leading-6 text-muted">Tell us what you need and when suits you. We reply within one working day.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-semibold">Your name<input name="name" required minLength={2} maxLength={120} autoComplete="name" className={field} /></label>
        <label className="text-sm font-semibold">Email<input name="email" type="email" required maxLength={200} autoComplete="email" className={field} /></label>
        <label className="text-sm font-semibold">Phone or WhatsApp <span className="font-normal text-muted">(optional)</span><input name="phone" type="tel" maxLength={30} autoComplete="tel" className={field} /></label>
        <label className="text-sm font-semibold">Interested in
          <select name="service" defaultValue={defaultService} className={field}>
            {services.map((s) => <option key={s}>{s}</option>)}
          </select>
        </label>
        <label className="text-sm font-semibold sm:col-span-2">Preferred day and time <span className="font-normal text-muted">(optional, IST)</span><input name="preferredTime" maxLength={120} placeholder="e.g. Weekday evenings after 6 pm" className={field} /></label>
        <label className="text-sm font-semibold sm:col-span-2">How can we help<textarea name="message" required minLength={10} maxLength={3000} rows={4} className={field} /></label>
        <label className="hidden" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      {error && <p role="alert" className="mt-4 rounded-lg bg-brand-100/70 px-4 py-3 text-sm text-brand-600">{error}</p>}
      <button type="submit" disabled={status === "sending"} className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-brand-500 disabled:opacity-60 sm:w-auto">
        {status === "sending" ? <><Loader2 size={17} className="animate-spin" aria-hidden="true" /> Sending…</> : "Request a call"}
      </button>
      <p className="mt-4 text-xs text-muted">We use your details only to reply to this enquiry. See our <a href="/privacy" className="underline">Privacy Policy</a>.</p>
    </form>
  );
}
