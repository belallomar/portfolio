import type { MetadataRoute } from "next";
import { projects } from "@/lib/projects";
import { siteUrl } from "@/lib/seo";

const paths = [
  { path: "", priority: 1, changeFrequency: "monthly" as const },
  { path: "/work", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/about", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/leadership", priority: 0.7, changeFrequency: "yearly" as const },
  { path: "/gallery", priority: 0.6, changeFrequency: "yearly" as const },
  { path: "/contact", priority: 0.6, changeFrequency: "yearly" as const },
  { path: "/resume", priority: 0.5, changeFrequency: "yearly" as const },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries = ["en", "ar"].flatMap((locale) =>
    paths.map((item) => ({
      url: `${siteUrl}/${locale}${item.path}`,
      lastModified: new Date(),
      changeFrequency: item.changeFrequency,
      priority: item.priority,
      alternates: {
        languages: {
          en: `${siteUrl}/en${item.path}`,
          ar: `${siteUrl}/ar${item.path}`,
        },
      },
    })),
  );

  const projectEntries = ["en", "ar"].flatMap((locale) =>
    projects.map((project) => ({
      url: `${siteUrl}/${locale}/work/${project.slug}`,
      lastModified: new Date(),
      changeFrequency: "yearly" as const,
      priority: 0.8,
      alternates: {
        languages: {
          en: `${siteUrl}/en/work/${project.slug}`,
          ar: `${siteUrl}/ar/work/${project.slug}`,
        },
      },
    })),
  );

  return [...staticEntries, ...projectEntries];
}
