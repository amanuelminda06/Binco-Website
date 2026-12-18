import PageHero from "@/components/PageHero";
import StackedCards from "@/components/StackedCards";
import { aboutOverview, team } from "@/lib/data";
import Link from "next/link";

export default function OverviewPage() {
  return (
    <main>
      <PageHero {...aboutOverview} />
      <StackedCards cards={aboutOverview.cards} />
      <section id="team" className="bg-light-surface py-section-mobile md:py-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-gutter-xl">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-6">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md text-deep-green uppercase tracking-wider">Leadership</span>
              <h2 className="font-display text-display-lg-mobile md:text-display-lg text-deep-green text-balance">Meet our team</h2>
            </div>
            <Link href="/careers" className="inline-flex items-center justify-center bg-light-primary text-light-on-primary hover:bg-light-secondary px-gutter-lg py-3 rounded-full transition-colors font-label text-label-lg self-start">View open roles</Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            {team.map((m) => (
              <article key={m.name} className="bg-light-surface-container-low border border-light-outline-variant rounded-md overflow-hidden flex flex-col">
                <div className="w-full aspect-[3/4] bg-light-surface overflow-hidden">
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
