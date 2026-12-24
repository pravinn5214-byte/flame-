"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { EASE_CINEMA } from "@/components/ui/MotionPrimitives";

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
  index?: number;
  theme?: "light" | "dark";
  featuredLayout?: boolean;
}

export function ProjectCard({
  project,
  onSelect,
  index = 0,
  theme = "dark",
  featuredLayout = false,
}: ProjectCardProps) {
  const isLight = theme === "light";
  const aspectStyle = featuredLayout
    ? project.aspectClass === "wide"
      ? "aspect-[16/10]"
      : "aspect-[4/5]"
    : "aspect-[4/5]";

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.65, ease: EASE_CINEMA, delay: Math.min(index * 0.06, 0.3) }}
      className={`group flex flex-col ${
        featuredLayout && project.aspectClass === "wide" ? "md:col-span-2" : ""
      }`}
    >
      <button
        type="button"
        onClick={() => onSelect(project)}
        data-cursor="VIEW"
        className="relative flex w-full flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f21d26]"
      >
        {/* Image Frame */}
        <div
          className={`relative w-full overflow-hidden ${aspectStyle} ${
            project.coverSurface === "light" ? "bg-[#fffaf3]" : "bg-[#141416]"
          }`}
        >
          <img
            src={project.coverImage}
            alt={project.title}
            className={`h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.05] ${
              project.coverFit === "contain"
                ? "object-contain p-10 md:p-14"
                : "object-cover object-center"
            }`}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-85" />

          {/* Corner Division Tag */}
          <div className="absolute left-4 top-4 flex items-center gap-2 bg-[#09090a]/85 px-3 py-1.5 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 bg-[#f21d26]" />
            <span className="font-display text-[10px] font-semibold tracking-[0.2em] text-white uppercase">
              {project.primaryDivision}
            </span>
          </div>

          {/* Hover Reveal Arrow */}
          <div className="absolute bottom-4 right-4 flex h-10 w-10 translate-y-2 items-center justify-center bg-[#f21d26] text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <ArrowUpRight className="h-5 w-5" />
          </div>

          {/* Bottom Animated Red Hairline */}
          <div className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-[#f21d26] transition-transform duration-500 ease-out group-hover:scale-x-100" />
        </div>

        {/* Metadata */}
        <div
          className={`flex flex-col gap-2 border-b py-5 transition-colors duration-300 ${
            isLight
              ? "border-[#111111]/12 group-hover:border-[#f21d26]"
              : "border-white/12 group-hover:border-[#f21d26]"
          }`}
        >
          <div className="flex items-center justify-between gap-4">
            <span
              className={`font-display text-[10px] font-semibold tracking-[0.22em] uppercase ${
                isLight ? "text-[#111111]/55" : "text-white/50"
              }`}
            >
              {project.client}
            </span>
            <span
              className={`shrink-0 font-display text-[10px] tracking-[0.18em] ${
                isLight ? "text-[#111111]/45" : "text-white/40"
              }`}
            >
              {project.year}
            </span>
          </div>

          <h3
            className={`font-display text-lg font-bold leading-snug tracking-tight transition-colors duration-300 md:text-xl ${
              isLight
                ? "text-[#111111] group-hover:text-[#f21d26]"
                : "text-white group-hover:text-[#f21d26]"
            }`}
          >
            {project.title}
          </h3>

          <p
            className={`line-clamp-2 font-body text-sm leading-relaxed ${
              isLight ? "text-[#111111]/65" : "text-white/60"
            }`}
          >
            {project.shortDescription}
          </p>
        </div>
      </button>
    </motion.article>
  );
}
