/**
 * Single source of truth for the public site. Import from here instead of
 * repeating the domain in each metadata/route file.
 */
export const siteUrl = "https://aetherpanel.es"

export const siteName = "Aether Panel"

/** Bump this date when the landing copy or assets change. */
export const siteUpdatedAt = new Date("2026-12-06T00:00:00.000Z")

export const softwareVersion = "2.2.0"
export const licenseName = "Apache License 2.0"
export const licenseUrl = "https://www.apache.org/licenses/LICENSE-2.0"

export const githubUrl = "https://github.com/Aether-Panel/Panel"
export const githubIssuesUrl = `${githubUrl}/issues`
export const discordUrl = "https://discord.gg/YrTVPRKr37"
export const docsUrl = "https://docs.aetherpanel.es"
export const servicesUrl = "https://services.aetherpanel.es"
export const templatesUrl = "https://templates.aetherpanel.es"
export const statsUrl = "https://stats.aetherpanel.es"
export const installUrl = "https://install.aetherpanel.es"

export const localePath = {
  en: "/",
  es: "/es",
} as const

export function absoluteUrl(path: string) {
  return new URL(path, siteUrl).toString()
}
