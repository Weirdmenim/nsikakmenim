import type { MetadataRoute } from "next";
import { fullCaseStudyProjects } from "@/data/projects";
import { site } from "@/lib/site";

const lastModified = new Date("2026-06-11T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    { route: "", priority: 1 },
    { route: "/work", priority: 0.9 },
    { route: "/about", priority: 0.8 },
  ].map(({ route, priority }) => ({
    url: `${site.url}${route}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority,
  }));

  const caseStudyRoutes = fullCaseStudyProjects.map((project) => ({
    url: `${site.url}/work/${project.slug}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  return [...staticRoutes, ...caseStudyRoutes];
}
