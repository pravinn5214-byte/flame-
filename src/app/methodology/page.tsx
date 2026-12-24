import type { Metadata } from "next";
import { ApproachClient } from "@/components/approach/ApproachClient";

export const metadata: Metadata = {
  title: "Execution Methodology",
  description:
    "Flame Collectivex's budget-first strategy, 5-step execution workflow, and modular Media Ops execution structures.",
};

export default function MethodologyPage() {
  return <ApproachClient />;
}
