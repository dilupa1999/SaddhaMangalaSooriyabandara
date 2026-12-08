import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://saddhamangala.lk";
  return [
    {
      url: baseUrl,
      lastModified: new Date("2026-12-08"),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
