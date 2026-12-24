import type { Metadata } from "next";
import { FlameLanding } from "@/components/landing/FlameLanding";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Explore authentic projects executed by Flame Collectivex across Experiences, Media Ops, Branding, College Culturals, and Social Media Campaigns.",
};

export default function WorkPage() {
  return <FlameLanding />;
}
