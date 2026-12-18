"use client";

import { useEffect, useRef, useState } from "react";
import type { PageCard } from "@/lib/data";

export default function StackedCards({ cards }: { cards: PageCard[] }) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const desktop = window.innerWidth >= 768;
      setIsDesktop(desktop);
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      if (total <= 0) { setProgress(1); return; }
      const scrolled = Math.min(Math.max(-rect.top, 0), total);
      setProgress(scrolled / total);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, []);

  // phases: 0..0.35 unstack/spread, 0.35..1 slide sideways
  const spread = Math.min(progress / 0.35, 1);
  const slide = progress <= 0.35 ? 0 : (progress - 0.35) / 0.65;
  const maxSlide = Math.max(0, (cards.length - 1) * 360);

  return (
    <div ref={sectionRef} className="relative bg-light-surface-container-low border-y border-light-outline-variant" style={isDesktop ? { height: `${Math.max(2, cards.length) * 80}vh` } : undefined}>
      {/* Desktop/tablet sticky experience */}
      <div className="hidden md:flex sticky top-0 h-screen items-center overflow-hidden">
        <div className="max-w-7xl mx-auto px-gutter-xl w-full">
          <div className="mb-6 flex items-center justify-between">
            <span className="font-label text-label-md text-deep-green uppercase tracking-wider">Explore</span>
            <span className="font-mono text-mono-md text-light-on-surface-variant">{String(Math.min(cards.length, Math.floor(progress * cards.length) + 1)).padStart(2,"0")} / {String(cards.length).padStart(2,"0")}</span>
          </div>
          <div className="relative h-[460px]">
            {cards.map((card, i) => {
              // stacked state: centered, slight vertical offset and scale down for back cards
              const stackX = i * 18;
              const stackY = i * 22;
              const stackScale = 1 - i * 0.03;
              const stackRot = i * 0.6;
              // spread state: laid out in a row
              const rowX = i * 380;
              const rowY = 0;
              const x = stackX + (rowX - stackX) * spread - (maxSlide * slide);
              const y = stackY + (rowY - stackY) * spread;
              const scale = stackScale + (1 - stackScale) * spread;
              const rot = stackRot * (1 - spread);
              const z = cards.length - i;
              return (
                <article
                  key={i}
                  className="absolute top-0 left-0 w-[320px] lg:w-[340px] h-[440px] bg-light-surface border border-light-outline-variant rounded-lg overflow-hidden flex flex-col shadow-sm"
                  style={{
                    transform: `translate(${x}px, ${y}px) scale(${scale}) rotate(${rot}deg)`,
                    transformOrigin: "top left",
                    zIndex: z,
                    transition: "box-shadow 200ms ease",
                  }}
                >
                  {card.image && (
                    <div className="h-[170px] w-full overflow-hidden bg-light-surface-container-low shrink-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={card.image} alt={card.title} className="w-full h-full object-cover" />
                    </div>
                  )}
                  <div className="p-gutter-lg flex flex-col justify-between flex-1">
                    <div className="flex flex-col gap-gutter-sm">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-mono-md text-bright-green">{String(i + 1).padStart(2, "0")}</span>
                        {card.subtitle && <span className="font-label text-label-md text-light-on-surface-variant uppercase tracking-wider">{card.subtitle}</span>}
                      </div>
                      <h3 className="font-headline text-[22px] leading-[28px] text-deep-green text-balance">{card.title}</h3>
                      <p className="font-body text-body-md text-light-on-surface-variant text-pretty whitespace-pre-line line-clamp-4">{card.body}</p>
                    </div>
                    {card.linkLabel && card.linkHref && (
                      <a href={card.linkHref} className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary hover:text-light-secondary mt-3">
                        <span>{card.linkLabel}</span>
                        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_forward</span>
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mobile: simple swipe cards */}
      <div className="md:hidden py-10 px-4">
        <div className="mb-6">
          <span className="font-label text-label-md text-deep-green uppercase tracking-wider">Explore</span>
        </div>
        <div className="flex gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory -mx-4 px-4 pb-2">
          {cards.map((card, i) => (
            <article key={i} className="snap-start min-w-[82%] sm:min-w-[320px] bg-light-surface border border-light-outline-variant rounded-lg overflow-hidden flex flex-col min-h-[320px]">
              {card.image && (
                <div className="h-[160px] w-full overflow-hidden bg-light-surface-container-low shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={card.image} alt={card.title} className="w-full h-full object-cover" />
                </div>
              )}
              <div className="p-gutter-lg flex flex-col justify-between flex-1">
                <div className="flex flex-col gap-gutter-sm">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-mono-md text-bright-green">{String(i + 1).padStart(2, "0")}</span>
                    {card.subtitle && <span className="font-label text-label-md text-light-on-surface-variant uppercase tracking-wider">{card.subtitle}</span>}
                  </div>
                  <h3 className="font-headline text-headline-md text-deep-green text-balance">{card.title}</h3>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty whitespace-pre-line">{card.body}</p>
                </div>
                {card.linkLabel && card.linkHref && (
                  <a href={card.linkHref} className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary hover:text-light-secondary mt-4">
                    <span>{card.linkLabel}</span>
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_forward</span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
