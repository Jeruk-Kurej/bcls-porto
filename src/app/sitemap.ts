import type { MetadataRoute } from "next";
import { projectsData } from "@/data/projects";

const siteUrl = "https://bryancarlie.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/`, priority: 1 },
    { url: `${siteUrl}/work`, priority: 0.9 },
    { url: `${siteUrl}/experience`, priority: 0.8 },
  ];

  const projectPages: MetadataRoute.Sitemap = projectsData.map((project) => ({
    url: `${siteUrl}/work/${project.id}`,
    priority: 0.7,
  }));

  return [...staticPages, ...projectPages];
}
