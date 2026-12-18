import Link from "next/link";
import PageHero from "@/components/PageHero";
import StackedCards from "@/components/StackedCards";
import { newsPosts } from "@/lib/data";

const hero = {
  eyebrow: "What's New",
  title: "Newsroom",
  body: "News, milestones, and stories from across the Binco family and the communities we serve.",
  image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80",
};

const cards = [
  { title: "Operations", subtitle: "Growing our reach", body: "New depots, smarter routes, and investments that bring us closer to customers across Ethiopia.", image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80" },
  { title: "Binco Cares", subtitle: "Community first", body: "Stories of impact — from clean water access to local jobs and community resilience.", image: "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=800&q=80" },
  { title: "People & Careers", subtitle: "Our team", body: "The people behind every delivery and the opportunities to grow with Binco.", image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=800&q=80" },
  { title: "Partnerships", subtitle: "Growing together", body: "How we work with brands and retailers to bring great products to more customers.", image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=800&q=80" },
];

export default function NewsPage() {
  return (
    <main>
      <PageHero {...hero} />
      <StackedCards cards={cards} />
      <section className="bg-light-surface py-section-mobile md:py-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-gutter-xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            {newsPosts.map((post) => (
              <article key={post.slug} className="h-full bg-light-surface-container-low border border-light-outline-variant rounded-md overflow-hidden flex flex-col">
                <div className="aspect-[4/3] bg-light-surface overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-gutter-lg flex flex-col justify-between gap-gutter-lg flex-1">
                  <header className="flex flex-col gap-gutter-sm">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-label text-label-md text-bright-green uppercase">{post.category}</span>
                      <span className="font-label text-label-md text-light-on-surface-variant">{post.date}</span>
                    </div>
                    <h2 className="font-headline text-headline-md text-light-on-surface text-balance">{post.title}</h2>
                    <p className="font-body text-body-md text-light-on-surface-variant text-pretty">{post.excerpt}</p>
                  </header>
                  <Link href={`/news/${post.slug}`} className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary hover:text-light-secondary">
                    <span>Read story</span>
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_forward</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
