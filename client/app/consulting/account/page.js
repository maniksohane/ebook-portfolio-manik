"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Clock3, Download, ExternalLink, FileText, LogOut } from "lucide-react";
import { supabase } from "../../../lib/supabase";
import { getConsultingPortal } from "../../../lib/api";
import ConsultingCheckout from "../../../components/ConsultingCheckout";

function money(paise, currency = "INR") {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency, currencyDisplay: currency === "INR" ? "symbol" : "code" }).format(Number(paise) / 100);
}

function currencyTotals(invoices, status, currencies) {
  return currencies.map(currency => ({
    currency,
    amount: invoices.filter(invoice => invoice.payment_gateway !== "checkout_test" && invoice.status === status && invoice.currency === currency)
      .reduce((sum, invoice) => sum + Number(invoice.amount_paise), 0),
  }));
}

function date(value) {
  return new Date(`${value}T12:00:00+05:30`).toLocaleDateString("en-IN", { dateStyle: "medium" });
}

export default function ConsultingAccountPage() {
  const [accessToken, setAccessToken] = useState(undefined);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [portal, setPortal] = useState(null);
  const [notice, setNotice] = useState("");
  const [authenticating, setAuthenticating] = useState(false);
  const [monthFilter, setMonthFilter] = useState("");
  const [refresh, setRefresh] = useState(0);
  const [downloadingInvoice, setDownloadingInvoice] = useState(null);

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setAccessToken(session?.access_token ?? null);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!accessToken) {
      setPortal(null);
      return;
    }

    const controller = new AbortController();
    const { signal } = controller;
    getConsultingPortal(accessToken, { signal }).then(
      ({ agreements }) => {
        if (!signal.aborted) setPortal({ accessToken, agreements });
      },
      (error) => {
        if (!signal.aborted) setPortal({ accessToken, error: error.message });
      },
    );
    return () => controller.abort();
  }, [accessToken, refresh]);

  const currentPortal = accessToken && portal?.accessToken === accessToken ? portal : null;
  const agreements = currentPortal?.agreements ?? [];
  const allInvoices = agreements.flatMap(agreement => agreement.invoices);
  const realInvoices = allInvoices.filter(invoice => invoice.payment_gateway !== "checkout_test");
  const currencies = [...new Set(agreements.map(agreement => agreement.currency))];
  const outstanding = currencyTotals(allInvoices, "issued", currencies);
  const paidTotal = currencyTotals(allInvoices, "paid", currencies);
  const selectedMonth = invoice => invoice.billing_month?.slice(0, 7) || invoice.service_period_start.slice(0, 7);
  const months = [...new Set(allInvoices.map(selectedMonth))].sort().reverse();

  async function authenticate(event) {
    event.preventDefault();
    setNotice("");
    setAuthenticating(true);
    const credentials = { email: email.trim().toLowerCase(), password };
    const { error } = await supabase.auth.signInWithPassword(credentials);
    setAuthenticating(false);
    if (error) {
      setNotice(error.message);
    }
  }

  async function signOut() {
    await supabase.auth.signOut();
  }

  async function downloadInvoice(agreement, invoice) {
    setDownloadingInvoice(invoice.id);
    setNotice("");
    try {
      const { downloadConsultingInvoice } = await import("../../../lib/consultingInvoice.mjs");
      downloadConsultingInvoice(agreement, invoice);
    } catch {
      setNotice("Could not download the invoice. Please try again.");
    } finally {
      setDownloadingInvoice(null);
    }
  }

  return (
    <main className="min-h-screen bg-paper px-5 py-28 text-ink sm:px-6">
      <div className="mx-auto max-w-5xl">
        <Link href="/consulting" className="text-sm text-brand-500">← Consulting overview</Link>
        <div className="mt-7 flex flex-wrap items-end justify-between gap-4">
          <div><p className="text-sm uppercase tracking-[.2em] text-muted">Consultancy Services</p><h1 className="mt-2 text-4xl font-black">Client invoices</h1></div>
          {accessToken && <button onClick={signOut} className="flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm text-muted"><LogOut size={15} /> Sign out</button>}
        </div>

        {accessToken === null && (
          <form onSubmit={authenticate} className="mt-10 max-w-md rounded-3xl border border-line bg-white p-6">
            <h2 className="text-xl font-bold">Client sign in</h2>
            <p className="mt-2 text-sm leading-6 text-muted">Use the credentials provided for your client account.</p>
            <input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Email address" className="mt-5 w-full rounded-xl border border-line bg-paper p-3 outline-none focus:border-brand-400" />
            <input required minLength="6" type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Password" className="mt-3 w-full rounded-xl border border-line bg-paper p-3 outline-none focus:border-brand-400" />
            <button disabled={authenticating} className="mt-5 w-full rounded-xl bg-brand-500 text-white p-3 font-semibold disabled:cursor-wait disabled:opacity-60">{authenticating ? "Please wait…" : "Sign in"}</button>
          </form>
        )}

        {accessToken === undefined && <p role="status" className="mt-10 text-muted">Checking your sign-in…</p>}
        {accessToken && !currentPortal && <p role="status" className="mt-10 text-muted">Loading consulting invoices…</p>}
        {currentPortal?.error && <p role="alert" className="mt-10 rounded-xl border border-amber-400/20 p-4 text-sm text-amber-700">Could not load consulting invoices. {currentPortal.error}</p>}
        {currentPortal?.agreements?.length === 0 && <div className="mt-10 rounded-3xl border border-dashed border-line p-8 text-muted"><p className="font-semibold text-ink">No consulting agreement is linked yet.</p><p className="mt-2 text-sm leading-6">Your account email must match the address used by the consultant. Contact support if your agreement was created with another address.</p></div>}

        {accessToken && currentPortal?.agreements && <>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <section className="rounded-2xl border border-line p-5"><p className="text-sm text-muted">Outstanding</p>{outstanding.length ? outstanding.map(({ currency, amount }) => <p key={currency} className="mt-2 text-2xl font-bold">{money(amount, currency)}</p>) : <p className="mt-2 text-muted">No invoices</p>}</section>
            <section className="rounded-2xl border border-line p-5"><p className="text-sm text-muted">Total paid</p>{paidTotal.length ? paidTotal.map(({ currency, amount }) => <p key={currency} className="mt-2 text-2xl font-bold text-emerald-700">{money(amount, currency)}</p>) : <p className="mt-2 text-muted">No invoices</p>}</section>
            <section className="rounded-2xl border border-line p-5"><p className="text-sm text-muted">Invoices</p><p className="mt-2 text-3xl font-bold">{realInvoices.length}</p></section>
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <label className="text-sm text-muted">Billing month <select className="ml-2 rounded-lg border border-line bg-white p-2 text-ink" value={monthFilter} onChange={e => setMonthFilter(e.target.value)}><option value="">All months</option>{months.map(month => <option key={month} value={month}>{new Date(month + "-01T12:00:00").toLocaleDateString("en-IN", { month: "long", year: "numeric" })}</option>)}</select></label>
            <button className="rounded-lg border border-line px-4 py-2 text-sm" onClick={() => setRefresh(value => value + 1)}>Refresh invoices</button>
          </div>
        </>}

        <div className="mt-10 space-y-8">
          {agreements.map((agreement) => (
            <section key={agreement.id} className="overflow-hidden rounded-3xl border border-line bg-white">
              <div className="border-b border-line p-6 sm:p-8">
                <div className="flex flex-wrap justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[.18em] text-brand-500">{agreement.status} agreement</p><h2 className="mt-2 text-2xl font-bold">{agreement.service_description}</h2></div><div className="text-right"><p className="text-xl font-bold">{agreement.billing_mode === "manual" ? "Custom billing" : agreement.billing_mode === "hourly" ? money(agreement.hourly_rate_paise, agreement.currency) + "/hour" : money(agreement.monthly_fee_paise, agreement.currency) + "/month"}</p><p className="text-sm text-muted">{agreement.duration_months ? agreement.duration_months + " month term" : "Ongoing"}</p></div></div>
              </div>
              <div className="divide-y divide-white/10">
                {agreement.invoices.length === 0 && <p className="p-6 text-muted">No invoices have been released yet.</p>}
                {agreement.invoices.slice().reverse().filter(invoice => !monthFilter || selectedMonth(invoice) === monthFilter).map((invoice) => {
                  const paid = invoice.status === "paid";
                  const checkout = ["checkout_live", "checkout_test"].includes(invoice.payment_gateway);
                  const test = invoice.payment_gateway === "checkout_test";
                  return <article key={invoice.id} id={`invoice-${invoice.id}`} className="flex scroll-mt-8 flex-col gap-4 p-6 target:bg-brand-100/40 sm:flex-row sm:items-center sm:justify-between sm:px-8">
                    <div className="flex gap-3"><div className={`mt-0.5 ${paid ? "text-emerald-700" : "text-amber-700"}`}>{paid ? <CheckCircle2 /> : <Clock3 />}</div><div><h3 className="font-semibold">{new Date(invoice.service_period_start + "T12:00:00").toLocaleDateString("en-IN", { month: "long", year: "numeric" })} invoice {invoice.razorpay_invoice_number && <span className="text-xs text-muted">#{invoice.razorpay_invoice_number}</span>}</h3><p className="mt-1 text-sm text-muted">Service {date(invoice.service_period_start)} – {date(invoice.service_period_end)} · Due {date(invoice.due_date)}</p>{invoice.billable_hours != null && <p className="mt-1 text-sm text-muted">{invoice.billable_hours} hours × {money(invoice.hourly_rate_paise, invoice.currency)}/hour</p>}<p className="mt-1 text-sm font-medium">{money(invoice.amount_paise, invoice.currency)} · GST not applicable · <span className="capitalize">{invoice.status}</span></p></div></div>
                    <div className="flex flex-col gap-2 sm:items-end">
                      {test && <span className="rounded-lg bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">TEST ONLY · no real funds</span>}
                      {checkout && invoice.status === "issued" ? <ConsultingCheckout invoice={invoice} agreement={agreement} accessToken={accessToken} onPaid={() => { setNotice(test ? "Test payment verified." : "Payment verified successfully."); setRefresh(value => value + 1); }} /> :
                      checkout && paid ? <span className="text-sm font-semibold text-emerald-700">{test ? "Test payment verified" : "Payment verified"}</span> :
                      !checkout && invoice.payment_url ? <a href={invoice.payment_url} target="_blank" rel="noopener noreferrer" className={`flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold ${invoice.status === "issued" ? "bg-brand-500 text-white" : "border border-line text-muted"}`}>{invoice.status === "issued" ? "View invoice & pay" : paid ? "View paid invoice" : "View invoice"} <ExternalLink size={15} /></a> :
                      <span className="flex items-center gap-2 rounded-xl border border-line px-4 py-2 text-sm text-muted"><FileText size={15} /> {checkout ? invoice.status : agreement.billing_mode === "legacy" ? `Reminder ${date(invoice.reminder_date)}` : "Invoice being prepared"}</span>}
                      {checkout && (paid || invoice.status === "issued") && <button type="button" disabled={downloadingInvoice !== null} onClick={() => downloadInvoice(agreement, invoice)} className="flex items-center justify-center gap-2 rounded-xl border border-line px-4 py-2 text-sm font-semibold text-ink hover:border-brand-500 hover:text-brand-500 disabled:opacity-60"><Download size={15} /> {downloadingInvoice === invoice.id ? "Preparing PDF…" : "Download invoice PDF"}</button>}
                    </div>
                  </article>;
                })}
              </div>
            </section>
          ))}
        </div>
        {notice && <p role="status" className="mt-6 rounded-xl border border-amber-400/20 bg-amber-400/5 p-4 text-sm text-amber-700">{notice}</p>}
      </div>
    </main>
  );
}
