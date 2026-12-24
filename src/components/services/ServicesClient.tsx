"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { DIVISIONS, MEDIA_OPS_STRUCTURES, STAR_VENUES } from "@/data/flame";
import { ALL_SOCIAL_CREATIVES, COMMUNITY_MOMENTS } from "@/data/projects";
import {
  Eyebrow,
  MaskReveal,
  RedRule,
  Reveal,
} from "@/components/ui/MotionPrimitives";
import { WireframeWaves } from "@/components/ui/WireframeWaves";
import { FlameButton } from "@/components/ui/Button";
import { ClosingCTA } from "@/components/sections/ClosingCTA";

export function ServicesClient() {
  const [selectedDivision, setSelectedDivision] = useState<string>("experiences");

  const jumpTo = (id: string) => {
    setSelectedDivision(id);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#09090a] pb-16 pt-36 text-white md:pb-24 md:pt-44">
        <WireframeWaves variant="dark" position="top-right" className="h-[460px] w-full opacity-45" />
        <div className="relative mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
          <Eyebrow>Execution Scope · EMP</Eyebrow>
          <div className="mt-7 max-w-5xl">
            <MaskReveal
              as="h1"
              immediate
              className="font-display text-4xl font-bold leading-[0.96] tracking-[-0.03em] text-white uppercase sm:text-6xl lg:text-7xl"
            >
              Three Divisions.
            </MaskReveal>
            <MaskReveal
              as="h1"
              immediate
              delay={0.08}
              className="font-display text-4xl font-bold leading-[0.96] tracking-[-0.03em] text-[#f21d26] uppercase sm:text-6xl lg:text-7xl"
            >
              Full-Spectrum Execution.
            </MaskReveal>
          </div>
          <RedRule immediate className="mt-9 w-28" />

          {/* Division Anchor Switcher */}
          <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {DIVISIONS.map((div) => (
              <button
                key={div.id}
                type="button"
                onClick={() => jumpTo(div.id)}
                className={`group flex items-center justify-between border px-6 py-5 text-left transition-all duration-300 ${selectedDivision === div.id
                  ? "border-[#f21d26] bg-[#f21d26] text-white"
                  : "border-white/15 bg-white/[0.03] text-white/80 hover:border-white/40"
                  }`}
              >
                <div>
                  <span className="font-display text-[10px] font-bold tracking-[0.24em] opacity-80">
                    {div.number} · {div.personality}
                  </span>
                  <div className="mt-1 font-display text-xl font-bold uppercase">
                    {div.title}
                  </div>
                </div>
                <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          01. EXPERIENCES — Energetic, Cinematic, Immersive
      ===================================================== */}
      <section
        id="experiences"
        className="scroll-mt-20 bg-[#f4ebdd] py-24 text-[#111111] md:py-32"
      >
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
          {/* Full-width cinematic stage header */}
          <div className="relative overflow-hidden bg-[#09090a] text-white">
            <img
              src={DIVISIONS[0].image}
              alt="Experiences dramatic architectural stage"
              className="h-[340px] w-full object-cover opacity-70 md:h-[440px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#09090a] via-[#09090a]/45 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-8 md:p-12">
              <div className="flex flex-wrap items-center gap-4">
                <span className="bg-[#f21d26] px-3 py-1 font-display text-xs font-bold tracking-[0.2em]">
                  01
                </span>
                <span className="font-display text-[11px] font-semibold tracking-[0.24em] text-white/80 uppercase">
                  {DIVISIONS[0].personality}
                </span>
              </div>
              <h2 className="mt-4 font-display text-4xl font-bold uppercase md:text-6xl">
                {DIVISIONS[0].title}
              </h2>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <h3 className="font-display text-2xl font-bold leading-snug uppercase md:text-3xl">
                {DIVISIONS[0].headline}
              </h3>
              <p className="mt-5 font-body text-base leading-relaxed text-[#111111]/70">
                {DIVISIONS[0].description}
              </p>
              <div className="mt-8 border-t border-[#111111]/12 pt-6">
                <p className="font-display text-[10px] font-semibold tracking-[0.24em] text-[#111111]/50 uppercase">
                  Executed Across {STAR_VENUES.length} Chennai Venues
                </p>
                <p className="mt-2 font-body text-sm text-[#111111]/80">
                  {STAR_VENUES.slice(0, 8).map((v) => v.name).join(" · ")} &amp; more
                </p>
              </div>
              <div className="mt-8">
                <FlameButton href="/contact" variant="dark" size="md">
                  Plan An Experience
                </FlameButton>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-7">
              <div className="grid grid-cols-1 gap-px border border-[#111111]/12 bg-[#111111]/12 sm:grid-cols-2">
                {DIVISIONS[0].services.map((service, i) => (
                  <div
                    key={service}
                    className="flex items-center justify-between bg-[#fffaf3] px-5 py-4 transition-colors hover:bg-[#111111] hover:text-white"
                  >
                    <span className="font-display text-sm font-semibold uppercase tracking-[0.04em]">
                      {service}
                    </span>
                    <span className="font-display text-[10px] text-[#f21d26]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Live event photo strip */}
          <div className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-4">
            {COMMUNITY_MOMENTS.slice(0, 4).map((m) => (
              <div key={m.src} className="group relative aspect-[4/3] overflow-hidden bg-[#111111]">
                <img
                  src={m.src}
                  alt={m.alt}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 font-display text-[10px] font-semibold tracking-[0.14em] text-white uppercase">
                  {m.caption}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          02. MEDIA OPS — Modern, Intelligent, Digital
      ===================================================== */}
      <section
        id="media-ops"
        className="digital-grid relative scroll-mt-20 overflow-hidden bg-[#0c0c0e] py-24 text-white md:py-32"
      >
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-4">
                <span className="bg-[#f21d26] px-3 py-1 font-display text-xs font-bold tracking-[0.2em]">
                  02
                </span>
                <span className="font-display text-[11px] font-semibold tracking-[0.24em] text-white/70 uppercase">
                  {DIVISIONS[1].personality}
                </span>
              </div>
              <h2 className="mt-5 font-display text-4xl font-bold uppercase md:text-6xl">
                {DIVISIONS[1].title}
              </h2>
              <p className="mt-4 font-display text-xl font-medium text-[#f21d26]">
                {DIVISIONS[1].headline}
              </p>
              <p className="mt-5 font-body text-base leading-relaxed text-white/70">
                {DIVISIONS[1].description}
              </p>

              <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {DIVISIONS[1].services.map((service) => (
                  <div
                    key={service}
                    className="flex items-center gap-3 border border-white/12 bg-black/45 px-4 py-3 backdrop-blur-sm"
                  >
                    <Check className="h-4 w-4 shrink-0 text-[#f21d26]" />
                    <span className="font-body text-xs font-medium text-white/90">
                      {service}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <FlameButton href="/contact" variant="primary" size="md">
                  Scale Media Ops
                </FlameButton>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="space-y-4 lg:col-span-6">
              <div className="overflow-hidden border border-white/15 bg-black">
                <img
                  src={DIVISIONS[1].image}
                  alt="Abstract dark glass and glowing red optical digital lines"
                  className="aspect-[16/9] w-full object-cover"
                />
              </div>
              <div className="grid grid-cols-3 gap-3">
                {[
                  ALL_SOCIAL_CREATIVES[0],
                  ALL_SOCIAL_CREATIVES[1],
                  ALL_SOCIAL_CREATIVES[3],
                ].map((c) => (
                  <div
                    key={c.src}
                    className="relative aspect-[4/5] overflow-hidden border border-white/15 bg-[#121214]"
                  >
                    <img
                      src={c.src}
                      alt={`${c.title} for ${c.client}`}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* 19-point Execution Structures from PDF p.14 */}
          <div className="mt-20 border border-white/15 bg-[#09090a] p-8 md:p-10">
            <div className="flex flex-col justify-between gap-4 border-b border-white/12 pb-6 md:flex-row md:items-end">
              <div>
                <p className="font-display text-[10px] font-semibold tracking-[0.26em] text-[#f21d26] uppercase">
                  Modular Delivery Menu
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold uppercase md:text-3xl">
                  Execution (Media Ops) Structures
                </h3>
              </div>
              <p className="font-body text-xs text-white/55">
                Customised based on campaign scale, deliverables, and brand requirements.
              </p>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-4">
              {MEDIA_OPS_STRUCTURES.map((item, idx) => (
                <div
                  key={item}
                  className="flex items-center gap-3 border-b border-white/8 pb-2.5 text-sm text-white/80"
                >
                  <span className="font-display text-[10px] text-[#f21d26]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="font-body text-xs">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          03. PRODUCTIONS — Dark, Technical, Cinematic
      ===================================================== */}
      <section
        id="productions"
        className="cinema-grain relative scroll-mt-20 overflow-hidden bg-[#09090a] py-24 text-white md:py-32"
      >
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
          <div className="relative overflow-hidden border border-white/15 bg-black">
            <img
              src={DIVISIONS[2].image}
              alt="Cinema production camera inside dark soundstage"
              className="h-[360px] w-full object-cover opacity-80 md:h-[460px]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#09090a] via-[#09090a]/60 to-transparent" />
            <div className="absolute inset-y-0 left-0 flex flex-col justify-end p-8 md:p-12">
              <div className="flex flex-wrap items-center gap-4">
                <span className="bg-[#f21d26] px-3 py-1 font-display text-xs font-bold tracking-[0.2em]">
                  03
                </span>
                <span className="font-display text-[11px] font-semibold tracking-[0.24em] text-white/80 uppercase">
                  {DIVISIONS[2].personality}
                </span>
              </div>
              <h2 className="mt-4 font-display text-4xl font-bold uppercase md:text-6xl">
                {DIVISIONS[2].title}
              </h2>
            </div>
            <div className="absolute right-6 top-6 hidden border border-white/20 bg-black/70 px-3 py-1.5 font-display text-[10px] tracking-[0.22em] text-white/75 backdrop-blur-sm sm:block">
              REC ● STAGE · SOUND · LIGHTING · POST
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <h3 className="font-display text-2xl font-bold uppercase md:text-3xl">
                {DIVISIONS[2].headline}
              </h3>
              <p className="mt-5 font-body text-base leading-relaxed text-white/70">
                {DIVISIONS[2].description}
              </p>
              <div className="mt-8">
                <FlameButton href="/contact" variant="primary" size="md">
                  Book Production Crew
                </FlameButton>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-7">
              <div className="divide-y divide-white/12 border-y border-white/12">
                {DIVISIONS[2].services.map((service, idx) => (
                  <div
                    key={service}
                    className="group flex items-center justify-between py-4 transition-colors hover:bg-white/[0.03] hover:px-3"
                  >
                    <div className="flex items-center gap-5">
                      <span className="font-display text-xs font-bold text-[#f21d26]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="font-display text-base font-semibold uppercase tracking-[0.04em] text-white group-hover:text-[#f21d26]">
                        {service}
                      </span>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-white/30 transition-colors group-hover:text-[#f21d26]" />
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <ClosingCTA />
    </>
  );
}
