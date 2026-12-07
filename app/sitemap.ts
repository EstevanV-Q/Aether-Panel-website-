import type { MetadataRoute } from "next"
import { siteUpdatedAt, siteUrl } from "@/lib/site"

const languages = {
  en: siteUrl,
  es: `${siteUrl}/es`,
  "x-default": siteUrl,
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      lastModified: siteUpdatedAt,
      changeFrequency: "monthly",
      priority: 1,
      alternates: { languages },
      images: [
        `${siteUrl}/dashboard-screenshot.webp`,
        `${siteUrl}/ocean-poster.webp`,
      ],
    },
    {
      url: `${siteUrl}/es`,
      lastModified: siteUpdatedAt,
      changeFrequency: "monthly",
      priority: 0.9,
      alternates: { languages },
      images: [
        `${siteUrl}/dashboard-screenshot.webp`,
        `${siteUrl}/ocean-poster.webp`,
      ],
    },
  ]
}
