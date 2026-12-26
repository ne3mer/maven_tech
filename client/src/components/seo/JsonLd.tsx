import { SITE_CONFIG, SITE_URL } from "@/lib/site";

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

/**
 * Site-wide Organization / LocalBusiness structured data for MavenTech Computers Kft.
 * Optional street address, registration number, tax ID, and email are populated only when
 * configured via NEXT_PUBLIC_* env vars so unverified placeholder values are never emitted.
 */
export function OrganizationJsonLd() {
  const {
    streetAddress,
    postalCode,
    registrationNumber,
    taxNumber,
    contactEmail,
  } = SITE_CONFIG.companyIdentifiers;

  const address: Record<string, string> = {
    "@type": "PostalAddress",
    addressLocality: SITE_CONFIG.locality,
    addressCountry: SITE_CONFIG.countryCode,
  };
  if (streetAddress) {
    address.streetAddress = streetAddress;
  }
  if (postalCode) {
    address.postalCode = postalCode;
  }

  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness"],
    "@id": `${SITE_URL}/#organization`,
    name: SITE_CONFIG.legalName,
    legalName: SITE_CONFIG.fullLegalName,
    alternateName: SITE_CONFIG.name,
    url: SITE_URL,
    description: SITE_CONFIG.defaultDescription,
    areaServed: [...SITE_CONFIG.areaServed],
    address,
    ...(contactEmail ? { email: contactEmail } : {}),
    ...(SITE_CONFIG.phone ? { telephone: SITE_CONFIG.phone } : {}),
    ...(SITE_CONFIG.socialLinks.linkedin
      ? { sameAs: [SITE_CONFIG.socialLinks.linkedin] }
      : {}),
    ...(taxNumber ? { taxID: taxNumber } : {}),
    ...(registrationNumber
      ? {
          identifier: {
            "@type": "PropertyValue",
            name: "Company Registration Number",
            value: registrationNumber,
          },
        }
      : {}),
  };

  return <JsonLd data={schema} />;
}

export interface ServiceSchemaProps {
  name: string;
  serviceType: string;
  description: string;
  path: string;
}

export function ServiceJsonLd({
  name,
  serviceType,
  description,
  path,
}: ServiceSchemaProps) {
  const url = `${SITE_URL}${path}`;
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name,
    serviceType,
    description,
    url,
    provider: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_CONFIG.legalName,
      url: SITE_URL,
    },
    areaServed: [...SITE_CONFIG.areaServed],
  };

  return <JsonLd data={schema} />;
}

export interface FaqSchemaItem {
  question: string;
  answer: string;
}

export function FaqPageJsonLd({
  items,
}: {
  items: readonly FaqSchemaItem[];
}) {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return <JsonLd data={schema} />;
}

export interface ArticleSchemaProps {
  headline: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified?: string;
  section: string;
  authorName?: string;
}

export function ArticleJsonLd({
  headline,
  description,
  path,
  datePublished,
  dateModified,
  section,
  authorName = SITE_CONFIG.legalName,
}: ArticleSchemaProps) {
  const url = `${SITE_URL}${path}`;
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    headline,
    description,
    url,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    datePublished,
    dateModified: dateModified ?? datePublished,
    articleSection: section,
    inLanguage: "en",
    author: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: authorName,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_CONFIG.legalName,
      url: SITE_URL,
    },
  };

  return <JsonLd data={schema} />;
}
