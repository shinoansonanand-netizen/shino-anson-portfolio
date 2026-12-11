import type { MetadataRoute } from "next";
import { primaryNavigation } from "@/data/navigation";
import { projectsData } from "@/data/projects";
import { getSiteOrigin } from "@/lib/metadata";

const ROUTE_PRIORITIES: Record<string, number> = {
  "/": 1.0,
  "/projects": 0.9,
  "/about": 0.85,
  "/experience": 0.85,
  "/skills": 0.8,
  "/achievements": 0.8,
  "/contact": 0.8,
};

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = getSiteOrigin();

  const staticRoutes: MetadataRoute.Sitemap = primaryNavigation.map((item) => ({
    url: item.href === "/" ? origin : `${origin}${item.href}`,
    changeFrequency: "monthly",
    priority: ROUTE_PRIORITIES[item.href] ?? 0.7,
  }));

  const projectRoutes: MetadataRoute.Sitemap = projectsData.map((project) => ({
    url: `${origin}/projects/${project.slug}`,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  return [...staticRoutes, ...projectRoutes];
}
