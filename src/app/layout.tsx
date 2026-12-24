import type { Metadata } from "next";
import "./globals.css";
import { SiteShell } from "@/components/layout/SiteShell";
import { OrganizationJsonLd } from "@/components/seo/StructuredData";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://flamecollectivex.com"),
  title: {
    default: "Flame Collectivex | Events, Digital Marketing and Production in Chennai",
    template: "%s | Flame Collectivex",
  },
  description:
    "Chennai creative company for corporate and college events, social media marketing, ad films and event production.",
  keywords: [
    "Flame Collectivex",
    "Chennai creative agency",
    "event production Chennai",
    "experiential marketing India",
    "AI marketing agency Chennai",
    "media operations",
    "ad film production Chennai",
    "college culturals Chennai",
    "brand activations Chennai",
  ],
  openGraph: {
    title: "Flame Collectivex | Events, Digital Marketing and Production in Chennai",
    description:
      "Chennai creative company for corporate and college events, social media marketing, ad films and event production.",
    type: "website",
    locale: "en_IN",
    siteName: "FLAME COLLECTIVEX",
    images: [
      {
        url: "/images/editorial/hero-stage-bg.jpg",
        width: 1280,
        height: 720,
        alt: "Flame Collectivex — Experience · Media Ops · Productions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Flame Collectivex | Events, Digital Marketing and Production in Chennai",
    description:
      "Chennai creative company for corporate and college events, social media marketing, ad films and event production.",
    images: ["/images/editorial/hero-stage-bg.jpg"],
  },
  icons: {
    icon: "/images/brand/flame-icon-dark.png",
    apple: "/images/brand/flame-icon-dark.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Manrope:wght@400;500;600;700&family=Sora:wght@400;500;600;700;800&family=Space+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#09090a] text-white antialiased">
        <OrganizationJsonLd />
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
