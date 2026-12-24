"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, MapPin } from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { Eyebrow, RedRule } from "@/components/ui/MotionPrimitives";
import { FlameButton } from "@/components/ui/Button";
import { Lightbox } from "@/components/ui/Lightbox";
import { ClosingCTA } from "@/components/sections/ClosingCTA";

export function ProjectDetailClient({
  project,
  nextProject,
}: {
  project: ProjectItem;
  nextProject: ProjectItem;
}) {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  return (
    <>
      <section className="bg-[#09090a] pb-20 pt-32 text-white md:pt-40">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
          <Link
            href="/our-work"
            className="inline-flex items-center gap-2 font-display text-[11px] font-semibold tracking-[0.2em] text-white/60 uppercase transition-colors hover:text-[#f21d26]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back To All Work</span>
          </Link>

          <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <Eyebrow>{project.primaryDivision}</Eyebrow>
              <h1 className="mt-5 font-display text-4xl font-bold leading-[0.98] tracking-[-0.03em] text-white uppercase sm:text-5xl lg:text-6xl">
                {project.title}
              </h1>
              <RedRule className="mt-8 w-24" />
              <p className="mt-8 max-w-2xl font-body text-base leading-relaxed text-white/75 md:text-lg">
                {project.description}
              </p>
            </div>

            <div className="space-y-6 border border-white/15 bg-[#111111] p-7 lg:col-span-4">
              {project.logo ? (
                <div
                  className={`flex h-20 items-center justify-center p-4 ${project.logoTheme === "dark" ? "bg-[#09090a]" : "bg-white"
                    }`}
                >
                  <img
                    src={project.logo}
                    alt={project.client}
                    className="max-h-14 max-w-[85%] object-contain"
                  />
                </div>
              ) : null}

              <div>
                <p className="font-display text-[10px] tracking-[0.22em] text-white/45 uppercase">
                  Client / Brand
                </p>
                <p className="mt-1 font-display text-sm font-semibold text-white">
                  {project.client}
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-4">
                <div>
                  <p className="font-display text-[10px] tracking-[0.22em] text-white/45 uppercase">
                    Year
                  </p>
                  <p className="mt-1 font-display text-sm text-white">{project.year}</p>
                </div>
                <div>
                  <p className="font-display text-[10px] tracking-[0.22em] text-white/45 uppercase">
                    Location
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 font-body text-xs text-white/80">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-[#f21d26]" />
                    <span>{project.location}</span>
                  </p>
                </div>
              </div>
              <div className="border-t border-white/10 pt-4">
                <p className="font-display text-[10px] tracking-[0.22em] text-white/45 uppercase">
                  Deliverables
                </p>
                <ul className="mt-3 space-y-2">
                  {project.deliverables.map((d) => (
                    <li key={d} className="flex items-center gap-2 font-body text-xs text-white/80">
                      <span className="h-1.5 w-1.5 bg-[#f21d26]" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <FlameButton href="/contact" variant="primary" size="md" className="w-full">
                Discuss Similar Project
              </FlameButton>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery & Video Reel */}
      <section className="bg-[#f4ebdd] py-20 text-[#111111] md:py-24">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
          {project.videoUrl ? (
            <div className="mb-12 border border-[#111111]/12 bg-[#111111] p-4 md:p-6">
              <p className="mb-3 font-display text-[10px] font-semibold tracking-[0.22em] text-[#f21d26] uppercase">
                Event Aftermovie Reel
              </p>
              <video
                src={project.videoUrl}
                poster={project.coverImage}
                controls
                playsInline
                className="max-h-[70vh] w-full bg-black object-contain"
              />
            </div>
          ) : null}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {project.gallery.map((item, idx) => (
              <button
                key={item.src}
                type="button"
                data-cursor="ZOOM"
                onClick={() => setLightboxIdx(idx)}
                className="group flex flex-col overflow-hidden border border-[#111111]/12 bg-[#fffaf3] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f21d26]"
              >
                <div className="flex aspect-[4/5] w-full items-center justify-center overflow-hidden bg-[#141416]">
                  <img
                    src={item.src}
                    alt={item.caption}
                    className="h-full w-full object-contain transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <p className="p-4 font-body text-xs text-[#111111]/70">
                  <span className="mr-2 font-display text-[10px] font-bold text-[#f21d26]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  {item.caption}
                </p>
              </button>
            ))}
          </div>

          {/* Next Project Link */}
          <div className="mt-16 border-t border-[#111111]/15 pt-10">
            <Link
              href={`/our-work/${nextProject.slug}`}
              className="group flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center"
            >
              <div>
                <p className="font-display text-[10px] font-semibold tracking-[0.24em] text-[#f21d26] uppercase">
                  Next Case Study
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold uppercase text-[#111111] transition-colors group-hover:text-[#f21d26] md:text-4xl">
                  {nextProject.title}
                </h2>
              </div>
              <span className="inline-flex h-12 w-12 items-center justify-center border border-[#111111] text-[#111111] transition-colors group-hover:border-[#f21d26] group-hover:bg-[#f21d26] group-hover:text-white">
                <ArrowRight className="h-5 w-5" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      <ClosingCTA />

      <Lightbox
        images={project.gallery.map((g) => ({
          src: g.src,
          title: project.title,
          subtitle: g.caption,
        }))}
        index={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </>
  );
}
