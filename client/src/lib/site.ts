const DEFAULT_SITE_URL = "https://maventech.example";
const DEFAULT_CONTACT_EMAIL = "ceo@maventech.eu";
const DEFAULT_COMPANY_PHONE = "+36 70 783 0161";
const DEFAULT_LINKEDIN_URL = "https://www.linkedin.com/company/maven-tech-eu";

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

const publicContactEmail =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || DEFAULT_CONTACT_EMAIL;
const companyPhone =
  process.env.NEXT_PUBLIC_COMPANY_PHONE?.trim() || DEFAULT_COMPANY_PHONE;
const companyPhoneHref = `tel:${companyPhone.replace(/[^\d+]/g, "")}`;
const linkedinUrl =
  process.env.NEXT_PUBLIC_LINKEDIN_URL?.trim() || DEFAULT_LINKEDIN_URL;

export const SITE_CONFIG = {
  name: "Maven Tech",
  legalName: "MavenTech Computers Kft.",
  fullLegalName: "MavenTech Computers Korlátolt Felelősségű Társaság",
  url: SITE_URL,
  contactEmail: publicContactEmail,
  phone: companyPhone,
  phoneHref: companyPhoneHref,
  socialLinks: {
    linkedin: linkedinUrl,
  },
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
   * Environment-driven corporate legal identifiers. Empty fields are omitted
   * gracefully from both the Privacy Policy and JSON-LD structured data.
   */
  companyIdentifiers: {
    streetAddress: process.env.NEXT_PUBLIC_COMPANY_STREET_ADDRESS?.trim() || "",
    postalCode: process.env.NEXT_PUBLIC_COMPANY_POSTAL_CODE?.trim() || "",
    registrationNumber:
      process.env.NEXT_PUBLIC_COMPANY_REG_NUMBER?.trim() || "",
    taxNumber: process.env.NEXT_PUBLIC_COMPANY_TAX_NUMBER?.trim() || "",
    contactEmail: publicContactEmail,
  },
} as const;
