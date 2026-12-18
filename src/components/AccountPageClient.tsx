"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

type User = { name: string; email: string; phone: string; business: string; address: string; password: string };
type OrderItem = { name: string; price: number; unit: string; qty: number };
type Order = { id: string; date: string; items: OrderItem[]; total: number; status: string; customer: { name: string; email: string; phone: string; business: string; address: string } };

function load<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch { return fallback; }
}
function save(key: string, value: unknown) { localStorage.setItem(key, JSON.stringify(value)); }

export default function AccountPageClient() {
  const [user, setUser] = useState<User | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [mode, setMode] = useState<"login" | "register">("login");
  const [error, setError] = useState("");
  const [auth, setAuth] = useState({ name: "", email: "", phone: "", business: "", address: "", password: "" });

  const refresh = () => {
    const sess = load<string | null>("binco_session", null);
    const users = load<User[]>("binco_users", []);
    const u = sess ? users.find((x) => x.email.toLowerCase() === sess.toLowerCase()) || null : null;
    setUser(u);
    const all = load<Order[]>("binco_orders", []);
    if (u) {
      setOrders(all.filter((o) => (o.customer.email || "").toLowerCase() === u.email.toLowerCase() || o.customer.phone === u.phone));
    } else {
      setOrders([]);
    }
  };

  useEffect(() => { refresh(); }, []);

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const users = load<User[]>("binco_users", []);
    if (mode === "register") {
      if (users.some((u) => u.email.toLowerCase() === auth.email.toLowerCase())) { setError("An account with this email already exists."); return; }
      const newUser: User = { name: auth.name, email: auth.email, phone: auth.phone, business: auth.business, address: auth.address, password: auth.password };
      users.push(newUser);
      save("binco_users", users);
      save("binco_session", newUser.email);
      setAuth({ name: "", email: "", phone: "", business: "", address: "", password: "" });
      refresh();
    } else {
      const u = users.find((x) => x.email.toLowerCase() === auth.email.toLowerCase() && x.password === auth.password);
      if (!u) { setError("Incorrect email or password."); return; }
      save("binco_session", u.email);
      refresh();
    }
  };

  const signOut = () => { localStorage.removeItem("binco_session"); refresh(); };

  const input = "w-full rounded-md border border-light-outline-variant bg-light-surface px-4 py-3 font-body text-body-md text-light-on-surface placeholder:text-light-outline outline-none focus:ring-2 focus:ring-bright-green/40 focus:border-bright-green";
  const label = "font-label text-label-lg text-light-on-surface";

  if (!user) {
    return (
      <section className="bg-light-surface py-section-mobile md:py-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-gutter-xl grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <span className="font-label text-label-md text-bright-green uppercase tracking-wider">Account</span>
            <h2 className="mt-2 font-display text-display-lg-mobile md:text-display-lg text-deep-green">Your account</h2>
            <p className="mt-4 font-body text-body-lg text-light-on-surface-variant max-w-prose">Sign in to see your orders and profile. For this showcase, accounts are stored locally in your browser.</p>
            <div className="mt-8 bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-lg">
              <p className="font-label text-label-md text-deep-green uppercase tracking-wider mb-2">Demo tip</p>
              <p className="font-body text-body-md text-light-on-surface-variant">Create an account, place an order on the <Link href="/order" className="text-light-primary underline underline-offset-2">Order page</Link>, then come back here to show the client the order history.</p>
            </div>
          </div>
          <div className="md:col-span-7">
            <div className="bg-light-surface border border-light-outline-variant rounded-lg p-6 md:p-8">
              <div className="flex gap-2 mb-6">
                <button onClick={() => setMode("login")} className={`px-4 py-2 rounded-full font-label text-label-lg border ${mode === "login" ? "bg-light-primary text-white border-light-primary" : "bg-light-surface text-light-on-surface border-light-outline-variant"}`}>Sign in</button>
                <button onClick={() => setMode("register")} className={`px-4 py-2 rounded-full font-label text-label-lg border ${mode === "register" ? "bg-light-primary text-white border-light-primary" : "bg-light-surface text-light-on-surface border-light-outline-variant"}`}>Create account</button>
              </div>
              <form onSubmit={handleAuth} className="flex flex-col gap-4">
                {mode === "register" && (
                  <>
                    <div className="flex flex-col gap-2"><label className={label} htmlFor="name">Full name *</label><input className={input} id="name" required value={auth.name} onChange={(e) => setAuth({ ...auth, name: e.target.value })} /></div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-2"><label className={label} htmlFor="phone">Phone *</label><input className={input} id="phone" required value={auth.phone} onChange={(e) => setAuth({ ...auth, phone: e.target.value })} /></div>
                      <div className="flex flex-col gap-2"><label className={label} htmlFor="business">Business name</label><input className={input} id="business" value={auth.business} onChange={(e) => setAuth({ ...auth, business: e.target.value })} /></div>
                    </div>
                    <div className="flex flex-col gap-2"><label className={label} htmlFor="address">Address</label><input className={input} id="address" value={auth.address} onChange={(e) => setAuth({ ...auth, address: e.target.value })} /></div>
                  </>
                )}
                <div className="flex flex-col gap-2"><label className={label} htmlFor="email">Email *</label><input className={input} id="email" type="email" required value={auth.email} onChange={(e) => setAuth({ ...auth, email: e.target.value })} /></div>
                <div className="flex flex-col gap-2"><label className={label} htmlFor="password">Password *</label><input className={input} id="password" type="password" required value={auth.password} onChange={(e) => setAuth({ ...auth, password: e.target.value })} /></div>
                {error && <p className="font-body text-body-md text-red-accent">{error}</p>}
                <button type="submit" className="mt-2 inline-flex items-center justify-center bg-light-primary text-light-on-primary hover:bg-light-secondary px-gutter-lg py-3 rounded-full font-label text-label-lg transition-colors">
                  {mode === "register" ? "Create account" : "Sign in"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-light-surface py-section-mobile md:py-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-gutter-xl">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="font-label text-label-md text-bright-green uppercase tracking-wider">Account</span>
            <h2 className="mt-2 font-display text-display-lg-mobile md:text-display-lg text-deep-green">Welcome, {user.name.split(" ")[0]}</h2>
            <p className="mt-2 font-body text-body-md text-light-on-surface-variant">{user.email}{user.business ? ` • ${user.business}` : ""}</p>
          </div>
          <div className="flex gap-3">
            <Link href="/order" className="inline-flex items-center justify-center bg-light-primary text-light-on-primary hover:bg-light-secondary px-gutter-lg py-3 rounded-full font-label text-label-lg transition-colors">Place an order</Link>
            <button onClick={signOut} className="inline-flex items-center justify-center bg-light-surface text-light-primary border border-light-outline-variant hover:bg-light-surface-container-low px-gutter-lg py-3 rounded-full font-label text-label-lg transition-colors">Sign out</button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4">
            <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-lg">
              <h3 className="font-headline text-headline-md text-deep-green mb-4">Profile</h3>
              <dl className="flex flex-col gap-4">
                <div><dt className="font-label text-label-md text-light-on-surface-variant uppercase tracking-wider">Name</dt><dd className="font-body text-body-md text-light-on-surface mt-1">{user.name}</dd></div>
                <div><dt className="font-label text-label-md text-light-on-surface-variant uppercase tracking-wider">Email</dt><dd className="font-body text-body-md text-light-on-surface mt-1">{user.email}</dd></div>
                <div><dt className="font-label text-label-md text-light-on-surface-variant uppercase tracking-wider">Phone</dt><dd className="font-body text-body-md text-light-on-surface mt-1">{user.phone || "—"}</dd></div>
                <div><dt className="font-label text-label-md text-light-on-surface-variant uppercase tracking-wider">Business</dt><dd className="font-body text-body-md text-light-on-surface mt-1">{user.business || "—"}</dd></div>
                <div><dt className="font-label text-label-md text-light-on-surface-variant uppercase tracking-wider">Address</dt><dd className="font-body text-body-md text-light-on-surface mt-1">{user.address || "—"}</dd></div>
              </dl>
            </div>
          </div>
          <div className="lg:col-span-8">
            <div className="bg-light-surface border border-light-outline-variant rounded-md overflow-hidden">
              <div className="px-gutter-lg py-4 border-b border-light-outline-variant flex items-center justify-between">
                <h3 className="font-headline text-headline-md text-deep-green">Order history</h3>
                <span className="font-label text-label-md text-light-on-surface-variant">{orders.length} order{orders.length === 1 ? "" : "s"}</span>
              </div>
              {orders.length === 0 ? (
                <div className="p-gutter-lg">
                  <p className="font-body text-body-md text-light-on-surface-variant">No orders yet.</p>
                  <Link href="/order" className="mt-4 inline-flex items-center gap-2 font-label text-label-lg text-light-primary hover:text-light-secondary">
                    <span>Place your first order</span>
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_forward</span>
                  </Link>
                </div>
              ) : (
                <div className="divide-y divide-light-outline-variant">
                  {orders.map((o) => (
                    <div key={o.id} className="p-gutter-lg">
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                        <div>
                          <p className="font-label text-label-lg text-light-on-surface">{o.id}</p>
                          <p className="font-body text-body-md text-light-on-surface-variant">{o.date}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="inline-flex items-center px-3 py-1 rounded-full bg-bright-green/10 text-bright-green font-label text-label-md">{o.status}</span>
                          <span className="font-headline text-[20px] text-deep-green tabular-nums">{o.total.toLocaleString()} ETB</span>
                        </div>
                      </div>
                      <div className="flex flex-col gap-1">
                        {o.items.map((it) => (
                          <p key={it.name} className="font-body text-body-md text-light-on-surface-variant">{it.name} × {it.qty} <span className="text-light-outline">·</span> {(it.price * it.qty).toLocaleString()} ETB</p>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
