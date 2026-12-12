import type { Metadata } from "next";
import Image from "next/image";
import {
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  PhoneCall,
} from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/Reveal";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact BMV Engineers in Kozhikode, Kerala for Mechanical & Civil QA/QC, CNC Machining, Safety Services, MEP & HVAC, and 3D Printing inquiries.",
};

interface ContactPageProps {
  searchParams: Promise<{ service?: string }>;
}

const PROCESS_STEPS = [
  {
    step: "01",
    title: "SCOPE & DRAWING REVIEW",
    detail:
      "Share your BOQ, CAD drawing, or ITP checklist via WhatsApp or email for an initial technical evaluation.",
  },
  {
    step: "02",
    title: "SITE VISIT OR CNC QUOTE",
    detail:
      "Our engineers schedule an on-site QA/QC walkthrough in Kerala or prepare tolerance-verified manufacturing estimates.",
  },
  {
    step: "03",
    title: "EXECUTION & REPORTING",
    detail:
      "Mobilize certified QA/QC, safety, or MEP specialists with traceable compliance documentation at every stage.",
  },
];

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  const initialService = params?.service ?? "";

  return (
    <>
      {/* Full-Screen Photographic Header Banner */}
      <section className="relative overflow-hidden bg-[#15181C] text-white">
        <div className="relative h-[calc(100svh-66px)] min-h-[520px] w-full">
          <Image
            src="/images/industrial-plant.jpg"
            alt="BMV Engineers site inspection and engineering desk"
            fill
            priority
            className="object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0D0E10]/90 via-[#0D0E10]/65 to-[#0D0E10]/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D0E10]/80 via-transparent to-transparent" />

          <div className="relative flex h-full w-full flex-col justify-between px-6 pt-10 pb-12 sm:px-10 sm:pt-14 sm:pb-16 lg:px-12">
            <div className="hidden sm:block" />

            <div className="my-auto max-w-3xl">
              <p className="animate-hero-fade-1 text-xs font-semibold tracking-[0.18em] text-[#009FE3] uppercase sm:text-sm">
                DIRECT ENGINEERING DESK
              </p>
              <h1 className="animate-hero-fade-2 mt-3 text-4xl leading-[1.06] font-light tracking-wide text-white uppercase sm:text-6xl lg:text-[68px]">
                CONTACT{" "}
                <span className="font-normal text-[#009FE3]">
                  BMV ENGINEERS
                </span>
              </h1>
              <p className="animate-hero-fade-3 mt-5 max-w-2xl text-sm leading-relaxed text-zinc-200 sm:text-base">
                Reach our Kozhikode team for mechanical &amp; civil QA/QC
                inspections, HSE supervision, custom CNC parts, 3D printing, or
                MEP &amp; HVAC engineering.
              </p>

              <div className="animate-hero-fade-3 mt-7">
                <a
                  href="#contact-details"
                  className="inline-flex items-center justify-center rounded-full bg-[#009FE3] px-7 py-3 text-xs font-semibold tracking-[0.14em] text-white uppercase transition-all hover:scale-105 hover:bg-[#0086C2]"
                >
                  START INQUIRY
                </a>
              </div>
            </div>

            <Reveal variant="up" delay={180} className="flex flex-wrap gap-3">
              {[
                "SAME-DAY WHATSAPP RESPONSE",
                "KERALA-WIDE SITE VISITS",
                "CAD / ITP REVIEW",
              ].map((badge) => (
                <span
                  key={badge}
                  className="rounded-full border border-white/25 bg-black/35 px-4 py-1.5 font-mono-tech text-[11px] font-medium tracking-wider text-zinc-200 backdrop-blur-xs"
                >
                  {badge}
                </span>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section id="contact-details" className="bg-white py-14 sm:py-16">
        <div className="grid w-full grid-cols-1 gap-10 px-6 sm:px-10 lg:grid-cols-12 lg:px-12">
          {/* Left Channels & Office */}
          <div className="space-y-5 lg:col-span-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <Reveal variant="up">
                <a
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start justify-between gap-4 rounded-2xl border border-[#E4E6E8] bg-[#F4F5F6] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#009FE3] hover:bg-white hover:shadow-lg hover:shadow-black/5"
                >
                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#009FE3] text-white">
                      <MessageCircle className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold tracking-wider text-[#111214] uppercase">
                        WHATSAPP BUSINESS
                      </p>
                      <p className="mt-1 font-mono-tech text-sm font-semibold text-[#009FE3]">
                        {SITE_CONFIG.phoneDisplay}
                      </p>
                      <p className="mt-1 text-xs text-[#5A6069]">
                        Fastest channel for quotations &amp; site scheduling
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#5A6069] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#009FE3]" />
                </a>
              </Reveal>

              <Reveal variant="up" delay={80}>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="group flex items-start justify-between gap-4 rounded-2xl border border-[#E4E6E8] bg-[#F4F5F6] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#009FE3] hover:bg-white hover:shadow-lg hover:shadow-black/5"
                >
                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#111214] text-white transition-colors group-hover:bg-[#009FE3]">
                      <Mail className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold tracking-wider text-[#111214] uppercase">
                        EMAIL DESK
                      </p>
                      <p className="mt-1 text-sm font-medium text-[#111214]">
                        {SITE_CONFIG.email}
                      </p>
                      <p className="mt-1 text-xs text-[#5A6069]">
                        Send CAD files, BOQs, or ITP packages
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#5A6069] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#009FE3]" />
                </a>
              </Reveal>
            </div>

            {/* Office + Embedded Map */}
            <Reveal variant="up" delay={140}>
              <div className="overflow-hidden rounded-2xl border border-[#E4E6E8] bg-[#F4F5F6]">
                <div className="p-6">
                  <div className="flex items-start gap-3.5">
                    <PhoneCall className="mt-0.5 h-4 w-4 shrink-0 text-[#009FE3]" />
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
                      <span className="font-semibold tracking-wider text-[#111214] uppercase">
                        DIRECT LINE
                      </span>
                      <span className="font-mono-tech text-sm text-[#111214]">
                        {SITE_CONFIG.phoneDisplay}
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 flex items-start gap-3.5 border-t border-[#E4E6E8] pt-5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#009FE3]" />
                    <div>
                      <h2 className="text-xs font-semibold tracking-wider text-[#111214] uppercase">
                        KOZHIKODE HEADQUARTERS
                      </h2>
                      <address className="mt-2 text-xs leading-relaxed text-[#5A6069] not-italic">
                        {SITE_CONFIG.address.lines.map((line) => (
                          <span key={line} className="block">
                            {line}
                          </span>
                        ))}
                      </address>
                      <a
                        href={SITE_CONFIG.address.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold tracking-wider text-[#009FE3] uppercase hover:underline"
                      >
                        OPEN IN GOOGLE MAPS
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>

                  <div className="mt-5 flex items-start gap-3.5 border-t border-[#E4E6E8] pt-5">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#009FE3]" />
                    <div className="w-full space-y-1.5 text-xs text-[#5A6069]">
                      {SITE_CONFIG.hours.map((entry) => (
                        <div
                          key={entry.days}
                          className="flex flex-wrap justify-between gap-2"
                        >
                          <span className="font-semibold text-[#111214]">
                            {entry.days}
                          </span>
                          <span>{entry.time}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="h-52 w-full border-t border-[#E4E6E8] bg-white">
                  <iframe
                    title="BMV Engineers Kozhikode Office Map"
                    src="https://maps.google.com/maps?q=Neeloth%20Plaza%20East%20Nadakkavu%20Kozhikode&t=&z=15&ie=UTF8&iwloc=&output=embed"
                    className="h-full w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Form */}
          <Reveal variant="up" delay={100} className="lg:col-span-7">
            <div className="rounded-2xl border border-[#E4E6E8] bg-white p-7 sm:p-10">
              <h2 className="text-2xl font-light tracking-wide text-[#111214] uppercase sm:text-3xl">
                REQUEST AN{" "}
                <span className="font-normal text-[#009FE3]">
                  ENGINEERING QUOTE
                </span>
              </h2>
              <p className="mt-2 mb-7 text-sm text-[#5A6069]">
                Select your discipline and timeline below to generate a
                structured inquiry for instant WhatsApp or email dispatch.
              </p>

              <ContactForm initialService={initialService} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* What Happens Next Strip */}
      <section className="border-t border-[#E4E6E8] bg-[#F4F5F6] py-14">
        <div className="w-full px-6 sm:px-10 lg:px-12">
          <Reveal variant="up">
            <h2 className="text-2xl font-light tracking-wide text-[#111214] uppercase sm:text-3xl">
              WHAT HAPPENS{" "}
              <span className="font-normal text-[#009FE3]">NEXT</span>
            </h2>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 items-stretch gap-5 md:grid-cols-3">
            {PROCESS_STEPS.map((item, idx) => (
              <Reveal key={item.step} variant="up" delay={idx * 90} className="h-full">
                <div className="h-full rounded-2xl border border-[#E4E6E8] bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#009FE3] hover:shadow-lg hover:shadow-black/5">
                  <span className="font-mono-tech text-xs font-bold text-[#009FE3]">
                    STEP {item.step}
                  </span>
                  <h3 className="mt-3 text-sm font-semibold tracking-wider text-[#111214] uppercase">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#5A6069]">
                    {item.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
