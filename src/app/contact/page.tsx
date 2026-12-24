import type { Metadata } from "next";
import { ContactClient } from "@/components/contact/ContactClient";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Reach Flame Collectivex in Teynampet, Chennai for events, experiential marketing, AI-powered media operations, and cinematic productions.",
};

export default function ContactPage() {
  return <ContactClient />;
}
