"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { HERO_SLIDES, INSPIRE_TABS } from "@/data/site";

const SLIDE_INTERVAL_MS = 4500;

export function HeroShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = HERO_SLIDES[activeIndex];

  useEffect(() => {
    const timer = setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);
    return () => clearTimeout(timer);
  }, [activeIndex]);

  return (
    <section
      aria-label="Featured Engineering Services Slider"
      className="relative overflow-hidden bg-[#15181C] text-white"
    >
      {/* Full-screen slider container */}
      <div className="relative h-[calc(100svh-66px)] min-h-[460px] w-full overflow-hidden sm:h-[calc(100svh-66px)] sm:min-h-[480px]">
        {/* Smooth crossfade + subtle zoom-in background slides */}
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-all duration-1000 ease-out ${
                isActive ? "z-0 scale-100 opacity-100" : "z-0 scale-105 opacity-0"
              }`}
            >
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                priority={idx === 0}
                className="object-cover"
              />
            </div>
          );
        })}

        {/* Subtle photographic scrim for crisp text legibility */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/55 via-black/20 to-transparent" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

        {/* Content & bottom underline tabs floating directly over the photo */}
        <div className="relative z-10 flex h-full w-full flex-col justify-between px-6 pt-10 pb-16 sm:px-10 sm:pt-14 sm:pb-24 lg:px-12">
          <div className="hidden sm:block" />

          {/* Left-aligned clean editorial block with staggered fade-in */}
          <div key={current.id} className="my-auto max-w-2xl pb-6 sm:pb-10">
            <p className="animate-hero-fade-1 text-xs font-light tracking-[0.16em] text-white/95 uppercase sm:text-sm">
              {current.eyebrow}
            </p>
            <h1 className="animate-hero-fade-2 mt-2 text-5xl leading-[1.04] font-light tracking-wide text-white uppercase sm:text-6xl lg:text-[72px]">
              {current.title}
            </h1>
            <div className="animate-hero-fade-3 mt-7">
              <Link
                href={current.href}
                className="inline-flex items-center justify-center rounded-full bg-[#009FE3] px-7 py-3 text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#0086C2]"
              >
                DISCOVER NOW
              </Link>
            </div>
          </div>

          {/* Bottom spaced underline tabs with live auto-scroll progress indicator */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3 lg:grid-cols-6">
            {HERO_SLIDES.map((slide, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  suppressHydrationWarning
                  onClick={() => setActiveIndex(idx)}
                  className={`relative border-b border-white/45 pb-3.5 text-left text-xs font-semibold tracking-[0.08em] uppercase transition-colors sm:text-sm lg:text-[15px] ${
                    isSelected
                      ? "text-[#009FE3]"
                      : "text-white/90 hover:border-white hover:text-white"
                  }`}
                >
                  {slide.tabLabel}
                  {isSelected && (
                    <span
                      key={`progress-${activeIndex}`}
                      className="animate-hero-progress absolute right-0 -bottom-px left-0 h-0.5 bg-[#009FE3]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function InspireCapabilities() {
  const [activeTab, setActiveTab] = useState(0);
  const current = INSPIRE_TABS[activeTab];

  return (
    <section className="py-16 sm:py-20">
      <div className="w-full px-6 sm:px-10 lg:px-12">
        <Reveal variant="up">
          <h2 className="text-3xl leading-tight font-light tracking-wide text-[#111214] uppercase sm:text-4xl">
            DISCOVER OUR
            <span className="block font-normal text-[#009FE3]">
              ENGINEERING FOCUS
            </span>
          </h2>
        </Reveal>

        {/* Clean underline category tabs */}
        <Reveal
          variant="up"
          delay={90}
          className="mt-8 flex flex-wrap gap-6 border-b border-[#E4E6E8]"
        >
          {INSPIRE_TABS.map((tab, idx) => {
            const isSelected = idx === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                suppressHydrationWarning
                onClick={() => setActiveTab(idx)}
                className={`relative pb-3 text-[11px] font-semibold tracking-[0.12em] uppercase transition-colors ${
                  isSelected
                    ? "text-[#009FE3]"
                    : "text-[#5A6069] hover:text-[#111214]"
                }`}
              >
                {tab.label}
                {isSelected && (
                  <span className="absolute right-0 bottom-0 left-0 h-0.5 bg-[#009FE3]" />
                )}
              </button>
            );
          })}
        </Reveal>

        {/* Full-width photo showcase banner with smooth fade-in switching */}
        <Reveal
          variant="scale"
          delay={150}
          className="relative mt-6 h-[400px] overflow-hidden rounded-2xl bg-[#141517] sm:h-[480px] lg:h-[540px]"
        >
          {INSPIRE_TABS.map((tab, idx) => {
            const isActive = idx === activeTab;
            return (
              <div
                key={tab.id}
                aria-hidden={!isActive}
                className={`absolute inset-0 transition-all duration-700 ease-out ${
                  isActive ? "scale-100 opacity-100" : "scale-105 opacity-0"
                }`}
              >
                <Image
                  src={tab.image}
                  alt={tab.title}
                  fill
                  className="object-cover"
                />
              </div>
            );
          })}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0D0E10]/85 via-[#0D0E10]/55 to-transparent" />

          <div
            key={current.id}
            className="relative flex h-full max-w-xl flex-col justify-center px-8 sm:px-12"
          >
            <h3 className="animate-hero-fade-1 text-2xl font-light tracking-wide text-white uppercase sm:text-3xl">
              {current.title}
            </h3>
            <p className="animate-hero-fade-2 mt-3 text-sm leading-relaxed text-zinc-200">
              {current.description}
            </p>
            <div className="animate-hero-fade-3 mt-6">
              <Link
                href={current.href}
                className="inline-flex items-center gap-1 rounded-full bg-[#009FE3] px-5 py-2.5 text-[11px] font-semibold tracking-wider text-white uppercase transition-all hover:scale-105 hover:bg-[#0086C2]"
              >
                LEARN MORE
                <ChevronRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
