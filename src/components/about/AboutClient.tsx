"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  DIVISIONS,
  EDUCATIONAL_INSTITUTIONS,
  FLAME_ADVANTAGE,
  HERO_STATS,
  MEDIA_CLIENTS,
  PROBLEM_SOLUTION,
  ROADMAP_TIMELINE,
  STAR_VENUES,
} from "@/data/flame";
import { COMMUNITY_MOMENTS } from "@/data/projects";
import {
  AnimatedCounter,
  Eyebrow,
  MaskReveal,
  RedRule,
  Reveal,
} from "@/components/ui/MotionPrimitives";
import { WireframeWaves } from "@/components/ui/WireframeWaves";
import { LogoWall } from "@/components/ui/LogoWall";
import { Lightbox } from "@/components/ui/Lightbox";
import { FlameButton } from "@/components/ui/Button";
import { ClosingCTA } from "@/components/sections/ClosingCTA";

export function AboutClient() {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#09090a] pb-20 pt-36 text-white md:pb-28 md:pt-44">
        <WireframeWaves variant="dark" position="top-right" className="h-[480px] w-full opacity-45" />
        <div className="relative mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
          <Eyebrow>Our Story &amp; Ecosystem</Eyebrow>
          <div className="mt-7 max-w-5xl">
            <MaskReveal
              as="h1"
              immediate
              className="font-display text-4xl font-bold leading-[0.96] tracking-[-0.03em] text-white uppercase sm:text-6xl lg:text-7xl"
            >
              We Are Built To Create.
            </MaskReveal>
            <MaskReveal
              as="h1"
              immediate
              delay={0.09}
              className="font-display text-4xl font-bold leading-[0.96] tracking-[-0.03em] text-[#f21d26] uppercase sm:text-6xl lg:text-7xl"
            >
              Designed To Execute.
            </MaskReveal>
          </div>
          <RedRule immediate className="mt-9 w-28" />
          <Reveal immediate delay={0.16} className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <p className="font-body text-lg leading-relaxed text-white/75 lg:col-span-7">
              Flame Collectivex began with a vision to simplify modern creativity through
              culture, storytelling, and minimal systems. From cinematic concepts and
              AI-driven productions to emotionally connected brand experiences, our approach
              focuses on clarity, speed, aesthetics, and impact.
            </p>
            <div className="flex items-end lg:col-span-5 lg:justify-end">
              <div className="border-l-2 border-[#f21d26] pl-5 font-display text-xs tracking-[0.2em] text-white/60 uppercase">
                Teynampet, Chennai · Tamil Nadu
                <div className="mt-1 text-white">Experience · Media Ops · Productions</div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Problem vs What We Bring (Warm Beige #F4EBDD) */}
      <section className="bg-[#f4ebdd] py-24 text-[#111111] md:py-32">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
          <div className="mb-14">
            <Eyebrow theme="light">A Problem Worth Solving</Eyebrow>
            <h2 className="mt-5 font-display text-3xl font-bold tracking-[-0.025em] uppercase md:text-5xl">
              Built For Modern Brands.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <Reveal className="flex flex-col justify-between border border-[#111111]/12 bg-[#fffaf3] p-8 md:p-12 lg:p-14">
              <div>
                <span className="inline-block bg-[#111111] px-3 py-1 font-display text-[10px] font-semibold tracking-[0.22em] text-white uppercase">
                  {PROBLEM_SOLUTION.problem.label}
                </span>
                <h3 className="mt-6 font-display text-2xl font-bold uppercase md:text-3xl">
                  {PROBLEM_SOLUTION.problem.headline}
                </h3>
                <p className="mt-5 font-body text-base leading-relaxed text-[#111111]/75">
                  {PROBLEM_SOLUTION.problem.body}
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-2">
                {PROBLEM_SOLUTION.problem.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-[#111111]/20 px-3 py-1.5 font-display text-[10px] font-semibold tracking-[0.16em] text-[#111111]/70 uppercase"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Reveal>

            <Reveal
              delay={0.1}
              className="flex flex-col justify-between bg-[#f21d26] p-8 text-white md:p-12 lg:p-14"
            >
              <div>
                <span className="inline-block bg-[#fffaf3] px-3 py-1 font-display text-[10px] font-semibold tracking-[0.22em] text-[#111111] uppercase">
                  {PROBLEM_SOLUTION.solution.label}
                </span>
                <h3 className="mt-6 font-display text-2xl font-bold uppercase md:text-3xl">
                  {PROBLEM_SOLUTION.solution.headline}
                </h3>
                <p className="mt-5 font-body text-base leading-relaxed text-white/95">
                  {PROBLEM_SOLUTION.solution.body}
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-2">
                {PROBLEM_SOLUTION.solution.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-white/40 bg-black/15 px-3 py-1.5 font-display text-[10px] font-semibold tracking-[0.16em] text-white uppercase"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-3">
            {HERO_STATS.map((stat, i) => (
              <div
                key={stat.label}
                className="border border-[#111111]/12 bg-[#fffaf3] p-8"
              >
                <p className="font-display text-5xl font-bold tracking-[-0.04em] text-[#111111] md:text-6xl">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-2 font-display text-xs font-bold tracking-[0.18em] text-[#f21d26] uppercase">
                  {stat.label}
                </p>
                <p className="mt-1 font-body text-xs text-[#111111]/60">
                  0{i + 1} — {stat.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Flame Advantage + Roadmap 2022–2027 (Obsidian #111111) */}
      <section className="relative overflow-hidden bg-[#111111] py-24 text-white md:py-32">
        <WireframeWaves variant="red" position="bottom-left" className="h-[420px] w-full opacity-35" />
        <div className="relative mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
          <Eyebrow>The Flame Advantage</Eyebrow>
          <h2 className="mt-5 font-display text-3xl font-bold uppercase sm:text-5xl">
            Five Core Differentiators.
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {FLAME_ADVANTAGE.map((adv) => (
              <div
                key={adv.index}
                className="border border-white/12 bg-[#09090a] p-6 transition-colors hover:border-[#f21d26]"
              >
                <span className="font-display text-xs font-bold tracking-[0.2em] text-[#f21d26]">
                  {adv.index}
                </span>
                <h3 className="mt-4 font-display text-base font-bold uppercase text-white">
                  {adv.title}
                </h3>
                <p className="mt-2 font-body text-xs leading-relaxed text-white/65">
                  {adv.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-20 border-t border-white/12 pt-16">
            <Eyebrow>Milestones &amp; Roadmap</Eyebrow>
            <h2 className="mt-5 font-display text-3xl font-bold uppercase sm:text-5xl">
              From Live Culture To Scalable Creative Ecosystem.
            </h2>

            <div className="mt-12 grid grid-cols-1 gap-px border border-white/12 bg-white/12 md:grid-cols-2 lg:grid-cols-4">
              {ROADMAP_TIMELINE.map((item, idx) => (
                <Reveal
                  key={item.period}
                  delay={idx * 0.08}
                  className="flex flex-col justify-between bg-[#0d0d0f] p-8 transition-colors hover:bg-[#161619]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-display text-2xl font-bold text-[#f21d26]">
                        {item.period}
                      </span>
                      <span className="font-display text-[10px] tracking-[0.2em] text-white/35">
                        0{idx + 1}
                      </span>
                    </div>
                    <h3 className="mt-6 font-display text-base font-bold tracking-[0.06em] text-white uppercase">
                      {item.phase}
                    </h3>
                    <p className="mt-3 font-body text-sm leading-relaxed text-white/65">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-8 h-[2px] w-12 bg-[#f21d26]" />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Complete Partner Walls (Warm Beige #F4EBDD) */}
      <section className="bg-[#f4ebdd] py-24 text-[#111111] md:py-32">
        <div className="mx-auto max-w-[1440px] space-y-20 px-6 md:px-10 lg:px-14">
          <div>
            <Eyebrow theme="light">Star Properties</Eyebrow>
            <h2 className="mt-4 font-display text-3xl font-bold uppercase md:text-4xl">
              Experiences Across Chennai&apos;s Leading Venues.
            </h2>
            <div className="mt-8">
              <LogoWall
                items={STAR_VENUES}
                columns="grid-cols-2 sm:grid-cols-4 lg:grid-cols-8"
              />
            </div>
          </div>

          <div>
            <Eyebrow theme="light">Media Ops Partners</Eyebrow>
            <h2 className="mt-4 font-display text-3xl font-bold uppercase md:text-4xl">
              Recent Brands &amp; Hospitality Clients.
            </h2>
            <div className="mt-8">
              <LogoWall
                items={MEDIA_CLIENTS}
                columns="grid-cols-2 sm:grid-cols-3 lg:grid-cols-4"
                showSubtitles
              />
            </div>
          </div>

          <div>
            <Eyebrow theme="light">Campus &amp; Education</Eyebrow>
            <h2 className="mt-4 font-display text-3xl font-bold uppercase md:text-4xl">
              Inter-College Culturals &amp; 2022–2026 Farewells.
            </h2>
            <div className="mt-8">
              <LogoWall
                items={EDUCATIONAL_INSTITUTIONS}
                columns="grid-cols-2 sm:grid-cols-3 lg:grid-cols-5"
                showSubtitles
              />
            </div>
          </div>
        </div>
      </section>

      {/* From Crowd to Community (Obsidian #09090A) */}
      <section className="bg-[#09090a] py-24 text-white md:py-32">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <Eyebrow>From Crowd To Community</Eyebrow>
              <h2 className="mt-5 font-display text-3xl font-bold uppercase md:text-5xl">
                Moments Captured On The Ground.
              </h2>
            </div>
            <FlameButton href="/our-work" variant="primary" size="sm">
              Explore Full Portfolio
            </FlameButton>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {COMMUNITY_MOMENTS.map((m, idx) => (
              <button
                key={m.src}
                type="button"
                data-cursor="OPEN"
                onClick={() => setLightboxIdx(idx)}
                className="group relative aspect-[4/5] overflow-hidden border border-white/10 bg-[#141416] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f21d26]"
              >
                <img
                  src={m.src}
                  alt={m.alt}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-70 transition-opacity group-hover:opacity-100" />
                <p className="absolute inset-x-4 bottom-4 font-display text-[11px] font-semibold tracking-[0.14em] text-white uppercase">
                  {m.caption}
                </p>
              </button>
            ))}
          </div>

          <div className="mt-16 grid grid-cols-1 gap-4 border-t border-white/12 pt-12 md:grid-cols-3">
            {[
              {
                num: "01",
                title: "All Capabilities",
                desc: `Explore all ${DIVISIONS[0].services.length + DIVISIONS[1].services.length + DIVISIONS[2].services.length} deliverables across EMP.`,
                href: "/capabilities",
              },
              {
                num: "02",
                title: "Execution Methodology",
                desc: "Discover → Strategise → Create → Execute → Optimise.",
                href: "/methodology",
              },
              {
                num: "03",
                title: "FAQs",
                desc: "Answers on timelines, AI workflows, venues & quoting.",
                href: "/faqs",
              },
            ].map((card) => (
              <Link
                key={card.href}
                href={card.href}
                className="group flex flex-col justify-between border border-white/12 bg-[#111111] p-6 transition-colors hover:border-[#f21d26]"
              >
                <div>
                  <span className="font-display text-xs font-bold tracking-[0.2em] text-[#f21d26]">
                    {card.num}
                  </span>
                  <h3 className="mt-3 font-display text-xl font-bold uppercase text-white group-hover:text-[#f21d26]">
                    {card.title}
                  </h3>
                  <p className="mt-2 font-body text-xs text-white/60">{card.desc}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 font-display text-[10px] font-semibold tracking-[0.2em] text-[#f21d26] uppercase">
                  Explore <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ClosingCTA />

      <Lightbox
        images={COMMUNITY_MOMENTS.map((m) => ({
          src: m.src,
          title: m.caption,
          subtitle: "Flame Collectivex Portfolio Archive",
        }))}
        index={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </>
  );
}
