import type { Metadata } from "next";
import { FlameLanding } from "@/components/landing/FlameLanding";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Flame Collectivex's three core divisions: Experiences, AI-powered Media Operations, and Technical & Cinematic Productions.",
};

export default function ServicesPage() {
  return <FlameLanding />;
}
