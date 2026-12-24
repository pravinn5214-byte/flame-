import type { Metadata } from "next";
import { FlameLanding } from "@/components/landing/FlameLanding";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Flame Collectivex is a Chennai-based creative execution company bringing Experiences, Media Ops, and Productions together under one ecosystem.",
};

export default function AboutPage() {
  return <FlameLanding />;
}
