import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SITE_CONFIG, VALUES } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about BMV Engineers—specialists in mechanical and civil QA/QC, safety engineering, CNC machining, 3D printing, and technical services in Kozhikode, Kerala.",
};

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-[#E4E6E8] bg-[#F4F5F6] py-14 sm:py-16">
        <div className="w-full px-6 sm:px-10 lg:px-12">
          <Reveal variant="up">
            <p className="text-[11px] font-semibold tracking-[0.18em] text-[#009FE3] uppercase">
              COMPANY
            </p>
          </Reveal>
          <Reveal variant="up" delay={70}>
            <h1 className="mt-2 text-3xl font-light tracking-wide text-[#111214] uppercase sm:text-5xl">
              ABOUT{" "}
              <span className="font-normal text-[#009FE3]">BMV ENGINEERS</span>
            </h1>
          </Reveal>
          <Reveal variant="up" delay={140}>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#5A6069]">
              Delivering reliable mechanical and civil QA/QC, safety
              engineering, and advanced manufacturing from Kozhikode, Kerala.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Who We Are */}
      <section className="bg-white py-16">
        <div className="grid w-full grid-cols-1 items-center gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-6">
            <Reveal variant="up">
              <h2 className="text-2xl font-light tracking-wide text-[#111214] uppercase sm:text-3xl">
                WHO WE <span className="font-normal text-[#009FE3]">ARE</span>
              </h2>
            </Reveal>

            <Reveal variant="up" delay={90}>
              <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#5A6069]">
                <p>
                  <strong className="font-semibold text-[#111214]">
                    BMV Engineers
                  </strong>{" "}
                  is a dynamic engineering solutions provider specializing in
                  mechanical and civil QA/QC, workplace safety services, and
                  industrial maintenance. With an unwavering commitment to
                  quality and accuracy, we help projects satisfy rigorous
                  international codes.
                </p>
                <p>
                  Our capabilities extend into advanced manufacturing—including
                  CNC machining and 3D printing—as well as MEP &amp; HVAC,
                  building services, interior design, and landscape development.
                </p>
              </div>
            </Reveal>

            <Reveal variant="up" delay={160} className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/services"
                className="inline-flex items-center gap-1 rounded-full bg-[#009FE3] px-5 py-2.5 text-[11px] font-semibold tracking-wider text-white uppercase transition-all hover:scale-105 hover:bg-[#0086C2]"
              >
                EXPLORE SERVICES
                <ChevronRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1 rounded-full border border-[#D4D7DC] px-5 py-2.5 text-[11px] font-semibold tracking-wider text-[#111214] uppercase transition-colors hover:border-[#009FE3] hover:text-[#009FE3]"
              >
                CONTACT US
                <ChevronRight className="h-3.5 w-3.5" />
              </Link>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
            <Reveal variant="scale" delay={80}>
              <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#F4F5F6]">
                <Image
                  src="/images/industrial-plant.jpg"
                  alt="Industrial plant piping and safety inspection"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </Reveal>
            <Reveal variant="scale" delay={160}>
              <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#F4F5F6]">
                <Image
                  src="/images/cnc-machining.jpg"
                  alt="Precision CNC machining floor"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="border-y border-[#E4E6E8] bg-[#F4F5F6] py-16">
        <div className="grid w-full grid-cols-1 items-stretch gap-6 px-6 sm:px-10 md:grid-cols-2 lg:px-12">
          <Reveal variant="up" className="h-full">
            <div className="h-full rounded-2xl border border-[#E4E6E8] bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[#009FE3] hover:shadow-lg hover:shadow-black/5">
              <span className="font-mono-tech text-[11px] font-semibold text-[#009FE3]">
                01 / VISION
              </span>
              <h2 className="mt-2 text-xl font-semibold tracking-wide text-[#111214] uppercase">
                OUR VISION
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5A6069]">
                To become a leading engineering solutions provider by delivering
                innovative, reliable, and sustainable services that exceed
                industry standards and client expectations.
              </p>
            </div>
          </Reveal>

          <Reveal variant="up" delay={100} className="h-full">
            <div className="h-full rounded-2xl border border-[#E4E6E8] bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[#009FE3] hover:shadow-lg hover:shadow-black/5">
              <span className="font-mono-tech text-[11px] font-semibold text-[#009FE3]">
                02 / MISSION
              </span>
              <h2 className="mt-2 text-xl font-semibold tracking-wide text-[#111214] uppercase">
                OUR MISSION
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5A6069]">
                To provide high-quality engineering services through advanced
                technology, skilled expertise, and a strong commitment to
                safety, precision, and continuous innovation.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Principles & Office */}
      <section className="bg-white py-16">
        <div className="w-full px-6 sm:px-10 lg:px-12">
          <Reveal variant="up">
            <h2 className="text-2xl font-light tracking-wide text-[#111214] uppercase sm:text-3xl">
              OPERATING{" "}
              <span className="font-normal text-[#009FE3]">PRINCIPLES</span>
            </h2>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((val, idx) => (
              <Reveal key={val.title} variant="up" delay={idx * 75} className="h-full">
                <div className="h-full rounded-2xl bg-[#F4F5F6] p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-[#EAECEF]">
                  <span className="font-mono-tech text-xs font-bold text-[#009FE3]">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-3 text-xs font-semibold tracking-wider text-[#111214] uppercase">
                    {val.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#5A6069]">
                    {val.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal variant="up" delay={100} className="h-full">
            <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#E4E6E8] bg-[#F4F5F6] p-7 sm:flex-row sm:items-center">
              <div>
                <p className="text-[11px] font-semibold tracking-wider text-[#009FE3] uppercase">
                  REGISTERED OFFICE
                </p>
                <p className="mt-1.5 text-sm text-[#111214]">
                  {SITE_CONFIG.address.full}
                </p>
              </div>
              <a
                href={SITE_CONFIG.address.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#009FE3] px-5 py-2 text-[11px] font-semibold tracking-wider text-white uppercase transition-all hover:scale-105 hover:bg-[#0086C2]"
              >
                GOOGLE MAPS
                <ChevronRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
