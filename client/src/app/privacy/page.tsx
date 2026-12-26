import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { FadeInUp } from "@/components/motion/MotionPrimitives";
import { PageHeader } from "@/components/PageHeader";
import { ArchitecturalGridRails } from "@/components/visuals/ArchitecturalGridRails";
import {
  PRIVACY_HEADER,
  PRIVACY_PAGE_METADATA,
  PRIVACY_SECTIONS,
} from "@/data/legal";
import { SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  title: PRIVACY_PAGE_METADATA.title,
  description: PRIVACY_PAGE_METADATA.description,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPolicyPage() {
  const {
    streetAddress,
    postalCode,
    registrationNumber,
    taxNumber,
    contactEmail,
  } = SITE_CONFIG.companyIdentifiers;

  const formattedAddress = [
    streetAddress,
    [postalCode, SITE_CONFIG.locality].filter(Boolean).join(" "),
    "Hungary",
  ]
    .filter(Boolean)
    .join(", ");

  const controllerRows: Array<{
    label: string;
    value: string;
    href?: string;
    tabular?: boolean;
  }> = [
    { label: "Data Controller", value: SITE_CONFIG.legalName },
    { label: "Full Registered Name", value: SITE_CONFIG.fullLegalName },
    {
      label: streetAddress || postalCode ? "Registered Address" : "Location",
      value: formattedAddress,
    },
    ...(registrationNumber
      ? [
          {
            label: "Company Registration (Cégjegyzékszám)",
            value: registrationNumber,
            tabular: true,
          },
        ]
      : []),
    ...(taxNumber
      ? [
          {
            label: "Tax Number (Adószám)",
            value: taxNumber,
            tabular: true,
          },
        ]
      : []),
    ...(contactEmail
      ? [
          {
            label: "Privacy Contact",
            value: contactEmail,
            href: `mailto:${contactEmail}`,
          },
        ]
      : []),
  ];

  return (
    <>
      <PageHeader {...PRIVACY_HEADER} />

      <section className="relative bg-white py-18 sm:py-22 lg:py-26 overflow-hidden">
        <ArchitecturalGridRails />

        <div className="container-site relative z-10">
          <div className="max-w-[70ch]">
            {/* Controller Details Summary driven cleanly from SITE_CONFIG */}
            <FadeInUp>
              <div className="mb-12 rounded-panel border border-border-subtle/85 bg-light-surface/75 overflow-hidden">
                <div className="px-6 py-4 sm:px-7 border-b border-border-subtle/80">
                  <p className="text-xs font-semibold uppercase tracking-[0.1em] text-tech-teal">
                    Controller Identification
                  </p>
                </div>
                <dl className="divide-y divide-border-subtle/80 text-sm">
                  {controllerRows.map((row) => (
                    <div
                      key={row.label}
                      className="px-6 py-4 sm:px-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 sm:gap-6"
                    >
                      <dt className="text-slate">{row.label}</dt>
                      <dd
                        className={`font-medium text-deep-navy sm:text-right ${
                          row.tabular ? "tabular-nums" : ""
                        }`}
                      >
                        {row.href ? (
                          <a
                            href={row.href}
                            className="text-tech-teal underline decoration-tech-teal/35 underline-offset-4 transition-colors hover:text-tech-teal-hover hover:decoration-tech-teal"
                          >
                            {row.value}
                          </a>
                        ) : (
                          row.value
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </FadeInUp>

            {/* Editorial Sections */}
            <div className="divide-y divide-border-subtle border-t border-b border-border-subtle">
              {PRIVACY_SECTIONS.map((section) => (
                <article key={section.number} className="py-8 sm:py-9">
                  <div className="flex items-baseline gap-3 mb-3.5">
                    <span className="text-xs font-medium tabular-nums text-tech-teal">
                      {section.number}
                    </span>
                    <h2 className="text-lg sm:text-xl font-semibold text-deep-navy">
                      {section.heading}
                    </h2>
                  </div>

                  <div className="space-y-4 text-sm sm:text-base text-[#334155] leading-[1.72]">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}

                    {section.bullets && (
                      <ul className="pt-1 space-y-2.5 pl-1">
                        {section.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2.5 text-deep-navy/90"
                          >
                            <span
                              className="mt-2.5 h-1 w-1 rounded-full bg-tech-teal shrink-0"
                              aria-hidden="true"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 text-sm">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-1.5 font-medium text-tech-teal hover:text-tech-teal-hover transition-colors duration-300"
              >
                <span>Go to Contact Page</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/terms"
                className="font-medium text-slate hover:text-deep-navy transition-colors duration-300"
              >
                View Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
