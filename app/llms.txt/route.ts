import { siteUrl } from "@/lib/site"

export const dynamic = "force-static"

const body = `# Aether Panel

> Aether Panel is an open-source (Apache License 2.0) game server management panel. It runs Minecraft, Rust, ARK, FiveM, Palworld, Valheim, Counter-Strike and other game servers, plus Discord bots, websites and databases, each inside its own Docker container, and manages them from one web dashboard.

Aether Panel is a self-hosted alternative to panels such as Pterodactyl and PufferPanel. The backend is written in Go and the frontend in Astro and React. It installs on a Linux server with Docker using a single command, and it has no licence fees or paid add-ons. The project is independent and is not related to PufferPanel.

## Key facts

- Licence: Apache License 2.0, free for personal and commercial use, including hosting businesses.
- Current version: 2.2.0.
- Requirements: a Linux server (Ubuntu, Debian, Rocky Linux, Arch or openSUSE) with Docker.
- Architecture: one panel plus optional secondary nodes; each node runs only the daemon and pulls its own base images.
- Security model: 2FA/TOTP, per-account rate limiting, proof-of-work anti-bot, hardened HTTP headers, Ed25519 panel-to-node trust and least-privilege API keys.
- Interface languages: English (${siteUrl}/) and Spanish (${siteUrl}/es).

## Official links

- [Homepage](${siteUrl}): product overview, features, FAQ and install command.
- [Documentation](https://docs.aetherpanel.es): installation, API reference and troubleshooting.
- [Source code](https://github.com/Aether-Panel/Panel): GitHub repository and issue tracker.
- [Templates](https://templates.aetherpanel.es): one-click server templates for games, apps and databases.
- [Managed services](https://services.aetherpanel.es): hosted Aether Panel instances.
- [Network statistics](https://stats.aetherpanel.es): public panel and server counters.
- [Discord](https://discord.gg/YrTVPRKr37): community support.

## Install

\`\`\`bash
bash -c "$(curl -fsSL https://install.aetherpanel.es/install.sh)"
\`\`\`

## Optional

- [Spanish homepage](${siteUrl}/es): same content, localised for Spanish-speaking users.
- [Sitemap](${siteUrl}/sitemap.xml): canonical URLs and hreflang alternates.
- [robots.txt](${siteUrl}/robots.txt): crawl rules.
`

export function GET() {
  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  })
}
