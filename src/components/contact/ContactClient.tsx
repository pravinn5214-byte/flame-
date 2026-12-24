"use client";

import React, { useState } from "react";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { InstagramIcon } from "@/components/ui/Icons";
import { SITE_INFO } from "@/data/flame";
import { Eyebrow, MaskReveal, RedRule, Reveal } from "@/components/ui/MotionPrimitives";
import { WireframeWaves } from "@/components/ui/WireframeWaves";

interface FormState {
  fullName: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  eventDate: string;
  budget: string;
  description: string;
}

const INITIAL_FORM: FormState = {
  fullName: "",
  company: "",
  email: "",
  phone: "",
  service: "",
  eventDate: "",
  budget: "",
  description: "",
};

const SERVICE_OPTIONS = [
  "Experiences — Corporate Event / Gala",
  "Experiences — Product Launch / Brand Activation",
  "Experiences — College Cultural / Farewell / Gig",
  "Media Ops — Social Media & Branding",
  "Media Ops — AI Marketing / Paid Ads / SEO",
  "Media Ops — Website / Application Development",
  "Productions — Stage, Sound & Lighting",
  "Productions — Ad Film / Commercial Shoot / Post",
  "Full EMP Ecosystem (Combined)",
];

const BUDGET_OPTIONS = [
  "Startup / Lean Scope",
  "Mid-Scale Campaign / Event",
  "Full Brand / Large Production",
  "Let's Discuss Based on Requirements",
];

export function ContactClient() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleCopy = async (value: string, field: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Clipboard unavailable silently
    }
  };

  const validate = () => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.fullName.trim()) next.fullName = "Please enter your full name.";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!form.phone.trim() || form.phone.replace(/\D/g, "").length < 8) {
      next.phone = "Please enter a valid phone number.";
    }
    if (!form.service) next.service = "Please select a service required.";
    if (!form.description.trim() || form.description.trim().length < 15) {
      next.description = "Tell us a little more about your project (min. 15 characters).";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const buildSummaryText = () =>
    [
      "Hi Flame Collectivex,",
      "",
      `Name: ${form.fullName}`,
      form.company ? `Company / Brand: ${form.company}` : null,
      `Email: ${form.email}`,
      `Phone: ${form.phone}`,
      `Service: ${form.service}`,
      form.eventDate ? `Event / Target Date: ${form.eventDate}` : null,
      form.budget ? `Budget Scope: ${form.budget}` : null,
      "",
      `Project Details: ${form.description}`,
    ]
      .filter(Boolean)
      .join("\n");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const whatsappHref = `https://wa.me/${SITE_INFO.whatsappNumber}?text=${encodeURIComponent(
    buildSummaryText()
  )}`;
  const mailtoHref = `mailto:${SITE_INFO.email}?subject=${encodeURIComponent(
    `Project Enquiry — ${form.service || "Flame Collectivex"} (${form.fullName})`
  )}&body=${encodeURIComponent(buildSummaryText())}`;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#09090a] pb-16 pt-36 text-white md:pb-24 md:pt-44">
        <WireframeWaves variant="red" position="bottom-left" className="h-[420px] w-full opacity-40" />
        <div className="relative mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
          <Eyebrow>Contact Flame Collectivex</Eyebrow>
          <div className="mt-7 max-w-5xl">
            <MaskReveal
              as="h1"
              immediate
              className="font-display text-4xl font-bold leading-[0.96] tracking-[-0.03em] text-white uppercase sm:text-6xl lg:text-7xl"
            >
              Let&apos;s Create Something
            </MaskReveal>
            <MaskReveal
              as="h1"
              immediate
              delay={0.08}
              className="font-display text-4xl font-bold leading-[0.96] tracking-[-0.03em] text-[#f21d26] uppercase sm:text-6xl lg:text-7xl"
            >
              Unforgettable.
            </MaskReveal>
          </div>
          <RedRule immediate className="mt-9 w-28" />
          <p className="mt-7 max-w-xl font-body text-base leading-relaxed text-white/70">
            Have an idea, an upcoming event, or a brand that needs a new direction? Let&apos;s
            make it happen.
          </p>
        </div>
      </section>

      {/* Main Split: Details + Validated Enquiry Form */}
      <section className="bg-[#f4ebdd] py-20 text-[#111111] md:py-28">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-6 md:px-10 lg:grid-cols-12 lg:gap-16 lg:px-14">
          {/* Official Contact Details */}
          <Reveal className="space-y-8 lg:col-span-5">
            <div className="bg-[#111111] p-8 text-white md:p-10">
              <p className="font-display text-[10px] font-semibold tracking-[0.26em] text-[#f21d26] uppercase">
                Stay Plugged With Us
              </p>
              <h2 className="mt-3 font-display text-2xl font-bold uppercase md:text-3xl">
                Official Channels
              </h2>

              <div className="mt-8 space-y-6 divide-y divide-white/10">
                {/* Phone */}
                <div className="flex items-start justify-between gap-4 pt-2">
                  <div className="flex items-start gap-3">
                    <Phone className="mt-1 h-4 w-4 shrink-0 text-[#f21d26]" />
                    <div>
                      <p className="font-display text-[10px] tracking-[0.22em] text-white/45 uppercase">
                        Phone
                      </p>
                      <a
                        href={SITE_INFO.phoneHref}
                        className="mt-1 block font-display text-lg font-semibold text-white hover:text-[#f21d26]"
                      >
                        {SITE_INFO.phone}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(SITE_INFO.phone, "phone")}
                    aria-label="Copy phone number"
                    className="border border-white/15 p-2 text-white/60 transition-colors hover:border-[#f21d26] hover:text-white"
                  >
                    {copiedField === "phone" ? (
                      <Check className="h-3.5 w-3.5 text-[#f21d26]" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>

                {/* Email */}
                <div className="flex items-start justify-between gap-4 pt-6">
                  <div className="flex min-w-0 items-start gap-3">
                    <Mail className="mt-1 h-4 w-4 shrink-0 text-[#f21d26]" />
                    <div className="min-w-0">
                      <p className="font-display text-[10px] tracking-[0.22em] text-white/45 uppercase">
                        Email
                      </p>
                      <a
                        href={SITE_INFO.emailHref}
                        className="mt-1 block break-all font-display text-base font-semibold text-white hover:text-[#f21d26]"
                      >
                        {SITE_INFO.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(SITE_INFO.email, "email")}
                    aria-label="Copy email address"
                    className="shrink-0 border border-white/15 p-2 text-white/60 transition-colors hover:border-[#f21d26] hover:text-white"
                  >
                    {copiedField === "email" ? (
                      <Check className="h-3.5 w-3.5 text-[#f21d26]" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>

                {/* Instagram */}
                <div className="flex items-start gap-3 pt-6">
                  <InstagramIcon className="mt-1 h-4 w-4 shrink-0 text-[#f21d26]" />
                  <div>
                    <p className="font-display text-[10px] tracking-[0.22em] text-white/45 uppercase">
                      Instagram
                    </p>
                    <a
                      href={SITE_INFO.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1.5 font-display text-base font-semibold text-white hover:text-[#f21d26]"
                    >
                      <span>{SITE_INFO.instagramHandle}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-3 pt-6">
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#f21d26]" />
                  <div>
                    <p className="font-display text-[10px] tracking-[0.22em] text-white/45 uppercase">
                      Studio Address
                    </p>
                    <p className="mt-1 font-body text-sm leading-relaxed text-white/80">
                      {SITE_INFO.address}
                    </p>
                  </div>
                </div>
              </div>

              {/* Direct WhatsApp Button */}
              <a
                href={`https://wa.me/${SITE_INFO.whatsappNumber}?text=${encodeURIComponent(
                  "Hi Flame Collectivex, I'd like to discuss an upcoming project or event."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 flex w-full items-center justify-center gap-2.5 bg-[#f21d26] px-6 py-4 font-display text-xs font-semibold tracking-[0.2em] text-white uppercase transition-colors hover:bg-white hover:text-[#111111]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            {/* Embedded Studio Map */}
            <div className="border border-[#111111]/12 bg-[#fffaf3]">
              <div className="flex items-center justify-between border-b border-[#111111]/10 px-6 py-4">
                <div>
                  <p className="font-display text-[10px] font-semibold tracking-[0.22em] text-[#f21d26] uppercase">
                    Chennai Studio
                  </p>
                  <p className="mt-0.5 font-display text-xs font-bold uppercase text-[#111111]">
                    Teynampet · 600018
                  </p>
                </div>
                <a
                  href="https://maps.google.com/?q=2+VOC+Street+Teynampet+Chennai+600018"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-display text-[10px] font-semibold tracking-[0.18em] text-[#111111]/70 uppercase transition-colors hover:text-[#f21d26]"
                >
                  <span>Open Map</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
              <div className="relative aspect-[16/10] w-full bg-[#e8e8ea]">
                <iframe
                  title="Flame Collectivex Studio Location — 2 VOC Street, Teynampet, Chennai"
                  src="https://www.google.com/maps?q=2+VOC+Street+Teynampet+Chennai+600018&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0 grayscale contrast-125"
                />
              </div>
            </div>
          </Reveal>

          {/* Enquiry Form */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="border border-[#111111]/12 bg-[#fffaf3] p-8 md:p-12">
              {submitted ? (
                <div className="py-10">
                  <div className="inline-flex h-14 w-14 items-center justify-center bg-[#f21d26] text-white">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h2 className="mt-6 font-display text-3xl font-bold uppercase text-[#111111]">
                    Enquiry Ready To Dispatch.
                  </h2>
                  <p className="mt-3 max-w-lg font-body text-sm leading-relaxed text-[#111111]/70">
                    Thanks, <strong className="text-[#111111]">{form.fullName}</strong>! Your
                    brief for <strong className="text-[#111111]">{form.service}</strong> has been
                    formatted. Send it directly via WhatsApp or Email below so it reaches our
                    Chennai team instantly.
                  </p>

                  <div className="mt-8 flex flex-wrap gap-4">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#f21d26] px-7 py-4 font-display text-xs font-semibold tracking-[0.2em] text-white uppercase transition-colors hover:bg-[#111111]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Send via WhatsApp</span>
                    </a>
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 border border-[#111111] px-7 py-4 font-display text-xs font-semibold tracking-[0.2em] text-[#111111] uppercase transition-colors hover:bg-[#111111] hover:text-white"
                    >
                      <Mail className="h-4 w-4" />
                      <span>Send via Email</span>
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm(INITIAL_FORM);
                    }}
                    className="mt-8 font-display text-[11px] font-semibold tracking-[0.2em] text-[#111111]/60 underline uppercase hover:text-[#f21d26]"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div>
                    <p className="font-display text-[10px] font-semibold tracking-[0.26em] text-[#f21d26] uppercase">
                      Project Brief
                    </p>
                    <h2 className="mt-2 font-display text-2xl font-bold uppercase md:text-3xl">
                      Tell Us What You&apos;re Building.
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="mb-2 block font-display text-[10px] font-semibold tracking-[0.2em] text-[#111111]/70 uppercase"
                      >
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        placeholder="Your name"
                        className={`w-full border bg-[#f8f8f8] px-4 py-3.5 font-body text-sm text-[#111111] outline-none transition-colors focus:border-[#f21d26] focus:bg-white ${errors.fullName ? "border-[#f21d26]" : "border-[#111111]/15"
                          }`}
                      />
                      {errors.fullName ? (
                        <p className="mt-1.5 font-body text-xs text-[#f21d26]">{errors.fullName}</p>
                      ) : null}
                    </div>

                    <div>
                      <label
                        htmlFor="company"
                        className="mb-2 block font-display text-[10px] font-semibold tracking-[0.2em] text-[#111111]/70 uppercase"
                      >
                        Company / Brand Name
                      </label>
                      <input
                        id="company"
                        type="text"
                        value={form.company}
                        onChange={(e) => setForm({ ...form, company: e.target.value })}
                        placeholder="Optional"
                        className="w-full border border-[#111111]/15 bg-[#f8f8f8] px-4 py-3.5 font-body text-sm text-[#111111] outline-none transition-colors focus:border-[#f21d26] focus:bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="email"
                        className="mb-2 block font-display text-[10px] font-semibold tracking-[0.2em] text-[#111111]/70 uppercase"
                      >
                        Email Address *
                      </label>
                      <input
                        id="email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@brand.com"
                        className={`w-full border bg-[#f8f8f8] px-4 py-3.5 font-body text-sm text-[#111111] outline-none transition-colors focus:border-[#f21d26] focus:bg-white ${errors.email ? "border-[#f21d26]" : "border-[#111111]/15"
                          }`}
                      />
                      {errors.email ? (
                        <p className="mt-1.5 font-body text-xs text-[#f21d26]">{errors.email}</p>
                      ) : null}
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="mb-2 block font-display text-[10px] font-semibold tracking-[0.2em] text-[#111111]/70 uppercase"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 98XXX XXXXX"
                        className={`w-full border bg-[#f8f8f8] px-4 py-3.5 font-body text-sm text-[#111111] outline-none transition-colors focus:border-[#f21d26] focus:bg-white ${errors.phone ? "border-[#f21d26]" : "border-[#111111]/15"
                          }`}
                      />
                      {errors.phone ? (
                        <p className="mt-1.5 font-body text-xs text-[#f21d26]">{errors.phone}</p>
                      ) : null}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                    <div className="sm:col-span-3 md:col-span-1">
                      <label
                        htmlFor="service"
                        className="mb-2 block font-display text-[10px] font-semibold tracking-[0.2em] text-[#111111]/70 uppercase"
                      >
                        Service Required *
                      </label>
                      <select
                        id="service"
                        value={form.service}
                        onChange={(e) => setForm({ ...form, service: e.target.value })}
                        className={`w-full border bg-[#f8f8f8] px-4 py-3.5 font-body text-sm text-[#111111] outline-none transition-colors focus:border-[#f21d26] focus:bg-white ${errors.service ? "border-[#f21d26]" : "border-[#111111]/15"
                          }`}
                      >
                        <option value="">Select a division / service</option>
                        {SERVICE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      {errors.service ? (
                        <p className="mt-1.5 font-body text-xs text-[#f21d26]">{errors.service}</p>
                      ) : null}
                    </div>

                    <div>
                      <label
                        htmlFor="eventDate"
                        className="mb-2 block font-display text-[10px] font-semibold tracking-[0.2em] text-[#111111]/70 uppercase"
                      >
                        Event Date (Optional)
                      </label>
                      <input
                        id="eventDate"
                        type="date"
                        value={form.eventDate}
                        onChange={(e) => setForm({ ...form, eventDate: e.target.value })}
                        className="w-full border border-[#111111]/15 bg-[#f8f8f8] px-4 py-3.5 font-body text-sm text-[#111111] outline-none transition-colors focus:border-[#f21d26] focus:bg-white"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="budget"
                        className="mb-2 block font-display text-[10px] font-semibold tracking-[0.2em] text-[#111111]/70 uppercase"
                      >
                        Project Budget
                      </label>
                      <select
                        id="budget"
                        value={form.budget}
                        onChange={(e) => setForm({ ...form, budget: e.target.value })}
                        className="w-full border border-[#111111]/15 bg-[#f8f8f8] px-4 py-3.5 font-body text-sm text-[#111111] outline-none transition-colors focus:border-[#f21d26] focus:bg-white"
                      >
                        <option value="">Select expected scope</option>
                        {BUDGET_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="description"
                      className="mb-2 block font-display text-[10px] font-semibold tracking-[0.2em] text-[#111111]/70 uppercase"
                    >
                      Project Description *
                    </label>
                    <textarea
                      id="description"
                      rows={5}
                      value={form.description}
                      onChange={(e) => setForm({ ...form, description: e.target.value })}
                      placeholder="Share your goals, tentative dates, venue or brand details..."
                      className={`w-full resize-none border bg-[#f8f8f8] px-4 py-3.5 font-body text-sm text-[#111111] outline-none transition-colors focus:border-[#f21d26] focus:bg-white ${errors.description ? "border-[#f21d26]" : "border-[#111111]/15"
                        }`}
                    />
                    {errors.description ? (
                      <p className="mt-1.5 font-body text-xs text-[#f21d26]">{errors.description}</p>
                    ) : null}
                  </div>

                  <button
                    type="submit"
                    className="group inline-flex w-full items-center justify-center gap-3 bg-[#f21d26] px-8 py-4 font-display text-xs font-semibold tracking-[0.22em] text-white uppercase transition-colors duration-300 hover:bg-[#111111] sm:w-auto"
                  >
                    <span>Send Your Enquiry</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
