import type { MetadataRoute } from "next";
import { getJournal, getProjects } from "@/lib/data";
import { publicEnv } from "@/lib/env";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = publicEnv.siteUrl();
  const [projects, journal] = await Promise.all([getProjects(), getJournal()]);
  const pages = ["", "/projects", "/studio", "/approach", "/journal", "/contact"].map((path) => ({
    url: base + path,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.8,
  }));
  return [
    ...pages,
    ...projects.map((p) => ({ url: `${base}/projects/${p.slug}`, changeFrequency: "yearly" as const, priority: 0.7 })),
    ...journal.map((e) => ({ url: `${base}/journal/${e.slug}`, lastModified: new Date(e.date), changeFrequency: "yearly" as const, priority: 0.5 })),
  ];
}
