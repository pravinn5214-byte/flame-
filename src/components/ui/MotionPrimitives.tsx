"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

export const EASE_CINEMA = [0.22, 1, 0.36, 1] as const;

/** Masked upward editorial line reveal */
export function MaskReveal({
  children,
  delay = 0,
  className = "",
  as = "div",
  immediate = false,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "span" | "h1" | "h2" | "h3" | "p";
  immediate?: boolean;
}) {
  const shouldReduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const visible = immediate || inView;
  const Tag = motion[as];

  return (
    <span ref={ref} className="block overflow-hidden">
      <Tag
        className={className}
        initial={shouldReduce ? { opacity: 1 } : { y: "100%", opacity: 0 }}
        animate={
          shouldReduce || visible
            ? { y: "0%", opacity: 1 }
            : { y: "100%", opacity: 0 }
        }
        transition={{ duration: 0.78, ease: EASE_CINEMA, delay }}
      >
        {children}
      </Tag>
    </span>
  );
}

/** Gentle fade + lift section reveal */
export function Reveal({
  children,
  delay = 0,
  y = 24,
  className = "",
  immediate = false,
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  immediate?: boolean;
}) {
  const shouldReduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const visible = immediate || inView;

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={shouldReduce ? { opacity: 1 } : { opacity: 0, y }}
      animate={
        shouldReduce || visible
          ? { opacity: 1, y: 0 }
          : { opacity: 0, y }
      }
      transition={{ duration: 0.65, ease: EASE_CINEMA, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Animated red hairline rule drawing horizontally */
export function RedRule({
  className = "",
  delay = 0.1,
  color = "bg-[#f21d26]",
  immediate = false,
}: {
  className?: string;
  delay?: number;
  color?: string;
  immediate?: boolean;
}) {
  const shouldReduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const visible = immediate || inView;

  return (
    <motion.div
      ref={ref}
      className={`h-[2px] origin-left ${color} ${className}`}
      initial={shouldReduce ? { scaleX: 1 } : { scaleX: 0 }}
      animate={shouldReduce || visible ? { scaleX: 1 } : { scaleX: 0 }}
      transition={{ duration: 0.85, ease: EASE_CINEMA, delay }}
    />
  );
}

/** Animated numeric counter with tabular numerals */
export function AnimatedCounter({
  value,
  suffix = "",
  duration = 0.95,
}: {
  value: number;
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const shouldReduce = useReducedMotion();
  const [display, setDisplay] = useState(shouldReduce ? value : 0);

  useEffect(() => {
    if (!inView) return;
    if (shouldReduce) {
      setDisplay(value);
      return;
    }

    let frameId = 0;
    const start = performance.now();
    const totalMs = duration * 1000;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / totalMs, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setDisplay(Math.round(eased * value));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, value, duration, shouldReduce]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}

/** Subtle vertical parallax container */
export function ParallaxFrame({
  children,
  offset = 36,
  className = "",
}: {
  children: React.ReactNode;
  offset?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], shouldReduce ? [0, 0] : [-offset, offset]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div style={{ y }} className="h-[115%] w-full -mt-[7.5%]">
        {children}
      </motion.div>
    </div>
  );
}

/** Tiny eyebrow index label with animated red dot/line */
export function Eyebrow({
  children,
  theme = "dark",
  className = "",
}: {
  children: React.ReactNode;
  theme?: "dark" | "light";
  className?: string;
}) {
  return (
    <div
      className={`inline-flex items-center gap-3 font-display text-[11px] font-semibold tracking-[0.26em] uppercase ${theme === "light" ? "text-[#111111]" : "text-white/80"
        } ${className}`}
    >
      <span className="h-[2px] w-7 bg-[#f21d26]" />
      <span>{children}</span>
    </div>
  );
}
