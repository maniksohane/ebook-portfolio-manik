"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { createConsultingAgreement, createConsultingClient, deleteConsultingAgreement, getConsultingAgreements, getConsultingExchangeRate, getConsultingGatewaySettings, releaseConsultingInvoice, resendConsultingReminder, resetConsultingClientPassword } from "../../../lib/api";
import ConsultingAdminDashboard from "../../../components/ConsultingAdminDashboard";

const today = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
const field = "mt-2 w-full rounded-xl border border-line bg-white p-3 text-ink";
const modes = { fixed: "Fixed monthly", hourly: "Hourly", manual: "Manual amount", legacy: "Scheduled monthly" };
const currencies = { INR: "Indian Rupee", CAD: "Canadian Dollar", USD: "US Dollar", GBP: "British Pound", EUR: "Euro", AUD: "Australian Dollar", SGD: "Singapore Dollar" };
const emptyAccount = { name: "", email: "", password: "" };
const adminViews = [["overview", "Payment overview"], ["manage", "Agreements & invoices"], ["setup", "Client setup"], ["password", "Reset password"]];

const initial = {
  clientName: "", clientEmail: "", clientPhone: "", billingMode: "fixed", currency: "INR", monthlyFee: "", hourlyRate: "", durationMonths: "",
  startMonth: today().slice(0, 7), serviceDescription: "Project support and technical discussions",
};

function money(paise, currency = "INR") {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency, currencyDisplay: currency === "INR" ? "symbol" : "code" }).format(Number(paise) / 100);
}
function date(value) { return new Date(`${value}T12:00:00+05:30`).toLocaleDateString("en-IN", { dateStyle: "medium" }); }

function PasswordField({ value, onChange }) {
  return <label className="block text-sm">Custom password (optional)
    <input type="password" autoComplete="new-password" minLength={8} maxLength={72} className={field} value={value} onChange={event => onChange(event.target.value)} />
    <span className="mt-1 block text-xs text-muted">Leave blank to generate a password using the client’s first name, today’s date, and a random suffix.</span>
  </label>;
}

function ClientCredentials({ credentials, title, onHide }) {
  return <div className="mt-4 rounded-xl border border-emerald-400/30 p-4">
    <strong className="text-emerald-700">{title}</strong>
    <p className="mt-2 break-all text-sm">{credentials.email}</p>
    <p className="mt-2 break-all font-mono text-sm">{credentials.password}</p>
    <p className="mt-2 text-xs text-muted">Copy and share privately. The password is shown once.</p>
    <button type="button" onClick={onHide} className="mt-2 text-brand-500">Hide credentials</button>
  </div>;
}

function ResetPasswordForm({ initialEmail }) {
  const [email, setEmail] = useState(initialEmail);
  const [password, setPassword] = useState("");
  const [credentials, setCredentials] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function reset(event) {
    event.preventDefault();
    const recipient = email.trim().toLowerCase();
    if (!window.confirm(`Replace the client portal password for ${recipient}?`)) return;
    setBusy(true);
    setError("");
    setCredentials(null);
    try {
      const result = await resetConsultingClientPassword({ email: recipient, password });
      setCredentials(result.credentials);
      setPassword("");
    } catch (failure) { setError(failure.message); }
    finally { setBusy(false); }
  }

  return <form onSubmit={reset} className="mt-8 max-w-xl rounded-3xl border border-line bg-white p-6 sm:p-8">
    <h2 className="text-xl font-bold">Reset client password</h2>
    <p className="mt-2 text-sm text-muted">Set a new password for an existing consulting login.</p>
    <fieldset disabled={busy} className="mt-5 grid gap-4">
      <label className="text-sm">Client email<input required type="email" className={field} value={email} onChange={event => setEmail(event.target.value)} /></label>
      <PasswordField value={password} onChange={setPassword} />
      <button className="justify-self-start rounded-xl bg-brand-500 px-5 py-3 font-semibold text-white disabled:opacity-50">{busy ? "Resetting…" : "Reset password"}</button>
    </fieldset>
    {error && <p role="alert" className="mt-4 text-sm text-red-700">{error}</p>}
    {credentials && <ClientCredentials credentials={credentials} title="Client password reset" onHide={() => setCredentials(null)} />}
  </form>;
}

function useInrQuote(currency) {
  const [result, setResult] = useState(null);
  useEffect(() => {
    if (currency === "INR") return;
    let active = true;
    getConsultingExchangeRate(currency).then(
      ({ quote }) => { if (active) setResult({ currency, quote }); },
      () => { if (active) setResult({ currency, unavailable: true }); },
    );
    return () => { active = false; };
  }, [currency]);
  return result?.currency === currency ? result : null;
}

function InrEstimate({ amount, currency, result, manualRate = "" }) {
  if (currency === "INR" || !Number.isFinite(amount) || amount <= 0) return null;
  const rate = manualRate !== "" ? Number(manualRate) : result?.quote?.rate;
  if (!Number.isFinite(rate) || rate <= 0) return <p className="mt-2 text-xs text-muted">{result?.unavailable ? "Reference rate unavailable. Enter a manual INR rate when releasing the invoice." : "Loading INR estimate…"}</p>;
  return <p className="mt-2 text-sm text-emerald-700">≈ {money(Math.round(amount * rate))} <span className="text-xs text-muted">({manualRate ? "manual rate" : `reference rate, ${date(result.quote.date)}`})</span></p>;
}

function DeleteAgreement({ agreement, onDeleted }) {
  const dialog = useRef(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const invoices = agreement.invoices;
  const open = invoices.filter(invoice => ["issued", "scheduled"].includes(invoice.status));
  const paid = invoices.some(invoice => invoice.status === "paid" || invoice.razorpay_payment_id);

  async function remove() {
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      const result = await deleteConsultingAgreement(agreement.id, invoices.map(invoice => invoice.id));
      dialog.current?.close();
      onDeleted(agreement, result.cancelledInvoices);
    } catch (failure) {
      setError(failure.message);
    } finally { setBusy(false); }
  }

  return <>
    <button type="button" disabled={busy} onClick={() => { setError(""); dialog.current.showModal(); }}
      className="rounded-lg border border-red-200 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-50 disabled:opacity-50">
      Delete agreement
    </button>
    <dialog ref={dialog} aria-labelledby={"delete-title-" + agreement.id} onCancel={event => { if (busy) event.preventDefault(); }}
      className="m-auto max-h-[85vh] w-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-3xl bg-white p-6 text-ink shadow-xl backdrop:bg-black/50">
      <h3 id={"delete-title-" + agreement.id} className="text-xl font-bold">Delete agreement for {agreement.client_name}?</h3>
      <p className="mt-2 break-words text-sm text-muted">{agreement.client_email} · Starts {date(agreement.first_due_date)}</p>
      <p className="mt-3 text-sm font-semibold">{agreement.service_description}</p>
      {paid ? <p className="mt-4 text-sm">This agreement has a recorded payment. It must stay available for payment history.</p> : <>
        <p className="mt-4 text-sm">This removes the agreement from both portals and stops billing reminders. The client keeps their login. Billing records are retained for reconciliation.</p>
        {open.length > 0 && <div className="mt-4 rounded-xl bg-red-50 p-4 text-sm text-red-900">
          <p className="font-semibold">These unpaid invoices will be cancelled:</p>
          <ul className="mt-2 space-y-1">{open.map(invoice => <li key={invoice.id}>{money(invoice.amount_paise, invoice.currency)} · Due {date(invoice.due_date)} {invoice.payment_gateway === "checkout_test" && "(test)"}</li>)}</ul>
          <p className="mt-2 text-xs">A checkout already open in Razorpay may still finish.</p>
        </div>}
      </>}
      {error && <p role="alert" className="mt-4 text-sm text-red-700">{error}</p>}
      <div className="mt-6 flex flex-wrap justify-end gap-3">
        <button type="button" disabled={busy} onClick={() => dialog.current.close()} className="rounded-xl border border-line px-4 py-2.5 text-sm font-semibold">{paid ? "Close" : "Keep agreement"}</button>
        {!paid && <button type="button" disabled={busy} onClick={remove} className="rounded-xl bg-red-700 px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-50">{busy ? "Checking payments…" : "Confirm deletion"}</button>}
      </div>
    </dialog>
  </>;
}

function ReleaseForm({ agreement, gateway, onComplete }) {
  const [form, setForm] = useState({ billingMonth: today().slice(0, 7), dueDate: today(), hours: "", amount: "", manualInrRate: "", testPayment: false });
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const change = (key, value) => setForm(current => ({ ...current, [key]: value }));
  const currency = agreement.currency;
  const rate = useInrQuote(currency);
  const total = agreement.billing_mode === "fixed" ? Number(agreement.monthly_fee_paise)
    : agreement.billing_mode === "hourly" ? Math.round(Number(form.hours) * agreement.hourly_rate_paise) : Math.round(Number(form.amount) * 100);
  async function release(event) {
    event.preventDefault();
    if (!window.confirm(`Release ${money(total, currency)} for ${form.billingMonth} to ${agreement.client_email}? ${form.testPayment ? "This is a TEST invoice and no real funds will be collected." : "The client will receive a payable invoice email."}`)) return;
    setBusy(true);
    setMessage("");
    try {
      const result = await releaseConsultingInvoice(agreement.id, form);
      setMessage(result.emailSent ? "Invoice released and email sent." : "Invoice saved. Check its status and retry the email below.");
      await onComplete();
    } catch (error) { setMessage(error.message); }
    finally { setBusy(false); }
  }
  return <form onSubmit={release} className="mt-5 rounded-xl border border-brand-400/20 bg-brand-500/5 p-4">
    <h3 className="font-semibold">Release monthly invoice</h3>
    <p className="mt-1 text-sm text-muted">{gateway?.live ? "New invoices use Consultancy Services’ Razorpay Standard Checkout." : "New invoices use the existing hosted payment link until consulting live checkout is configured."}</p>
    {gateway?.test && <label className="mt-3 flex items-center gap-2 text-sm font-semibold text-amber-700"><input type="checkbox" checked={form.testPayment} onChange={e => change("testPayment", e.target.checked)} /> Release a test invoice (no real funds)</label>}
    <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      <label className="text-sm">Billing month<input required className={field} type="month" min={agreement.first_due_date.slice(0, 7)} value={form.billingMonth} onChange={e => change("billingMonth", e.target.value)} /></label>
      <label className="text-sm">Payment due date<input required className={field} type="date" value={form.dueDate} onChange={e => change("dueDate", e.target.value)} /></label>
      {agreement.billing_mode === "hourly" && <label className="text-sm">Billable hours<input required className={field} type="number" min="0.01" max="744" step=".01" value={form.hours} onChange={e => change("hours", e.target.value)} /></label>}
      {agreement.billing_mode === "manual" && <label className="text-sm">Invoice amount ({currency})<input required className={field} type="number" min="1" step=".01" value={form.amount} onChange={e => change("amount", e.target.value)} /></label>}
      <div className="self-end"><p className="text-xs text-muted">Invoice total</p><p className="mt-2 text-xl font-bold">{money(total || 0, currency)}</p><InrEstimate amount={total} currency={currency} result={rate} manualRate={form.manualInrRate} /></div>
    </div>
    {currency !== "INR" && <label className="mt-3 block max-w-sm text-sm">INR per 1 {currency} (optional override)<input className={field} type="number" min="0.00000001" max="10000" step="0.00000001" value={form.manualInrRate} onChange={e => change("manualInrRate", e.target.value)} placeholder={rate?.quote?.rate?.toString() || "Enter rate if lookup fails"} /><span className="mt-1 block text-xs text-muted">Reference conversion is recorded when released. Actual Razorpay settlement can differ.</span></label>}
    <button disabled={busy || total < 100} className="mt-4 rounded-xl bg-brand-500 text-white px-5 py-3 font-semibold disabled:opacity-50">{busy ? "Releasing…" : "Release & email invoice"}</button>
    {message && <p role="status" className="mt-3 text-sm text-brand-500">{message}</p>}
  </form>;
}

export default function ConsultingAdminPage() {
  const [form, setForm] = useState(initial);
  const [agreements, setAgreements] = useState([]);
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const [sending, setSending] = useState(null);
  const [access, setAccess] = useState("loading");
  const [gateway, setGateway] = useState(null);
  const [account, setAccount] = useState(emptyAccount);
  const [credentials, setCredentials] = useState(null);
  const [accountBusy, setAccountBusy] = useState(false);
  const [view, setView] = useState("overview");
  const [manageEmail, setManageEmail] = useState("");
  const [resetEmail, setResetEmail] = useState("");
  const agreementQuote = useInrQuote(form.currency);

  async function load() {
    try { setAgreements((await getConsultingAgreements()).agreements || []); setAccess("authorized"); }
    catch (error) { setNotice(error.message); setAccess("denied"); }
  }
  useEffect(() => {
    load();
    getConsultingGatewaySettings().then(setGateway, () => setGateway(null));
  }, []);
  function change(key, value) { setForm((current) => ({ ...current, [key]: value })); }

  async function createClient(event) {
    event.preventDefault();
    setAccountBusy(true); setCredentials(null); setNotice("");
    try {
      const { credentials } = await createConsultingClient(account);
      setCredentials(credentials);
      setForm(current => ({ ...current, clientName: account.name, clientEmail: account.email }));
      setAccount(emptyAccount);
    } catch (error) { setNotice(error.message); }
    finally { setAccountBusy(false); }
  }

  async function submit(event) {
    event.preventDefault(); setBusy(true); setNotice("");
    try {
      await createConsultingAgreement(form);
      setManageEmail(form.clientEmail.trim().toLowerCase()); setView("manage"); setForm(initial); setNotice("Agreement saved. Release an invoice when ready."); await load();
    } catch (error) { setNotice(error.message); }
    finally { setBusy(false); }
  }

  async function remind(invoice) {
    setSending(invoice.id); setNotice("");
    try { await resendConsultingReminder(invoice.id); setNotice("Payment reminder sent with the Razorpay invoice link."); await load(); }
    catch (error) { setNotice(error.message); }
    finally { setSending(null); }
  }

  function manageClient(email = "") { setManageEmail(email); setView("manage"); }
  function agreementDeleted(agreement, count) {
    setAgreements(current => current.filter(item => item.id !== agreement.id));
    setNotice("Deleted the agreement for " + agreement.client_name + ". " + count + (count === 1 ? " unpaid invoice cancelled." : " unpaid invoices cancelled."));
  }
  function openPasswordReset(email = "") { setResetEmail(email); setView("password"); }
  function selectView(nextView) {
    setCredentials(null);
    if (nextView === "manage") manageClient();
    else if (nextView === "password") openPasswordReset();
    else setView(nextView);
  }
  const managedAgreements = agreements.filter(agreement => !manageEmail || agreement.client_email.toLowerCase() === manageEmail.toLowerCase());

  return (
    <main className="min-h-screen bg-paper px-5 py-24 text-ink sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-4"><div><Link href="/admin" className="text-sm text-brand-500">← E-book administration</Link><h1 className="mt-5 text-4xl font-black">Consultancy Services</h1><p className="mt-2 text-muted">Client billing and payment management</p></div><Link href="/consulting/account" className="rounded-full border border-line px-5 py-2.5 text-sm">View client portal</Link></div>

        {access === "loading" && <p className="mt-8 text-muted">Checking administrator access…</p>}
        {access === "denied" && <div className="mt-8 rounded-xl border border-line p-6"><h2 className="font-bold">Administrator access required</h2><p className="mt-2 text-muted">{notice}</p><Link href="/account" className="mt-4 inline-block rounded-lg bg-brand-500 text-white px-4 py-2">Sign in to admin account</Link></div>}
        {access === "authorized" && <>
        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-3"><nav aria-label="Consulting administration" className="flex flex-wrap gap-2">{adminViews.map(([key, label]) => <button key={key} type="button" aria-current={view === key ? "page" : undefined} onClick={() => selectView(key)} className={`rounded-xl px-4 py-2.5 text-sm font-semibold ${view === key ? "bg-ink text-white" : "text-muted hover:bg-white hover:text-ink"}`}>{label}</button>)}</nav><div className="flex items-center gap-3"><span className={`rounded-full px-3 py-1 text-xs font-semibold ${gateway?.live ? "bg-emerald-50 text-emerald-700" : "bg-stone-100 text-stone-600"}`}>{gateway?.live ? "Razorpay live" : "Gateway status unavailable"}</span><button type="button" onClick={() => selectView("setup")} className="rounded-xl bg-brand-500 px-4 py-2.5 text-sm font-semibold text-white">+ New client</button></div></div>

        {notice && <p role="status" className="mt-5 rounded-xl border border-brand-400/20 bg-brand-400/5 p-4 text-sm text-brand-500">{notice}</p>}

        {view === "overview" && <ConsultingAdminDashboard agreements={agreements} today={today()} onRefresh={load} onManage={manageClient} />}
        {view === "password" && <ResetPasswordForm key={resetEmail} initialEmail={resetEmail} />}

        {view === "setup" && <>
        <form onSubmit={createClient} className="mt-8 rounded-3xl border border-line bg-white p-6 sm:p-8">
          <h2 className="text-xl font-bold">Create client login</h2>
          <p className="mt-2 text-sm text-muted">Generate credentials to share privately. Existing website accounts can use their current login.</p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <label className="text-sm">Client name<input required className={field} value={account.name} onChange={e => setAccount(a => ({ ...a, name: e.target.value }))} /></label>
            <label className="text-sm">Email<input required type="email" className={field} value={account.email} onChange={e => setAccount(a => ({ ...a, email: e.target.value }))} /></label>
            <PasswordField value={account.password} onChange={password => setAccount(current => ({ ...current, password }))} />
          </div>
          <button disabled={accountBusy} className="mt-4 rounded-xl bg-brand-500 text-white px-5 py-3 font-semibold disabled:opacity-50">{accountBusy ? "Creating…" : "Create client login"}</button>
          {credentials && <ClientCredentials credentials={credentials} title="Client login created" onHide={() => setCredentials(null)} />}
        </form>

        <form onSubmit={submit} className="mt-10 rounded-3xl border border-line bg-white p-6 sm:p-8">
          <h2 className="text-xl font-bold">Set up billing agreement</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <label className="text-sm text-muted">Client name<input required value={form.clientName} onChange={(e) => change("clientName", e.target.value)} className="mt-2 w-full rounded-xl border border-line bg-white p-3 text-ink" /></label>
            <label className="text-sm text-muted">Client email<input required type="email" value={form.clientEmail} onChange={(e) => change("clientEmail", e.target.value)} className="mt-2 w-full rounded-xl border border-line bg-white p-3 text-ink" /></label>
            <label className="text-sm text-muted">Client phone<input required type="tel" value={form.clientPhone} onChange={(e) => change("clientPhone", e.target.value)} placeholder="+91 98765 43210" className="mt-2 w-full rounded-xl border border-line bg-white p-3 text-ink" /></label>
            <label className="text-sm text-muted">Billing method<select className={field} value={form.billingMode} onChange={e => change("billingMode", e.target.value)}>{Object.entries(modes).filter(([key]) => key !== "legacy").map(([key, label]) => <option key={key} value={key}>{label}</option>)}</select></label>
            <label className="text-sm text-muted">Invoice currency<select className={field} value={form.currency} onChange={e => change("currency", e.target.value)}>{Object.entries(currencies).map(([code, label]) => <option key={code} value={code}>{code} – {label}</option>)}</select></label>
            {form.billingMode === "fixed" && <label className="text-sm text-muted">Monthly fee ({form.currency})<input required type="number" min="1" step="0.01" value={form.monthlyFee} onChange={e => change("monthlyFee", e.target.value)} className={field} /><InrEstimate amount={Number(form.monthlyFee) * 100} currency={form.currency} result={agreementQuote} /></label>}
            {form.billingMode === "hourly" && <label className="text-sm text-muted">Rate per hour ({form.currency})<input required type="number" min="1" step="0.01" value={form.hourlyRate} onChange={e => change("hourlyRate", e.target.value)} className={field} /><InrEstimate amount={Number(form.hourlyRate) * 100} currency={form.currency} result={agreementQuote} /></label>}
            {form.billingMode === "manual" && <p className="self-end text-sm text-muted">Enter a custom amount when releasing each invoice.</p>}
            <label className="text-sm text-muted">Start month<input required type="month" value={form.startMonth} onChange={e => change("startMonth", e.target.value)} className={field} /></label>
            <label className="text-sm text-muted">Term in months (optional)<input type="number" min="1" max="120" placeholder="Ongoing" value={form.durationMonths} onChange={e => change("durationMonths", e.target.value)} className={field} /></label>
            <label className="text-sm text-muted md:col-span-2">Service description<textarea required rows="3" value={form.serviceDescription} onChange={(e) => change("serviceDescription", e.target.value)} className="mt-2 w-full rounded-xl border border-line bg-white p-3 text-ink" /></label>
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3"><p className="text-sm text-muted">GST will be recorded as not applicable.</p><button disabled={busy} className="rounded-xl bg-brand-500 text-white px-6 py-3 font-semibold disabled:opacity-50">{busy ? "Creating…" : "Create agreement"}</button></div>
        </form>
        </>}

        {view === "manage" && <>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-2xl font-bold">Agreements & invoices</h2><p className="mt-1 text-sm text-muted">{manageEmail || "All consulting clients"}</p></div>{manageEmail && <button type="button" onClick={() => setManageEmail("")} className="rounded-xl border border-line bg-white px-4 py-2 text-sm font-semibold">Show all clients</button>}</div>
        {!managedAgreements.length && <p className="mt-4 text-muted">{manageEmail ? "No agreements for this client." : "No agreements yet."}</p>}
        <div className="mt-6 space-y-6">
          {managedAgreements.map((agreement) => <section key={agreement.id} className="rounded-3xl border border-line bg-white p-6 sm:p-8">
            <div className="flex flex-wrap justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[.18em] text-brand-500">{modes[agreement.billing_mode || "legacy"]} · {agreement.currency} · {agreement.status}</p><h2 className="mt-2 text-xl font-bold">{agreement.client_name}</h2><p className="mt-1 text-sm text-muted">{agreement.client_email} · {agreement.client_phone}</p></div><div className="text-right"><p className="text-xl font-black">{agreement.billing_mode === "manual" ? "Custom per invoice" : agreement.billing_mode === "hourly" ? money(agreement.hourly_rate_paise, agreement.currency) + "/hour" : money(agreement.monthly_fee_paise, agreement.currency) + "/month"}</p><p className="text-sm text-muted">{agreement.duration_months ? agreement.duration_months + " month term" : "Ongoing"}</p></div></div>
            {agreement.billing_mode && agreement.billing_mode !== "legacy" && agreement.status === "active" && <ReleaseForm agreement={agreement} gateway={gateway} onComplete={load} />}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <button type="button" onClick={() => openPasswordReset(agreement.client_email)} className="rounded-lg border border-line px-4 py-2 text-sm font-semibold hover:border-brand-500 hover:text-brand-500">Reset client password</button>
              <DeleteAgreement agreement={agreement} onDeleted={agreementDeleted} />
            </div>
            <div className="mt-6 divide-y divide-white/10 rounded-2xl border border-line">
              {!agreement.invoices.length && <p className="p-4 text-sm text-muted">No invoices released for this agreement.</p>}
              {agreement.invoices.map((invoice) => <div key={invoice.id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"><div><p className="font-semibold">{invoice.billing_month?.slice(0, 7) || "Month " + invoice.cycle_number}: {money(invoice.amount_paise, invoice.currency)} · <span className="capitalize">{invoice.status}</span>{invoice.payment_gateway === "checkout_test" && <span className="ml-2 rounded-md bg-amber-100 px-2 py-1 text-xs font-semibold text-amber-800">TEST ONLY</span>}</p>{invoice.inr_exchange_rate && <p className="mt-1 text-sm text-emerald-700">≈ {money(Math.round(invoice.amount_paise * invoice.inr_exchange_rate))} · {invoice.inr_exchange_rate_source === "manual" ? "Manual" : "Reference"} rate {invoice.inr_exchange_rate} on {date(invoice.inr_exchange_rate_date)}</p>}<p className="mt-1 text-xs text-muted">{invoice.billable_hours != null ? invoice.billable_hours + " hours · " : ""}Due {date(invoice.due_date)}{invoice.reminder_sent_at ? " · Email sent" : ""}</p></div>{invoice.status !== "paid" && !["expired","cancelled"].includes(invoice.status) && <button type="button" disabled={sending === invoice.id} onClick={() => remind(invoice)} className="rounded-lg border border-brand-400/30 px-4 py-2 text-sm text-brand-500 disabled:opacity-50">{sending === invoice.id ? "Sending…" : invoice.reminder_sent_at ? "Resend reminder" : "Send / retry invoice"}</button>}</div>)}
            </div>
          </section>)}
        </div></>}
        </>}
      </div>
    </main>
  );
}
