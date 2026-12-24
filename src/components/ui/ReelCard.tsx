"use client";

import React, { useRef, useState } from "react";
import { Play, Volume2, VolumeX } from "lucide-react";
import type { EventReel } from "@/data/projects";

export function ReelCard({
  reel,
  onPlay,
  theme = "dark",
}: {
  reel: EventReel;
  onPlay: (reel: EventReel) => void;
  theme?: "dark" | "light";
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const previewTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [hovered, setHovered] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  const handleEnter = () => {
    setHovered(true);
    const vid = videoRef.current;
    if (vid) {
      if (vid.currentTime < 0.8) {
        vid.currentTime = 0.8;
      }
      vid.play().catch(() => {});
      previewTimerRef.current = setTimeout(() => {
        vid.pause();
      }, 6000);
    }
  };

  const handleLeave = () => {
    setHovered(false);
    setIsPlaying(false);
    if (previewTimerRef.current) clearTimeout(previewTimerRef.current);
    const vid = videoRef.current;
    if (vid) {
      vid.pause();
      vid.currentTime = 0.8;
    }
  };

  const isLight = theme === "light";

  return (
    <article
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onClick={() => onPlay(reel)}
      data-cursor="OPEN"
      className={`group flex cursor-pointer flex-col border transition-colors duration-300 ${
        isLight
          ? "border-[#111111]/12 bg-[#fffaf3] hover:border-[#f21d26]"
          : "border-white/12 bg-[#09090a] hover:border-[#f21d26]"
      }`}
    >
      <div className="relative aspect-[9/12] w-full overflow-hidden bg-black sm:aspect-[9/14]">
        <video
          ref={videoRef}
          src={reel.video}
          poster={reel.poster}
          muted={muted}
          playsInline
          preload="metadata"
          onPlaying={() => setIsPlaying(true)}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {reel.poster ? (
          <img
            src={reel.poster}
            alt={reel.title}
            className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-all duration-700 group-hover:scale-105 ${
              hovered && isPlaying ? "opacity-0" : "opacity-100"
            }`}
          />
        ) : null}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25" />

        {/* Category Badge */}
        <div className="absolute left-3 top-3 flex items-center gap-2 bg-[#09090a]/85 px-2.5 py-1 backdrop-blur-sm">
          <span className="h-1.5 w-1.5 bg-[#f21d26]" />
          <span className="font-display text-[9px] font-semibold tracking-[0.2em] text-white uppercase">
            {reel.category}
          </span>
        </div>

        {/* Play / Sound Control */}
        {hovered ? (
          <button
            type="button"
            aria-label={muted ? "Unmute preview" : "Mute preview"}
            onClick={(e) => {
              e.stopPropagation();
              setMuted((m) => !m);
            }}
            className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center border border-white/25 bg-black/75 text-white backdrop-blur-sm hover:border-[#f21d26] hover:bg-[#f21d26]"
          >
            {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>
        ) : (
          <div className="pointer-events-none absolute right-3 top-3 flex h-9 w-9 items-center justify-center bg-[#f21d26] text-white">
            <Play className="ml-0.5 h-4 w-4 fill-white" />
          </div>
        )}

        <div className="absolute inset-x-4 bottom-4">
          <p className="font-display text-[10px] font-semibold tracking-[0.18em] text-[#f21d26] uppercase">
            {reel.client} · {reel.year}
          </p>
          <h3 className="mt-1 font-display text-base font-bold leading-snug text-white uppercase">
            {reel.title}
          </h3>
        </div>
      </div>

      <div className="flex items-center justify-between px-4 py-3.5">
        <p
          className={`line-clamp-1 font-body text-xs ${
            isLight ? "text-[#111111]/65" : "text-white/60"
          }`}
        >
          {reel.description}
        </p>
        <span className="ml-3 shrink-0 font-display text-[10px] font-semibold tracking-[0.18em] text-[#f21d26] uppercase">
          Play
        </span>
      </div>
    </article>
  );
}
