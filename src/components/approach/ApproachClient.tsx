"use client";

import React, { useState } from "react";
import { APPROACH_STEPS, MEDIA_OPS_STRUCTURES } from "@/data/flame";
import {
  Eyebrow,
  MaskReveal,
  RedRule,
  Reveal,
} from "@/components/ui/MotionPrimitives";
import { WireframeWaves } from "@/components/ui/WireframeWaves";
import { FlameButton } from "@/components/ui/Button";
import { ClosingCTA } from "@/components/sections/ClosingCTA";

export function ApproachClient() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#09090a] pb-20 pt-36 text-white md:pb-28 md:pt-44">
        <WireframeWaves variant="dark" position="bottom-left" className="h-[420px] w-full opacity-45" />
        <div className="relative mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
          <Eyebrow>Our Execution Approach</Eyebrow>
          <div className="mt-7 max-w-5xl">
            <MaskReveal
              as="h1"
              immediate
              className="font-display text-4xl font-bold leading-[0.96] tracking-[-0.03em] text-white uppercase sm:text-6xl lg:text-7xl"
            >
              Smart Marketing.
            </MaskReveal>
            <MaskReveal
              as="h1"
              immediate
              delay={0.07}
              className="font-display text-4xl font-bold leading-[0.96] tracking-[-0.03em] text-white uppercase sm:text-6xl lg:text-7xl"
            >
              Creative Execution.
            </MaskReveal>
            <MaskReveal
              as="h1"
              immediate
              delay={0.14}
              className="font-display text-4xl font-bold leading-[0.96] tracking-[-0.03em] text-[#f21d26] uppercase sm:text-6xl lg:text-7xl"
            >
              Real Growth.
            </MaskReveal>
          </div>
          <RedRule immediate className="mt-9 w-28" />
        </div>
      </section>

      {/* Honest Budget-First Philosophy (PDF p.7) */}
      <section className="bg-[#f4ebdd] py-24 text-[#111111] md:py-32">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Eyebrow theme="light">Our Philosophy</Eyebrow>
              <h2 className="mt-5 font-display text-3xl font-bold leading-tight uppercase md:text-5xl">
                We don&apos;t push the highest package.
              </h2>
            </div>

            <Reveal delay={0.1} className="space-y-6 lg:col-span-7">
              <p className="font-body text-xl font-medium leading-relaxed text-[#f21d26] md:text-2xl">
                Instead, we understand your brand, goals, and budget first — then customise the
                right strategy and package that actually works for your business growth.
              </p>
              <p className="font-body text-base leading-relaxed text-[#111111]/75 md:text-lg">
                Whether you&apos;re a startup, local business, or scaling brand, we help identify
                what you truly need right now and build from there step by step.
              </p>
              <div className="grid grid-cols-1 gap-4 border-t border-[#111111]/15 pt-8 sm:grid-cols-3">
                {[
                  { label: "Startups", copy: "Focused launches with lean, high-impact essentials." },
                  { label: "Local Businesses", copy: "Consistent visibility, branding, and real footfall." },
                  { label: "Scaling Brands", copy: "Full EMP integration powered by AI and cinema production." },
                ].map((tier) => (
                  <div key={tier.label} className="border border-[#111111]/10 bg-[#fffaf3] p-5">
                    <h3 className="font-display text-xs font-bold tracking-[0.2em] text-[#111111] uppercase">
                      {tier.label}
                    </h3>
                    <p className="mt-2 font-body text-xs leading-relaxed text-[#111111]/65">
                      {tier.copy}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Interactive 5-Step Workflow */}
      <section className="relative bg-[#111111] py-24 text-white md:py-32">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
          <Eyebrow>How We Work</Eyebrow>
          <h2 className="mt-5 font-display text-3xl font-bold uppercase sm:text-5xl">
            Five Disciplined Steps.
          </h2>

          {/* Interactive step bar */}
          <div className="mt-12 grid grid-cols-2 gap-2 sm:grid-cols-5">
            {APPROACH_STEPS.map((step, idx) => (
              <button
                key={step.number}
                type="button"
                onClick={() => setActiveStep(idx)}
                className={`flex flex-col items-start border p-4 text-left transition-all duration-300 ${activeStep === idx
                  ? "border-[#f21d26] bg-[#f21d26] text-white"
                  : "border-white/15 bg-white/[0.02] text-white/70 hover:border-white/40 hover:text-white"
                  }`}
              >
                <span className="font-display text-[11px] font-bold tracking-[0.22em]">
                  {step.number}
                </span>
                <span className="mt-2 font-display text-sm font-bold tracking-[0.08em] uppercase">
                  {step.title}
                </span>
              </button>
            ))}
          </div>

          {/* Active step spotlight */}
          <div className="mt-6 grid grid-cols-1 border border-white/15 bg-[#09090a] p-8 md:p-12 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <span className="font-display text-6xl font-bold text-[#f21d26] md:text-7xl">
                {APPROACH_STEPS[activeStep].number}
              </span>
              <h3 className="mt-4 font-display text-3xl font-bold uppercase md:text-4xl">
                {APPROACH_STEPS[activeStep].title}
              </h3>
              <p className="mt-2 font-display text-xs font-semibold tracking-[0.2em] text-[#f21d26] uppercase">
                {APPROACH_STEPS[activeStep].subtitle}
              </p>
              <p className="mt-5 max-w-2xl font-body text-base leading-relaxed text-white/75">
                {APPROACH_STEPS[activeStep].description}
              </p>
            </div>
            <div className="mt-8 flex flex-col justify-center border-t border-white/12 pt-8 lg:col-span-5 lg:mt-0 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
              <p className="font-display text-[10px] font-semibold tracking-[0.24em] text-white/45 uppercase">
                Key Outputs
              </p>
              <ul className="mt-4 space-y-3">
                {APPROACH_STEPS[activeStep].outputs.map((out) => (
                  <li key={out} className="flex items-center gap-3 font-body text-sm text-white/85">
                    <span className="h-1.5 w-1.5 bg-[#f21d26]" />
                    <span>{out}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Full vertical list overview for quick scanning */}
          <div className="mt-16 divide-y divide-white/10 border-y border-white/10">
            {APPROACH_STEPS.map((step, idx) => (
              <Reveal
                key={step.title}
                delay={idx * 0.04}
                className="grid grid-cols-1 gap-4 py-7 md:grid-cols-12 md:items-center"
              >
                <span className="font-display text-sm font-bold text-[#f21d26] md:col-span-1">
                  {step.number}
                </span>
                <h4 className="font-display text-xl font-bold uppercase md:col-span-3">
                  {step.title}
                </h4>
                <p className="font-body text-sm text-white/65 md:col-span-8">
                  {step.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Media Ops Structures Matrix (PDF p.14) */}
      <section className="bg-[#f4ebdd] py-24 text-[#111111] md:py-32">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Eyebrow theme="light">Modular Capabilities</Eyebrow>
              <h2 className="mt-4 font-display text-3xl font-bold uppercase md:text-5xl">
                Execution (Media Ops) Structures.
              </h2>
              <p className="mt-3 max-w-xl font-body text-sm text-[#111111]/65">
                Customised based on campaign scale, deliverables, and brand requirements.
              </p>
            </div>
            <FlameButton href="/contact" variant="dark" size="md">
              Build Your Custom Plan
            </FlameButton>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-px border border-[#111111]/12 bg-[#111111]/12 sm:grid-cols-2 lg:grid-cols-3">
            {MEDIA_OPS_STRUCTURES.map((item, idx) => (
              <div
                key={item}
                className="flex items-center justify-between bg-[#fffaf3] px-6 py-5 transition-colors hover:bg-[#111111] hover:text-white"
              >
                <span className="font-display text-sm font-semibold uppercase tracking-[0.06em]">
                  {item}
                </span>
                <span className="font-display text-[10px] font-bold text-[#f21d26]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ClosingCTA />
    </>
  );
}
