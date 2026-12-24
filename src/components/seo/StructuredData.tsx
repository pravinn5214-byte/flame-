import React from "react";
import { FAQS, SITE_INFO } from "@/data/flame";

export function OrganizationJsonLd() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://flamecollectivex.com";

  const schema = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "ProfessionalService"],
    name: SITE_INFO.name,
    url: siteUrl,
    logo: `${siteUrl}/images/brand/flame-logo-dark.png`,
    image: `${siteUrl}/images/editorial/hero-stage-bg.jpg`,
    description:
      "Chennai-based creative execution company operating across live Experiences, AI-powered Media Operations, and Technical & Cinematic Productions.",
    telephone: SITE_INFO.phone,
    email: SITE_INFO.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "2, VOC Street, Teynampet",
      addressLocality: "Chennai",
      addressRegion: "Tamil Nadu",
      postalCode: "600018",
      addressCountry: "IN",
    },
    areaServed: [
      {
        "@type": "City",
        name: "Chennai",
      },
      {
        "@type": "State",
        name: "Tamil Nadu",
      },
    ],
    sameAs: [SITE_INFO.instagramUrl],
    knowsAbout: [
      "Corporate Event Management",
      "Experiential Marketing",
      "Brand Activations",
      "College Cultural Events",
      "AI-Powered Digital Marketing",
      "Social Media Marketing",
      "Stage Sound and Lighting Production",
      "Ad Film and Commercial Production",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function FaqPageJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
