"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createConsultingAgreement, getConsultingAgreements, resendConsultingReminder } from "../../../lib/api";

const initial = {
  clientName: "", clientEmail: "", clientPhone: "", monthlyFee: "", durationMonths: "1",
  firstDueDate: "", firstReminderDate: "", serviceDescription: "Microsoft Dynamics 365 CRM consulting and support",
};

function money(paise) { return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(Number(paise) / 100); }
function date(value) { return new Date(`${value}T12:00:00+05:30`).toLocaleDateString("en-IN", { dateStyle: "medium" }); }

export default function ConsultingAdminPage() {
  const [form, setForm] = useState(initial);
  const [agreements, setAgreements] = useState([]);
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const [sending, setSending] = useState(null);

  async function load() {
    try { setAgreements((await getConsultingAgreements()).agreements || []); }
    catch (error) { setNotice(`Admin access required: ${error.message}`); }
  }
  useEffect(() => { load(); }, []);
  function change(key, value) { setForm((current) => ({ ...current, [key]: value })); }

  async function submit(event) {
    event.preventDefault(); setBusy(true); setNotice("");
    try {
      await createConsultingAgreement({ ...form, monthlyFee: Number(form.monthlyFee), durationMonths: Number(form.durationMonths) });
      setForm(initial); setNotice("Consulting agreement and monthly invoice schedule created."); await load();
    } catch (error) { setNotice(error.message); }
    finally { setBusy(false); }
  }

  async function remind(invoice) {
    setSending(invoice.id); setNotice("");
    try { await resendConsultingReminder(invoice.id); setNotice("Payment reminder sent with the Razorpay invoice link."); await load(); }
    catch (error) { setNotice(error.message); }
    finally { setSending(null); }
  }

  return (
    <main className="min-h-screen bg-[#020304] px-5 py-24 text-white sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-4"><div><Link href="/admin" className="text-sm text-blue-400">← E-book administration</Link><h1 className="mt-5 text-4xl font-black">Consulting billing</h1><p className="mt-2 text-white/50">Create fixed monthly agreements and configure the first reminder date.</p></div><Link href="/consulting/account" className="rounded-full border border-white/15 px-5 py-2.5 text-sm">View client portal</Link></div>

        <form onSubmit={submit} className="mt-10 rounded-3xl border border-white/10 bg-white/[.03] p-6 sm:p-8">
          <h2 className="text-xl font-bold">New client agreement</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <label className="text-sm text-white/65">Client name<input required value={form.clientName} onChange={(e) => change("clientName", e.target.value)} className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 p-3 text-white" /></label>
            <label className="text-sm text-white/65">Client email<input required type="email" value={form.clientEmail} onChange={(e) => change("clientEmail", e.target.value)} className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 p-3 text-white" /></label>
            <label className="text-sm text-white/65">Client phone<input required type="tel" value={form.clientPhone} onChange={(e) => change("clientPhone", e.target.value)} placeholder="+91 98765 43210" className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 p-3 text-white" /></label>
            <label className="text-sm text-white/65">Monthly fee (₹)<input required type="number" min="1" step="0.01" value={form.monthlyFee} onChange={(e) => change("monthlyFee", e.target.value)} className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 p-3 text-white" /></label>
            <label className="text-sm text-white/65">Duration<select value={form.durationMonths} onChange={(e) => change("durationMonths", e.target.value)} className="mt-2 w-full rounded-xl border border-white/10 bg-[#111214] p-3 text-white">{[1,2,3,4].map((month) => <option key={month} value={month}>{month} month{month > 1 ? "s" : ""}</option>)}</select></label>
            <label className="text-sm text-white/65">First payment due date<input required type="date" value={form.firstDueDate} onChange={(e) => change("firstDueDate", e.target.value)} className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 p-3 text-white" /></label>
            <label className="text-sm text-white/65">First reminder date<input required type="date" value={form.firstReminderDate} max={form.firstDueDate || undefined} onChange={(e) => change("firstReminderDate", e.target.value)} className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 p-3 text-white" /><span className="mt-2 block text-xs text-white/35">Later months use the same number of days before their due date.</span></label>
            <label className="text-sm text-white/65 md:col-span-2">Service description<textarea required rows="3" value={form.serviceDescription} onChange={(e) => change("serviceDescription", e.target.value)} className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 p-3 text-white" /></label>
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3"><p className="text-sm text-white/40">GST will be recorded as not applicable.</p><button disabled={busy} className="rounded-xl bg-blue-500 px-6 py-3 font-semibold disabled:opacity-50">{busy ? "Creating…" : "Create agreement"}</button></div>
        </form>

        {notice && <p role="status" className="mt-6 rounded-xl border border-blue-400/20 bg-blue-400/5 p-4 text-sm text-blue-200">{notice}</p>}

        <div className="mt-10 space-y-6">
          {agreements.map((agreement) => <section key={agreement.id} className="rounded-3xl border border-white/10 bg-white/[.025] p-6 sm:p-8">
            <div className="flex flex-wrap justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[.18em] text-blue-400">{agreement.status}</p><h2 className="mt-2 text-xl font-bold">{agreement.client_name}</h2><p className="mt-1 text-sm text-white/45">{agreement.client_email} · {agreement.client_phone}</p></div><div className="text-right"><p className="text-xl font-black">{money(agreement.monthly_fee_paise)}/month</p><p className="text-sm text-white/45">{agreement.duration_months} month{agreement.duration_months > 1 ? "s" : ""}</p></div></div>
            <div className="mt-6 divide-y divide-white/10 rounded-2xl border border-white/10">
              {agreement.invoices.map((invoice) => <div key={invoice.id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"><div><p className="font-semibold">Month {invoice.cycle_number}: {money(invoice.amount_paise)} · <span className="capitalize">{invoice.status}</span></p><p className="mt-1 text-xs text-white/40">Reminder {date(invoice.reminder_date)} · Due {date(invoice.due_date)}{invoice.reminder_sent_at ? " · Email sent" : ""}</p></div>{invoice.status !== "paid" && !["expired","cancelled"].includes(invoice.status) && <button type="button" disabled={sending === invoice.id} onClick={() => remind(invoice)} className="rounded-lg border border-blue-400/30 px-4 py-2 text-sm text-blue-300 disabled:opacity-50">{sending === invoice.id ? "Sending…" : invoice.reminder_sent_at ? "Resend reminder" : "Send reminder now"}</button>}</div>)}
            </div>
          </section>)}
        </div>
      </div>
    </main>
  );
}
