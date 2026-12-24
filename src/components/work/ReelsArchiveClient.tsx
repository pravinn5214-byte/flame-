"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { EVENT_REELS, type EventReel } from "@/data/projects";
import { Eyebrow, MaskReveal, RedRule } from "@/components/ui/MotionPrimitives";
import { WireframeWaves } from "@/components/ui/WireframeWaves";
import { ReelCard } from "@/components/ui/ReelCard";
import { VideoModal } from "@/components/ui/VideoModal";
import { ClosingCTA } from "@/components/sections/ClosingCTA";

export function ReelsArchiveClient() {
  const [reelFilter, setReelFilter] = useState<"All" | EventReel["category"]>("All");
  const [selectedReel, setSelectedReel] = useState<EventReel | null>(null);

  const visibleReels = useMemo(() => {
    const list = Array.isArray(EVENT_REELS) ? EVENT_REELS : [];
    if (reelFilter === "All") return list;
    return list.filter((r) => r.category === reelFilter);
  }, [reelFilter]);

  return (
    <>
      <section className="relative overflow-hidden bg-[#09090a] pb-16 pt-36 text-white md:pb-24 md:pt-44">
        <WireframeWaves variant="dark" position="top-right" className="h-[460px] w-full opacity-45" />
        <div className="relative mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
          <Link
            href="/our-work"
            className="mb-8 inline-flex items-center gap-2 font-display text-[11px] font-semibold tracking-[0.2em] text-white/65 uppercase transition-colors hover:text-[#f21d26]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back To Case Studies</span>
          </Link>

          <Eyebrow>Event Reels &amp; Aftermovies</Eyebrow>
          <div className="mt-7 max-w-5xl">
            <MaskReveal
              as="h1"
              immediate
              className="font-display text-4xl font-bold leading-[0.96] tracking-[-0.03em] text-white uppercase sm:text-6xl lg:text-7xl"
            >
              Live Atmosphere.
            </MaskReveal>
            <MaskReveal
              as="h1"
              immediate
              delay={0.08}
              className="font-display text-4xl font-bold leading-[0.96] tracking-[-0.03em] text-[#f21d26] uppercase sm:text-6xl lg:text-7xl"
            >
              On Film.
            </MaskReveal>
          </div>
          <RedRule immediate className="mt-9 w-28" />
          <p className="mt-7 max-w-2xl font-body text-base leading-relaxed text-white/70">
            All {EVENT_REELS.length} live production aftermovies, cultural IP highlights, and
            campus batch farewell reels captured and produced by Flame Collectivex in Chennai.
          </p>
        </div>
      </section>

      <section className="border-t border-white/10 bg-[#111111] py-20 text-white md:py-28">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/12 pb-6">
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
            <span className="font-display text-[11px] font-semibold tracking-[0.2em] text-white/55 uppercase">
              Showing {visibleReels.length} {visibleReels.length === 1 ? "Reel" : "Reels"}
            </span>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {visibleReels.map((reel) => (
              <ReelCard
                key={reel.id}
                reel={reel}
                theme="dark"
                onPlay={setSelectedReel}
              />
            ))}
          </div>
        </div>
      </section>

      <ClosingCTA />

      <VideoModal
        reel={selectedReel}
        onClose={() => setSelectedReel(null)}
      />
    </>
  );
}
