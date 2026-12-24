"use client";

import React from "react";
import { FlameButton } from "@/components/ui/Button";
import { Eyebrow, MaskReveal, RedRule, Reveal } from "@/components/ui/MotionPrimitives";
import { WireframeWaves } from "@/components/ui/WireframeWaves";
import { SITE_INFO } from "@/data/flame";

export function ClosingCTA({
  eyebrow = "START A CONVERSATION",
  headline = "YOUR NEXT BIG IDEA DESERVES BETTER EXECUTION.",
  buttonLabel = "START A PROJECT",
  subtext = "Events, brand launches, AI-powered media ops, or cinema-grade productions — built under one Chennai roof.",
}: {
  eyebrow?: string;
  headline?: string;
  buttonLabel?: string;
  subtext?: string;
}) {
  return (
    <section className="relative overflow-hidden border-t border-white/10 bg-[#09090a] py-16 md:py-32 lg:py-36">
      <WireframeWaves variant="red" position="bottom-left" className="h-[460px] w-full opacity-55" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_30%,rgba(242,29,38,0.18),transparent_48%)]" />

      <div className="relative mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Eyebrow>{eyebrow}</Eyebrow>
            <div className="mt-7">
              <MaskReveal
                as="h2"
                className="font-display text-4xl font-bold leading-[0.98] tracking-[-0.03em] text-white uppercase sm:text-5xl md:text-6xl lg:text-7xl"
              >
                {headline}
              </MaskReveal>
            </div>
            <RedRule className="mt-8 w-28" />
          </div>

          <Reveal delay={0.18} className="lg:col-span-4 lg:pb-2">
            <p className="font-body text-sm leading-relaxed text-white/65 md:text-base">
              {subtext}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <FlameButton href="/contact" variant="primary" size="lg">
                {buttonLabel}
              </FlameButton>
              <FlameButton
                href={`https://wa.me/${SITE_INFO.whatsappNumber}?text=${encodeURIComponent(
                  "Hi Flame Collectivex, I want to start a project with you."
                )}`}
                external
                variant="outline-light"
                size="lg"
              >
                WhatsApp
              </FlameButton>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
