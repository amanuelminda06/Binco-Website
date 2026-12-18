import Link from "next/link";
import HeroCarousel from "@/components/HeroCarousel";
import BrandsCarousel from "@/components/BrandsCarousel";
import ReachSection from "@/components/ReachSection";
import { stats, homeAbout, homeCares, newsPosts, team } from "@/lib/data";

export default function Home() {
  return (
    <main>
      <HeroCarousel />

      {/* We are Binco */}
      <section id="we-are-binco" className="bg-deep-green text-white py-section-mobile md:py-section overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-gutter-xl">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-gutter-xl items-start">
            <div className="md:col-span-5 flex flex-col gap-gutter-lg">
              <span className="font-label text-label-md text-silver uppercase tracking-wider">{homeAbout.eyebrow}</span>
              <h2 className="font-display text-display-lg-mobile md:text-display-lg text-white text-balance">{homeAbout.title}</h2>
              <p className="font-body text-body-lg text-silver max-w-prose text-pretty">{homeAbout.body}</p>
              <div className="pt-2">
                <Link href={homeAbout.ctaHref} className="inline-flex items-center gap-gutter-sm bg-white text-deep-green hover:bg-light-surface-container-low px-gutter-lg py-3 rounded-full transition-colors duration-state-change">
                  <span className="font-label text-label-lg">{homeAbout.ctaLabel}</span>
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">arrow_forward</span>
                </Link>
              </div>
            </div>
            <div className="md:col-span-7 grid grid-cols-2 gap-gutter-lg">
              {stats.map((s) => (
                <div key={s.label} className="border border-bright-green/40 rounded-md p-gutter-lg bg-white/5">
                  <p className="font-display text-[40px] md:text-display-lg text-white leading-none">{s.value}</p>
                  <p className="mt-3 font-body text-body-md text-silver">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Binco Cares highlight */}
      <section className="bg-light-surface py-section-mobile md:py-section border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-gutter-xl">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-gutter-xl items-center">
            <div className="md:col-span-6">
              <div className="rounded-lg overflow-hidden aspect-[4/3] bg-light-surface-container-low">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={homeCares.image} alt="Community clean water station supported by Binco Cares in Ethiopia" className="w-full h-full object-cover" />
              </div>
            </div>
            <div className="md:col-span-6 flex flex-col gap-gutter-lg">
              <span className="font-label text-label-md text-bright-green uppercase tracking-wider">{homeCares.eyebrow}</span>
              <h2 className="font-display text-display-lg-mobile md:text-display-lg text-deep-green text-balance">{homeCares.title}</h2>
              <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">{homeCares.body}</p>
              <div>
                <Link href={homeCares.ctaHref} className="inline-flex items-center gap-gutter-sm font-label text-label-lg text-light-primary hover:text-light-secondary">
                  <span>{homeCares.ctaLabel}</span>
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">arrow_forward</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <BrandsCarousel />
      <ReachSection />

      {/* Newsroom */}
      <section id="newsroom" className="bg-light-surface py-section-mobile md:py-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-gutter-xl">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-6">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md text-red-accent uppercase tracking-wider">What&apos;s New</span>
              <h2 className="font-display text-display-lg-mobile md:text-display-lg text-deep-green text-balance">Newsroom</h2>
            </div>
            <Link href="/news" className="inline-flex items-center justify-center gap-gutter-sm bg-light-surface text-light-primary border border-light-outline-variant hover:bg-light-surface-container-low px-gutter-lg py-3 rounded-full transition-colors duration-state-change self-start">
              <span className="font-label text-label-lg">Visit the newsroom</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {newsPosts.map((post) => (
              <article key={post.slug} className="h-full bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-lg">
                <header className="flex flex-col gap-gutter-sm">
                  <span className="font-label text-label-md text-bright-green uppercase">{post.category}</span>
                  <h3 className="font-headline text-headline-md text-light-on-surface text-balance">{post.title}</h3>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">{post.excerpt}</p>
                </header>
                <footer>
                  <Link href={`/news/${post.slug}`} className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary hover:text-light-secondary">
                    <span>Read story</span>
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_forward</span>
                  </Link>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section id="team" className="bg-light-surface-container-low py-section-mobile md:py-section border-t border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-gutter-xl">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-6">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md text-deep-green uppercase tracking-wider">Leadership</span>
              <h2 className="font-display text-display-lg-mobile md:text-display-lg text-deep-green text-balance">Meet our team</h2>
            </div>
            <Link href="/careers" className="inline-flex items-center justify-center gap-gutter-sm bg-light-surface text-light-primary border border-light-outline-variant hover:bg-light-surface-container-low px-gutter-lg py-3 rounded-full transition-colors duration-state-change self-start">
              <span className="font-label text-label-lg">View open roles</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {team.map((m) => (
              <article key={m.name} className="h-full bg-light-surface border border-light-outline-variant rounded-md overflow-hidden flex flex-col">
                <div className="w-full aspect-[3/4] bg-light-surface-container-low overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={m.image} alt={m.name} className="w-full h-full object-cover" />
                </div>
                <div className="p-gutter-lg flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-bright-green uppercase">{m.role}</span>
                  <h3 className="font-headline text-headline-md text-light-on-surface">{m.name}</h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">{m.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
