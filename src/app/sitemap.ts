import type { MetadataRoute } from "next";
import { siteConfig } from "@/content/site-config";
import { projects } from "@/content/projects";
import { notes } from "@/content/notes";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  const now = new Date();

  // [path, priority, changeFrequency]
  const pages: [string, number, MetadataRoute.Sitemap[number]["changeFrequency"]][] = [
    ["", 1, "weekly"],
    ["/services", 0.9, "monthly"],
    ["/templates", 0.9, "weekly"],
    ["/projects", 0.8, "monthly"],
    ["/about", 0.8, "monthly"],
    ["/experience", 0.7, "monthly"],
    ["/certifications", 0.6, "monthly"],
    ["/notes", 0.7, "weekly"],
    ["/contact", 0.7, "yearly"],
  ];

  const staticPages = pages.map(([path, priority, changeFrequency]) => ({
    url: `${base}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  }));
  const projectPages = projects.map((p) => ({
    url: `${base}/projects/${p.slug}`,
    lastModified: now,
    priority: 0.7,
  }));
  const notePages = notes.map((n) => ({
    url: `${base}/notes/${n.slug}`,
    lastModified: n.date,
    priority: 0.6,
  }));

  return [...staticPages, ...projectPages, ...notePages];
}