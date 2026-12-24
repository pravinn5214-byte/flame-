import type { MetadataRoute } from "next";
import { PROJECTS } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://flamecollectivex.com";

  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/work",
    "/approach",
    "/faqs",
    "/story",
    "/capabilities",
    "/our-work",
    "/reels",
    "/methodology",
    "/contact",
    "/privacy-policy",
    "/terms",
    "/cancellation-refunds",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const projectRoutes = PROJECTS.map((p) => ({
    url: `${baseUrl}/our-work/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...projectRoutes];
}
