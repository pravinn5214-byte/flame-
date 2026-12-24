import type { Metadata } from "next";
import { FlameLanding } from "@/components/landing/FlameLanding";

export const metadata: Metadata = {
  title: "Our Approach",
  description:
    "Smart marketing, creative execution, and real growth within your budget — Flame Collectivex's 5-step execution workflow.",
};

export default function ApproachPage() {
  return <FlameLanding />;
}
