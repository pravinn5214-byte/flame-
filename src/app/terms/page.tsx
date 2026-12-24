import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Website terms of use and project engagement principles for Flame Collectivex.",
};

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Legal & Trust"
      title="Terms of Use"
      intro="By accessing the Flame Collectivex website, you agree to the standard terms outlined below."
      sections={[
        {
          heading: "Website Content & Portfolio Rights",
          paragraphs: [
            "All Flame Collectivex brand assets, layouts, original copy, and creative showcases presented on this website are the intellectual property of Flame Collectivex or their respective client brands and partners.",
            "You may view and share links to this website for project evaluation and legitimate business inquiries, without reproducing or redistributing visual assets as your own.",
          ],
        },
        {
          heading: "Proposals & Project Scope",
          paragraphs: [
            "Service descriptions on this site outline our capabilities across Experiences, Media Operations, and Productions. Final deliverables, timelines, technical specs, and pricing are always confirmed in a written custom proposal or agreement tailored to your project.",
          ],
        },
        {
          heading: "External Links",
          paragraphs: [
            "Links to third-party platforms such as WhatsApp, Instagram, and Google Maps are provided for convenience and are governed by their respective platform terms.",
          ],
        },
      ]}
    />
  );
}
