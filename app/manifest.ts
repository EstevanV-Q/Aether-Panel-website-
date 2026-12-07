import type { MetadataRoute } from "next"
import { siteName, siteUrl } from "@/lib/site"

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: `${siteName} — Open Source Game Server Panel`,
    short_name: siteName,
    description:
      "Open-source panel for game servers and containerised services: Minecraft, Rust, Discord bots, websites and databases.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#0B0C0F",
    theme_color: "#0B0C0F",
    lang: "en",
    dir: "ltr",
    categories: ["developer", "utilities", "productivity"],
    icons: [
      {
        src: "/brand-emblem.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/brand-emblem.png",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
        purpose: "any",
      },
    ],
    related_applications: [
      {
        platform: "webapp",
        url: `${siteUrl}/manifest.webmanifest`,
      },
    ],
  }
}
