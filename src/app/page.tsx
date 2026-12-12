import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Plus } from "lucide-react";
import { HeroShowcase, InspireCapabilities } from "@/components/HomeInteractive";
import { Reveal } from "@/components/Reveal";
import {
  HIGHLIGHTS,
  ROLE_CARDS,
  SCHEDULE_ROWS,
  SERVICE_BENTO,
  SERVICES,
} from "@/data/site";

const DISCIPLINE_GROUPS = [
  {
    label: "QA/QC & SAFETY SERVICES",
    items: SERVICES.filter((s) => s.category === "QA/QC & Safety"),
  },
  {
    label: "MANUFACTURING & 3D TECH",
    items: SERVICES.filter((s) => s.category === "Manufacturing & Tech"),
  },
  {
    label: "BUILDING & MEP SYSTEMS",
    items: SERVICES.filter((s) => s.category === "Building & MEP"),
  },
  {
    label: "INTERIORS & DEVELOPMENT",
    items: SERVICES.filter((s) => s.category === "Design & Build"),
  },
];

export default function HomePage() {
  return (
    <>
      {/* 1. HERO BANNER WITH BOTTOM INTERACTIVE TAB STRIP */}
      <HeroShowcase />

      {/* 2. DISCOVER OUR ENGINEERING FOCUS (TABS + FULL-WIDTH SHOWCASE) */}
      <InspireCapabilities />

      {/* 3. DISCOVER OUR PORTFOLIO / DISCIPLINE MATRIX */}
      <section className="border-t border-[#E4E6E8] bg-white py-16 sm:py-20">
        <div className="w-full px-6 sm:px-10 lg:px-12">
          <Reveal variant="up">
            <h2 className="text-3xl leading-tight font-light tracking-wide text-[#111214] uppercase sm:text-4xl">
              DISCOVER OUR{" "}
              <span className="font-normal text-[#009FE3]">DISCIPLINES</span>
            </h2>
          </Reveal>

          <div className="mt-10 divide-y divide-[#E4E6E8] border-t border-b border-[#E4E6E8]">
            {DISCIPLINE_GROUPS.map((group, groupIdx) => (
              <div
                key={group.label}
                className="grid grid-cols-1 items-center gap-6 py-6 lg:grid-cols-12"
              >
                <Reveal
                  variant="left"
                  delay={groupIdx * 40}
                  className="lg:col-span-4"
                >
                  <h3 className="text-xs font-semibold tracking-[0.14em] text-[#111214] uppercase">
                    {group.label}
                  </h3>
                </Reveal>

                <div className="grid grid-cols-2 items-stretch gap-3 sm:grid-cols-3 lg:col-span-8">
                  {group.items.map((service, idx) => (
                    <Reveal
                      key={service.id}
                      variant="scale"
                      delay={idx * 75}
                      className="h-full"
                    >
                      <Link
                        href={`/services#${service.id}`}
                        className="group flex h-full flex-col rounded-xl bg-[#F4F5F6] p-3 transition-all duration-300 hover:-translate-y-1 hover:bg-[#EAECEF] hover:shadow-md hover:shadow-black/5"
                      >
                        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-white">
                          <Image
                            src={service.image}
                            alt={service.imageAlt}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                        <span className="mt-2.5 text-[11px] font-semibold tracking-wider text-[#111214] uppercase transition-colors group-hover:text-[#009FE3]">
                          {service.title}
                        </span>
                      </Link>
                    </Reveal>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. OUR SERVICES FOR... (MINIMAL ROLE CHIPS) */}
      <section className="bg-white py-14">
        <div className="w-full px-6 sm:px-10 lg:px-12">
          <Reveal variant="up">
            <h2 className="text-2xl font-light tracking-wide text-[#111214] uppercase sm:text-3xl">
              OUR SERVICES FOR...
            </h2>
          </Reveal>

          <div className="mt-7 grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {ROLE_CARDS.map((role, idx) => (
              <Reveal
                key={role.label}
                variant="up"
                delay={idx * 65}
                className="h-full"
              >
                <Link
                  href={`/contact?service=${encodeURIComponent(role.service)}`}
                  className="group flex h-full items-center justify-between rounded-xl bg-[#F4F5F6] px-5 py-4 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#EAECEF]"
                >
                  <span className="text-[11px] font-semibold tracking-[0.14em] text-[#111214] uppercase transition-colors group-hover:text-[#009FE3]">
                    {role.label}
                  </span>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#D4D7DC] bg-white text-[#5A6069] transition-all duration-300 group-hover:rotate-90 group-hover:border-[#009FE3] group-hover:bg-[#009FE3] group-hover:text-white">
                    <Plus className="h-3.5 w-3.5" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. OUR SERVICE OFFERINGS (ASYMMETRIC PHOTO BENTO GRID) */}
      <section className="bg-white py-16">
        <div className="w-full px-6 sm:px-10 lg:px-12">
          <Reveal
            variant="up"
            className="flex flex-wrap items-end justify-between gap-4"
          >
            <h2 className="text-3xl font-light tracking-wide text-[#111214] uppercase sm:text-4xl">
              OUR SERVICE{" "}
              <span className="font-normal text-[#009FE3]">OFFERINGS</span>
            </h2>
            <Link
              href="/services"
              className="inline-flex items-center gap-1 rounded-full bg-[#009FE3] px-5 py-2 text-[11px] font-semibold tracking-wider text-white uppercase transition-all hover:scale-105 hover:bg-[#0086C2]"
            >
              ALL SERVICES
              <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-12">
            {SERVICE_BENTO.map((card, idx) => (
              <Reveal
                key={card.title}
                variant="scale"
                delay={idx * 75}
                className={card.span}
              >
                <Link
                  href={card.href}
                  className="group relative block h-72 w-full overflow-hidden rounded-2xl bg-[#141517] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/15 sm:h-80"
                >
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                  <div className="absolute right-6 bottom-6 left-6 transition-transform duration-300 group-hover:-translate-y-1">
                    <h3 className="text-base font-medium tracking-wide text-white uppercase sm:text-lg">
                      {card.title}
                    </h3>
                    <span className="mt-1 inline-flex items-center gap-0.5 text-[10px] font-semibold tracking-widest text-zinc-200 uppercase transition-colors group-hover:text-[#009FE3]">
                      {card.subtitle}
                      <ChevronRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. HIGHLIGHTS & CAPABILITIES (3-COLUMN PHOTO CARDS) */}
      <section className="border-t border-[#E4E6E8] bg-white py-16">
        <div className="w-full px-6 sm:px-10 lg:px-12">
          <Reveal
            variant="up"
            className="flex flex-wrap items-end justify-between gap-4"
          >
            <h2 className="text-3xl font-light tracking-wide text-[#111214] uppercase sm:text-4xl">
              ENGINEERING{" "}
              <span className="font-normal text-[#009FE3]">HIGHLIGHTS</span>
            </h2>
            <Link
              href="/about"
              className="inline-flex items-center gap-1 rounded-full bg-[#009FE3] px-5 py-2 text-[11px] font-semibold tracking-wider text-white uppercase transition-all hover:scale-105 hover:bg-[#0086C2]"
            >
              ABOUT BMV
              <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
            {HIGHLIGHTS.map((item, idx) => (
              <Reveal
                key={item.title}
                variant="up"
                delay={idx * 90}
                className="h-full"
              >
                <article className="group flex h-full flex-col justify-between">
                  <div>
                    <Link
                      href={item.href}
                      className="relative block aspect-[16/10] overflow-hidden rounded-2xl bg-[#F4F5F6]"
                    >
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <span className="absolute top-3 left-3 rounded-full bg-[#009FE3] px-3 py-1 text-[10px] font-semibold tracking-wider text-white uppercase">
                        {item.tag}
                      </span>
                    </Link>

                    <h3 className="mt-4 text-sm font-semibold tracking-wide text-[#111214] uppercase transition-colors group-hover:text-[#009FE3]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#5A6069]">
                      {item.summary}
                    </p>
                  </div>
                  <Link
                    href={item.href}
                    className="mt-3 inline-flex items-center gap-0.5 text-[10px] font-semibold tracking-wider text-[#111214] uppercase transition-colors hover:text-[#009FE3]"
                  >
                    READ MORE
                    <ChevronRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. STANDARDS & AUDIT SCHEDULE (HORIZONTAL STACKED ROWS) */}
      <section className="border-t border-[#E4E6E8] bg-white py-16 sm:py-20">
        <div className="w-full px-6 sm:px-10 lg:px-12">
          <Reveal
            variant="up"
            className="flex flex-wrap items-end justify-between gap-4"
          >
            <h2 className="text-3xl font-light tracking-wide text-[#111214] uppercase sm:text-4xl">
              STANDARDS &amp;{" "}
              <span className="font-normal text-[#009FE3]">SCOPE</span>
            </h2>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1 rounded-full bg-[#009FE3] px-5 py-2 text-[11px] font-semibold tracking-wider text-white uppercase transition-all hover:scale-105 hover:bg-[#0086C2]"
            >
              BOOK AN AUDIT
              <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          </Reveal>

          <div className="mt-8 space-y-3">
            {SCHEDULE_ROWS.map((row, idx) => (
              <Reveal key={row.title} variant="up" delay={idx * 70}>
                <div className="group flex flex-col items-start justify-between gap-4 rounded-xl bg-[#F4F5F6] px-6 py-5 transition-all duration-300 hover:bg-[#EAECEF] sm:flex-row sm:items-center">
                  <div className="flex items-center gap-6">
                    <div className="w-24 shrink-0">
                      <span className="block text-sm font-bold text-[#009FE3]">
                        {row.code}
                      </span>
                      <span className="block font-mono-tech text-[10px] text-[#5A6069] uppercase">
                        {row.sub}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-xs font-semibold tracking-wider text-[#111214] uppercase sm:text-sm">
                        {row.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-[#5A6069]">
                        {row.location}
                      </p>
                    </div>
                  </div>

                  <Link
                    href={row.href}
                    className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#D4D7DC] bg-white px-4 py-1.5 text-[10px] font-semibold tracking-wider text-[#111214] uppercase transition-all group-hover:border-[#009FE3] hover:bg-[#009FE3] hover:text-white"
                  >
                    MORE INFO
                    <ChevronRight className="h-3 w-3" />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
