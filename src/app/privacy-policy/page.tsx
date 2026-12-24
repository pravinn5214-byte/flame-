import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Flame Collectivex handles contact enquiry details and personal information.",
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      eyebrow="Legal & Trust"
      title="Privacy Policy"
      intro="Flame Collectivex respects your privacy. This policy explains how contact enquiry details submitted on our website are handled."
      sections={[
        {
          heading: "Information You Provide",
          paragraphs: [
            "When you submit a project enquiry on our Contact page, you voluntarily provide details such as your full name, company or brand name, email address, phone number, service selection, optional event date, budget range, and project description.",
          ],
        },
        {
          heading: "How Information Is Used",
          paragraphs: [
            "Your enquiry details are used strictly to respond to your project request, prepare custom proposals, coordinate site visits or meetings, and communicate regarding services you requested.",
            "Our contact form formats your brief so you can send it directly via WhatsApp or your email client to our official team.",
          ],
        },
        {
          heading: "Data Sharing & Retention",
          paragraphs: [
            "We do not sell, rent, or trade your personal contact details to third parties. Information is shared internally only as needed to plan and execute your requested project.",
          ],
        },
        {
          heading: "Your Choices & Updates",
          paragraphs: [
            "You may request access to, correction of, or deletion of your enquiry details at any time by writing to flamecollectivex@gmail.com.",
          ],
        },
      ]}
    />
  );
}
