import Link from "next/link";
import { notFound } from "next/navigation";
import { vacancies, careersPage } from "@/lib/data";
import StackedCards from "@/components/StackedCards";
import ApplicationForm from "@/components/ApplicationForm";

export function generateStaticParams() {
  return vacancies.map((v) => ({ slug: v.slug }));
}

export default function VacancyPage({ params }: { params: { slug: string } }) {
  const vacancy = vacancies.find((v) => v.slug === params.slug);
  if (!vacancy) notFound();

  return (
    <main>
      <section className="bg-light-surface border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-gutter-xl py-10 md:py-16">
          <Link href="/careers" className="inline-flex items-center gap-2 font-label text-label-lg text-light-primary hover:text-light-secondary mb-8">
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_back</span>
            <span>Back to careers</span>
          </Link>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-7 flex flex-col gap-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-label text-label-md text-bright-green uppercase">{vacancy.department}</span>
                <span className="text-light-outline-variant">•</span>
                <span className="font-label text-label-md text-light-on-surface-variant">{vacancy.location}</span>
                <span className="text-light-outline-variant">•</span>
                <span className="font-label text-label-md text-light-on-surface-variant">{vacancy.type}</span>
              </div>
              <h1 className="font-display text-[36px] leading-[42px] md:text-display-lg text-deep-green text-balance">{vacancy.title}</h1>
              <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose">{vacancy.summary}</p>
            </div>
          </div>
        </div>
      </section>

      <StackedCards cards={careersPage.cards} />

      <section className="bg-light-surface py-section-mobile md:py-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-gutter-xl grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5 flex flex-col gap-8">
            <div>
              <h2 className="font-headline text-headline-md text-deep-green mb-3">About the role</h2>
              <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">{vacancy.description}</p>
            </div>
            <div>
              <h2 className="font-headline text-headline-md text-deep-green mb-3">Requirements</h2>
              <ul className="flex flex-col gap-3">
                {vacancy.requirements.map((r) => (
                  <li key={r} className="flex items-start gap-3 font-body text-body-md text-light-on-surface-variant">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-bright-green shrink-0" aria-hidden="true" />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="md:col-span-7">
            <div className="mb-6">
              <span className="font-label text-label-md text-red-accent uppercase tracking-wider">Apply now</span>
              <h2 className="mt-2 font-display text-display-lg-mobile md:text-[36px] md:leading-[42px] font-bold text-deep-green">Apply for this role</h2>
            </div>
            <ApplicationForm jobTitle={vacancy.title} />
          </div>
        </div>
      </section>
    </main>
  );
}
