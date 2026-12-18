"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { heroSlides } from "@/lib/data";

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setCurrent((c) => (c + 1) % heroSlides.length);
    }, 5000);
  };

  const go = (idx: number) => {
    setCurrent((idx + heroSlides.length) % heroSlides.length);
    startTimer();
  };

  useEffect(() => {
    startTimer();
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, []);

  const onMove = (e: React.MouseEvent) => {
    if (!sectionRef.current || !imgRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const normX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const shiftX = normX * 14;
    imgRef.current.style.transform = `translateX(${shiftX.toFixed(1)}px) scale(1.03)`;
  };
  const onLeave = () => {
    if (imgRef.current) imgRef.current.style.transform = "translateX(0px) scale(1)";
  };

  const slide = heroSlides[current];

  return (
    <section ref={sectionRef} onMouseMove={onMove} onMouseLeave={onLeave} className="bg-light-surface border-b border-light-outline-variant overflow-hidden" aria-label="Hero">
      <div className="max-w-7xl mx-auto px-4 sm:px-gutter-xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-gutter-xl items-end min-h-[520px] md:min-h-[640px] py-10 md:py-16">
          {/* Left: copy */}
          <div className="md:col-span-5 flex flex-col justify-end gap-8 md:gap-10 order-2 md:order-1">
            <div className="flex flex-col gap-gutter-lg">
              <p className="font-label text-label-md text-red-accent uppercase tracking-wider">The Route to Refreshment</p>
              <div className="min-h-[160px] md:min-h-[210px]">
                <h1 className="font-display text-[40px] leading-[44px] md:text-display-xl text-deep-green text-balance">{slide.title}</h1>
                <p className="mt-5 font-body text-body-lg text-light-on-surface-variant max-w-md text-pretty">{slide.description}</p>
                <div className="mt-8">
                  <Link href={slide.ctaHref} className="inline-flex items-center gap-gutter-sm bg-light-primary text-light-on-primary hover:bg-light-secondary px-gutter-lg py-3 rounded-full transition-colors duration-state-change">
                    <span className="font-label text-label-lg">{slide.ctaLabel}</span>
                    <span className="material-symbols-outlined text-[20px]" aria-hidden="true">arrow_forward</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Tabs 01-04 + controls */}
            <div className="flex items-end justify-between gap-4 border-t border-light-outline-variant pt-5">
              <div className="flex items-center gap-5 sm:gap-8" aria-label="Slide navigation">
                {heroSlides.map((s, i) => (
                  <button
                    key={s.number}
                    onClick={() => go(i)}
                    aria-label={`Go to slide ${s.number}`}
                    aria-current={i === current ? "true" : undefined}
                    className={`pb-2 border-b-2 font-mono text-mono-md transition-colors duration-state-change ${i === current ? "border-red-accent text-deep-green" : "border-transparent text-light-on-surface-variant hover:text-light-on-surface"}`}
                  >
                    {s.number}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-gutter-sm">
                <button onClick={() => go(current - 1)} aria-label="Previous slide" className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-primary hover:text-light-on-primary hover:border-light-primary transition-colors duration-state-change">
                  <span className="material-symbols-outlined" aria-hidden="true">arrow_back</span>
                </button>
                <button onClick={() => go(current + 1)} aria-label="Next slide" className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-primary hover:text-light-on-primary hover:border-light-primary transition-colors duration-state-change">
                  <span className="material-symbols-outlined" aria-hidden="true">arrow_forward</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right: image (parallax) */}
          <div className="md:col-span-7 order-1 md:order-2">
            <div className="relative w-full aspect-[4/3] md:aspect-[5/4] overflow-hidden rounded-lg bg-light-surface-container-low">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                ref={imgRef}
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover transition-transform duration-300 ease-out will-change-transform"
                style={{ transform: "translateX(0px) scale(1.03)" }}
              />
              <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/10 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
