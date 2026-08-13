import type { MetadataRoute } from "next";
import { allCountryBranches } from "@/content/organization";
import { programs } from "@/content/programs";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes = [
    "",
    "/about",
    "/programs",
    "/our-network",
    "/get-help",
    "/get-involved",
    "/partners",
    "/donate",
    "/strategic-plan",
    "/contact",
  ];

  return [
    ...staticRoutes.map((path) => ({
      url: `${site.url}${path}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.8,
    })),
    ...programs.map((p) => ({
      url: `${site.url}/programs/${p.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...allCountryBranches.map((c) => ({
      url: `${site.url}/our-network/${c.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
