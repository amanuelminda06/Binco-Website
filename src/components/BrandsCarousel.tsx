"use client";

import Link from "next/link";
import { useRef } from "react";
import { brands } from "@/lib/data";

export default function BrandsCarousel({ showHeading = true, limit }: { showHeading?: boolean; limit?: number }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const items = limit ? brands.slice(0, limit) : brands;
  const scroll = (dir: number) => trackRef.current?.scrollBy({ left: dir * 300, behavior: "smooth" });

  return (
    <section id="brands" className="bg-light-surface py-section-mobile md:py-section border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-4 sm:px-gutter-xl">
        {showHeading && (
          <div className="flex items-end justify-between mb-10 gap-4">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md text-bright-green uppercase tracking-wider">Our Portfolio</span>
              <h2 className="font-display text-display-lg-mobile md:text-display-lg text-deep-green text-balance">Brands that bring people together</h2>
            </div>
            <div className="hidden sm:flex items-center gap-gutter-sm shrink-0">
              <button onClick={() => scroll(-1)} aria-label="Scroll brands left" className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-primary hover:text-light-on-primary hover:border-light-primary transition-colors duration-state-change">
                <span className="material-symbols-outlined" aria-hidden="true">chevron_left</span>
              </button>
              <button onClick={() => scroll(1)} aria-label="Scroll brands right" className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-primary hover:text-light-on-primary hover:border-light-primary transition-colors duration-state-change">
                <span className="material-symbols-outlined" aria-hidden="true">chevron_right</span>
              </button>
            </div>
          </div>
        )}

        <div ref={trackRef} className="grid grid-flow-col auto-cols-[75%] sm:auto-cols-[260px] gap-gutter-lg overflow-x-auto no-scrollbar py-4 -mx-1 px-1 snap-x snap-mandatory">
          {items.map((b) => (
            <Link key={b.name} href="/brands" className="snap-start bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-lg flex flex-col items-center text-center gap-gutter-md transition-all duration-card-lift ease-card-lift md:hover:-translate-y-2 md:hover:scale-[1.03] md:hover:bg-light-surface md:hover:shadow-xl">
              <div className="w-full aspect-[3/4] rounded bg-light-surface overflow-hidden flex items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={b.image} alt={b.name} className="w-full h-full object-contain p-2" />
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-bright-green uppercase">{b.category}</span>
                <h3 className="font-title text-title-lg text-light-on-surface">{b.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
