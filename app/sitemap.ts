import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

const contentLastModified = new Date("2026-08-22T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      lastModified: contentLastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
