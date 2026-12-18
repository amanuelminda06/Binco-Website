import PageHero from "@/components/PageHero";
import StackedCards from "@/components/StackedCards";
import { brands } from "@/lib/data";

const hero = {
  eyebrow: "Our Portfolio",
  title: "Brands you love",
  body: "We distribute a portfolio of trusted local and international beverage brands — delivered cold, on time, across Ethiopia.",
  image: "https://images.unsplash.com/photo-1608270586620-248524c67de9?auto=format&fit=crop&w=1200&q=80",
};

const cards = [
  { title: "Local Favorites", subtitle: "Made for Ethiopia", body: "We proudly distribute beloved Ethiopian brands that bring people together — from everyday refreshment to celebrations.", image: "https://images.unsplash.com/photo-1608270586620-248524c67de9?auto=format&fit=crop&w=800&q=80" },
  { title: "International Icons", subtitle: "World-class quality", body: "Global names you trust, handled with the same cold-chain care and delivered reliably to every market we serve.", image: "https://images.unsplash.com/photo-1535958636474-b021ee887b13?auto=format&fit=crop&w=800&q=80" },
  { title: "Something for Everyone", subtitle: "Beer, malt, water & more", body: "From lagers and non-alcoholic malt to spring water, our portfolio covers every taste and occasion.", image: "https://images.unsplash.com/photo-1566633806327-68e152aaf26d?auto=format&fit=crop&w=800&q=80" },
  { title: "Always Cold", subtitle: "Cold-chain handled", body: "Every product is stored and transported in temperature-controlled conditions so it reaches you fresh.", image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80" },
  { title: "Delivered Reliably", subtitle: "On time, every time", body: "Our routes and depots are built to keep shelves stocked and customers served without delay.", image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=800&q=80" },
];

export default function BrandsPage() {
  return (
    <main>
      <PageHero {...hero} />
      <StackedCards cards={cards} />

      <section className="bg-light-surface py-section-mobile md:py-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-gutter-xl">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md text-bright-green uppercase tracking-wider">The lineup</span>
              <h2 className="font-display text-display-lg-mobile md:text-display-lg text-deep-green text-balance">Our products</h2>
            </div>
            <a href="/order" className="inline-flex items-center justify-center bg-light-primary text-light-on-primary hover:bg-light-secondary px-gutter-lg py-3 rounded-full transition-colors font-label text-label-lg self-start shrink-0">
              Order now
            </a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
            {brands.map((b) => (
              <article key={b.name} className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md transition-all duration-card-lift ease-card-lift md:hover:-translate-y-2 md:hover:bg-light-surface md:hover:shadow-xl">
                <div className="w-full aspect-[3/4] rounded bg-white overflow-hidden flex items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={b.image} alt={b.name} className="w-full h-full object-contain p-3" />
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-bright-green uppercase">{b.category}</span>
                  <h3 className="font-title text-title-lg text-light-on-surface">{b.name}</h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">{b.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
