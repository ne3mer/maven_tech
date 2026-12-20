const DEFAULT_SITE_URL = "https://maventech.example";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || DEFAULT_SITE_URL
).replace(/\/+$/, "");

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
