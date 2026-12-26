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
 * Site-wide Organization / LocalBusiness structured data for Maven Tech Computers Kft.
 * Optional street address, registration number, and email are populated only when
 * configured via NEXT_PUBLIC_* env vars so unverified placeholder values are never emitted.
 */
export function OrganizationJsonLd() {
  const { streetAddress, postalCode, registrationNumber, contactEmail } =
    SITE_CONFIG.placeholders;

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
    alternateName: SITE_CONFIG.name,
    url: SITE_URL,
    description: SITE_CONFIG.defaultDescription,
    areaServed: [...SITE_CONFIG.areaServed],
    address,
    ...(contactEmail ? { email: contactEmail } : {}),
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
