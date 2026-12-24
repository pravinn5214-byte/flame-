"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface WireframeWavesProps {
  variant?: "dark" | "light" | "red";
  className?: string;
  position?: "bottom-left" | "top-right" | "full";
}

/**
 * Flowing hairline parametric curves echoing the signature motif
 * from the official Flame Collectivex portfolio deck.
 */
export function WireframeWaves({
  variant = "dark",
  className = "",
  position = "bottom-left",
}: WireframeWavesProps) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    setIsMobile(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const lineColor =
    variant === "red"
      ? "rgba(242, 29, 38, 0.34)"
      : variant === "light"
        ? "rgba(17, 17, 17, 0.12)"
        : "rgba(255, 255, 255, 0.11)";

  const accentColor =
    variant === "light"
      ? "rgba(242, 29, 38, 0.38)"
      : "rgba(242, 29, 38, 0.52)";

  const posClass =
    position === "top-right"
      ? "right-0 top-0 -scale-y-100"
      : position === "full"
        ? "inset-0 h-full w-full"
        : "bottom-0 left-0";

  const curves = Array.from({ length: 14 }, (_, i) => {
    const offset = i * 14;
    const d = `M -80 ${480 - offset * 0.6} C 220 ${460 - offset * 1.4}, 380 ${120 + offset * 0.7}, 760 ${240 - offset * 0.9} S 1220 ${440 - offset * 0.8}, 1560 ${-40 + offset * 0.5}`;
    return { i, d, isAccent: i === 6 || i === 10 };
  });

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute overflow-hidden select-none ${posClass} ${className}`}
    >
      <svg
        viewBox="0 0 1440 520"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
      >
        {curves.map(({ i, d, isAccent }) =>
          isMobile ? (
            <path
              key={i}
              d={d}
              stroke={isAccent ? accentColor : lineColor}
              strokeWidth={isAccent ? 1.1 : 0.7}
            />
          ) : (
            <motion.path
              key={i}
              d={d}
              stroke={isAccent ? accentColor : lineColor}
              strokeWidth={isAccent ? 1.1 : 0.7}
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                pathLength: { duration: 1.8 + i * 0.06, ease: [0.22, 1, 0.36, 1], delay: i * 0.03 },
                opacity: { duration: 0.9, delay: i * 0.02 },
              }}
            />
          )
        )}
      </svg>
    </div>
  );
}
