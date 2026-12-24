"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import {
  DIVISIONS,
  FLAME_ADVANTAGE,
  HERO_STATS,
  MEDIA_CLIENTS,
  SITE_INFO,
  STAR_VENUES,
} from "@/data/flame";
import {
  COMMUNITY_MOMENTS,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/projects";
import {
  AnimatedCounter,
  EASE_CINEMA,
  Eyebrow,
  MaskReveal,
  RedRule,
  Reveal,
} from "@/components/ui/MotionPrimitives";
import { FlameButton } from "@/components/ui/Button";
import { WireframeWaves } from "@/components/ui/WireframeWaves";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { ProjectModal } from "@/components/ui/ProjectModal";
import { Lightbox } from "@/components/ui/Lightbox";
import { ClosingCTA } from "@/components/sections/ClosingCTA";

const HOME_FILTERS: ("All" | ProjectCategory)[] = [
  "All",
  "Experiences",
  "Media Ops",
  "Branding & Creative",
  "Brand Activations",
  "College Culturals",
  "Social Media Campaigns",
];

const TICKER_ITEMS = [
  ...STAR_VENUES.map((v) => v.name),
  ...MEDIA_CLIENTS.map((c) => c.name),
  "Shri Krishnaswamy College for Women",
  "Dr. M.G.R. University",
  "Sathyabama University",
  "TVS Apache Launch",
];

export function HomeClient() {
  const heroRef = useRef<HTMLElement>(null);
  const shouldReduce = useReducedMotion();
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroBgY = useTransform(heroScroll, [0, 1], shouldReduce ? ["0%", "0%"] : ["0%", "18%"]);
  const heroBgScale = useTransform(heroScroll, [0, 1], shouldReduce ? [1, 1] : [1.02, 1.1]);
  const heroTextY = useTransform(heroScroll, [0, 1], shouldReduce ? [0, 0] : [0, 56]);

  const [activeFilter, setActiveFilter] = useState<"All" | ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filteredProjects = useMemo(() => {
    const base =
      activeFilter === "All"
        ? PROJECTS.filter((p) => p.featured)
        : PROJECTS.filter((p) => p.categories.includes(activeFilter));
    return base.slice(0, 6);
  }, [activeFilter]);

  return (
    <>
      {/* =====================================================
          1. CINEMATIC FULL-SCREEN HERO
      ===================================================== */}
      <section
        ref={heroRef}
        className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#09090a] pt-28 pb-10 md:pt-32 md:pb-12"
      >
        {/* Full-bleed dark studio backdrop with subtle parallax */}
        <motion.div
          style={{ y: heroBgY, scale: heroBgScale }}
          className="pointer-events-none absolute inset-0 z-0"
        >
          <img
            src="/images/editorial/hero-stage-bg.jpg"
            alt=""
            className="h-full w-full object-cover object-right opacity-85"
          />
        </motion.div>

        {/* Atmospheric darkening scrim for rock-solid typography contrast */}
        <div className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-r from-[#09090a] via-[#09090a]/78 to-[#09090a]/30" />
        <div className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-t from-[#09090a] via-transparent to-[#09090a]/60" />

        {/* Subtle flowing hairline curves echoing the portfolio deck */}
        <WireframeWaves
          variant="dark"
          position="bottom-left"
          className="z-0 h-[420px] w-full opacity-55"
        />

        {/* Hero Content */}
        <motion.div
          style={{ y: heroTextY }}
          className="relative z-10 mx-auto my-auto w-full max-w-[1440px] px-6 py-12 md:px-10 lg:px-14"
        >
          {/* Animated location badge */}
          <motion.div
            initial={shouldReduce ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EASE_CINEMA }}
            className="inline-flex items-center gap-3 border border-white/15 bg-black/45 px-4 py-2 backdrop-blur-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#f21d26] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#f21d26]" />
            </span>
            <span className="font-display text-[10px] font-semibold tracking-[0.26em] text-white/90 uppercase sm:text-[11px]">
              {SITE_INFO.locationLabel}
            </span>
          </motion.div>

          {/* Oversized Masked Headline */}
          <h1 className="mt-8 max-w-5xl font-display text-[clamp(2.6rem,6.7vw,6.2rem)] font-bold leading-[0.95] tracking-[-0.035em] text-white uppercase">
            <span className="block overflow-hidden">
              <motion.span
                className="block"
                initial={shouldReduce ? { opacity: 1 } : { y: "105%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 0.85, ease: EASE_CINEMA, delay: 0.08 }}
              >
                We Create <span className="text-[#f21d26]">Experiences.</span>
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                className="block"
                initial={shouldReduce ? { opacity: 1 } : { y: "105%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 0.85, ease: EASE_CINEMA, delay: 0.18 }}
              >
                We Build Brands.
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                className="block"
                initial={shouldReduce ? { opacity: 1 } : { y: "105%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 0.85, ease: EASE_CINEMA, delay: 0.28 }}
              >
                We Produce <span className="text-[#f21d26]">Impact.</span>
              </motion.span>
            </span>
          </h1>

          {/* Supporting Copy + CTAs */}
          <motion.div
            initial={shouldReduce ? { opacity: 1 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: EASE_CINEMA, delay: 0.4 }}
            className="mt-8 flex max-w-2xl flex-col gap-8 md:mt-10"
          >
            <p className="font-body text-base leading-relaxed text-white/75 md:text-lg">
              From extraordinary live experiences to intelligent media operations and
              cinematic productions, we turn creative ideas into powerful real-world execution.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <FlameButton href="/work" variant="primary" size="lg">
                Explore Our Work
              </FlameButton>
              <FlameButton href="/contact" variant="outline-light" size="lg">
                Let&apos;s Collaborate
              </FlameButton>
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom Hero Strip */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-end justify-between gap-6 border-t border-white/10 px-6 pt-5 md:px-10 lg:px-14">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-display text-[10px] tracking-[0.26em] text-white/50 uppercase">
            <span>01 Experiences</span>
            <span className="text-[#f21d26]">·</span>
            <span>02 Media Ops</span>
            <span className="text-[#f21d26]">·</span>
            <span>03 Productions</span>
          </div>

          <a
            href="#intro"
            className="group hidden items-center gap-2 font-display text-[10px] tracking-[0.24em] text-white/60 uppercase transition-colors hover:text-white sm:inline-flex"
          >
            <span>Scroll</span>
            <ArrowDown className="h-3.5 w-3.5 text-[#f21d26] transition-transform duration-300 group-hover:translate-y-0.5" />
          </a>
        </div>
      </section>

      {/* =====================================================
          2. EDITORIAL WHITE INTRODUCTION + STATS + MARQUEE
      ===================================================== */}
      <section
        id="intro"
        className="relative overflow-hidden bg-white py-24 text-[#111111] md:py-32"
      >
        <WireframeWaves
          variant="light"
          position="top-right"
          className="h-[440px] w-[70%] opacity-60"
        />

        <div className="relative mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <Eyebrow theme="light">Who We Are</Eyebrow>
              <div className="mt-6">
                <MaskReveal
                  as="h2"
                  className="font-display text-4xl font-bold leading-[0.98] tracking-[-0.03em] text-[#111111] uppercase sm:text-5xl md:text-6xl"
                >
                  Redefining Modern
                </MaskReveal>
                <MaskReveal
                  as="h2"
                  delay={0.08}
                  className="font-display text-4xl font-bold leading-[0.98] tracking-[-0.03em] text-[#f21d26] uppercase sm:text-5xl md:text-6xl"
                >
                  Execution.
                </MaskReveal>
              </div>
              <RedRule className="mt-8 w-24" />
            </div>

            <Reveal delay={0.14} className="flex flex-col justify-end lg:col-span-5">
              <p className="font-body text-base leading-relaxed text-[#111111]/80 md:text-lg">
                Flame Collectivex is a Chennai-based creative execution company operating
                across experiences, media operations, and productions.
              </p>
              <p className="mt-5 font-body text-base leading-relaxed text-[#111111]/65">
                With 4+ years of execution experience, we bring together creative thinking,
                technology, storytelling, and structured execution to build memorable brand
                experiences — all under one ecosystem.
              </p>
              <div className="mt-8">
                <FlameButton href="/about" variant="outline-dark" size="md">
                  About The Collective
                </FlameButton>
              </div>
            </Reveal>
          </div>

          {/* Oversized Animated Metrics */}
          <div className="mt-20 grid grid-cols-1 border-y border-[#111111]/12 md:grid-cols-3 md:divide-x md:divide-[#111111]/12">
            {HERO_STATS.map((stat, idx) => (
              <Reveal
                key={stat.label}
                delay={idx * 0.1}
                className="flex flex-col justify-between py-10 md:px-10 md:first:pl-0 md:last:pr-0"
              >
                <div className="flex items-start justify-between">
                  <span className="font-display text-6xl font-bold leading-none tracking-[-0.04em] text-[#111111] lg:text-7xl">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </span>
                  <span className="font-display text-[10px] font-semibold tracking-[0.22em] text-[#f21d26]">
                    0{idx + 1}
                  </span>
                </div>
                <div className="mt-5">
                  <p className="font-display text-sm font-bold tracking-[0.14em] text-[#111111] uppercase">
                    {stat.label}
                  </p>
                  <p className="mt-1 font-body text-xs text-[#111111]/55">
                    {stat.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Continuous Verified Venue & Client Ticker */}
        <div className="relative mt-16 overflow-hidden border-y border-[#111111]/10 bg-[#f3f3f3] py-4">
          <div className="animate-marquee items-center gap-12 whitespace-nowrap">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((name, i) => (
              <span
                key={`${name}-${i}`}
                className="inline-flex items-center gap-12 font-display text-xs font-semibold tracking-[0.22em] text-[#111111]/70 uppercase"
              >
                <span>{name}</span>
                <span className="h-1.5 w-1.5 rotate-45 bg-[#f21d26]" />
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          3. THREE PILLARS — DISTINCT VISUAL PERSONALITIES
      ===================================================== */}
      <section className="relative bg-[#09090a] py-24 text-white md:py-32">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
          <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Eyebrow>The Ecosystem · EMP</Eyebrow>
              <div className="mt-5">
                <MaskReveal
                  as="h2"
                  className="font-display text-4xl font-bold leading-[0.98] tracking-[-0.03em] text-white uppercase sm:text-5xl md:text-6xl"
                >
                  Three Divisions. One Ecosystem.
                </MaskReveal>
              </div>
            </div>
            <Link
              href="/services"
              className="group inline-flex items-center gap-2 font-display text-xs font-semibold tracking-[0.2em] text-white/75 uppercase transition-colors hover:text-[#f21d26]"
            >
              <span>View Full Services</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          <div className="space-y-8 md:space-y-12">
            {/* PILLAR 01 — EXPERIENCES (Cinematic, Energetic, Immersive) */}
            <Reveal>
              <div className="group relative overflow-hidden border border-white/12 bg-[#111111]">
                <img
                  src={DIVISIONS[0].image}
                  alt="Experiences live architectural stage"
                  className="absolute inset-0 h-full w-full object-cover opacity-55 transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#09090a] via-[#09090a]/82 to-[#09090a]/35" />

                <div className="relative grid grid-cols-1 items-end gap-10 p-8 md:p-12 lg:grid-cols-12 lg:p-16">
                  <div className="lg:col-span-7">
                    <div className="flex items-center gap-4">
                      <span className="font-display text-5xl font-bold leading-none text-[#f21d26] md:text-6xl">
                        01
                      </span>
                      <span className="border-l border-white/25 pl-4 font-display text-[10px] font-semibold tracking-[0.24em] text-white/70 uppercase">
                        {DIVISIONS[0].personality}
                      </span>
                    </div>
                    <h3 className="mt-6 font-display text-4xl font-bold tracking-[-0.025em] text-white uppercase md:text-5xl">
                      {DIVISIONS[0].title}
                    </h3>
                    <p className="mt-4 max-w-xl font-body text-base leading-relaxed text-white/80">
                      {DIVISIONS[0].summary}
                    </p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {DIVISIONS[0].services.slice(0, 6).map((s) => (
                        <span
                          key={s}
                          className="border border-white/20 bg-black/50 px-3 py-1.5 font-display text-[10px] tracking-[0.16em] text-white/85 uppercase backdrop-blur-sm"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                    <div className="mt-8">
                      <FlameButton href="/services#experiences" variant="primary" size="md">
                        Explore Experiences
                      </FlameButton>
                    </div>
                  </div>

                  {/* Authentic Event Photo Filmstrip */}
                  <div className="grid grid-cols-3 gap-3 lg:col-span-5">
                    {[
                      "/images/events/dancefloor-crowd-energy.jpg",
                      "/images/events/vaibhava-intercollege-cultural.jpg",
                      "/images/events/dj-booth-nightlife.jpg",
                    ].map((src, i) => (
                      <div
                        key={src}
                        className={`relative aspect-[3/4] overflow-hidden border border-white/20 bg-black ${i === 1 ? "md:-translate-y-4" : ""
                          }`}
                      >
                        <img
                          src={src}
                          alt="Live Flame Collectivex event"
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>

            {/* PILLAR 02 — MEDIA OPS (Modern, Intelligent, Digital) */}
            <Reveal delay={0.08}>
              <div className="group relative overflow-hidden border border-white/12 bg-[#0c0c0e]">
                <img
                  src={DIVISIONS[1].image}
                  alt="Media Ops digital optical glass texture"
                  className="absolute inset-0 h-full w-full object-cover opacity-50 transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
                />
                <div className="digital-grid pointer-events-none absolute inset-0 opacity-75" />
                <div className="absolute inset-0 bg-gradient-to-l from-[#09090a] via-[#09090a]/85 to-[#09090a]/50" />

                <div className="relative grid grid-cols-1 items-center gap-10 p-8 md:p-12 lg:grid-cols-12 lg:p-16">
                  {/* Real Social Campaign Creatives Stack */}
                  <div className="order-2 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:order-1 lg:col-span-5 lg:grid-cols-2">
                    {[
                      "/images/creatives/kaleeswari-bun-maska.jpg",
                      "/images/creatives/chamber-euphoria.jpg",
                      "/images/creatives/kommune-bold-aromas.jpg",
                      "/images/creatives/starbucks-brew-party.jpg",
                    ].map((src) => (
                      <div
                        key={src}
                        className="relative aspect-[4/5] overflow-hidden border border-white/15 bg-[#121214]"
                      >
                        <img
                          src={src}
                          alt="Flame Collectivex campaign creative"
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>
                    ))}
                  </div>

                  <div className="order-1 lg:order-2 lg:col-span-7 lg:pl-8">
                    <div className="flex items-center gap-4">
                      <span className="font-display text-5xl font-bold leading-none text-[#f21d26] md:text-6xl">
                        02
                      </span>
                      <span className="border-l border-white/25 pl-4 font-display text-[10px] font-semibold tracking-[0.24em] text-white/70 uppercase">
                        {DIVISIONS[1].personality}
                      </span>
                    </div>
                    <h3 className="mt-6 font-display text-4xl font-bold tracking-[-0.025em] text-white uppercase md:text-5xl">
                      {DIVISIONS[1].title}
                    </h3>
                    <p className="mt-4 max-w-xl font-body text-base leading-relaxed text-white/80">
                      {DIVISIONS[1].summary}
                    </p>
                    <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-2.5 border-t border-white/15 pt-6 sm:grid-cols-3">
                      {DIVISIONS[1].services.slice(0, 6).map((s) => (
                        <div
                          key={s}
                          className="flex items-center gap-2 font-body text-xs text-white/80"
                        >
                          <span className="h-1.5 w-1.5 shrink-0 bg-[#f21d26]" />
                          <span>{s}</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-8">
                      <FlameButton href="/services#media-ops" variant="outline-light" size="md">
                        Explore Media Ops
                      </FlameButton>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* PILLAR 03 — PRODUCTIONS (Dark, Technical, Cinematic) */}
            <Reveal delay={0.12}>
              <div className="group relative overflow-hidden border border-white/12 bg-[#0a0a0b]">
                <img
                  src={DIVISIONS[2].image}
                  alt="Cinema camera matte box on dark soundstage"
                  className="absolute inset-0 h-full w-full object-cover object-center opacity-70 transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
                />
                <div className="cinema-grain pointer-events-none absolute inset-0" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#09090a] via-[#09090a]/78 to-transparent" />

                <div className="relative grid grid-cols-1 items-end gap-10 p-8 md:p-12 lg:grid-cols-12 lg:p-16">
                  <div className="lg:col-span-7">
                    <div className="flex items-center gap-4">
                      <span className="font-display text-5xl font-bold leading-none text-[#f21d26] md:text-6xl">
                        03
                      </span>
                      <span className="border-l border-white/25 pl-4 font-display text-[10px] font-semibold tracking-[0.24em] text-white/70 uppercase">
                        {DIVISIONS[2].personality}
                      </span>
                    </div>
                    <h3 className="mt-6 font-display text-4xl font-bold tracking-[-0.025em] text-white uppercase md:text-5xl">
                      {DIVISIONS[2].title}
                    </h3>
                    <p className="mt-4 max-w-xl font-body text-base leading-relaxed text-white/80">
                      {DIVISIONS[2].summary}
                    </p>
                    <div className="mt-8">
                      <FlameButton href="/services#productions" variant="primary" size="md">
                        Explore Productions
                      </FlameButton>
                    </div>
                  </div>

                  {/* Technical Specs Readout Strip */}
                  <div className="border border-white/15 bg-black/65 p-6 backdrop-blur-sm lg:col-span-5">
                    <div className="flex items-center justify-between border-b border-white/10 pb-3">
                      <span className="font-display text-[10px] font-semibold tracking-[0.24em] text-[#f21d26] uppercase">
                        Production Capabilities
                      </span>
                      <span className="font-display text-[10px] tracking-[0.2em] text-white/45">
                        24FPS · STAGE · POST
                      </span>
                    </div>
                    <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {DIVISIONS[2].services.slice(0, 8).map((s, idx) => (
                        <li
                          key={s}
                          className="flex items-center gap-2 font-body text-xs text-white/80"
                        >
                          <span className="font-display text-[9px] text-[#f21d26]">
                            0{idx + 1}
                          </span>
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* =====================================================
          4. FEATURED WORK — EDITORIAL LIGHT GALLERY
      ===================================================== */}
      <section className="relative bg-[#f3f3f3] py-24 text-[#111111] md:py-32">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
          <div className="flex flex-col justify-between gap-8 border-b border-[#111111]/12 pb-10 lg:flex-row lg:items-end">
            <div>
              <Eyebrow theme="light">Selected Portfolio</Eyebrow>
              <div className="mt-5">
                <MaskReveal
                  as="h2"
                  className="font-display text-4xl font-bold leading-[0.98] tracking-[-0.03em] text-[#111111] uppercase sm:text-5xl md:text-6xl"
                >
                  Work That Speaks Louder.
                </MaskReveal>
              </div>
            </div>

            <FlameButton href="/work" variant="dark" size="md">
              View All Projects
            </FlameButton>
          </div>

          {/* Interactive Category Filters */}
          <div className="mt-8 flex flex-wrap gap-2">
            {HOME_FILTERS.map((cat) => {
              const active = activeFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveFilter(cat)}
                  className={`border px-4 py-2 font-display text-[11px] font-semibold tracking-[0.18em] uppercase transition-all duration-200 ${active
                    ? "border-[#f21d26] bg-[#f21d26] text-white"
                    : "border-[#111111]/20 bg-white text-[#111111]/75 hover:border-[#111111]"
                    }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Asymmetric Gallery Grid */}
          <motion.div
            layout
            className="mt-12 grid grid-cols-1 gap-x-7 gap-y-12 md:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, idx) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  index={idx}
                  theme="light"
                  onSelect={setSelectedProject}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          5. THE FLAME ADVANTAGE (HIGH-CONTRAST OBSIDIAN)
      ===================================================== */}
      <section className="relative overflow-hidden bg-[#111111] py-24 text-white md:py-32">
        <WireframeWaves
          variant="dark"
          position="top-right"
          className="h-[480px] w-[75%] opacity-40"
        />

        <div className="relative mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <Eyebrow>Why Flame Collectivex</Eyebrow>
                <div className="mt-6">
                  <MaskReveal
                    as="h2"
                    className="font-display text-4xl font-bold leading-[0.98] tracking-[-0.03em] text-white uppercase sm:text-5xl md:text-6xl"
                  >
                    The Flame
                  </MaskReveal>
                  <MaskReveal
                    as="h2"
                    delay={0.08}
                    className="font-display text-4xl font-bold leading-[0.98] tracking-[-0.03em] text-[#f21d26] uppercase sm:text-5xl md:text-6xl"
                  >
                    Advantage.
                  </MaskReveal>
                </div>
                <p className="mt-6 max-w-md font-body text-base leading-relaxed text-white/65">
                  Instead of massive agency layers and delayed turnarounds, we operate with
                  lean systems, AI-powered workflows, and sharp visual standards built for
                  modern brands.
                </p>
                <div className="mt-8">
                  <FlameButton href="/approach" variant="outline-light" size="md">
                    See Our Approach
                  </FlameButton>
                </div>
              </div>
            </div>

            <div className="divide-y divide-white/12 border-y border-white/12 lg:col-span-7">
              {FLAME_ADVANTAGE.map((item, idx) => (
                <Reveal
                  key={item.index}
                  delay={idx * 0.06}
                  className="group relative flex flex-col gap-3 py-8 transition-colors sm:flex-row sm:items-start sm:gap-8"
                >
                  <span className="font-display text-sm font-bold tracking-[0.2em] text-[#f21d26] sm:mt-1">
                    {item.index}
                  </span>
                  <div className="flex-1">
                    <h3 className="font-display text-2xl font-bold tracking-tight text-white uppercase transition-colors group-hover:text-[#f21d26] md:text-3xl">
                      {item.title}
                    </h3>
                    <p className="mt-2 max-w-xl font-body text-sm leading-relaxed text-white/65 md:text-base">
                      {item.detail}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Authentic Event Moments Strip — "From Crowd to Community" */}
          <div className="mt-24 border-t border-white/12 pt-14">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-display text-[11px] font-semibold tracking-[0.26em] text-[#f21d26] uppercase">
                  From Crowd To Community
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold uppercase md:text-3xl">
                  Real Moments From Our Archive
                </h3>
              </div>
              <Link
                href="/about#moments"
                className="inline-flex items-center gap-2 font-display text-xs tracking-[0.2em] text-white/65 uppercase transition-colors hover:text-[#f21d26]"
              >
                <span>View All Moments</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
              {COMMUNITY_MOMENTS.slice(0, 6).map((moment, idx) => (
                <button
                  key={moment.src}
                  type="button"
                  data-cursor="OPEN"
                  onClick={() => setLightboxIdx(idx)}
                  className="group relative aspect-[3/4] overflow-hidden border border-white/10 bg-black text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f21d26]"
                >
                  <img
                    src={moment.src}
                    alt={moment.alt}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <p className="absolute inset-x-3 bottom-3 font-display text-[10px] font-semibold tracking-[0.14em] text-white uppercase opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    {moment.caption}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          6. CLOSING CTA
      ===================================================== */}
      <ClosingCTA />

      {/* Interactive Modals */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <Lightbox
        images={COMMUNITY_MOMENTS.slice(0, 6).map((m) => ({
          src: m.src,
          title: m.caption,
          subtitle: "Flame Collectivex Live Event Archive",
        }))}
        index={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </>
  );
}
