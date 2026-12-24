"use client";

import React from "react";
import { MotionConfig } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <CustomCursor />
      <Navbar />
      <main className="min-h-screen">{children}</main>
      <FloatingWhatsApp />
      <Footer />
    </MotionConfig>
  );
}
