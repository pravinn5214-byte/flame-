"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import {
  APPROACH_STEPS,
  DIVISIONS,
  EDUCATIONAL_INSTITUTIONS,
  FAQS,
  FLAME_ADVANTAGE,
  HERO_STATS,
  MEDIA_CLIENTS,
  STAR_VENUES,
} from "@/data/flame";
import {
  EVENT_REELS,
  PROJECTS,
  type EventReel,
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
import { ReelCard } from "@/components/ui/ReelCard";
import { VideoModal } from "@/components/ui/VideoModal";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { FaqPageJsonLd } from "@/components/seo/StructuredData";

export const LANDING_PATH_TO_SECTION: Record<string, string> = {
  "/about": "section-about",
  "/services": "section-services",
  "/work": "section-work",
  "/approach": "section-approach",
  "/faqs": "section-faqs",
};

const SECTION_TO_PATH: Record<string, string> = {
  "section-hero": "/",
  "section-about": "/about",
  "section-partners": "/about",
  "section-services": "/services",
  "section-work": "/work",
  "section-approach": "/approach",
  "section-faqs": "/faqs",
};

const HOME_FILTERS: ("All" | ProjectCategory)[] = [
  "All",
  "Experiences",
  "Media Ops",
  "Branding & Creative",
  "College Culturals",
];

type PartnerGroup = "All" | "Star Venues" | "Media Brands" | "Campuses";

const LINE_1_PREFIX = "WE CREATE ";
const LINE_2_TEXT = "WE BUILD BRANDS.";
const LINE_3_PREFIX = "WE PRODUCE ";
const TOTAL_TYPE_CHARS =
  LINE_1_PREFIX.length + LINE_2_TEXT.length + LINE_3_PREFIX.length;

function HeroTypewriterHeadline({ shouldReduce }: { shouldReduce: boolean | null }) {
  const [typedCount, setTypedCount] = useState(shouldReduce ? TOTAL_TYPE_CHARS : 0);

  useEffect(() => {
    if (shouldReduce) {
      setTypedCount(TOTAL_TYPE_CHARS);
      return;
    }

    let intervalId: ReturnType<typeof setInterval> | null = null;
    // Pause briefly so EXPERIENCES. and IMPACT. establish cleanly on the left first
    const startDelay = setTimeout(() => {
      intervalId = setInterval(() => {
        setTypedCount((prev) => {
          if (prev >= TOTAL_TYPE_CHARS) {
            if (intervalId) clearInterval(intervalId);
            return prev;
          }
          return prev + 1;
        });
      }, 68);
    }, 680);

    return () => {
      clearTimeout(startDelay);
      if (intervalId) clearInterval(intervalId);
    };
  }, [shouldReduce]);

  const l1Count = Math.min(typedCount, LINE_1_PREFIX.length);
  const l2Count = Math.min(
    Math.max(0, typedCount - LINE_1_PREFIX.length),
    LINE_2_TEXT.length
  );
  const l3Count = Math.min(
    Math.max(0, typedCount - LINE_1_PREFIX.length - LINE_2_TEXT.length),
    LINE_3_PREFIX.length
  );

  const l1Typed = LINE_1_PREFIX.slice(0, l1Count);
  const l2Typed = LINE_2_TEXT.slice(0, l2Count);
  const l3Typed = LINE_3_PREFIX.slice(0, l3Count);

  const activeLine =
    typedCount === 0
      ? 0
      : typedCount < LINE_1_PREFIX.length
        ? 1
        : typedCount < LINE_1_PREFIX.length + LINE_2_TEXT.length
          ? 2
          : typedCount < TOTAL_TYPE_CHARS
            ? 3
            : 0;

  return (
    <h1 className="max-w-5xl font-display text-[clamp(1.32rem,5.4vw,2.6rem)] font-bold leading-[1.04] tracking-[-0.035em] text-white uppercase drop-shadow-[0_4px_24px_rgba(0,0,0,0.8)] md:text-[clamp(1.65rem,4.6vw,4.5rem)] md:leading-[1.02]">
      {/* Line 1: EXPERIENCES. starts flush-left and moves right as WE CREATE types */}
      <span className="flex items-baseline whitespace-nowrap">
        {l1Typed ? <span className="whitespace-pre">{l1Typed}</span> : null}
        {activeLine === 1 ? (
          <span className="mr-1 inline-block h-[0.82em] w-[3px] animate-pulse bg-[#f21d26] align-baseline" />
        ) : null}
        <motion.span
          className="inline-block text-[#f21d26]"
          initial={shouldReduce ? { opacity: 1 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE_CINEMA, delay: 0.05 }}
        >
          EXPERIENCES.
        </motion.span>
      </span>

      {/* Line 2: WE BUILD BRANDS. types character by character */}
      <span className="flex min-h-[1.02em] items-baseline whitespace-nowrap">
        {l2Typed ? <span className="whitespace-pre">{l2Typed}</span> : null}
        {activeLine === 2 ? (
          <span className="ml-0.5 inline-block h-[0.82em] w-[3px] animate-pulse bg-[#f21d26] align-baseline" />
        ) : null}
      </span>

      {/* Line 3: IMPACT. starts flush-left and moves right as WE PRODUCE types */}
      <span className="flex items-baseline whitespace-nowrap">
        {l3Typed ? <span className="whitespace-pre">{l3Typed}</span> : null}
        {activeLine === 3 ? (
          <span className="mr-1 inline-block h-[0.82em] w-[3px] animate-pulse bg-[#f21d26] align-baseline" />
        ) : null}
        <motion.span
          className="inline-block text-[#f21d26]"
          initial={shouldReduce ? { opacity: 1 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE_CINEMA, delay: 0.18 }}
        >
          IMPACT.
        </motion.span>
      </span>
    </h1>
  );
}

export function FlameLanding() {
  const pathname = usePathname();
  const heroRef = useRef<HTMLElement>(null);
  const isProgrammaticScrollRef = useRef(false);
  const scrollTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const urlDebounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hasMountedScrollRef = useRef(false);

  const shouldReduce = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    setIsMobile(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroTextY = useTransform(
    heroScroll,
    [0, 1],
    shouldReduce || isMobile ? [0, 0] : [0, 40]
  );

  const [partnerGroup, setPartnerGroup] = useState<PartnerGroup>("All");
  const [activeFilter, setActiveFilter] = useState<"All" | ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedReel, setSelectedReel] = useState<EventReel | null>(null);
  const [openFaq, setOpenFaq] = useState<string | null>(FAQS[0].question);

  // Smooth scroll helper used ONLY on explicit nav clicks or initial deep-link load
  const smoothScrollToSection = (sectionId: string | null) => {
    if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current);
    isProgrammaticScrollRef.current = true;

    if (!sectionId) {
      window.scrollTo({ top: 0, behavior: shouldReduce ? "auto" : "smooth" });
    } else {
      const el = document.getElementById(sectionId);
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 68;
        window.scrollTo({ top: Math.max(0, y), behavior: shouldReduce ? "auto" : "smooth" });
      }
    }

    scrollTimerRef.current = setTimeout(() => {
      isProgrammaticScrollRef.current = false;
    }, 850);
  };

  // Scroll ONCE on initial page mount if entering directly on /about, /services, /work, /approach, or /faqs.
  // Intentionally ignores later `pathname` changes from scroll-spy `replaceState` so manual scrolling never locks.
  useEffect(() => {
    if (hasMountedScrollRef.current) return;
    hasMountedScrollRef.current = true;
    const initialPath = typeof window !== "undefined" ? window.location.pathname : pathname;
    const targetId = LANDING_PATH_TO_SECTION[initialPath];
    if (targetId) {
      const t = setTimeout(() => smoothScrollToSection(targetId), 80);
      return () => clearTimeout(t);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Listen to clean nav click events dispatched by Navbar
  useEffect(() => {
    const onNavRequest = (e: Event) => {
      const detail = (e as CustomEvent<{ href: string }>).detail;
      const targetId = LANDING_PATH_TO_SECTION[detail.href] ?? null;
      smoothScrollToSection(targetId);
    };
    window.addEventListener("flame:navigate-section", onNavRequest);
    return () => {
      window.removeEventListener("flame:navigate-section", onNavRequest);
      if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current);
      if (urlDebounceRef.current) clearTimeout(urlDebounceRef.current);
    };
  }, []);

  // Scroll-spy syncing active navbar indicator & clean browser URL without blocking or locking scroll
  useEffect(() => {
    const ids = Object.keys(SECTION_TO_PATH);
    const ratios = new Map<string, number>();

    const syncUrlDebounced = (nextPath: string) => {
      window.dispatchEvent(new CustomEvent("flame:active-path", { detail: { path: nextPath } }));
      if (urlDebounceRef.current) clearTimeout(urlDebounceRef.current);
      urlDebounceRef.current = setTimeout(() => {
        if (window.location.pathname !== nextPath) {
          window.history.replaceState(null, "", nextPath);
        }
      }, 140);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        });

        if (isProgrammaticScrollRef.current) return;

        if (window.scrollY < 240) {
          syncUrlDebounced("/");
          return;
        }

        let bestId = "";
        let bestRatio = 0;
        ratios.forEach((ratio, id) => {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        });

        if (bestId && bestRatio > 0.18) {
          const nextPath = SECTION_TO_PATH[bestId] || "/";
          syncUrlDebounced(nextPath);
        }
      },
      { threshold: [0.1, 0.25, 0.45, 0.7] }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const { row1Partners, row2Partners } = useMemo(() => {
    type MarqueePartner = (typeof STAR_VENUES)[number] & {
      group: Exclude<PartnerGroup, "All">;
    };
    const venues: MarqueePartner[] = STAR_VENUES.map((v) => ({
      ...v,
      group: "Star Venues",
    }));
    const media: MarqueePartner[] = MEDIA_CLIENTS.map((m) => ({
      ...m,
      group: "Media Brands",
    }));
    const campuses: MarqueePartner[] = EDUCATIONAL_INSTITUTIONS.map((c) => ({
      ...c,
      group: "Campuses",
    }));

    const interleaved: MarqueePartner[] = [];
    let vi = 0;
    let mi = 0;
    let ci = 0;
    while (vi < venues.length || mi < media.length || ci < campuses.length) {
      if (vi < venues.length) interleaved.push(venues[vi++]);
      if (mi < media.length) interleaved.push(media[mi++]);
      if (vi < venues.length) interleaved.push(venues[vi++]);
      if (ci < campuses.length) interleaved.push(campuses[ci++]);
    }

    const activeList =
      partnerGroup === "Star Venues"
        ? venues
        : partnerGroup === "Media Brands"
          ? media
          : partnerGroup === "Campuses"
            ? campuses
            : interleaved;

    const expandToMin = (items: MarqueePartner[], minCount = 12) => {
      if (items.length === 0) return [];
      const out: MarqueePartner[] = [];
      while (out.length < minCount) {
        out.push(...items);
      }
      return out;
    };

    const rawRow1 = activeList.filter((_, i) => i % 2 === 0);
    const rawRow2 = activeList.filter((_, i) => i % 2 === 1);

    return {
      row1Partners: expandToMin(rawRow1, 12),
      row2Partners: expandToMin(rawRow2, 12),
    };
  }, [partnerGroup]);

  const filteredProjects = useMemo(() => {
    const list = Array.isArray(PROJECTS) ? PROJECTS : [];
    const base =
      activeFilter === "All"
        ? list.filter((p) => p.featured)
        : list.filter((p) => p.categories.includes(activeFilter));
    return base.slice(0, 3);
  }, [activeFilter]);

  const previewReels = Array.isArray(EVENT_REELS) ? EVENT_REELS.slice(0, 3) : [];

  const previewFaqs = FAQS.slice(0, 8);

  return (
    <>
      {/* =====================================================
          HERO (LIVE EVENT VIDEO + BOTTOM-LEFT HEADLINE & CTAs)
      ===================================================== */}
      <section
        id="section-hero"
        ref={heroRef}
        className="relative flex min-h-[100svh] w-full items-end overflow-hidden bg-[#09090a] pb-20 pt-28 sm:pb-14 md:pb-16 lg:pb-20"
      >
        {!shouldReduce ? (
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover opacity-85 brightness-110 contrast-110 saturate-125"
          >
            <source src="/videos/reels/fake-ratri-highlight.mp4" type="video/mp4" />
          </video>
        ) : null}

        <div className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-tr from-[#09090a]/85 via-[#09090a]/30 to-transparent" />
        <div className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-t from-[#09090a]/90 via-transparent to-[#09090a]/25" />

        <WireframeWaves
          variant="dark"
          position="bottom-left"
          className="z-0 h-[380px] w-full opacity-35"
        />

        <motion.div
          style={{ y: heroTextY }}
          className="relative z-10 mx-auto w-full max-w-[1440px] px-6 will-change-transform md:px-10 lg:px-14"
        >
          <HeroTypewriterHeadline shouldReduce={shouldReduce} />

          <motion.div
            initial={shouldReduce ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EASE_CINEMA, delay: 0.35 }}
            className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8 sm:gap-4"
          >
            <FlameButton href="/our-work" variant="primary" size="lg">
              Explore Our Work
            </FlameButton>
            <FlameButton href="/contact" variant="outline-light" size="lg">
              Let&apos;s Collaborate
            </FlameButton>
          </motion.div>
        </motion.div>
      </section>

      {/* =====================================================
          01 / ABOUT (WARM BEIGE #F4EBDD)
      ===================================================== */}
      <section
        id="section-about"
        className="relative overflow-hidden bg-[#f4ebdd] py-14 text-[#111111] md:py-28"
      >
        <WireframeWaves
          variant="light"
          position="top-right"
          className="h-[420px] w-[70%] opacity-55"
        />

        <div className="relative mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <Eyebrow theme="light">01 / About Us</Eyebrow>
              <div className="mt-5">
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
              <RedRule className="mt-7 w-20" />
            </div>

            <Reveal delay={0.12} className="lg:col-span-6">
              <p className="font-body text-base leading-relaxed text-[#111111]/80 md:text-lg">
                Flame Collectivex is a Chennai-based creative execution company combining
                corporate &amp; cultural experiences, AI-powered media ops, and cinematic
                productions under one lean ecosystem.
              </p>
              <div className="mt-7">
                <FlameButton href="/story" variant="dark" size="md">
                  Explore Full Story
                </FlameButton>
              </div>
            </Reveal>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 md:mt-14 md:grid-cols-3">
            {HERO_STATS.map((stat, idx) => (
              <Reveal
                key={stat.label}
                delay={idx * 0.08}
                className="flex flex-col justify-between border border-[#111111]/12 bg-[#fffaf3] p-6 md:p-8"
              >
                <div className="flex items-start justify-between">
                  <span className="font-display text-5xl font-bold leading-none tracking-[-0.04em] text-[#111111] lg:text-6xl">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </span>
                  <span className="font-display text-[10px] font-bold tracking-[0.22em] text-[#f21d26]">
                    0{idx + 1}
                  </span>
                </div>
                <div className="mt-5 border-t border-[#111111]/10 pt-4">
                  <p className="font-display text-xs font-bold tracking-[0.16em] text-[#111111] uppercase">
                    {stat.label}
                  </p>
                  <p className="mt-1 font-body text-xs text-[#111111]/60">{stat.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          02 / PARTNERS & VENUES (WARM BEIGE #F4EBDD + DUAL MARQUEE)
      ===================================================== */}
      <section
        id="section-partners"
        className="overflow-hidden border-t border-[#111111]/12 bg-[#f4ebdd] py-14 text-[#111111] md:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
          <div className="flex flex-col justify-between gap-6 border-b border-[#111111]/12 pb-8 lg:flex-row lg:items-end">
            <div>
              <Eyebrow theme="light">02 / Trusted Across Chennai</Eyebrow>
              <h2 className="mt-4 font-display text-3xl font-bold uppercase text-[#111111] sm:text-5xl">
                Venues, Brands &amp; Campuses.
              </h2>
            </div>

            <div className="no-scrollbar -mx-6 flex flex-nowrap gap-2 overflow-x-auto px-6 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
              {(["All", "Star Venues", "Media Brands", "Campuses"] as PartnerGroup[]).map(
                (tab) => {
                  const isActive = partnerGroup === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setPartnerGroup(tab)}
                      className={`shrink-0 whitespace-nowrap border px-4 py-2 font-display text-[10px] font-semibold tracking-[0.18em] uppercase transition-colors ${
                        isActive
                          ? "border-[#f21d26] bg-[#f21d26] text-white"
                          : "border-[#111111]/15 bg-[#fffaf3] text-[#111111]/75 hover:border-[#f21d26] hover:text-[#111111]"
                      }`}
                    >
                      {tab}
                    </button>
                  );
                }
              )}
            </div>
          </div>
        </div>

        {/* Dual Counter-Scrolling Brand Marquee (Swaps Flowing Set on Filter Click) */}
        <motion.div
          key={partnerGroup}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="relative mt-8 flex flex-col gap-4 overflow-hidden py-3 sm:mt-12 sm:gap-8 sm:py-4"
        >
          {/* Warm Beige edge fades */}
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#f4ebdd] to-transparent sm:w-32" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#f4ebdd] to-transparent sm:w-32" />

          {[
            { items: row1Partners, trackClass: "marquee-left", prefix: "r1" },
            { items: row2Partners, trackClass: "marquee-right", prefix: "r2" },
          ].map(({ items, trackClass, prefix }) => (
            <div key={prefix} className="flex w-full overflow-hidden bg-[#f4ebdd]">
              <div
                className={`${trackClass} flex items-center bg-[#f4ebdd]`}
              >
                {[...items, ...items, ...items, ...items].map((item, idx) => {
                  const mode = item.renderMode ?? "multiply";
                  const modeClass =
                    mode === "invert-multiply"
                      ? "invert contrast-125 mix-blend-multiply"
                      : mode === "transparent-dark"
                        ? "brightness-0 opacity-90"
                        : mode === "transparent-color"
                          ? "brightness-95 drop-shadow-[0_1px_4px_rgba(17,17,17,0.28)]"
                          : mode === "emblem"
                            ? "rounded-2xl shadow-sm"
                            : "mix-blend-multiply";

                  return (
                    <div
                      key={`${partnerGroup}-${prefix}-${idx}-${item.name}`}
                      title={item.name}
                      className="flex h-20 shrink-0 items-center justify-center px-4 sm:h-32 sm:px-10"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className={`max-h-[60px] max-w-[140px] object-contain transition-transform duration-300 ease-out hover:scale-110 sm:max-h-[100px] sm:max-w-[240px] ${modeClass}`}
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </motion.div>

        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#111111]/12 pt-6">
            <p className="font-body text-xs text-[#111111]/65">
              Spanning {STAR_VENUES.length} Chennai malls, star hotels &amp; nightlife venues, {MEDIA_CLIENTS.length} media brands, and {EDUCATIONAL_INSTITUTIONS.length} campuses.
            </p>
            <FlameButton href="/story" variant="dark" size="sm">
              Explore All Partners &amp; Moments
            </FlameButton>
          </div>
        </div>
      </section>

      {/* =====================================================
          03 / SERVICES — MINIMAL EMP GRID (WARM BEIGE #F4EBDD)
      ===================================================== */}
      <section
        id="section-services"
        className="border-t border-[#111111]/12 bg-[#f4ebdd] py-14 text-[#111111] md:py-28"
      >
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
          <div className="flex flex-col justify-between gap-6 border-b border-[#111111]/15 pb-8 md:flex-row md:items-end">
            <div>
              <Eyebrow theme="light">03 / Services · EMP</Eyebrow>
              <MaskReveal
                as="h2"
                className="mt-4 font-display text-4xl font-bold leading-[0.98] tracking-[-0.03em] text-[#111111] uppercase sm:text-5xl"
              >
                What We Execute.
              </MaskReveal>
            </div>
            <FlameButton href="/capabilities" variant="dark" size="sm">
              Explore All Capabilities
            </FlameButton>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:mt-10 md:gap-6 lg:grid-cols-3">
            {DIVISIONS.map((div, idx) => (
              <Reveal key={div.id} delay={idx * 0.08}>
                <Link
                  href="/capabilities"
                  data-cursor="OPEN"
                  className="group relative flex h-full min-h-[340px] flex-col justify-between overflow-hidden border border-[#111111]/15 bg-[#111111] p-6 text-white transition-colors hover:border-[#f21d26] sm:min-h-[400px] md:p-8 lg:min-h-[450px]"
                >
                  <img
                    src={div.image}
                    alt={div.title}
                    className="absolute inset-0 h-full w-full object-cover opacity-50 transition-transform duration-700 group-hover:scale-105"
                  />
                  {div.id === "media-ops" ? (
                    <div className="digital-grid pointer-events-none absolute inset-0 opacity-60" />
                  ) : null}
                  {div.id === "productions" ? (
                    <div className="cinema-grain pointer-events-none absolute inset-0" />
                  ) : null}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#09090a] via-[#09090a]/75 to-[#09090a]/30" />

                  <div className="relative flex items-center justify-between">
                    <span className="font-display text-4xl font-bold text-[#f21d26]">
                      {div.number}
                    </span>
                    <span className="border border-white/20 bg-black/50 px-3 py-1 font-display text-[9px] font-semibold tracking-[0.2em] text-white/80 uppercase backdrop-blur-sm">
                      {div.personality}
                    </span>
                  </div>

                  <div className="relative mt-auto pt-14 lg:pt-24">
                    <h3 className="font-display text-3xl font-bold tracking-tight text-white uppercase transition-colors group-hover:text-[#f21d26]">
                      {div.title}
                    </h3>
                    <p className="mt-3 font-body text-sm leading-relaxed text-white/75">
                      {div.summary}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-white/15 pt-4">
                      {div.services.slice(0, 3).map((s) => (
                        <li
                          key={s}
                          className="flex items-center gap-2.5 font-body text-xs text-white/80"
                        >
                          <span className="h-1.5 w-1.5 bg-[#f21d26]" />
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 inline-flex items-center gap-2 font-display text-[11px] font-semibold tracking-[0.2em] text-[#f21d26] uppercase">
                      <span>Explore More</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          04 / WORK — MINIMAL 3-CARD SLICE (OBSIDIAN #111111)
      ===================================================== */}
      <section
        id="section-work"
        className="bg-[#111111] py-14 text-white md:py-28"
      >
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
          <div className="flex flex-col justify-between gap-6 border-b border-white/12 pb-8 lg:flex-row lg:items-end">
            <div>
              <Eyebrow>04 / Selected Work</Eyebrow>
              <MaskReveal
                as="h2"
                className="mt-4 font-display text-4xl font-bold leading-[0.98] tracking-[-0.03em] text-white uppercase sm:text-5xl"
              >
                From Crowd To Community.
              </MaskReveal>
            </div>
            <FlameButton href="/our-work" variant="primary" size="md">
              Explore Our Work
            </FlameButton>
          </div>

          <div className="no-scrollbar -mx-6 mt-7 flex flex-nowrap gap-2 overflow-x-auto px-6 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
            {HOME_FILTERS.map((cat) => {
              const active = activeFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveFilter(cat)}
                  className={`shrink-0 whitespace-nowrap border px-4 py-2 font-display text-[10px] font-semibold tracking-[0.18em] uppercase transition-all ${
                    active
                      ? "border-[#f21d26] bg-[#f21d26] text-white"
                      : "border-white/15 bg-white/[0.03] text-white/75 hover:border-white/40"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <motion.div layout className="mt-8 grid grid-cols-1 gap-7 md:mt-10 md:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, idx) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  index={idx}
                  theme="dark"
                  onSelect={setSelectedProject}
                />
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Compact Live Reels Preview */}
          <div className="mt-12 border-t border-white/12 pt-10 md:mt-16 md:pt-12">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-display text-[10px] font-semibold tracking-[0.26em] text-[#f21d26] uppercase">
                  Event Reels &amp; Aftermovies
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold uppercase text-white">
                  Live Atmosphere On Film.
                </h3>
              </div>
              <Link
                href="/reels"
                className="inline-flex items-center gap-2 font-display text-[11px] font-semibold tracking-[0.2em] text-white/75 uppercase hover:text-[#f21d26]"
              >
                <span>Watch All {EVENT_REELS.length} Reels</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
              {previewReels.map((reel) => (
                <ReelCard
                  key={reel.id}
                  reel={reel}
                  theme="dark"
                  onPlay={setSelectedReel}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          05 / APPROACH & ADVANTAGE (WARM BEIGE #F4EBDD)
      ===================================================== */}
      <section
        id="section-approach"
        className="relative overflow-hidden bg-[#f4ebdd] py-14 text-[#111111] md:py-28"
      >
        <div className="relative mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Eyebrow theme="light">05 / Our Approach</Eyebrow>
              <MaskReveal
                as="h2"
                className="mt-4 font-display text-4xl font-bold leading-[0.98] tracking-[-0.03em] text-[#111111] uppercase sm:text-5xl"
              >
                Smart Marketing. Real Growth.
              </MaskReveal>
              <p className="mt-5 max-w-md font-body text-sm leading-relaxed text-[#111111]/75 md:text-base">
                We learn your brand, goals, and budget first — then combine lean workflows,
                AI speed, and unified EMP execution for measurable impact.
              </p>
              <div className="mt-8">
                <FlameButton href="/methodology" variant="dark" size="md">
                  Explore Methodology
                </FlameButton>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {FLAME_ADVANTAGE.slice(0, 4).map((item) => (
                <div
                  key={item.index}
                  className="flex flex-col justify-between border border-[#111111]/12 bg-[#fffaf3] p-6 transition-colors hover:border-[#f21d26]"
                >
                  <span className="font-display text-xs font-bold tracking-[0.2em] text-[#f21d26]">
                    {item.index}
                  </span>
                  <div className="mt-5">
                    <h3 className="font-display text-lg font-bold text-[#111111] uppercase">
                      {item.title}
                    </h3>
                    <p className="mt-2 font-body text-xs leading-relaxed text-[#111111]/65">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-px border border-[#111111]/12 bg-[#111111]/12 sm:grid-cols-5">
            {APPROACH_STEPS.map((step) => (
              <Link
                key={step.number}
                href="/methodology"
                className="group bg-[#fffaf3] p-5 transition-colors hover:bg-[#111111]"
              >
                <span className="font-display text-[10px] font-bold tracking-[0.22em] text-[#f21d26]">
                  {step.number}
                </span>
                <p className="mt-1.5 font-display text-sm font-bold uppercase text-[#111111] group-hover:text-white">
                  {step.title}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          06 / FAQS — 8 KEY Q&As (SEO / GEO / AEO READY)
      ===================================================== */}
      <section
        id="section-faqs"
        className="border-t border-white/10 bg-[#09090a] py-14 text-white md:py-24"
      >
        <FaqPageJsonLd />
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
          <div className="flex flex-col justify-between gap-4 border-b border-white/12 pb-8 md:flex-row md:items-end">
            <div>
              <Eyebrow>06 / Quick Answers</Eyebrow>
              <h2 className="mt-4 font-display text-3xl font-bold uppercase md:text-4xl">
                Frequently Asked Questions.
              </h2>
            </div>
            <p className="max-w-sm font-body text-xs leading-relaxed text-white/55">
              Direct answers about Flame Collectivex services, Chennai events, AI media ops,
              productions, and custom quoting.
            </p>
          </div>

          <div className="mt-8 divide-y divide-white/10 border-y border-white/10 bg-[#111111]">
            {previewFaqs.map((faq, idx) => {
              const isOpen = openFaq === faq.question;
              return (
                <div key={faq.question} className="px-4 sm:px-6">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : faq.question)}
                    className="group flex w-full items-center justify-between gap-4 py-4 text-left sm:py-5"
                  >
                    <div className="flex items-baseline gap-3 sm:gap-4">
                      <span className="font-display text-xs font-bold text-[#f21d26]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="font-display text-sm font-bold text-white group-hover:text-[#f21d26] sm:text-base md:text-lg">
                        {faq.question}
                      </span>
                    </div>
                    <span className="shrink-0 text-white/75">
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: EASE_CINEMA }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 pl-7 font-body text-xs leading-relaxed text-white/75 sm:pl-8 sm:text-sm">
                          {faq.answer}
                        </p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <ClosingCTA />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <VideoModal
        reel={selectedReel}
        onClose={() => setSelectedReel(null)}
      />
    </>
  );
}
