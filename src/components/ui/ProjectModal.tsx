"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, MapPin, X } from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { EASE_CINEMA } from "@/components/ui/MotionPrimitives";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [project?.slug]);

  useEffect(() => {
    if (!project) return;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) => (prev + 1) % project.gallery.length);
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) => (prev - 1 + project.gallery.length) % project.gallery.length);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  const currentMedia = project?.gallery[activeIndex];

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/88 p-4 backdrop-blur-md md:p-8"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.38, ease: EASE_CINEMA }}
            onClick={(e) => e.stopPropagation()}
            className="relative grid max-h-[92dvh] w-full max-w-6xl grid-cols-1 overflow-y-auto overscroll-contain border border-white/15 bg-[#0e0e10] lg:max-h-[92vh] lg:grid-cols-12 lg:overflow-hidden"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center border border-white/20 bg-[#09090a]/90 text-white transition-colors hover:border-[#f21d26] hover:bg-[#f21d26]"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Left Gallery Showcase */}
            <div className="relative flex flex-col justify-between bg-[#09090a] lg:col-span-7">
              <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-[#121214] lg:aspect-auto lg:h-[68vh]">
                {project.videoUrl && activeIndex === 0 ? (
                  <video
                    src={project.videoUrl}
                    poster={currentMedia?.src}
                    controls
                    playsInline
                    className="h-full w-full object-contain p-2 md:p-4"
                  />
                ) : currentMedia ? (
                  <img
                    src={currentMedia.src}
                    alt={currentMedia.caption}
                    className="h-full w-full object-contain p-4 md:p-6"
                  />
                ) : null}

                {project.gallery.length > 1 ? (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex(
                          (prev) => (prev - 1 + project.gallery.length) % project.gallery.length
                        )
                      }
                      aria-label="Previous image"
                      className="absolute left-3 top-1/2 -translate-y-1/2 border border-white/20 bg-black/75 p-2.5 text-white transition-colors hover:border-[#f21d26] hover:bg-[#f21d26]"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex((prev) => (prev + 1) % project.gallery.length)
                      }
                      aria-label="Next image"
                      className="absolute right-3 top-1/2 -translate-y-1/2 border border-white/20 bg-black/75 p-2.5 text-white transition-colors hover:border-[#f21d26] hover:bg-[#f21d26]"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                ) : null}
              </div>

              {/* Caption + Thumbnails */}
              <div className="border-t border-white/10 px-5 py-3.5">
                <p className="font-body text-xs text-white/65">
                  {activeIndex + 1} / {project.gallery.length} — {currentMedia?.caption}
                </p>
                {project.gallery.length > 1 ? (
                  <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
                    {project.gallery.map((media, idx) => (
                      <button
                        key={media.src}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        className={`relative h-14 w-14 shrink-0 overflow-hidden border transition-all ${
                          idx === activeIndex
                            ? "border-[#f21d26] opacity-100"
                            : "border-white/15 opacity-55 hover:opacity-90"
                        }`}
                      >
                        <img
                          src={media.src}
                          alt={media.caption}
                          className="h-full w-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>
            </div>

            {/* Right Editorial Details */}
            <div className="flex flex-col justify-between border-t border-white/10 p-5 sm:p-6 md:p-8 lg:col-span-5 lg:max-h-[92vh] lg:overflow-y-auto lg:border-l lg:border-t-0">
              <div>
                <div className="flex flex-wrap items-center gap-2 pr-12">
                  <span className="bg-[#f21d26] px-2.5 py-1 font-display text-[10px] font-semibold tracking-[0.2em] text-white uppercase">
                    {project.primaryDivision}
                  </span>
                  <span className="border border-white/15 px-2.5 py-1 font-display text-[10px] tracking-[0.18em] text-white/70">
                    {project.year}
                  </span>
                </div>

                <h2 className="mt-5 font-display text-2xl font-bold leading-tight text-white md:text-3xl">
                  {project.title}
                </h2>
                <p className="mt-2 font-display text-xs tracking-[0.16em] text-[#f21d26] uppercase">
                  {project.client}
                </p>

                <div className="mt-4 flex items-center gap-2 text-xs text-white/55">
                  <MapPin className="h-3.5 w-3.5 text-[#f21d26]" />
                  <span>{project.location}</span>
                </div>

                <p className="mt-6 font-body text-sm leading-relaxed text-white/75">
                  {project.description}
                </p>

                <div className="mt-7 border-t border-white/10 pt-5">
                  <h3 className="font-display text-[10px] font-semibold tracking-[0.24em] text-white/45 uppercase">
                    Deliverables &amp; Scope
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {project.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 font-body text-sm text-white/80"
                      >
                        <span className="h-1.5 w-1.5 shrink-0 bg-[#f21d26]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.categories.map((cat) => (
                    <span
                      key={cat}
                      className="border border-white/12 px-2.5 py-1 font-display text-[10px] tracking-[0.16em] text-white/55 uppercase"
                    >
                      {cat}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3 border-t border-white/10 pt-6">
                <Link
                  href={`/our-work/${project.slug}`}
                  onClick={onClose}
                  className="inline-flex flex-1 items-center justify-center gap-2 bg-[#f21d26] px-5 py-3.5 font-display text-[11px] font-semibold tracking-[0.2em] text-white uppercase transition-colors hover:bg-white hover:text-[#111111]"
                >
                  <span>Full Case Study</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  onClick={onClose}
                  className="inline-flex items-center justify-center gap-2 border border-white/25 px-5 py-3.5 font-display text-[11px] font-semibold tracking-[0.2em] text-white uppercase transition-colors hover:border-[#f21d26] hover:text-[#f21d26]"
                >
                  <span>Enquire</span>
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
