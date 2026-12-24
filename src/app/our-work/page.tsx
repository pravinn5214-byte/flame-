import type { Metadata } from "next";
import { WorkClient } from "@/components/work/WorkClient";

export const metadata: Metadata = {
  title: "Our Work Archive",
  description:
    "All 13 client case studies and 18 social media creatives executed by Flame Collectivex in Chennai.",
};

export default function OurWorkPage() {
  return <WorkClient />;
}
