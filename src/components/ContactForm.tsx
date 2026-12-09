"use client";

import { useState, type FormEvent } from "react";
import { Check, ChevronRight, Copy, Mail, MessageCircle } from "lucide-react";
import { SERVICES, SITE_CONFIG } from "@/data/site";

interface ContactFormProps {
  initialService?: string;
}

const TIMELINE_OPTIONS = [
  "Immediate / Urgent",
  "Within 2 Weeks",
  "This Month",
  "Planning / Tender Stage",
];

export function ContactForm({ initialService = "" }: ContactFormProps) {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [timeline, setTimeline] = useState(TIMELINE_OPTIONS[1]);
  const [service, setService] = useState(initialService || SERVICES[0].title);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const buildSummaryText = () => {
    return [
      `Hello BMV Engineers,`,
      ``,
      `Name: ${name}`,
      company ? `Company: ${company}` : null,
      email ? `Email: ${email}` : null,
      phone ? `Phone: ${phone}` : null,
      location ? `Site Location: ${location}` : null,
      `Service Required: ${service}`,
      `Timeline: ${timeline}`,
      ``,
      `Project Details:`,
      message,
    ]
      .filter(Boolean)
      .join("\n");
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setCopied(false);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildSummaryText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    buildSummaryText()
  )}`;

  const mailtoUrl = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
    `Engineering Inquiry: ${service} - ${name || "Client"}`
  )}&body=${encodeURIComponent(buildSummaryText())}`;

  if (submitted) {
    return (
      <div className="rounded-2xl border border-[#009FE3]/40 bg-[#F4F5F6] p-7 sm:p-9">
        <div className="flex items-start gap-3.5">
          <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#009FE3] text-white">
            <Check className="h-4 w-4" />
          </span>
          <div>
            <h3 className="text-lg font-semibold tracking-wide text-[#111214] uppercase">
              Inquiry Brief Ready
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#5A6069]">
              Your structured scope for{" "}
              <span className="font-semibold text-[#111214]">{service}</span>{" "}
              is ready to send directly to our engineering desk.
            </p>
          </div>
        </div>

        <pre className="mt-5 overflow-x-auto rounded-xl border border-[#E4E6E8] bg-white p-4 font-mono-tech text-xs leading-relaxed whitespace-pre-wrap text-[#111214]">
          {buildSummaryText()}
        </pre>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#009FE3] px-6 py-3 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-[#0086C2]"
          >
            <MessageCircle className="h-4 w-4" />
            SEND VIA WHATSAPP
          </a>
          <a
            href={mailtoUrl}
            className="inline-flex items-center gap-2 rounded-full border border-[#111214] bg-white px-6 py-3 text-xs font-semibold tracking-wider text-[#111214] uppercase transition-colors hover:bg-[#111214] hover:text-white"
          >
            <Mail className="h-4 w-4" />
            SEND VIA EMAIL
          </a>
          <button
            type="button"
            suppressHydrationWarning
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D4D7DC] bg-white px-5 py-3 text-xs font-semibold tracking-wider text-[#5A6069] uppercase transition-colors hover:border-[#009FE3] hover:text-[#111214]"
          >
            <Copy className="h-3.5 w-3.5" />
            {copied ? "COPIED" : "COPY BRIEF"}
          </button>
          <button
            type="button"
            suppressHydrationWarning
            onClick={() => setSubmitted(false)}
            className="px-3 py-2 text-xs font-semibold tracking-wider text-[#5A6069] uppercase underline underline-offset-4 hover:text-[#111214]"
          >
            EDIT
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Quick service selection pills */}
      <div>
        <span className="mb-2 block text-[11px] font-semibold tracking-wider text-[#5A6069] uppercase">
          Quick Select Discipline
        </span>
        <div className="flex flex-wrap gap-2">
          {SERVICES.slice(0, 6).map((item) => {
            const active = service === item.title;
            return (
              <button
                key={item.id}
                type="button"
                suppressHydrationWarning
                onClick={() => setService(item.title)}
                className={`rounded-full px-3.5 py-1.5 text-[11px] font-semibold tracking-wider uppercase transition-colors ${
                  active
                    ? "bg-[#009FE3] text-white"
                    : "bg-[#F4F5F6] text-[#5A6069] hover:bg-[#E4E6E8] hover:text-[#111214]"
                }`}
              >
                {item.title}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="name"
            className="mb-1.5 block text-[11px] font-semibold tracking-wider text-[#5A6069] uppercase"
          >
            Full Name *
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            suppressHydrationWarning
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="w-full rounded-xl border border-[#D4D7DC] bg-[#F4F5F6] px-4 py-3 text-sm text-[#111214] placeholder:text-[#5A6069]/60 focus:border-[#009FE3] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="company"
            className="mb-1.5 block text-[11px] font-semibold tracking-wider text-[#5A6069] uppercase"
          >
            Company / Organization
          </label>
          <input
            id="company"
            name="company"
            type="text"
            suppressHydrationWarning
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Organization name"
            className="w-full rounded-xl border border-[#D4D7DC] bg-[#F4F5F6] px-4 py-3 text-sm text-[#111214] placeholder:text-[#5A6069]/60 focus:border-[#009FE3] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="email"
            className="mb-1.5 block text-[11px] font-semibold tracking-wider text-[#5A6069] uppercase"
          >
            Email *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            suppressHydrationWarning
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="w-full rounded-xl border border-[#D4D7DC] bg-[#F4F5F6] px-4 py-3 text-sm text-[#111214] placeholder:text-[#5A6069]/60 focus:border-[#009FE3] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="phone"
            className="mb-1.5 block text-[11px] font-semibold tracking-wider text-[#5A6069] uppercase"
          >
            Phone / WhatsApp *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            suppressHydrationWarning
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXX XXXXX"
            className="w-full rounded-xl border border-[#D4D7DC] bg-[#F4F5F6] px-4 py-3 text-sm text-[#111214] placeholder:text-[#5A6069]/60 focus:border-[#009FE3] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="service"
            className="mb-1.5 block text-[11px] font-semibold tracking-wider text-[#5A6069] uppercase"
          >
            Engineering Service *
          </label>
          <select
            id="service"
            name="service"
            suppressHydrationWarning
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full rounded-xl border border-[#D4D7DC] bg-[#F4F5F6] px-4 py-3 text-sm text-[#111214] focus:border-[#009FE3] focus:bg-white focus:outline-none"
          >
            {SERVICES.map((item) => (
              <option key={item.id} value={item.title}>
                {item.code} — {item.title}
              </option>
            ))}
            <option value="General Engineering Consultation">
              General Engineering Consultation
            </option>
          </select>
        </div>

        <div>
          <label
            htmlFor="location"
            className="mb-1.5 block text-[11px] font-semibold tracking-wider text-[#5A6069] uppercase"
          >
            Site / Delivery Location
          </label>
          <input
            id="location"
            name="location"
            type="text"
            suppressHydrationWarning
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="e.g. Kozhikode, Kochi, Palakkad"
            className="w-full rounded-xl border border-[#D4D7DC] bg-[#F4F5F6] px-4 py-3 text-sm text-[#111214] placeholder:text-[#5A6069]/60 focus:border-[#009FE3] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div>
        <span className="mb-2 block text-[11px] font-semibold tracking-wider text-[#5A6069] uppercase">
          Target Timeline
        </span>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {TIMELINE_OPTIONS.map((option) => {
            const active = timeline === option;
            return (
              <button
                key={option}
                type="button"
                suppressHydrationWarning
                onClick={() => setTimeline(option)}
                className={`rounded-xl border px-3 py-2.5 text-center text-xs font-medium transition-colors ${
                  active
                    ? "border-[#009FE3] bg-[#009FE3]/10 font-semibold text-[#009FE3]"
                    : "border-[#E4E6E8] bg-[#F4F5F6] text-[#5A6069] hover:border-[#D4D7DC] hover:text-[#111214]"
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <label
          htmlFor="message"
          className="mb-1.5 block text-[11px] font-semibold tracking-wider text-[#5A6069] uppercase"
        >
          Project Details *
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          suppressHydrationWarning
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Describe your QA/QC requirements, CNC tolerances, safety scope, or site specifications..."
          className="w-full rounded-xl border border-[#D4D7DC] bg-[#F4F5F6] px-4 py-3 text-sm text-[#111214] placeholder:text-[#5A6069]/60 focus:border-[#009FE3] focus:bg-white focus:outline-none"
        />
      </div>

      <button
        type="submit"
        suppressHydrationWarning
        className="inline-flex items-center gap-1.5 rounded-full bg-[#009FE3] px-7 py-3.5 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-[#0086C2]"
      >
        PREPARE PROJECT BRIEF
        <ChevronRight className="h-4 w-4" />
      </button>
    </form>
  );
}
