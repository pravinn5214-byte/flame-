"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { SITE_INFO } from "@/data/flame";

export function FloatingWhatsApp() {
  const href = `https://wa.me/${SITE_INFO.whatsappNumber}?text=${encodeURIComponent(
    "Hi Flame Collectivex, I'd like to discuss a project or event."
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Flame Collectivex on WhatsApp"
      className="group fixed bottom-4 right-4 z-40 inline-flex items-center gap-2.5 border border-white/20 bg-[#111111]/95 px-3.5 py-3 text-white shadow-2xl backdrop-blur-md transition-all duration-300 hover:border-[#f21d26] hover:bg-[#f21d26] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f21d26] md:bottom-7 md:right-7 md:px-4"
    >
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#f21d26] opacity-75 group-hover:bg-white" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-[#f21d26] group-hover:bg-white" />
      </span>
      <MessageCircle className="h-4 w-4 shrink-0" />
      <span className="hidden font-display text-[10px] font-semibold tracking-[0.2em] uppercase sm:inline">
        WhatsApp
      </span>
    </a>
  );
}
