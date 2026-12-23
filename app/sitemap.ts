import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { solutions } from "@/lib/content";
import { locations } from "@/lib/locations";
import { insights } from "@/lib/insights";
import { getProjects } from "@/lib/projects";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = site.url;
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { path: "/", priority: 1.0, freq: "weekly" as const },
    { path: "/solutions", priority: 0.9, freq: "weekly" as const },
    { path: "/industries", priority: 0.85, freq: "monthly" as const },
    { path: "/our-system", priority: 0.85, freq: "monthly" as const },
    { path: "/locations", priority: 0.9, freq: "weekly" as const },
    { path: "/insights", priority: 0.9, freq: "weekly" as const },
    { path: "/work", priority: 0.8, freq: "weekly" as const },
    { path: "/about", priority: 0.85, freq: "monthly" as const },
    { path: "/contact", priority: 0.85, freq: "monthly" as const },
    { path: "/privacy", priority: 0.3, freq: "yearly" as const },
    { path: "/terms", priority: 0.3, freq: "yearly" as const },
  ].map((r) => ({
    url: `${base}${r.path}`,
    lastModified: now,
    changeFrequency: r.freq,
    priority: r.priority,
  }));

  const solutionRoutes: MetadataRoute.Sitemap = solutions.map((s) => ({
    url: `${base}/solutions/${s.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const locationRoutes: MetadataRoute.Sitemap = locations.map((l) => ({
    url: `${base}/locations/${l.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: ["kottakkal", "calicut", "kerala", "uae", "gcc", "usa"].includes(l.slug) ? 0.9 : 0.8,
  }));

  const insightRoutes: MetadataRoute.Sitemap = insights.map((a) => ({
    url: `${base}/insights/${a.slug}`,
    lastModified: new Date(a.publishedAt),
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const projects = await getProjects();
  const projectRoutes: MetadataRoute.Sitemap = projects.map((p) => ({
    url: `${base}/work/${p.slug}`,
    lastModified: new Date(p.created_at),
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [...staticRoutes, ...solutionRoutes, ...locationRoutes, ...insightRoutes, ...projectRoutes];
}
