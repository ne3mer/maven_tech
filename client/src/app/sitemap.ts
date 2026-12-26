import type { MetadataRoute } from "next";
import { PUBLISHED_INSIGHTS } from "@/data/insights";
import { SERVICE_LANDING_PAGES } from "@/data/servicePages";
import { SITE_URL } from "@/lib/site";

const LAST_MODIFIED = new Date("2026-12-26");

const PUBLIC_ROUTES: ReadonlyArray<{
  path: string;
  lastModified?: Date;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}> = [
  { path: "", changeFrequency: "weekly", priority: 1.0 },
  { path: "/services", changeFrequency: "monthly", priority: 0.9 },
  ...SERVICE_LANDING_PAGES.map((service) => ({
    path: service.path,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  })),
  { path: "/process", changeFrequency: "monthly", priority: 0.8 },
  { path: "/work", changeFrequency: "monthly", priority: 0.8 },
  { path: "/about", changeFrequency: "monthly", priority: 0.7 },
  { path: "/insights", changeFrequency: "weekly", priority: 0.7 },
  ...PUBLISHED_INSIGHTS.map((article) => ({
    path: article.path,
    lastModified: new Date(article.publishedAt),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  })),
  { path: "/contact", changeFrequency: "monthly", priority: 0.9 },
  { path: "/privacy", changeFrequency: "yearly", priority: 0.3 },
  { path: "/terms", changeFrequency: "yearly", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PUBLIC_ROUTES.map((route) => ({
    url: `${SITE_URL}${route.path || "/"}`,
    lastModified: route.lastModified ?? LAST_MODIFIED,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
