import { MetadataRoute } from "next";
import { PROJECTS } from "@/data/projects";
import { DOORS_DATA } from "@/data/doors-data";
import { SITE_URL } from "@/data/profile";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes = [
    "",
    "/work",
    "/projects",
    "/hackathons",
    "/certificates",
    "/skills",
    "/my-story",
    "/contact",
    "/privacy",
  ].map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const projectRoutes = PROJECTS.map((project) => ({
    url: `${SITE_URL}/projects/${project.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const domainRoutes = DOORS_DATA.map((door) => ({
    url: `${SITE_URL}${door.href}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  return [...staticRoutes, ...projectRoutes, ...domainRoutes];
}
