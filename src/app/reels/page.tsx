import type { Metadata } from "next";
import { ReelsArchiveClient } from "@/components/work/ReelsArchiveClient";

export const metadata: Metadata = {
  title: "Event Reels & Aftermovies",
  description:
    "Watch all live event aftermovies, cultural IP highlights, and campus farewell reels produced by Flame Collectivex in Chennai.",
};

export default function ReelsPage() {
  return <ReelsArchiveClient />;
}
