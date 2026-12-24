"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { EASE_CINEMA } from "@/components/ui/MotionPrimitives";

export default function Template({ children }: { children: React.ReactNode }) {
  const shouldReduce = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduce ? { opacity: 1 } : { opacity: 0.01, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.42, ease: EASE_CINEMA }}
    >
      {children}
    </motion.div>
  );
}
