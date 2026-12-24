"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ALL_SOCIAL_CREATIVES,
  EVENT_REELS,
  PORTFOLIO_FILTER_CATEGORIES,
  PROJECTS,
  type EventReel,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/projects";
import { Eyebrow, MaskReveal, RedRule } from "@/components/ui/MotionPrimitives";
import { WireframeWaves } from "@/components/ui/WireframeWaves";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { ProjectModal } from "@/components/ui/ProjectModal";
import { ReelCard } from "@/components/ui/ReelCard";
import { VideoModal } from "@/components/ui/VideoModal";
import { Lightbox } from "@/components/ui/Lightbox";
import { ClosingCTA } from "@/components/sections/ClosingCTA";

export function WorkClient() {
  const [activeCategory, setActiveCategory] = useState<"All" | ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedReel, setSelectedReel] = useState<EventReel | null>(null);
  const [reelFilter, setReelFilter] = useState<"All" | EventReel["category"]>("All");
  const [creativeIdx, setCreativeIdx] = useState<number | null>(null);

  const visibleProjects = useMemo(() => {
    const list = Array.isArray(PROJECTS) ? PROJECTS : [];
    if (activeCategory === "All") return list;
    return list.filter((p) => p.categories.includes(activeCategory));
  }, [activeCategory]);

  const visibleReels = useMemo(() => {
    const list = Array.isArray(EVENT_REELS) ? EVENT_REELS : [];
    if (reelFilter === "All") return list;
    return list.filter((r) => r.category === reelFilter);
  }, [reelFilter]);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#09090a] pb-16 pt-36 text-white md:pb-24 md:pt-44">
        <WireframeWaves variant="dark" position="top-right" className="h-[460px] w-full opacity-45" />
        <div className="relative mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
          <Eyebrow>Authentic Portfolio Archive</Eyebrow>
          <div className="mt-7 max-w-5xl">
            <MaskReveal
              as="h1"
              immediate
              className="font-display text-4xl font-bold leading-[0.96] tracking-[-0.03em] text-white uppercase sm:text-6xl lg:text-7xl"
            >
              Our Work.
            </MaskReveal>
            <MaskReveal
              as="h1"
              immediate
              delay={0.08}
              className="font-display text-4xl font-bold leading-[0.96] tracking-[-0.03em] text-[#f21d26] uppercase sm:text-6xl lg:text-7xl"
            >
              Real Brands. Real Stages.
            </MaskReveal>
          </div>
          <RedRule immediate className="mt-9 w-28" />
          <p className="mt-7 max-w-2xl font-body text-base leading-relaxed text-white/70">
            Every case study, logo, event photograph, and campaign creative below is sourced
            directly from Flame Collectivex&apos;s executed portfolio — zero fabricated clients.
          </p>
        </div>
      </section>

      {/* Filterable Editorial Portfolio Grid */}
      <section className="bg-[#f4ebdd] py-20 text-[#111111] md:py-28">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#111111]/12 pb-6">
            <div className="flex flex-wrap gap-2">
              {PORTFOLIO_FILTER_CATEGORIES.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`border px-4 py-2 font-display text-[10px] font-semibold tracking-[0.18em] uppercase transition-all duration-200 sm:text-[11px] ${active
                        ? "border-[#f21d26] bg-[#f21d26] text-white"
                        : "border-[#111111]/20 bg-[#fffaf3] text-[#111111]/75 hover:border-[#111111]"
                      }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
            <span className="font-display text-[11px] font-semibold tracking-[0.2em] text-[#111111]/55 uppercase">
              {visibleProjects.length} {visibleProjects.length === 1 ? "Project" : "Projects"}
            </span>
          </div>

          <motion.div
            layout
            className="mt-12 grid grid-cols-1 gap-x-7 gap-y-12 md:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((project, idx) => (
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

      {/* Event Reels & Aftermovies Archive (8 Real MP4 Reels) */}
      <section className="border-t border-white/10 bg-[#111111] py-24 text-white md:py-32">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
          <div className="flex flex-col justify-between gap-6 border-b border-white/12 pb-8 lg:flex-row lg:items-end">
            <div>
              <Eyebrow>Live Production Reels</Eyebrow>
              <h2 className="mt-4 font-display text-3xl font-bold uppercase md:text-5xl">
                Event Aftermovies &amp; Reels.
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {(["All", "Cultural IP", "Campus Farewell"] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setReelFilter(cat)}
                  className={`border px-4 py-2 font-display text-[10px] font-semibold tracking-[0.18em] uppercase transition-colors ${
                    reelFilter === cat
                      ? "border-[#f21d26] bg-[#f21d26] text-white"
                      : "border-white/15 bg-white/[0.03] text-white/75 hover:border-white/40"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {visibleReels.map((reel) => (
              <ReelCard key={reel.id} reel={reel} onPlay={setSelectedReel} />
            ))}
          </div>
        </div>
      </section>

      {/* Complete Social Media Creatives Wall (44 Designs) */}
      <section className="bg-[#09090a] py-24 text-white md:py-32">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
          <div className="flex flex-col justify-between gap-4 border-b border-white/12 pb-8 md:flex-row md:items-end">
            <div>
              <Eyebrow>Media Ops Archive</Eyebrow>
              <h2 className="mt-4 font-display text-3xl font-bold uppercase md:text-5xl">
                Social Media Creatives.
              </h2>
            </div>
            <span className="font-display text-[11px] tracking-[0.22em] text-white/45 uppercase">
              {ALL_SOCIAL_CREATIVES.length} Published Designs
            </span>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {ALL_SOCIAL_CREATIVES.map((creative, idx) => (
              <button
                key={creative.src}
                type="button"
                data-cursor="ZOOM"
                onClick={() => setCreativeIdx(idx)}
                className="group relative aspect-[4/5] overflow-hidden border border-white/10 bg-[#141416] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f21d26]"
              >
                <img
                  src={creative.src}
                  alt={`${creative.title} — ${creative.client}`}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/15 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="absolute inset-x-3 bottom-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <p className="font-display text-[10px] font-bold leading-tight text-white uppercase">
                    {creative.title}
                  </p>
                  <p className="mt-0.5 font-body text-[9px] text-[#f21d26]">
                    {creative.client}
                  </p>
                </div>
              </button>
            ))}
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
      <Lightbox
        images={ALL_SOCIAL_CREATIVES.map((c) => ({
          src: c.src,
          title: c.title,
          subtitle: c.client,
        }))}
        index={creativeIdx}
        onClose={() => setCreativeIdx(null)}
        onChangeIndex={setCreativeIdx}
      />
    </>
  );
}
