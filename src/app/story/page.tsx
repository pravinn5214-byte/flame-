import type { Metadata } from "next";
import { AboutClient } from "@/components/about/AboutClient";

export const metadata: Metadata = {
  title: "Our Story & Ecosystem",
  description:
    "Inside Flame Collectivex: vision, Problem vs. Solution, 2022–2027 roadmap, star properties, brand partners, campuses, and live event moments.",
};

export default function StoryPage() {
  return <AboutClient />;
}
