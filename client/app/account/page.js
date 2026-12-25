"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "../../lib/supabase";
import { getPurchases } from "../../lib/api";
import { siteOrigin } from "../../lib/site.mjs";

export default function AccountPage() {
  const [user, setUser] = useState(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [notice, setNotice] = useState("");
  const [purchases, setPurchases] = useState([]);
  const [authMode, setAuthMode] = useState("signIn");
  const [authenticating, setAuthenticating] = useState(false);

  async function load() {
    const { data } = await supabase.auth.getUser();
    setUser(data.user || null);
    if (data.user) {
      try {
        setPurchases((await getPurchases()).purchases);
      } catch (error) {
        setNotice(error.message);
      }
    }
  }

  useEffect(() => {
    load();
    const { data: listener } = supabase.auth.onAuthStateChange(() => load());
    return () => listener.subscription.unsubscribe();
  }, []);

  async function submit(event) {
    event.preventDefault();
    setNotice("");
    if (user) {
      const { error } = await supabase.auth.signOut();
      if (error) setNotice(error.message);
      return;
    }
    setAuthenticating(true);
    const credentials = { email: email.trim().toLowerCase(), password };
    const { data, error } = authMode === "signUp"
      ? await supabase.auth.signUp({ ...credentials, options: { emailRedirectTo: siteOrigin + "/account" } })
      : await supabase.auth.signInWithPassword(credentials);
    setAuthenticating(false);
    if (error) {
      setNotice(error.message);
    } else if (authMode === "signUp" && !data.session) {
      setNotice("Check your email to confirm your account, then sign in.");
    }
  }

  return (
    <main className="min-h-screen bg-paper px-6 py-28 text-ink">
      <div className="mx-auto max-w-3xl">
        <Link href="/ebooks" className="text-sm text-brand-500">
          ← Back to e-books
        </Link>
        <h1 className="mt-8 text-4xl font-black">Your library</h1>

        {!user ? (
          <form
            onSubmit={submit}
            className="mt-8 max-w-md rounded-3xl border border-line bg-white p-6"
          >
            <h2 className="text-xl font-bold">{authMode === "signUp" ? "Create your account" : "Sign in"}</h2>
            <p className="mt-2 text-muted">
              {authMode === "signUp" ? "Create an account to keep and re-download your purchases." : "Sign in to keep and re-download your purchases."}
            </p>
            <input
              required
              type="email"
              className="mt-5 w-full rounded-xl border border-line bg-paper p-3 outline-none focus:border-brand-500"
              placeholder="Email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
            <input
              required
              minLength="6"
              type="password"
              className="mt-3 w-full rounded-xl border border-line bg-paper p-3 outline-none focus:border-brand-500"
              placeholder="Password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
            <button disabled={authenticating} className="mt-5 w-full rounded-xl bg-brand-500 p-3 font-bold text-white disabled:cursor-wait disabled:opacity-60">
              {authenticating ? "Please wait…" : authMode === "signUp" ? "Create account" : "Sign in"}
            </button>
            <button
              type="button"
              onClick={() => { setAuthMode(authMode === "signUp" ? "signIn" : "signUp"); setNotice(""); }}
              className="mt-3 w-full text-sm text-brand-500"
            >
              {authMode === "signUp" ? "Already have an account? Sign in" : "Create an account"}
            </button>
            {notice && <p className="mt-4 text-sm text-muted">{notice}</p>}
          </form>
        ) : (
          <>
            <div className="mt-5 flex items-center justify-between rounded-2xl border border-line bg-white p-5">
              <p>{user.email}</p>
              <button onClick={submit} className="text-sm text-brand-500">
                Sign out
              </button>
            </div>
            <div className="mt-8 space-y-4">
              {purchases.length ? (
                purchases.map((purchase) => (
                  <article
                    key={purchase.id}
                    className="flex items-center gap-4 rounded-2xl border border-line bg-white p-4"
                  >
                    <div className="h-16 w-12 overflow-hidden rounded bg-paper">
                      {purchase.ebook.coverImage && (
                        <img
                          src={purchase.ebook.coverImage}
                          alt=""
                          className="h-full w-full object-cover"
                        />
                      )}
                    </div>
                    <div className="flex-1">
                      <h2 className="font-bold">{purchase.ebook.title}</h2>
                      <p className="text-sm text-muted">
                        Purchased{" "}
                        {new Date(purchase.purchasedAt).toLocaleDateString()}
                      </p>
                    </div>
                    <a
                      href={purchase.download.url}
                      className="rounded-lg bg-ink px-4 py-2 text-sm font-semibold text-white"
                    >
                      Download
                    </a>
                  </article>
                ))
              ) : (
                <p className="text-muted">No account-linked purchases yet.</p>
              )}
            </div>
          </>
        )}
      </div>
    </main>
  );
}
