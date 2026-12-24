import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Cancellation & Refunds",
  description:
    "Project cancellation, rescheduling, and refund guidelines for Flame Collectivex engagements.",
};

export default function CancellationRefundsPage() {
  return (
    <LegalPage
      eyebrow="Legal & Trust"
      title="Cancellation & Refunds"
      intro="Because Flame Collectivex coordinates custom creative production, venues, equipment, and talent per project, cancellation and refund terms depend on project stage and third-party commitments."
      sections={[
        {
          heading: "Proposal-Governed Terms",
          paragraphs: [
            "Exact advance schedules, milestone payments, cancellation windows, and refund eligibility are specified in writing within your confirmed project proposal before work or bookings begin.",
          ],
        },
        {
          heading: "Third-Party Venue & Vendor Commitments",
          paragraphs: [
            "Costs already committed to external venues, artists, sound and lighting rigs, location permits, or paid media ad spend are subject to the respective vendor or platform policies at the time of cancellation or rescheduling.",
          ],
        },
        {
          heading: "Rescheduling & Support",
          paragraphs: [
            "Whenever possible, we work closely with clients to reschedule event dates or adjust campaign timelines cleanly. Reach out directly at +91 72997 55666 or flamecollectivex@gmail.com to discuss any schedule changes.",
          ],
        },
      ]}
    />
  );
}
