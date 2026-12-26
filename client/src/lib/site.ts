const DEFAULT_SITE_URL = "https://maventech.example";

function resolveSiteUrl(): string {
  const explicitUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicitUrl) {
    return explicitUrl.replace(/\/+$/, "");
  }

  const vercelUrl = (
    process.env.NEXT_PUBLIC_VERCEL_URL ?? process.env.VERCEL_URL
  )?.trim();
  if (vercelUrl) {
    const normalized = vercelUrl.startsWith("http")
      ? vercelUrl
      : `https://${vercelUrl}`;
    return normalized.replace(/\/+$/, "");
  }

  return DEFAULT_SITE_URL;
}

export const SITE_URL = resolveSiteUrl();

export const SITE_CONFIG = {
  name: "Maven Tech",
  legalName: "Maven Tech Computers Kft.",
  url: SITE_URL,
  defaultTitle:
    "Maven Tech — Software Development Partner for European Agencies & B2B Teams",
  titleTemplate: "%s | Maven Tech",
  defaultDescription:
    "Budapest-based software engineering partner for European digital agencies and B2B teams. Reliable Next.js web applications, Node.js backends, API integrations, white-label agency delivery, and legacy modernization.",
  locality: "Budapest",
  countryCode: "HU",
  areaServed: ["HU", "EU"] as const,
  timezone: "CET / CEST",
  /**
   * Optional pre-launch placeholders — populate via environment variables
   * before public production launch so structured data stays 100% factual.
   */
  placeholders: {
    streetAddress: process.env.NEXT_PUBLIC_COMPANY_STREET_ADDRESS?.trim() || "",
    postalCode: process.env.NEXT_PUBLIC_COMPANY_POSTAL_CODE?.trim() || "",
    registrationNumber: process.env.NEXT_PUBLIC_COMPANY_REG_NUMBER?.trim() || "",
    contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "",
  },
} as const;
