"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export interface LightboxImage {
  src: string;
  title: string;
  subtitle?: string;
}

export function Lightbox({
  images,
  index,
  onClose,
  onChangeIndex,
}: {
  images: LightboxImage[];
  index: number | null;
  onClose: () => void;
  onChangeIndex: (next: number) => void;
}) {
  useEffect(() => {
    if (index === null) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onChangeIndex((index + 1) % images.length);
      if (e.key === "ArrowLeft") onChangeIndex((index - 1 + images.length) % images.length);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [images.length, index, onChangeIndex, onClose]);

  const current = index !== null ? images[index] : null;

  return (
    <AnimatePresence>
      {current && index !== null ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[110] flex flex-col items-center justify-center bg-black/94 p-4 backdrop-blur-md md:p-8"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="absolute right-5 top-5 z-20 border border-white/20 bg-black/80 p-2.5 text-white transition-colors hover:border-[#f21d26] hover:bg-[#f21d26]"
          >
            <X className="h-5 w-5" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[78vh] w-full max-w-5xl items-center justify-center"
          >
            <button
              type="button"
              onClick={() => onChangeIndex((index - 1 + images.length) % images.length)}
              aria-label="Previous visual"
              className="absolute left-0 z-10 border border-white/20 bg-black/75 p-3 text-white transition-colors hover:border-[#f21d26] hover:bg-[#f21d26] md:left-4"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <img
              src={current.src}
              alt={current.title}
              className="max-h-[75vh] max-w-[85vw] object-contain"
            />

            <button
              type="button"
              onClick={() => onChangeIndex((index + 1) % images.length)}
              aria-label="Next visual"
              className="absolute right-0 z-10 border border-white/20 bg-black/75 p-3 text-white transition-colors hover:border-[#f21d26] hover:bg-[#f21d26] md:right-4"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-6 text-center">
            <p className="font-display text-sm font-semibold tracking-[0.14em] text-white uppercase">
              {current.title}
            </p>
            {current.subtitle ? (
              <p className="mt-1 font-body text-xs text-white/60">{current.subtitle}</p>
            ) : null}
            <p className="mt-2 font-display text-[10px] tracking-[0.22em] text-[#f21d26]">
              {index + 1} / {images.length}
            </p>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
