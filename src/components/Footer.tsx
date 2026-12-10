"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { NAV_LINKS, SERVICES, SITE_CONFIG } from "@/data/site";

export function Footer() {
  const [quickEmail, setQuickEmail] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [sent, setSent] = useState(false);

  const handleQuickSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!quickEmail || !agreed) return;
    setSent(true);
  };

  return (
    <footer className="bg-[#0D0E10] text-white">
      <div className="mx-auto max-w-7xl px-6 pt-20 pb-10 lg:px-8">
        {/* Top giant Martor-style CTA header */}
        <Reveal variant="up" className="border-b border-white/10 pb-14">
          <h2 className="text-3xl leading-[1.1] font-light tracking-wide uppercase sm:text-5xl">
            NOT SURE?
            <span className="mt-1 block">
              WE <span className="font-normal text-[#009FE3]">HELP</span> YOU.
            </span>
          </h2>

          <div className="mt-7 flex flex-wrap items-center gap-5">
            <Link
              href="/contact"
              className="inline-flex items-center gap-1 rounded-full bg-[#009FE3] px-5 py-2.5 text-[11px] font-semibold tracking-wider text-white uppercase transition-all hover:scale-105 hover:bg-[#0086C2]"
            >
              CONTACT US
              <ChevronRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-1 text-[11px] font-semibold tracking-wider text-zinc-300 uppercase transition-colors hover:text-[#009FE3]"
            >
              SERVICE FINDER
              <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </Reveal>

        {/* Middle multi-column links + quick inquiry form */}
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 py-14 md:grid-cols-12">
          <Reveal
            variant="up"
            delay={80}
            className="grid grid-cols-2 gap-8 sm:grid-cols-4 md:col-span-7"
          >
            <div>
              <h3 className="text-[11px] font-semibold tracking-wider text-white uppercase">
                CAPABILITIES
              </h3>
              <ul className="mt-4 space-y-2 text-xs text-zinc-400">
                {SERVICES.slice(0, 4).map((s) => (
                  <li key={s.id}>
                    <Link
                      href={`/services#${s.id}`}
                      className="transition-colors hover:text-[#009FE3]"
                    >
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-semibold tracking-wider text-white uppercase">
                DIVISIONS
              </h3>
              <ul className="mt-4 space-y-2 text-xs text-zinc-400">
                {SERVICES.slice(4, 9).map((s) => (
                  <li key={s.id}>
                    <Link
                      href={`/services#${s.id}`}
                      className="transition-colors hover:text-[#009FE3]"
                    >
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-semibold tracking-wider text-white uppercase">
                COMPANY
              </h3>
              <ul className="mt-4 space-y-2 text-xs text-zinc-400">
                {NAV_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="capitalize transition-colors hover:text-[#009FE3]"
                    >
                      {item.label.toLowerCase()}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-semibold tracking-wider text-white uppercase">
                OFFICE
              </h3>
              <div className="mt-4 space-y-2 text-xs leading-relaxed text-zinc-400">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="block text-zinc-300 transition-colors hover:text-[#009FE3]"
                >
                  {SITE_CONFIG.email}
                </a>
                <a
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block transition-colors hover:text-[#009FE3]"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
                <a
                  href={SITE_CONFIG.address.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block transition-colors hover:text-white"
                >
                  Neeloth Plaza, East Nadakkavu, Kozhikode, Kerala
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right Quick Callback / Newsletter Form */}
          <Reveal variant="up" delay={160} className="md:col-span-5">
            <h3 className="text-[11px] font-semibold tracking-wider text-white uppercase">
              REQUEST ENGINEERING CALLBACK
            </h3>

            {sent ? (
              <div className="mt-4 rounded-xl border border-[#009FE3]/40 bg-[#009FE3]/10 p-4 text-xs text-zinc-200">
                <p className="font-medium text-white">
                  Callback request prepared for {quickEmail}.
                </p>
                <a
                  href={`mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
                    `Callback Request from ${quickEmail}`
                  )}`}
                  className="mt-2 inline-flex items-center gap-1 font-semibold text-[#009FE3] hover:underline"
                >
                  Send via Email App
                  <ChevronRight className="h-3.5 w-3.5" />
                </a>
              </div>
            ) : (
              <form onSubmit={handleQuickSubmit} className="mt-4 space-y-3">
                <input
                  type="email"
                  required
                  suppressHydrationWarning
                  value={quickEmail}
                  onChange={(e) => setQuickEmail(e.target.value)}
                  placeholder="Your business email"
                  className="w-full rounded-full bg-white px-5 py-2.5 text-xs text-[#111214] placeholder:text-zinc-500 focus:ring-2 focus:ring-[#009FE3] focus:outline-none"
                />
                <label className="flex items-start gap-2.5 text-[11px] leading-relaxed text-zinc-400">
                  <input
                    type="checkbox"
                    required
                    suppressHydrationWarning
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    className="mt-0.5 h-3.5 w-3.5 accent-[#009FE3]"
                  />
                  <span>
                    I would like BMV Engineers to contact me regarding
                    mechanical, civil QA/QC, CNC, or safety engineering
                    services.
                  </span>
                </label>
                <button
                  type="submit"
                  suppressHydrationWarning
                  className="inline-flex items-center gap-1 rounded-full bg-[#009FE3] px-5 py-2 text-[11px] font-semibold tracking-wider text-white uppercase transition-colors hover:bg-[#0086C2]"
                >
                  SEND REQUEST
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </form>
            )}
          </Reveal>
        </div>

        {/* Giant Bottom Slogan + Wordmark Lockup */}
        <Reveal
          variant="up"
          delay={120}
          className="flex flex-col items-start justify-between gap-6 border-b border-white/10 py-12 sm:flex-row sm:items-end"
        >
          <div className="text-2xl leading-tight font-light tracking-wide uppercase sm:text-4xl">
            <span className="block text-white">THE SAFER WAY</span>
            <span className="block font-medium text-[#009FE3]">
              TO ENGINEER.
            </span>
          </div>

          <Link href="/" aria-label="BMV Engineers Home">
            <Image
              src="/images/bmv-logo-dark.png"
              alt="BMV Engineers — Built Mech Volte"
              width={495}
              height={395}
              className="h-20 w-auto sm:h-24"
            />
          </Link>
        </Reveal>

        {/* Bottom Copyright + Social Circles */}
        <div className="flex flex-col items-start justify-between gap-4 pt-6 text-[11px] text-zinc-500 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-4">
            <span>
              &copy; {new Date().getFullYear()} {SITE_CONFIG.name}
            </span>
            <span>&bull;</span>
            <span>Kozhikode, Kerala</span>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[10px] font-bold text-[#0D0E10] transition-colors hover:bg-[#009FE3] hover:text-white"
            >
              WA
            </a>
            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[10px] font-bold text-[#0D0E10] transition-colors hover:bg-[#009FE3] hover:text-white"
            >
              IG
            </a>
            <a
              href={SITE_CONFIG.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[10px] font-bold text-[#0D0E10] transition-colors hover:bg-[#009FE3] hover:text-white"
            >
              IN
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
