"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

const aboutLinks = [
  { href: "/about/overview", label: "Overview" },
  { href: "/about/what-we-do", label: "What We Do" },
  { href: "/about/distributors", label: "Distributors" },
  { href: "/news", label: "News" },
  { href: "/about/binco-cares", label: "Binco Cares (CSR)" },
];

export default function Navbar() {
  const [aboutOpen, setAboutOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);
  const aboutRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => { setAboutOpen(false); setMobileOpen(false); }, [pathname]);

  useEffect(() => {
    function onDoc(e: MouseEvent) {
      if (aboutRef.current && !aboutRef.current.contains(e.target as Node)) setAboutOpen(false);
    }
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-light-surface/95 backdrop-blur border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-4 sm:px-gutter-xl h-20 flex items-center justify-between md:justify-center md:gap-gutter-xl">
        {/* Mobile: logo left */}
        <Link href="/" className="flex items-center gap-2 md:hidden" aria-label="Binco home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/binco-logo-pattern.svg" alt="" className="w-8 h-7 object-contain" aria-hidden="true" />
          <span className="font-headline text-headline-md text-deep-green tracking-tight">BINCO</span>
        </Link>

        {/* Desktop left nav */}
        <nav aria-label="Primary left" className="hidden md:flex items-center gap-gutter-lg">
          <div className="relative" ref={aboutRef}>
            <button
              type="button"
              aria-haspopup="true"
              aria-expanded={aboutOpen}
              onClick={() => setAboutOpen((v) => !v)}
              className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-on-surface hover:text-light-primary py-2 transition-colors duration-state-change"
            >
              <span>About</span>
              <span className={`material-symbols-outlined text-[20px] transition-transform duration-state-change ${aboutOpen ? "rotate-180" : ""}`} aria-hidden="true">keyboard_arrow_down</span>
            </button>
            {aboutOpen && (
              <ul role="menu" className="absolute left-0 mt-2 w-56 bg-light-surface border border-light-outline-variant rounded-md shadow-lg py-2 z-50">
                {aboutLinks.map((l) => (
                  <li key={l.href} role="none">
                    <Link role="menuitem" href={l.href} className="block px-4 py-2.5 font-body text-body-md text-light-on-surface hover:bg-light-surface-container-low hover:text-light-primary transition-colors">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <Link href="/brands" className="font-label text-label-lg text-light-on-surface hover:text-light-primary py-2 transition-colors duration-state-change">Brands</Link>
          <Link href="/order" className="font-label text-label-lg text-light-on-surface hover:text-light-primary py-2 transition-colors duration-state-change">Order</Link>
        </nav>

        {/* Center logo */}
        <Link href="/" className="hidden md:flex items-center gap-2 shrink-0" aria-label="Binco home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/binco-logo-pattern.svg" alt="" className="w-10 h-8 object-contain" aria-hidden="true" />
          <span className="font-headline text-[28px] leading-none text-deep-green tracking-tight font-bold">BINCO</span>
        </Link>

        {/* Desktop right nav */}
        <nav aria-label="Primary right" className="hidden md:flex items-center gap-gutter-lg">
          <Link href="/careers" className="font-label text-label-lg text-light-on-surface hover:text-light-primary py-2 transition-colors duration-state-change">Careers</Link>
          <Link href="/account" className="inline-flex items-center gap-2 font-label text-label-lg text-light-on-surface hover:text-light-primary py-2 transition-colors duration-state-change" aria-label="Account">
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">person</span>
            <span>Account</span>
          </Link>
          <Link href="/contact" className="inline-flex items-center justify-center bg-light-primary text-light-on-primary hover:bg-light-secondary px-gutter-lg py-2.5 rounded-full transition-colors duration-state-change">
            <span className="font-label text-label-lg">Contact Us</span>
          </Link>
        </nav>

        {/* Mobile toggle */}
        <button
          type="button"
          className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-light-outline-variant text-light-on-surface"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
        >
          <span className="material-symbols-outlined" aria-hidden="true">{mobileOpen ? "close" : "menu"}</span>
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-light-outline-variant bg-light-surface">
          <nav className="max-w-7xl mx-auto px-4 py-4 flex flex-col" aria-label="Mobile navigation">
            <button
              type="button"
              className="flex items-center justify-between py-3 font-label text-label-lg text-light-on-surface"
              aria-expanded={mobileAboutOpen}
              onClick={() => setMobileAboutOpen((v) => !v)}
            >
              <span>About</span>
              <span className={`material-symbols-outlined transition-transform ${mobileAboutOpen ? "rotate-180" : ""}`}>keyboard_arrow_down</span>
            </button>
            {mobileAboutOpen && (
              <div className="pl-4 pb-2 flex flex-col">
                {aboutLinks.map((l) => (
                  <Link key={l.href} href={l.href} className="py-2.5 font-body text-body-md text-light-on-surface-variant hover:text-light-primary">{l.label}</Link>
                ))}
              </div>
            )}
            <Link href="/brands" className="py-3 font-label text-label-lg text-light-on-surface hover:text-light-primary">Brands</Link>
            <Link href="/order" className="py-3 font-label text-label-lg text-light-on-surface hover:text-light-primary">Order</Link>
            <Link href="/careers" className="py-3 font-label text-label-lg text-light-on-surface hover:text-light-primary">Careers</Link>
            <Link href="/account" className="py-3 font-label text-label-lg text-light-on-surface hover:text-light-primary">Account</Link>
            <Link href="/contact" className="mt-2 inline-flex items-center justify-center bg-light-primary text-light-on-primary px-gutter-lg py-3 rounded-full font-label text-label-lg">
              Contact Us
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
