"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import type { EventReel } from "@/data/projects";
import { EASE_CINEMA } from "@/components/ui/MotionPrimitives";

export function VideoModal({
  reel,
  onClose,
}: {
  reel: EventReel | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!reel) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [reel, onClose]);

  return (
    <AnimatePresence>
      {reel ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={reel.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[115] flex items-center justify-center bg-black/92 p-4 backdrop-blur-md md:p-8"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.3, ease: EASE_CINEMA }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex w-full max-w-3xl flex-col border border-white/15 bg-[#0e0e10]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close video player"
              className="absolute right-3 top-3 z-20 inline-flex h-10 w-10 items-center justify-center border border-white/20 bg-black/80 text-white transition-colors hover:border-[#f21d26] hover:bg-[#f21d26]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex max-h-[75vh] w-full items-center justify-center bg-black">
              <video
                src={reel.video}
                poster={reel.poster}
                controls
                autoPlay
                playsInline
                className="max-h-[74vh] w-full object-contain"
              />
            </div>

            <div className="border-t border-white/10 px-6 py-4">
              <p className="font-display text-[10px] font-semibold tracking-[0.22em] text-[#f21d26] uppercase">
                {reel.client} · {reel.year}
              </p>
              <h3 className="mt-1 font-display text-xl font-bold text-white uppercase">
                {reel.title}
              </h3>
              <p className="mt-1 font-body text-xs text-white/65">{reel.description}</p>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
