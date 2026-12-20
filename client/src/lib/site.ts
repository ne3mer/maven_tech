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
  defaultTitle: "Maven Tech — Software Development Partner for Agencies & SMEs",
  defaultDescription:
    "Maven Tech Computers Kft. helps digital agencies and growing businesses deliver reliable web, backend, and API integration software through practical engineering and structured delivery.",
  countryCode: "HU",
  areaServed: "Europe",
} as const;
