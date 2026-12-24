import React from "react";
import type { LogoItem } from "@/data/flame";

export function LogoWall({
  items,
  columns = "grid-cols-2 sm:grid-cols-3 lg:grid-cols-6",
  showSubtitles = false,
}: {
  items: LogoItem[];
  columns?: string;
  showSubtitles?: boolean;
}) {
  return (
    <div className={`grid gap-px bg-[#111111]/12 border border-[#111111]/12 ${columns}`}>
      {items.map((item) => (
        <div
          key={item.name}
          className={`group flex flex-col items-center justify-between p-5 text-center transition-colors duration-300 md:p-6 ${
            item.theme === "dark"
              ? "bg-[#111111] text-white hover:bg-[#19191c]"
              : "bg-[#fffaf3] text-[#111111] hover:bg-white"
          }`}
        >
          <div className="flex h-20 w-full items-center justify-center md:h-24">
            <img
              src={item.image}
              alt={item.name}
              className="max-h-16 max-w-[85%] object-contain transition-transform duration-300 group-hover:scale-105 md:max-h-20"
            />
          </div>
          <div className="mt-4 w-full border-t pt-3 border-current/10">
            <p className="font-display text-[10px] font-semibold tracking-[0.14em] uppercase opacity-80">
              {item.name}
            </p>
            {showSubtitles && item.subtitle ? (
              <p className="mt-1 font-body text-[11px] leading-snug opacity-55">
                {item.subtitle}
              </p>
            ) : null}
          </div>
        </div>
      ))}
    </div>
  );
}
