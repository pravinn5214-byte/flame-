import type { Metadata } from "next";
import { ServicesClient } from "@/components/services/ServicesClient";

export const metadata: Metadata = {
  title: "All Capabilities",
  description:
    "Full service scope across Experiences, Media Operations (including Execution Structures), and Technical & Cinematic Productions.",
};

export default function CapabilitiesPage() {
  return <ServicesClient />;
}
