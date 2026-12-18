"use client";

import { useEffect, useMemo, useState } from "react";
import { brands } from "@/lib/data";

type CartItem = { name: string; price: number; unit: string; image: string; qty: number };
type User = { name: string; email: string; phone: string; business: string; address: string; password: string };
type Order = { id: string; date: string; items: CartItem[]; total: number; status: string; customer: { name: string; email: string; phone: string; business: string; address: string } };

function load<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch { return fallback; }
}
function save(key: string, value: unknown) { localStorage.setItem(key, JSON.stringify(value)); }

export default function OrderPageClient() {
  const [cart, setCart] = useState<Record<string, number>>({});
  const [user, setUser] = useState<User | null>(null);
  const [sessionEmail, setSessionEmail] = useState<string | null>(null);
  const [placed, setPlaced] = useState<Order | null>(null);
  const [showAccount, setShowAccount] = useState(false);
  const [accountMode, setAccountMode] = useState<"login" | "register">("register");
  const [authError, setAuthError] = useState("");
  const [checkout, setCheckout] = useState({ name: "", email: "", phone: "", business: "", address: "", notes: "" });
  // auth form
  const [auth, setAuth] = useState({ name: "", email: "", phone: "", business: "", address: "", password: "" });

  useEffect(() => {
    const c = load<Record<string, number>>("binco_cart", {});
    setCart(c);
    const sess = load<string | null>("binco_session", null);
    setSessionEmail(sess);
    const users = load<User[]>("binco_users", []);
    if (sess) {
      const u = users.find((x) => x.email.toLowerCase() === sess.toLowerCase()) || null;
      setUser(u);
      if (u) setCheckout((p) => ({ ...p, name: u.name, email: u.email, phone: u.phone, business: u.business, address: u.address }));
    }
  }, []);

  const items: CartItem[] = useMemo(() => {
    return brands.map((b) => ({ name: b.name, price: b.price, unit: b.unit, image: b.image, qty: cart[b.name] || 0 })).filter((i) => i.qty > 0);
  }, [cart]);

  const total = items.reduce((s, i) => s + i.price * i.qty, 0);
  const count = items.reduce((s, i) => s + i.qty, 0);

  const setQty = (name: string, qty: number) => {
    setCart((prev) => {
      const next = { ...prev, [name]: Math.max(0, qty) };
      save("binco_cart", next);
      return next;
    });
  };

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    const users = load<User[]>("binco_users", []);
    if (accountMode === "register") {
      if (users.some((u) => u.email.toLowerCase() === auth.email.toLowerCase())) { setAuthError("An account with this email already exists. Please sign in."); return; }
      const newUser: User = { name: auth.name, email: auth.email, phone: auth.phone, business: auth.business, address: auth.address, password: auth.password };
      users.push(newUser);
      save("binco_users", users);
      save("binco_session", newUser.email);
      setUser(newUser);
      setSessionEmail(newUser.email);
      setCheckout({ name: newUser.name, email: newUser.email, phone: newUser.phone, business: newUser.business, address: newUser.address, notes: "" });
      setShowAccount(false);
    } else {
      const u = users.find((x) => x.email.toLowerCase() === auth.email.toLowerCase() && x.password === auth.password);
      if (!u) { setAuthError("Incorrect email or password."); return; }
      save("binco_session", u.email);
      setUser(u);
      setSessionEmail(u.email);
      setCheckout({ name: u.name, email: u.email, phone: u.phone, business: u.business, address: u.address, notes: "" });
      setShowAccount(false);
    }
  };

  const signOut = () => {
    localStorage.removeItem("binco_session");
    setUser(null);
    setSessionEmail(null);
  };

  const placeOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    const order: Order = {
      id: "BIN-" + Date.now().toString().slice(-6),
      date: new Date().toLocaleString(),
      items,
      total,
      status: "Pending",
      customer: { name: checkout.name, email: checkout.email, phone: checkout.phone, business: checkout.business, address: checkout.address },
    };
    const orders = load<Order[]>("binco_orders", []);
    orders.unshift(order);
    save("binco_orders", orders);
    setCart({});
    save("binco_cart", {});
    setPlaced(order);
  };

  const input = "w-full rounded-md border border-light-outline-variant bg-light-surface px-4 py-3 font-body text-body-md text-light-on-surface placeholder:text-light-outline outline-none focus:ring-2 focus:ring-bright-green/40 focus:border-bright-green";
  const label = "font-label text-label-lg text-light-on-surface";

  if (placed) {
    return (
      <section className="bg-light-surface py-section-mobile md:py-section">
        <div className="max-w-3xl mx-auto px-4 sm:px-gutter-xl">
          <div className="bg-light-surface border border-bright-green/40 rounded-lg p-8 md:p-10">
            <div className="w-12 h-12 rounded-full bg-bright-green/10 text-bright-green flex items-center justify-center mb-4">
              <span className="material-symbols-outlined" aria-hidden="true">check_circle</span>
            </div>
            <p className="font-label text-label-md text-bright-green uppercase tracking-wider">Order placed</p>
            <h2 className="mt-2 font-display text-display-lg-mobile md:text-display-lg text-deep-green">Thank you, {placed.customer.name.split(" ")[0] || "there"}!</h2>
            <p className="mt-3 font-body text-body-md text-light-on-surface-variant">Your order <span className="font-semibold text-light-on-surface">{placed.id}</span> has been received (showcase demo). Our team will confirm availability and delivery.</p>
            <div className="mt-6 border border-light-outline-variant rounded-md overflow-hidden">
              <div className="px-4 py-3 bg-light-surface-container-low font-label text-label-md text-light-on-surface-variant uppercase tracking-wider">Order summary</div>
              <div className="divide-y divide-light-outline-variant">
                {placed.items.map((it) => (
                  <div key={it.name} className="px-4 py-3 flex items-center justify-between gap-4">
                    <span className="font-body text-body-md text-light-on-surface">{it.name} <span className="text-light-on-surface-variant">x {it.qty}</span></span>
                    <span className="font-label text-label-lg text-light-on-surface tabular-nums">{(it.price * it.qty).toLocaleString()} ETB</span>
                  </div>
                ))}
              </div>
              <div className="px-4 py-4 flex items-center justify-between bg-light-surface-container-low">
                <span className="font-label text-label-lg text-light-on-surface">Total</span>
                <span className="font-headline text-headline-md text-deep-green tabular-nums">{placed.total.toLocaleString()} ETB</span>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="/account" className="inline-flex items-center justify-center bg-light-primary text-light-on-primary hover:bg-light-secondary px-gutter-lg py-3 rounded-full font-label text-label-lg transition-colors">View my account</a>
              <button onClick={() => setPlaced(null)} className="inline-flex items-center justify-center bg-light-surface text-light-primary border border-light-outline-variant hover:bg-light-surface-container-low px-gutter-lg py-3 rounded-full font-label text-label-lg transition-colors">Place another order</button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-light-surface py-section-mobile md:py-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="font-label text-label-md text-bright-green uppercase tracking-wider">Order</span>
            <h2 className="mt-2 font-display text-display-lg-mobile md:text-display-lg text-deep-green">Place an order</h2>
            <p className="mt-3 font-body text-body-lg text-light-on-surface-variant max-w-prose">Select products and quantities, then confirm your details. This is a showcase demo (no payment collected).</p>
          </div>
          <div className="flex items-center gap-3">
            {user ? (
              <div className="flex items-center gap-3 bg-light-surface-container-low border border-light-outline-variant rounded-full px-4 py-2">
                <span className="material-symbols-outlined text-deep-green text-[20px]" aria-hidden="true">person</span>
                <span className="font-label text-label-lg text-light-on-surface">{user.name}</span>
                <button onClick={signOut} className="font-label text-label-md text-light-primary underline underline-offset-2 ml-1">Sign out</button>
              </div>
            ) : (
              <button onClick={() => { setShowAccount(true); setAccountMode("register"); }} className="inline-flex items-center gap-2 bg-light-surface border border-light-outline-variant hover:bg-light-surface-container-low px-4 py-2.5 rounded-full font-label text-label-lg text-light-primary">
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">person_add</span>
                <span>Sign in / Create account</span>
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Products */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            {brands.map((b) => {
              const qty = cart[b.name] || 0;
              return (
                <div key={b.name} className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-4 md:p-5 flex gap-4 md:gap-6 items-center">
                  <div className="w-24 h-28 md:w-28 md:h-32 bg-white rounded border border-light-outline-variant overflow-hidden shrink-0 flex items-center justify-center">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={b.image} alt={b.name} className="w-full h-full object-contain p-2" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="font-label text-label-md text-bright-green uppercase">{b.category}</span>
                    <h3 className="font-headline text-headline-md text-light-on-surface">{b.name}</h3>
                    <p className="font-body text-body-md text-light-on-surface-variant mt-1 hidden sm:block">{b.description}</p>
                    <p className="mt-2 font-label text-label-lg text-deep-green tabular-nums">{b.price.toLocaleString()} ETB <span className="text-light-on-surface-variant font-body text-body-md">/ {b.unit}</span></p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button onClick={() => setQty(b.name, qty - 1)} aria-label={`Decrease ${b.name}`} className="w-10 h-10 rounded-full border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-primary hover:text-white transition-colors font-label text-label-lg">-</button>
                    <span className="w-8 text-center font-mono text-mono-md text-light-on-surface tabular-nums">{qty}</span>
                    <button onClick={() => setQty(b.name, qty + 1)} aria-label={`Increase ${b.name}`} className="w-10 h-10 rounded-full border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-primary hover:text-white transition-colors font-label text-label-lg">+</button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Cart / checkout */}
          <div className="lg:col-span-5">
            <div className="bg-light-surface border border-light-outline-variant rounded-lg p-6 sticky top-24">
              <h3 className="font-headline text-headline-md text-deep-green">Your order</h3>
              {items.length === 0 ? (
                <p className="mt-4 font-body text-body-md text-light-on-surface-variant">No items yet. Add products to start your order.</p>
              ) : (
                <div className="mt-4 divide-y divide-light-outline-variant">
                  {items.map((it) => (
                    <div key={it.name} className="py-3 flex items-center justify-between gap-4">
                      <div>
                        <p className="font-body text-body-md text-light-on-surface">{it.name}</p>
                        <p className="font-label text-label-md text-light-on-surface-variant">{it.qty} x {it.price.toLocaleString()} ETB</p>
                      </div>
                      <p className="font-label text-label-lg text-light-on-surface tabular-nums">{(it.qty * it.price).toLocaleString()} ETB</p>
                    </div>
                  ))}
                </div>
              )}
              <div className="mt-4 pt-4 border-t border-light-outline-variant flex items-center justify-between">
                <span className="font-label text-label-lg text-light-on-surface">Total ({count} items)</span>
                <span className="font-headline text-headline-md text-deep-green tabular-nums">{total.toLocaleString()} ETB</span>
              </div>

              <form onSubmit={placeOrder} className="mt-6 flex flex-col gap-4">
                <p className="font-label text-label-md text-light-on-surface-variant uppercase tracking-wider">Delivery details</p>
                <div className="flex flex-col gap-2">
                  <label className={label} htmlFor="o-name">Full name *</label>
                  <input className={input} id="o-name" required value={checkout.name} onChange={(e) => setCheckout({ ...checkout, name: e.target.value })} placeholder="Your name" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className={label} htmlFor="o-phone">Phone *</label>
                  <input className={input} id="o-phone" required value={checkout.phone} onChange={(e) => setCheckout({ ...checkout, phone: e.target.value })} placeholder="+251 ..." />
                </div>
                <div className="flex flex-col gap-2">
                  <label className={label} htmlFor="o-email">Email</label>
                  <input className={input} id="o-email" type="email" value={checkout.email} onChange={(e) => setCheckout({ ...checkout, email: e.target.value })} placeholder="you@example.com" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className={label} htmlFor="o-business">Business / outlet name</label>
                  <input className={input} id="o-business" value={checkout.business} onChange={(e) => setCheckout({ ...checkout, business: e.target.value })} placeholder="Shop / hotel / restaurant" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className={label} htmlFor="o-address">Delivery address *</label>
                  <textarea className={input} id="o-address" required rows={3} value={checkout.address} onChange={(e) => setCheckout({ ...checkout, address: e.target.value })} placeholder="Delivery address" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className={label} htmlFor="o-notes">Notes (optional)</label>
                  <textarea className={input} id="o-notes" rows={2} value={checkout.notes} onChange={(e) => setCheckout({ ...checkout, notes: e.target.value })} placeholder="Any delivery notes" />
                </div>
                <button type="submit" disabled={items.length === 0} className="mt-2 inline-flex items-center justify-center bg-light-primary text-light-on-primary hover:bg-light-secondary px-gutter-lg py-3 rounded-full transition-colors font-label text-label-lg disabled:opacity-50 disabled:cursor-not-allowed">
                  Place order
                </button>
                <p className="font-label text-label-md text-light-on-surface-variant">Showcase demo: no payment is collected. Orders are saved locally in this browser for the demo.</p>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Account modal */}
      {showAccount && (
        <div className="fixed inset-0 z-[60] bg-black/40 flex items-center justify-center p-4" role="dialog" aria-modal="true">
          <div className="bg-light-surface rounded-lg border border-light-outline-variant max-w-lg w-full p-6 md:p-8 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <h3 className="font-headline text-headline-md text-deep-green">{accountMode === "register" ? "Create an account" : "Sign in"}</h3>
                <p className="mt-1 font-body text-body-md text-light-on-surface-variant">Demo account saved in this browser.</p>
              </div>
              <button onClick={() => setShowAccount(false)} aria-label="Close" className="w-10 h-10 rounded-full border border-light-outline-variant flex items-center justify-center hover:bg-light-surface-container-low">
                <span className="material-symbols-outlined" aria-hidden="true">close</span>
              </button>
            </div>
            <div className="flex gap-2 mb-5">
              <button onClick={() => setAccountMode("register")} className={`px-4 py-2 rounded-full font-label text-label-lg border ${accountMode === "register" ? "bg-light-primary text-white border-light-primary" : "bg-light-surface text-light-on-surface border-light-outline-variant"}`}>Create account</button>
              <button onClick={() => setAccountMode("login")} className={`px-4 py-2 rounded-full font-label text-label-lg border ${accountMode === "login" ? "bg-light-primary text-white border-light-primary" : "bg-light-surface text-light-on-surface border-light-outline-variant"}`}>Sign in</button>
            </div>
            <form onSubmit={handleAuth} className="flex flex-col gap-4">
              {accountMode === "register" && (
                <>
                  <div className="flex flex-col gap-2"><label className={label} htmlFor="a-name">Full name *</label><input className={input} id="a-name" required value={auth.name} onChange={(e) => setAuth({ ...auth, name: e.target.value })} /></div>
                  <div className="flex flex-col gap-2"><label className={label} htmlFor="a-phone">Phone *</label><input className={input} id="a-phone" required value={auth.phone} onChange={(e) => setAuth({ ...auth, phone: e.target.value })} /></div>
                  <div className="flex flex-col gap-2"><label className={label} htmlFor="a-business">Business name</label><input className={input} id="a-business" value={auth.business} onChange={(e) => setAuth({ ...auth, business: e.target.value })} /></div>
                  <div className="flex flex-col gap-2"><label className={label} htmlFor="a-address">Address</label><input className={input} id="a-address" value={auth.address} onChange={(e) => setAuth({ ...auth, address: e.target.value })} /></div>
                </>
              )}
              <div className="flex flex-col gap-2"><label className={label} htmlFor="a-email">Email *</label><input className={input} id="a-email" type="email" required value={auth.email} onChange={(e) => setAuth({ ...auth, email: e.target.value })} /></div>
              <div className="flex flex-col gap-2"><label className={label} htmlFor="a-pass">Password *</label><input className={input} id="a-pass" type="password" required value={auth.password} onChange={(e) => setAuth({ ...auth, password: e.target.value })} /></div>
              {authError && <p className="font-body text-body-md text-red-accent">{authError}</p>}
              <button type="submit" className="inline-flex items-center justify-center bg-light-primary text-light-on-primary hover:bg-light-secondary px-gutter-lg py-3 rounded-full font-label text-label-lg transition-colors mt-2">
                {accountMode === "register" ? "Create account" : "Sign in"}
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
