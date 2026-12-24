"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

export function CustomCursor() {
  const shouldReduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pulsePhase, setPulsePhase] = useState<"idle" | "big" | "small">("idle");

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const springX = useSpring(mouseX, { stiffness: 520, damping: 36, mass: 0.4 });
  const springY = useSpring(mouseY, { stiffness: 520, damping: 36, mass: 0.4 });

  // Direct pointer-delta motion values for immediate, responsive 360° flame reaction
  const rawTilt = useMotionValue(0);
  const rawScaleX = useMotionValue(1);
  const rawScaleY = useMotionValue(1);
  const rawTrailX = useMotionValue(0);
  const rawTrailY = useMotionValue(0);

  const flameTilt = useSpring(rawTilt, { stiffness: 220, damping: 16, mass: 0.55 });
  const flameScaleX = useSpring(rawScaleX, { stiffness: 240, damping: 18 });
  const flameScaleY = useSpring(rawScaleY, { stiffness: 240, damping: 18 });
  const emberTrailX = useSpring(rawTrailX, { stiffness: 180, damping: 14 });
  const emberTrailY = useSpring(rawTrailY, { stiffness: 180, damping: 14 });

  const lastPosRef = useRef<{ x: number; y: number } | null>(null);
  const settleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (shouldReduce) return;
    const isFine = window.matchMedia("(pointer: fine)").matches;
    if (!isFine) return;

    setEnabled(true);
    document.body.classList.add("custom-cursor-ready");

    const resetFlame = () => {
      rawTilt.set(0);
      rawScaleX.set(1);
      rawScaleY.set(1);
      rawTrailX.set(0);
      rawTrailY.set(0);
    };

    const onMove = (e: MouseEvent) => {
      const x = e.clientX;
      const y = e.clientY;
      mouseX.set(x);
      mouseY.set(y);
      if (!visible) setVisible(true);

      if (lastPosRef.current) {
        const dx = x - lastPosRef.current.x;
        const dy = y - lastPosRef.current.y;
        const speed = Math.hypot(dx, dy);

        // Clamp delta so even moderate pointer glides produce clear directional lean
        const clampedDx = Math.max(-28, Math.min(28, dx));
        const clampedDy = Math.max(-28, Math.min(28, dy));

        // Lean tip opposite to horizontal movement (-38deg right, +38deg left)
        const tilt = -(clampedDx / 28) * 38;
        // Stretch upward when moving down/fast; flare slightly when moving up
        const stretchY =
          1 + Math.min(speed / 35, 0.35) + (clampedDy / 28) * 0.22;
        const stretchX =
          1 - Math.min(speed / 90, 0.14) - (clampedDy / 28) * 0.1;

        rawTilt.set(tilt);
        rawScaleY.set(Math.max(0.78, Math.min(1.5, stretchY)));
        rawScaleX.set(Math.max(0.8, Math.min(1.22, stretchX)));

        // Subtle trailing offset opposite movement in 2D
        rawTrailX.set(-(clampedDx / 28) * 5);
        rawTrailY.set(-(clampedDy / 28) * 5);

        if (settleTimerRef.current) clearTimeout(settleTimerRef.current);
        settleTimerRef.current = setTimeout(resetFlame, 90);
      }

      lastPosRef.current = { x, y };

      const target = e.target as HTMLElement | null;
      const cursorTarget = target?.closest("[data-cursor]") as HTMLElement | null;
      if (cursorTarget) {
        setLabel(cursorTarget.getAttribute("data-cursor") || "VIEW");
        setHovered(true);
        return;
      }

      const interactive = target?.closest("a, button, input, select, textarea");
      setLabel(null);
      setHovered(Boolean(interactive));
    };

    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => {
      setVisible(false);
      lastPosRef.current = null;
      resetFlame();
    };
    const onEnter = () => setVisible(true);

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);

    return () => {
      document.body.classList.remove("custom-cursor-ready");
      if (settleTimerRef.current) clearTimeout(settleTimerRef.current);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
    };
  }, [
    mouseX,
    mouseY,
    rawScaleX,
    rawScaleY,
    rawTilt,
    rawTrailX,
    rawTrailY,
    shouldReduce,
    visible,
  ]);

  // Periodic organic flame flare (sudden bigger / sudden smaller burst every few seconds)
  useEffect(() => {
    if (!enabled || shouldReduce) return;
    let alive = true;
    const timers: ReturnType<typeof setTimeout>[] = [];

    const scheduleBurst = () => {
      const waitMs = 2800 + Math.random() * 2400;
      const t1 = setTimeout(() => {
        if (!alive) return;
        setPulsePhase("small");

        const t2 = setTimeout(() => {
          if (!alive) return;
          setPulsePhase("big");

          const t3 = setTimeout(() => {
            if (!alive) return;
            setPulsePhase("idle");
            scheduleBurst();
          }, 480);
          timers.push(t3);
        }, 440);
        timers.push(t2);
      }, waitMs);
      timers.push(t1);
    };

    scheduleBurst();
    return () => {
      alive = false;
      timers.forEach(clearTimeout);
    };
  }, [enabled, shouldReduce]);

  if (!enabled || shouldReduce) return null;

  const isOrbMode = Boolean(label) || hovered;
  const orbSize = label ? (pressed ? 70 : 76) : hovered ? (pressed ? 52 : 42) : 36;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: springX, y: springY }}
      animate={{
        opacity: visible ? 1 : 0,
        width: orbSize,
        height: orbSize,
        marginLeft: -orbSize / 2,
        marginTop: -orbSize / 2,
        backgroundColor: label
          ? "rgba(242, 29, 38, 0.96)"
          : hovered
            ? "rgba(242, 29, 38, 0.18)"
            : "rgba(242, 29, 38, 0)",
        borderColor: hovered && !label ? "rgba(242, 29, 38, 0.9)" : "rgba(242, 29, 38, 0)",
      }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="pointer-events-none fixed left-0 top-0 z-[120] hidden items-center justify-center rounded-full border md:flex"
    >
      {label ? (
        <span className="font-display text-[10px] font-bold tracking-[0.2em] text-white uppercase">
          {label}
        </span>
      ) : !isOrbMode ? (
        <motion.div
          style={{
            x: emberTrailX,
            y: emberTrailY,
            rotate: flameTilt,
            scaleX: flameScaleX,
            scaleY: flameScaleY,
            originX: 0.5,
            originY: 0.85,
          }}
          className="relative flex h-full w-full items-center justify-center"
        >
          {/* Periodic sudden flare/dip scale wrapper */}
          <motion.div
            animate={{
              scale: pulsePhase === "big" ? 1.45 : pulsePhase === "small" ? 0.64 : 1,
            }}
            transition={{
              type: "spring",
              stiffness: 380,
              damping: 18,
            }}
            className="relative flex h-full w-full items-center justify-center"
            style={{ originX: 0.5, originY: 0.8 }}
          >
            {/* Ambient ember halo */}
            <motion.span
              animate={{
                scale:
                  pulsePhase === "big"
                    ? 1.85
                    : pulsePhase === "small"
                      ? 0.72
                      : [0.92, 1.18, 0.96, 1.14, 0.92],
                opacity:
                  pulsePhase === "big"
                    ? 0.9
                    : pulsePhase === "small"
                      ? 0.28
                      : [0.35, 0.62, 0.4, 0.56, 0.35],
              }}
              transition={
                pulsePhase === "idle"
                  ? { duration: 1.6, repeat: Infinity, ease: "easeInOut" }
                  : { duration: 0.22, ease: "easeOut" }
              }
              className="absolute h-6 w-6 rounded-full bg-[#f21d26] blur-[7px]"
            />

            {/* Organic multi-layered Fire Flame SVG */}
            <motion.svg
              viewBox="0 0 64 64"
              fill="none"
              className="relative h-8 w-8 drop-shadow-[0_0_8px_rgba(242,29,38,0.9)]"
              animate={{
                rotate: [-3, 3.5, -2, 2.5, -3],
                scaleY: [1, 1.09, 0.95, 1.06, 1],
                scaleX: [1, 0.95, 1.04, 0.97, 1],
              }}
              transition={{
                duration: 1.15,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <defs>
                <linearGradient
                  id="flameOuterGrad"
                  x1="32"
                  y1="6"
                  x2="32"
                  y2="58"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#FF5238" />
                  <stop offset="45%" stopColor="#F21D26" />
                  <stop offset="100%" stopColor="#B80D16" />
                </linearGradient>
                <linearGradient
                  id="flameInnerGrad"
                  x1="32"
                  y1="22"
                  x2="32"
                  y2="56"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#FFAE42" />
                  <stop offset="100%" stopColor="#FF521B" />
                </linearGradient>
              </defs>

              {/* Outer organic fire silhouette with curling side lick */}
              <path
                d="M34.2 5.5C35.8 14.2 44.8 20.6 47.2 31.2C47.7 33.4 47.6 35.8 46.9 38C48.4 36.2 49.5 33.7 49.8 30.8C53.6 35.4 54.6 42.6 51.4 48.6C47.6 55.7 39.8 59 31.8 59C21.2 59 13 51.2 13 40.4C13 31.6 18.8 24.4 24.4 18.2C27.9 14.3 31.8 10.2 34.2 5.5Z"
                fill="url(#flameOuterGrad)"
              />

              {/* Middle dancing orange flame tongue */}
              <motion.path
                d="M33.2 22.8C36.6 29.5 42.8 34.2 42.8 42.4C42.8 49.2 37.8 54.6 31.8 54.6C25.8 54.6 21.4 49.6 21.4 43.2C21.4 36.8 26.8 32.4 30.4 27.2C31.5 25.6 32.5 24.2 33.2 22.8Z"
                fill="url(#flameInnerGrad)"
                animate={{
                  scaleY: [1, 1.08, 0.94, 1.05, 1],
                  skewX: [-2, 3, -1.5, 2, -2],
                }}
                transition={{
                  duration: 0.85,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                style={{ transformOrigin: "32px 52px" }}
              />

              {/* Bright warm ember core */}
              <motion.path
                d="M32 37.5C34.8 41.2 36.6 44.2 36.6 47.4C36.6 50.6 34.4 53 31.8 53C29.2 53 27.2 50.7 27.2 47.6C27.2 44.4 29.4 41.2 32 37.5Z"
                fill="#FFE49E"
                animate={{
                  opacity: [0.78, 1, 0.82, 0.96, 0.78],
                  scale: [0.95, 1.07, 0.97, 1.04, 0.95],
                }}
                transition={{
                  duration: 0.7,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                style={{ transformOrigin: "32px 48px" }}
              />
            </motion.svg>
          </motion.div>
        </motion.div>
      ) : null}
    </motion.div>
  );
}
