import Link from "next/link";
import PageHero from "@/components/PageHero";
import StackedCards from "@/components/StackedCards";
import JobAlertForm from "@/components/JobAlertForm";
import { careersPage, vacancies } from "@/lib/data";

export default function CareersPage() {
  return (
    <main>
      <PageHero {...careersPage} />
      <StackedCards cards={careersPage.cards} />

      <section className="bg-light-surface py-section-mobile md:py-section" id="openings">
        <div className="max-w-7xl mx-auto px-4 sm:px-gutter-xl">
          <div className="flex flex-col gap-gutter-sm mb-10">
            <span className="font-label text-label-md text-bright-green uppercase tracking-wider">Open positions</span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-deep-green text-balance">Find your role</h2>
          </div>

          <div className="grid grid-cols-1 gap-gutter-lg">
            {vacancies.map((v) => (
              <article key={v.slug} className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-lg flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex flex-col gap-2">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-label text-label-md text-bright-green uppercase">{v.department}</span>
                    <span className="text-light-outline-variant">•</span>
                    <span className="font-label text-label-md text-light-on-surface-variant">{v.location}</span>
                    <span className="text-light-outline-variant">•</span>
                    <span className="font-label text-label-md text-light-on-surface-variant">{v.type}</span>
                  </div>
                  <h3 className="font-headline text-headline-md text-light-on-surface">{v.title}</h3>
                  <p className="font-body text-body-md text-light-on-surface-variant max-w-2xl">{v.summary}</p>
                </div>
                <Link href={`/careers/${v.slug}`} className="inline-flex items-center justify-center gap-gutter-sm bg-light-primary text-light-on-primary hover:bg-light-secondary px-gutter-lg py-3 rounded-full transition-colors duration-state-change self-start md:self-center shrink-0">
                  <span className="font-label text-label-lg">View role</span>
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_forward</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-deep-green text-white py-section-mobile md:py-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-gutter-xl grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          <div className="md:col-span-5 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md text-silver uppercase tracking-wider">Stay updated</span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-white text-balance">Get job alerts</h2>
            <p className="font-body text-body-lg text-silver max-w-prose">Be the first to know when new roles open at Binco. No spam — just opportunities.</p>
          </div>
          <div className="md:col-span-7">
            <JobAlertForm />
          </div>
        </div>
      </section>
    </main>
  );
}
