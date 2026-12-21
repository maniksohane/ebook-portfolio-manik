"use client";

import { useMemo, useState } from "react";
import { ArrowDownRight, CheckCircle2, Clock3, RefreshCw, Search, Users } from "lucide-react";

function money(value, currency) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency, currencyDisplay: currency === "INR" ? "symbol" : "code" }).format(value / 100);
}

function monthOf(invoice) {
  return (invoice.billing_month || invoice.service_period_start).slice(0, 7);
}

function monthLabel(month) {
  return new Date(`${month}-01T12:00:00`).toLocaleDateString("en-IN", { month: "long", year: "numeric" });
}

function totals(invoices) {
  return Object.entries(invoices.reduce((sum, invoice) => {
    sum[invoice.currency] = (sum[invoice.currency] || 0) + Number(invoice.amount_paise);
    return sum;
  }, {})).sort(([a], [b]) => a.localeCompare(b));
}

function inrEstimate(invoices) {
  if (invoices.some(invoice => invoice.currency !== "INR" && !(Number(invoice.inr_exchange_rate) > 0))) return null;
  return invoices.reduce((sum, invoice) => sum + Math.round(Number(invoice.amount_paise) * (invoice.currency === "INR" ? 1 : Number(invoice.inr_exchange_rate))), 0);
}

function PaymentAmounts({ invoices, empty = "—", showEstimate = false }) {
  const amounts = totals(invoices);
  const converted = inrEstimate(invoices);
  if (!amounts.length) return <span className="text-muted">{empty}</span>;
  return <div className="space-y-1">{amounts.map(([currency, amount]) => <div key={currency} className="font-semibold tabular-nums">{money(amount, currency)}</div>)}{showEstimate && amounts.some(([currency]) => currency !== "INR") && <p className="text-xs font-normal text-muted">{converted === null ? "INR estimate unavailable" : `≈ ${money(converted, "INR")} reference`}</p>}</div>;
}

export function clientPaymentRows(agreements, month, today) {
  const clients = new Map();
  for (const agreement of agreements) {
    const key = agreement.client_email.toLowerCase();
    const client = clients.get(key) || { name: agreement.client_name, email: agreement.client_email, agreements: [], invoices: [] };
    client.agreements.push(agreement);
    client.invoices.push(...agreement.invoices.filter(invoice => invoice.payment_gateway !== "checkout_test" && (!month || monthOf(invoice) === month)));
    clients.set(key, client);
  }
  return [...clients.values()].map(client => {
    const paid = client.invoices.filter(invoice => invoice.status === "paid");
    const outstanding = client.invoices.filter(invoice => invoice.status === "issued");
    const overdue = outstanding.filter(invoice => invoice.due_date < today);
    const preparing = client.invoices.filter(invoice => ["scheduled", "processing"].includes(invoice.status));
    const status = overdue.length ? "overdue" : outstanding.length ? "outstanding" : preparing.length ? "preparing" : paid.length ? "paid" : "none";
    return { ...client, paid, outstanding, overdue, preparing, status };
  }).sort((a, b) => a.name.localeCompare(b.name));
}

const labels = { paid: "Paid", overdue: "Overdue", outstanding: "Awaiting payment", preparing: "Preparing", none: "No payable invoice" };
const styles = { paid: "bg-emerald-50 text-emerald-700", overdue: "bg-red-50 text-red-700", outstanding: "bg-amber-50 text-amber-800", preparing: "bg-sky-50 text-sky-700", none: "bg-stone-100 text-stone-600" };

export default function ConsultingAdminDashboard({ agreements, today, onRefresh, onManage }) {
  const [month, setMonth] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [refreshing, setRefreshing] = useState(false);
  const months = useMemo(() => [...new Set(agreements.flatMap(agreement => agreement.invoices.filter(invoice => invoice.payment_gateway !== "checkout_test").map(monthOf)))].sort().reverse(), [agreements]);
  const clients = useMemo(() => clientPaymentRows(agreements, month, today), [agreements, month, today]);
  const paid = clients.flatMap(client => client.paid);
  const outstanding = clients.flatMap(client => client.outstanding);
  const overdue = clients.flatMap(client => client.overdue);
  const activeCount = clients.filter(client => client.agreements.some(agreement => agreement.status === "active")).length;
  const visible = clients.filter(client => (filter === "all" || client.status === filter || (filter === "outstanding" && client.status === "overdue")) && `${client.name} ${client.email}`.toLowerCase().includes(search.trim().toLowerCase()));

  async function refresh() {
    setRefreshing(true);
    try { await onRefresh(); } finally { setRefreshing(false); }
  }

  return <section className="mt-8" aria-label="Payment overview">
    <div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-2xl font-bold">Payment overview</h2><p className="mt-1 text-sm text-muted">Track verified payments and amounts due by client.</p></div><button type="button" onClick={refresh} disabled={refreshing} className="inline-flex items-center gap-2 rounded-xl border border-line bg-white px-4 py-2.5 text-sm font-semibold disabled:opacity-60"><RefreshCw size={16} className={refreshing ? "animate-spin" : ""} /> Refresh</button></div>
    <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <div className="rounded-2xl border border-line bg-white p-5"><div className="flex items-center justify-between text-sm text-muted">Active clients <Users size={18} className="text-brand-500" /></div><p className="mt-3 text-3xl font-black tabular-nums">{activeCount}</p><p className="mt-2 text-xs text-muted">{clients.length} total clients</p></div>
      <div className="rounded-2xl border border-emerald-200 bg-white p-5"><div className="flex items-center justify-between text-sm text-muted">Paid <CheckCircle2 size={18} className="text-emerald-600" /></div><div className="mt-3 text-xl font-bold text-emerald-700"><PaymentAmounts invoices={paid} empty="0" showEstimate /></div><p className="mt-2 text-xs text-muted">{paid.length} paid invoices · {clients.filter(client => client.paid.length).length} clients</p></div>
      <div className="rounded-2xl border border-amber-200 bg-white p-5"><div className="flex items-center justify-between text-sm text-muted">Outstanding <Clock3 size={18} className="text-amber-600" /></div><div className="mt-3 text-xl font-bold text-amber-800"><PaymentAmounts invoices={outstanding} empty="0" showEstimate /></div><p className="mt-2 text-xs text-muted">{outstanding.length} invoices awaiting payment</p></div>
      <div className="rounded-2xl border border-red-200 bg-white p-5"><div className="flex items-center justify-between text-sm text-muted">Overdue <ArrowDownRight size={18} className="text-red-600" /></div><div className="mt-3 text-xl font-bold text-red-700"><PaymentAmounts invoices={overdue} empty="0" showEstimate /></div><p className="mt-2 text-xs text-muted">{overdue.length} overdue invoices</p></div>
    </div>
    <div className="mt-6 overflow-hidden rounded-3xl border border-line bg-white">
      <div className="flex flex-wrap items-end gap-3 border-b border-line p-5"><label className="flex min-w-[220px] flex-1 flex-col gap-1 text-xs font-semibold text-muted">Client search<span className="flex items-center gap-2 rounded-xl border border-line px-3 py-2.5 text-ink"><Search size={17} className="text-muted" /><input value={search} onChange={event => setSearch(event.target.value)} placeholder="Name or email" className="w-full bg-transparent text-sm outline-none" /></span></label><label className="flex flex-col gap-1 text-xs font-semibold text-muted">Billing month<select value={month} onChange={event => setMonth(event.target.value)} className="rounded-xl border border-line bg-white px-3 py-2.5 text-sm text-ink"><option value="">All months</option>{months.map(value => <option key={value} value={value}>{monthLabel(value)}</option>)}</select></label><label className="flex flex-col gap-1 text-xs font-semibold text-muted">Payment status<select value={filter} onChange={event => setFilter(event.target.value)} className="rounded-xl border border-line bg-white px-3 py-2.5 text-sm text-ink"><option value="all">All statuses</option>{Object.entries(labels).map(([key, label]) => <option key={key} value={key}>{label}</option>)}</select></label></div>
      <div className="overflow-x-auto"><table className="w-full min-w-[760px] text-left text-sm"><thead className="bg-stone-50 text-xs uppercase tracking-wide text-muted"><tr>{["Client", "Payment status", "Paid", "Outstanding", "Invoices", ""].map((label, i) => <th key={i} scope="col" className="px-5 py-3 font-semibold">{label}</th>)}</tr></thead><tbody className="divide-y divide-line">{visible.map(client => <tr key={client.email} className="align-top hover:bg-stone-50/60"><td className="px-5 py-4"><p className="font-bold">{client.name}</p><p className="mt-1 text-xs text-muted">{client.email}</p></td><td className="px-5 py-4"><span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${styles[client.status]}`}>{labels[client.status]}</span>{client.paid.length > 0 && client.status !== "paid" && <p className="mt-2 text-xs text-emerald-700">{client.paid.length} paid</p>}</td><td className="px-5 py-4 text-emerald-700"><PaymentAmounts invoices={client.paid} /></td><td className="px-5 py-4 text-amber-800"><PaymentAmounts invoices={client.outstanding} /></td><td className="px-5 py-4"><span className="font-semibold">{client.paid.length}/{client.paid.length + client.outstanding.length}</span><p className="text-xs text-muted">paid / payable</p></td><td className="px-5 py-4 text-right"><button type="button" onClick={() => onManage(client.email)} className="whitespace-nowrap rounded-lg border border-line px-3 py-2 text-xs font-semibold hover:border-brand-500 hover:text-brand-500">Manage</button></td></tr>)}</tbody></table></div>
      {!visible.length && <div className="p-8 text-center text-sm text-muted">{clients.length ? "No clients match these filters." : "No consulting clients yet. Create a client and agreement to get started."}</div>}
      <div className="border-t border-line px-5 py-3 text-xs text-muted">{visible.length} of {clients.length} clients · Sandbox invoices excluded · INR estimates use the invoice’s recorded rate.</div>
    </div>
  </section>;
}
