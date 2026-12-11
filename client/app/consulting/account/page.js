"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Clock3, ExternalLink, FileText, LogOut } from "lucide-react";
import { supabase } from "../../../lib/supabase";
import { getConsultingPortal } from "../../../lib/api";

function money(paise, currency = "INR") {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency }).format(Number(paise) / 100);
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
  const [authMode, setAuthMode] = useState("signIn");
  const [authenticating, setAuthenticating] = useState(false);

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
  }, [accessToken]);

  const currentPortal = accessToken && portal?.accessToken === accessToken ? portal : null;
  const agreements = currentPortal?.agreements ?? [];

  async function authenticate(event) {
    event.preventDefault();
    setNotice("");
    setAuthenticating(true);
    const credentials = { email: email.trim().toLowerCase(), password };
    const { data, error } = authMode === "signUp"
      ? await supabase.auth.signUp(credentials)
      : await supabase.auth.signInWithPassword(credentials);
    setAuthenticating(false);
    if (error) {
      setNotice(error.message);
    } else if (authMode === "signUp" && !data.session) {
      setNotice("Check your email to confirm the account, then sign in with the same address used for your consulting agreement.");
    }
  }

  async function signOut() {
    await supabase.auth.signOut();
  }

  return (
    <main className="min-h-screen bg-[#020304] px-5 py-28 text-white sm:px-6">
      <div className="mx-auto max-w-5xl">
        <Link href="/consulting" className="text-sm text-blue-400">← Consulting overview</Link>
        <div className="mt-7 flex flex-wrap items-end justify-between gap-4">
          <div><p className="text-sm uppercase tracking-[.2em] text-white/40">Private client portal</p><h1 className="mt-2 text-4xl font-black">Consulting invoices</h1></div>
          {accessToken && <button onClick={signOut} className="flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm text-white/70"><LogOut size={15} /> Sign out</button>}
        </div>

        {accessToken === null && (
          <form onSubmit={authenticate} className="mt-10 max-w-md rounded-3xl border border-white/10 bg-white/[.03] p-6">
            <h2 className="text-xl font-bold">{authMode === "signUp" ? "Create client account" : "Sign in"}</h2>
            <p className="mt-2 text-sm leading-6 text-white/50">{authMode === "signUp" ? "Create an account using the email address on your consulting agreement." : "Use the email address on your consulting agreement."}</p>
            <input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Email address" className="mt-5 w-full rounded-xl border border-white/10 bg-white/5 p-3 outline-none focus:border-blue-400" />
            <input required minLength="6" type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Password" className="mt-3 w-full rounded-xl border border-white/10 bg-white/5 p-3 outline-none focus:border-blue-400" />
            <button disabled={authenticating} className="mt-5 w-full rounded-xl bg-blue-500 p-3 font-semibold disabled:cursor-wait disabled:opacity-60">{authenticating ? "Please wait…" : authMode === "signUp" ? "Create account" : "Sign in"}</button>
            <button type="button" onClick={() => { setAuthMode(authMode === "signUp" ? "signIn" : "signUp"); setNotice(""); }} className="mt-3 w-full text-sm text-blue-400">{authMode === "signUp" ? "Already have an account? Sign in" : "Create client account"}</button>
          </form>
        )}

        {accessToken === undefined && <p role="status" className="mt-10 text-white/65">Checking your sign-in…</p>}
        {accessToken && !currentPortal && <p role="status" className="mt-10 text-white/65">Loading consulting invoices…</p>}
        {currentPortal?.error && <p role="alert" className="mt-10 rounded-xl border border-amber-400/20 p-4 text-sm text-amber-200">Could not load consulting invoices. {currentPortal.error}</p>}
        {currentPortal?.agreements?.length === 0 && <div className="mt-10 rounded-3xl border border-dashed border-white/15 p-8 text-white/55"><p className="font-semibold text-white">No consulting agreement is linked yet.</p><p className="mt-2 text-sm leading-6">Your account email must match the address used by the consultant. Contact support if your agreement was created with another address.</p></div>}

        <div className="mt-10 space-y-8">
          {agreements.map((agreement) => (
            <section key={agreement.id} className="overflow-hidden rounded-3xl border border-white/10 bg-white/[.025]">
              <div className="border-b border-white/10 p-6 sm:p-8">
                <div className="flex flex-wrap justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[.18em] text-blue-400">{agreement.status} agreement</p><h2 className="mt-2 text-2xl font-bold">{agreement.service_description}</h2></div><div className="text-right"><p className="text-2xl font-black">{money(agreement.monthly_fee_paise, agreement.currency)}</p><p className="text-sm text-white/45">per month · {agreement.duration_months} month{agreement.duration_months > 1 ? "s" : ""}</p></div></div>
              </div>
              <div className="divide-y divide-white/10">
                {agreement.invoices.map((invoice) => {
                  const paid = invoice.status === "paid";
                  return <article key={invoice.id} className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
                    <div className="flex gap-3"><div className={`mt-0.5 ${paid ? "text-emerald-400" : "text-amber-300"}`}>{paid ? <CheckCircle2 /> : <Clock3 />}</div><div><h3 className="font-semibold">Month {invoice.cycle_number} invoice</h3><p className="mt-1 text-sm text-white/45">Service {date(invoice.service_period_start)} – {date(invoice.service_period_end)} · Due {date(invoice.due_date)}</p><p className="mt-1 text-sm font-medium">{money(invoice.amount_paise, invoice.currency)} · GST not applicable · <span className="capitalize">{invoice.status}</span></p></div></div>
                    {invoice.payment_url ? <a href={invoice.payment_url} target="_blank" rel="noopener noreferrer" className={`flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold ${paid ? "border border-emerald-400/25 text-emerald-300" : "bg-blue-500"}`}>{paid ? "View paid invoice" : "Pay with Razorpay"} <ExternalLink size={15} /></a> : <span className="flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2 text-sm text-white/55"><FileText size={15} /> {`Reminder ${date(invoice.reminder_date)}`}</span>}
                  </article>;
                })}
              </div>
            </section>
          ))}
        </div>
        {notice && <p role="status" className="mt-6 rounded-xl border border-amber-400/20 bg-amber-400/5 p-4 text-sm text-amber-200">{notice}</p>}
      </div>
    </main>
  );
}
