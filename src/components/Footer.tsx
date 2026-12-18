import Link from "next/link";
import { site } from "@/lib/data";

export default function Footer() {
  return (
    <footer id="footer" className="bg-deep-green text-white pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-gutter-xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-gutter-xl pb-12 border-b border-bright-green/40">
          <div className="md:col-span-5 flex flex-col gap-gutter-md">
            <div className="flex items-center gap-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/binco-logo-pattern.svg" alt="" className="w-10 h-8 object-contain brightness-110" aria-hidden="true" />
              <span className="font-headline text-headline-md text-white tracking-tight">BINCO</span>
            </div>
            <p className="font-body text-body-md text-silver max-w-sm">{site.tagline}</p>
            <div className="flex items-center gap-gutter-md pt-2">
              <a href={site.socials.linkedin} aria-label="Binco on LinkedIn" className="w-10 h-10 rounded-full border border-bright-green flex items-center justify-center text-white hover:bg-bright-green transition-colors" target="_blank" rel="noreferrer">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>
              </a>
              <a href={site.socials.facebook} aria-label="Binco on Facebook" className="w-10 h-10 rounded-full border border-bright-green flex items-center justify-center text-white hover:bg-bright-green transition-colors" target="_blank" rel="noreferrer">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z"/></svg>
              </a>
              <a href={site.socials.instagram} aria-label="Binco on Instagram" className="w-10 h-10 rounded-full border border-bright-green flex items-center justify-center text-white hover:bg-bright-green transition-colors" target="_blank" rel="noreferrer">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z"/></svg>
              </a>
            </div>
          </div>

          <div className="md:col-span-3 flex flex-col gap-gutter-sm">
            <h3 className="font-label text-label-lg text-white uppercase tracking-wider mb-1">Company</h3>
            <Link href="/about/overview" className="font-body text-body-md text-silver hover:text-white">Overview</Link>
            <Link href="/about/what-we-do" className="font-body text-body-md text-silver hover:text-white">What We Do</Link>
            <Link href="/about/distributors" className="font-body text-body-md text-silver hover:text-white">Distributors</Link>
            <Link href="/brands" className="font-body text-body-md text-silver hover:text-white">Brands</Link>
            <Link href="/news" className="font-body text-body-md text-silver hover:text-white">News</Link>
            <Link href="/about/binco-cares" className="font-body text-body-md text-silver hover:text-white">Binco Cares</Link>
          </div>

          <div className="md:col-span-4 flex flex-col gap-gutter-sm">
            <h3 className="font-label text-label-lg text-white uppercase tracking-wider mb-1">Contact Us</h3>
            <p className="font-body text-body-md text-silver">{site.address}</p>
            <a href={site.phoneHref} className="font-body text-body-md text-silver hover:text-white tabular-nums">{site.phone}</a>
            <a href={`mailto:${site.email}`} className="font-body text-body-md text-silver hover:text-white">{site.email}</a>
            <Link href="/contact" className="mt-2 inline-flex items-center gap-2 font-label text-label-lg text-white hover:text-silver transition-colors">
              <span>Send a message</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_forward</span>
            </Link>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="font-label text-label-md text-silver">{site.copyright}</p>
          <div className="flex items-center gap-gutter-lg">
            <span className="font-label text-label-md text-silver">Privacy Policy</span>
            <span className="font-label text-label-md text-silver">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
