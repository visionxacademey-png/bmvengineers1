"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  ChevronRight,
  Mail,
  Menu,
  MessageCircle,
  Search,
  X,
} from "lucide-react";
import { NAV_LINKS, SERVICES, SITE_CONFIG } from "@/data/site";

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const closeMenu = () => {
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    setMenuOpen(false);
    menuButtonRef.current?.focus();
  };

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeMenu();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header className="animate-nav-enter sticky top-0 z-40 border-b border-white/45 bg-white/70 shadow-[0_8px_30px_rgba(17,18,20,0.06)] backdrop-blur-xl md:border-[#E4E6E8] md:bg-white md:shadow-none md:backdrop-blur-none">
        {/* Main navigation bar */}
        <nav
          aria-label="Primary Navigation"
          className="flex w-full items-center justify-between px-6 py-3.5 sm:px-10 lg:px-12"
        >
          <Link href="/" className="group flex items-baseline gap-3">
            <span className="text-3xl font-extrabold tracking-tight text-[#009FE3] lowercase">
              bmv
            </span>
            <span className="hidden text-xs font-medium tracking-wider text-[#5A6069] uppercase sm:inline">
              engineers &amp; precision
            </span>
          </Link>

          {/* Center uppercase links (Desktop) */}
          <div className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative py-1 text-[13px] font-semibold tracking-[0.12em] uppercase transition-colors ${
                    isActive
                      ? "text-[#009FE3]"
                      : "text-[#111214] hover:text-[#009FE3]"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute right-0 -bottom-1 left-0 h-0.5 bg-[#009FE3]" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Right actions (Desktop) */}
          <div className="hidden items-center gap-3 md:flex">
            <Link
              href="/services"
              aria-label="Browse all engineering services"
              className="flex h-9 w-9 items-center justify-center rounded-full text-[#111214] transition-colors hover:bg-[#F4F5F6] hover:text-[#009FE3]"
            >
              <Search className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1 rounded-full bg-[#009FE3] px-5 py-2.5 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-[#0086C2]"
            >
              GET A QUOTE
              <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Mobile glass menu trigger */}
          <button
            ref={menuButtonRef}
            type="button"
            suppressHydrationWarning
            onClick={() => setMenuOpen(true)}
            aria-expanded={menuOpen}
            aria-label="Open menu"
            className="inline-flex h-10 items-center gap-2 rounded-full border border-white/70 bg-white/60 px-3.5 text-xs font-semibold tracking-wider text-[#111214] uppercase shadow-sm backdrop-blur-md transition-all duration-200 hover:bg-white/90 active:scale-95 md:hidden"
          >
            <span>Menu</span>
            <Menu
              className={`h-4 w-4 text-[#009FE3] transition-transform duration-300 ${
                menuOpen ? "rotate-90 scale-75" : "rotate-0 scale-100"
              }`}
            />
          </button>
        </nav>
      </header>

      {/* Full-Screen Frosted Dark-Glass Slide-Over Drawer (Mobile) */}
      <div
        inert={!menuOpen}
        className={`fixed inset-0 z-50 md:hidden ${
          menuOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        {/* Backdrop blur */}
        <div
          onClick={closeMenu}
          className={`absolute inset-0 bg-black/50 backdrop-blur-md transition-opacity duration-500 ease-out ${
            menuOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Slide-in dark glass panel */}
        <div
          className={`relative ml-auto flex h-full w-full max-w-sm flex-col justify-between overflow-y-auto border-l border-white/15 bg-[#0D0E10]/88 px-6 py-5 text-white shadow-2xl backdrop-blur-2xl transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            menuOpen
              ? "translate-x-0 scale-100 opacity-100"
              : "translate-x-full scale-[0.98] opacity-0"
          }`}
        >
          {/* Ambient cyan glass glow */}
          <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#009FE3]/20 blur-3xl" />

          {/* Drawer Top Bar */}
          <div className="relative">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                className="flex items-baseline gap-2"
              >
                <span className="text-3xl font-extrabold tracking-tight text-[#009FE3] lowercase">
                  bmv
                </span>
                <span className="text-[10px] font-medium tracking-widest text-zinc-400 uppercase">
                  engineers
                </span>
              </Link>

              <button
                type="button"
                suppressHydrationWarning
                onClick={closeMenu}
                aria-label="Close menu"
                className={`flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md transition-all duration-300 hover:border-[#009FE3] hover:bg-[#009FE3] active:scale-90 ${
                  menuOpen ? "rotate-0 scale-100" : "-rotate-90 scale-75"
                }`}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Numbered Editorial Navigation Links with staggered entrance */}
            <div className="mt-6 divide-y divide-white/10">
              {NAV_LINKS.map((item, idx) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    style={{
                      transitionDelay: menuOpen ? `${90 + idx * 65}ms` : "0ms",
                    }}
                    className={`group flex items-center justify-between py-4 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      menuOpen
                        ? "translate-x-0 opacity-100"
                        : "translate-x-8 opacity-0"
                    }`}
                  >
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`font-mono-tech text-xs ${
                          isActive ? "text-[#009FE3]" : "text-zinc-500"
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <span
                        className={`text-xl font-light tracking-wider uppercase transition-colors ${
                          isActive
                            ? "font-normal text-[#009FE3]"
                            : "text-white group-hover:text-[#009FE3]"
                        }`}
                      >
                        {item.label}
                      </span>
                    </div>
                    <ArrowUpRight
                      className={`h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                        isActive ? "text-[#009FE3]" : "text-zinc-500"
                      }`}
                    />
                  </Link>
                );
              })}
            </div>

            {/* Quick Service Shortcuts */}
            <div
              style={{ transitionDelay: menuOpen ? "340ms" : "0ms" }}
              className={`mt-7 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                menuOpen
                  ? "translate-y-0 opacity-100"
                  : "translate-y-4 opacity-0"
              }`}
            >
              <p className="font-mono-tech text-[10px] tracking-widest text-zinc-400 uppercase">
                Quick Disciplines
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {SERVICES.slice(0, 4).map((service) => (
                  <Link
                    key={service.id}
                    href={`/services#${service.id}`}
                    onClick={() => setMenuOpen(false)}
                    className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[11px] font-medium text-zinc-200 backdrop-blur-sm transition-colors hover:border-[#009FE3] hover:bg-[#009FE3]/20 hover:text-white"
                  >
                    {service.title}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Drawer Bottom Action Dock */}
          <div
            style={{ transitionDelay: menuOpen ? "410ms" : "0ms" }}
            className={`relative mt-8 space-y-3 border-t border-white/10 pt-5 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              menuOpen
                ? "translate-y-0 opacity-100"
                : "translate-y-5 opacity-0"
            }`}
          >
            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="flex w-full items-center justify-center gap-1.5 rounded-full bg-[#009FE3] px-5 py-3.5 text-xs font-semibold tracking-wider text-white uppercase shadow-lg shadow-[#009FE3]/30 transition-colors hover:bg-[#0086C2]"
            >
              GET A QUOTE
              <ChevronRight className="h-4 w-4" />
            </Link>

            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/8 px-3 py-2.5 text-xs font-medium text-zinc-200 backdrop-blur-md transition-colors hover:border-[#009FE3]/60 hover:text-white"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#009FE3]" />
                WhatsApp
              </a>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/8 px-3 py-2.5 text-xs font-medium text-zinc-200 backdrop-blur-md transition-colors hover:border-[#009FE3]/60 hover:text-white"
              >
                <Mail className="h-3.5 w-3.5 text-[#009FE3]" />
                Email
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
