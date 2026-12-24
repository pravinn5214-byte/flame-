import type { Metadata } from "next";
import { FlameLanding } from "@/components/landing/FlameLanding";

export const metadata: Metadata = {
  title: "FAQs",
  description:
    "Answers to common questions about Flame Collectivex event execution, stage production, AI digital marketing, and custom project quoting in Chennai.",
};

export default function FaqsPage() {
  return <FlameLanding />;
}
