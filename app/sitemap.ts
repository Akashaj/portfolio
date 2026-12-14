import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/profile";
import { work } from "@/content/work";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/work`, changeFrequency: "monthly", priority: 0.9 },
    ...work.map((w) => ({
      url: `${SITE_URL}/work/${w.slug}`,
      changeFrequency: "yearly" as const,
      priority: 0.8,
    })),
  ];
}
