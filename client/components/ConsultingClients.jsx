"use client";

import { useMemo, useState } from "react";
import { Building2, Mail, Pencil, Phone, Plus, Search, X } from "lucide-react";
import { createConsultingClient, updateConsultingClient } from "../lib/api";

const field = "mt-2 w-full rounded-xl border border-line bg-white p-3 text-ink";
const blank = { name: "", email: "", phone: "", company: "", billingAddress: "", gstin: "", notes: "", createLogin: true, password: "" };

function toForm(client) {
  return {
    name: client.name, email: client.email, phone: client.phone, company: client.company || "",
    billingAddress: client.billing_address || "", gstin: client.gstin || "", notes: client.notes || "", createLogin: false, password: "",
  };
}

export function ClientForm({ client, onSaved, onCancel }) {
  const editing = Boolean(client);
  const [form, setForm] = useState(editing ? toForm(client) : blank);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);
  const change = (key, value) => setForm(current => ({ ...current, [key]: value }));

  async function save(event) {
    event.preventDefault();
    setBusy(true); setError(""); setResult(null);
    try {
      if (editing) {
        const { client: saved } = await updateConsultingClient(client.id, form);
        onSaved(saved, null);
      } else {
        const response = await createConsultingClient(form);
        setResult(response);
        setForm(blank);
        onSaved(response.client, response);
      }
    } catch (failure) { setError(failure.message); }
    finally { setBusy(false); }
  }

  return <form onSubmit={save} className="rounded-3xl border border-line bg-white p-6 sm:p-8">
    <div className="flex items-start justify-between gap-3">
      <div><h2 className="text-xl font-bold">{editing ? `Edit ${client.name}` : "New client account"}</h2>
        <p className="mt-1 text-sm text-muted">{editing ? "Changes apply to future invoices and emails." : "Saves the client’s billing details and, if you choose, a portal login to pay and download invoices."}</p></div>
      {onCancel && <button type="button" onClick={onCancel} aria-label="Close" className="rounded-lg p-2 text-muted hover:bg-stone-100"><X size={18} /></button>}
    </div>
    <fieldset disabled={busy} className="mt-5 grid gap-4 md:grid-cols-2">
      <label className="text-sm text-muted">Contact name<input required maxLength={150} className={field} value={form.name} onChange={e => change("name", e.target.value)} /></label>
      <label className="text-sm text-muted">Company (optional)<input maxLength={150} className={field} value={form.company} onChange={e => change("company", e.target.value)} /></label>
      <label className="text-sm text-muted">Billing email<input required type="email" disabled={editing} className={field + (editing ? " bg-stone-50 text-muted" : "")} value={form.email} onChange={e => change("email", e.target.value)} />{editing && <span className="mt-1 block text-xs">The email is the client’s login and cannot be changed here.</span>}</label>
      <label className="text-sm text-muted">Phone<input required type="tel" placeholder="+91 98765 43210" className={field} value={form.phone} onChange={e => change("phone", e.target.value)} /></label>
      <label className="text-sm text-muted md:col-span-2">Billing address (optional, printed on invoices)<textarea rows={3} maxLength={500} className={field} value={form.billingAddress} onChange={e => change("billingAddress", e.target.value)} /></label>
      <label className="text-sm text-muted">Client GSTIN (optional)<input maxLength={15} className={field + " uppercase"} value={form.gstin} onChange={e => change("gstin", e.target.value.toUpperCase())} placeholder="22AAAAA0000A1Z5" /></label>
      <label className="text-sm text-muted">Private notes (optional)<input maxLength={1000} className={field} value={form.notes} onChange={e => change("notes", e.target.value)} /></label>
      {!editing && <div className="md:col-span-2 rounded-2xl bg-stone-50 p-4">
        <label className="flex items-center gap-2 text-sm font-semibold"><input type="checkbox" checked={form.createLogin} onChange={e => change("createLogin", e.target.checked)} /> Create a client portal login</label>
        {form.createLogin && <label className="mt-3 block text-sm text-muted">Custom password (optional)<input type="password" autoComplete="new-password" minLength={8} maxLength={72} className={field} value={form.password} onChange={e => change("password", e.target.value)} /><span className="mt-1 block text-xs">Leave blank to generate a strong password.</span></label>}
      </div>}
    </fieldset>
    <button disabled={busy} className="mt-5 rounded-xl bg-brand-500 px-5 py-3 font-semibold text-white disabled:opacity-50">{busy ? "Saving…" : editing ? "Save changes" : "Create client"}</button>
    {error && <p role="alert" className="mt-4 text-sm text-red-700">{error}</p>}
    {result?.loginError && <p role="status" className="mt-4 text-sm text-amber-800">Client saved. No new login was created: {result.loginError}</p>}
    {result?.credentials && <div className="mt-4 rounded-xl border border-emerald-400/30 p-4">
      <strong className="text-emerald-700">Client created with a portal login</strong>
      <p className="mt-2 break-all text-sm">{result.credentials.email}</p>
      <p className="mt-2 break-all font-mono text-sm">{result.credentials.password}</p>
      <p className="mt-2 text-xs text-muted">Copy and share privately. The password is shown once.</p>
    </div>}
  </form>;
}

export default function ConsultingClients({ clients, agreements, onChanged, onNewAgreement, onManage }) {
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState(null);
  const [creating, setCreating] = useState(clients.length === 0);
  const counts = useMemo(() => agreements.reduce((map, agreement) => {
    const key = agreement.client_email.toLowerCase();
    const entry = map.get(key) || { active: 0, auto: 0 };
    if (agreement.status === "active") entry.active += 1;
    if (agreement.auto_invoice && agreement.status === "active") entry.auto += 1;
    return map.set(key, entry);
  }, new Map()), [agreements]);
  const term = search.trim().toLowerCase();
  const visible = clients.filter(client => `${client.name} ${client.email} ${client.company || ""}`.toLowerCase().includes(term));

  return <section className="mt-8" aria-label="Clients">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div><h2 className="text-2xl font-bold">Clients</h2><p className="mt-1 text-sm text-muted">Client accounts, billing details and their agreements.</p></div>
      <button type="button" onClick={() => { setEditing(null); setCreating(true); }} className="inline-flex items-center gap-2 rounded-xl bg-brand-500 px-4 py-2.5 text-sm font-semibold text-white"><Plus size={16} /> New client</button>
    </div>
    {(creating || editing) && <div className="mt-5"><ClientForm key={editing?.id || "new"} client={editing} onCancel={clients.length ? () => { setCreating(false); setEditing(null); } : null}
      onSaved={async (saved) => { await onChanged(); if (editing) setEditing(null); }} /></div>}
    <div className="mt-6 overflow-hidden rounded-3xl border border-line bg-white">
      <div className="border-b border-line p-5"><label className="flex max-w-md items-center gap-2 rounded-xl border border-line px-3 py-2.5"><Search size={17} className="text-muted" /><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search name, company or email" className="w-full bg-transparent text-sm outline-none" /></label></div>
      <ul className="divide-y divide-line">{visible.map(client => {
        const count = counts.get(client.email) || { active: 0, auto: 0 };
        return <li key={client.id} className="flex flex-col gap-4 p-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0">
            <p className="font-bold">{client.name}{client.company && <span className="font-normal text-muted"> · {client.company}</span>}</p>
            <p className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted"><span className="inline-flex items-center gap-1"><Mail size={13} />{client.email}</span><span className="inline-flex items-center gap-1"><Phone size={13} />{client.phone}</span>{client.gstin && <span className="inline-flex items-center gap-1"><Building2 size={13} />GSTIN {client.gstin}</span>}</p>
            <p className="mt-2 text-xs">{count.active ? `${count.active} active agreement${count.active === 1 ? "" : "s"}` : "No active agreement"}{count.auto ? ` · ${count.auto} invoicing automatically` : ""}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => { setCreating(false); setEditing(client); }} className="inline-flex items-center gap-1 rounded-lg border border-line px-3 py-2 text-xs font-semibold hover:border-brand-500 hover:text-brand-500"><Pencil size={13} /> Edit</button>
            <button type="button" onClick={() => onNewAgreement(client)} className="rounded-lg border border-line px-3 py-2 text-xs font-semibold hover:border-brand-500 hover:text-brand-500">New agreement</button>
            {count.active > 0 && <button type="button" onClick={() => onManage(client.email)} className="rounded-lg border border-line px-3 py-2 text-xs font-semibold hover:border-brand-500 hover:text-brand-500">Invoices</button>}
          </div>
        </li>;
      })}</ul>
      {!visible.length && <p className="p-8 text-center text-sm text-muted">{clients.length ? "No clients match this search." : "No clients yet. Create the first one above."}</p>}
    </div>
  </section>;
}
