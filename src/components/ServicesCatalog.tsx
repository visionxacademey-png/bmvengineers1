"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import {
  SERVICE_CATEGORIES,
  SERVICES,
  SITE_CONFIG,
  type ServiceCategory,
} from "@/data/site";

export function ServicesCatalog() {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>("All");

  const filteredServices =
    activeCategory === "All"
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeCategory);

  return (
    <div>
      {/* Clean Underline Tabs matching Martor */}
      <Reveal
        variant="up"
        className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E4E6E8]"
      >
        <div
          role="tablist"
          aria-label="Filter engineering services"
          className="flex flex-wrap gap-6"
        >
          {SERVICE_CATEGORIES.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                suppressHydrationWarning
                aria-selected={isSelected}
                onClick={() => setActiveCategory(category)}
                className={`relative pb-3 text-[11px] font-semibold tracking-[0.12em] uppercase transition-colors ${
                  isSelected
                    ? "text-[#009FE3]"
                    : "text-[#5A6069] hover:text-[#111214]"
                }`}
              >
                {category}
                {isSelected && (
                  <span className="absolute right-0 bottom-0 left-0 h-0.5 bg-[#009FE3]" />
                )}
              </button>
            );
          })}
        </div>

        <p className="pb-3 font-mono-tech text-[11px] text-[#5A6069] uppercase">
          {filteredServices.length} OF {SERVICES.length} DISCIPLINES
        </p>
      </Reveal>

      {/* Industrial Service Cards */}
      <div
        key={activeCategory}
        className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3"
      >
        {filteredServices.map((service, idx) => {
          const whatsappInquiry = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
            `Hello BMV Engineers, I would like to inquire about ${service.title}.`
          )}`;

          return (
            <Reveal
              key={service.id}
              variant="scale"
              delay={(idx % 3) * 80}
              className="flex h-full"
            >
              <article
                id={service.id}
                className="group flex w-full flex-col overflow-hidden rounded-2xl border border-[#E4E6E8] bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-[#009FE3] hover:shadow-xl hover:shadow-black/5"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#F4F5F6]">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-[#009FE3] px-3 py-1 text-[10px] font-semibold tracking-wider text-white uppercase">
                    {service.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <span className="font-mono-tech text-[11px] font-semibold text-[#009FE3]">
                      {service.code}
                    </span>
                    <h2 className="mt-1.5 text-lg font-semibold tracking-wide text-[#111214] uppercase transition-colors group-hover:text-[#009FE3]">
                      {service.title}
                    </h2>

                    <p className="mt-2 text-xs leading-relaxed text-[#5A6069]">
                      {service.description}
                    </p>

                    <ul className="mt-4 space-y-1.5 border-t border-[#F1F2F4] pt-4 text-xs text-[#111214]">
                      {service.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#009FE3]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#F1F2F4] pt-4">
                    <a
                      href={whatsappInquiry}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full bg-[#009FE3] px-4 py-1.5 text-[10px] font-semibold tracking-wider text-white uppercase transition-all hover:scale-105 hover:bg-[#0086C2]"
                    >
                      INQUIRE
                      <ChevronRight className="h-3 w-3" />
                    </a>
                    <Link
                      href={`/contact?service=${encodeURIComponent(service.title)}`}
                      className="inline-flex items-center gap-0.5 text-[11px] font-semibold tracking-wider text-[#111214] uppercase transition-colors hover:text-[#009FE3]"
                    >
                      REQUEST SCOPE
                      <ChevronRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
