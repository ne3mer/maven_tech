import { AlertTriangle, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { FadeInUp } from "@/components/motion/MotionPrimitives";
import { PageHeader } from "@/components/PageHeader";
import {
  LEGAL_DRAFT_NOTICE,
  TERMS_HEADER,
  TERMS_PAGE_METADATA,
  TERMS_SECTIONS,
} from "@/data/legal";

export const metadata: Metadata = {
  title: TERMS_PAGE_METADATA.title,
  description: TERMS_PAGE_METADATA.description,
  alternates: { canonical: "/terms" },
};

export default function TermsOfServicePage() {
  return (
    <>
      <PageHeader {...TERMS_HEADER} />

      <section className="bg-white py-14 sm:py-16 lg:py-20">
        <div className="container-site">
          <div className="max-w-[70ch]">
            {/* Clearly Visible Draft Template Banner */}
            <FadeInUp>
              <div
                role="note"
                className="mb-10 rounded-surface border border-warm-amber/30 bg-amber-soft/80 p-5 flex items-start gap-3.5"
              >
                <AlertTriangle
                  className="h-4.5 w-4.5 shrink-0 text-warm-amber mt-0.5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <p className="text-sm font-medium text-deep-navy leading-[1.6]">
                  {LEGAL_DRAFT_NOTICE}
                </p>
              </div>
            </FadeInUp>

            {/* Editorial Sections */}
            <div className="divide-y divide-border-subtle border-t border-b border-border-subtle">
              {TERMS_SECTIONS.map((section) => (
                <article key={section.number} className="py-7 sm:py-8">
                  <div className="flex items-baseline gap-3 mb-3">
                    <span className="text-xs font-semibold tabular-nums text-tech-teal">
                      {section.number}
                    </span>
                    <h2 className="text-lg sm:text-xl font-semibold text-deep-navy">
                      {section.heading}
                    </h2>
                  </div>

                  <div className="space-y-3.5 text-sm sm:text-base text-slate leading-[1.7]">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}

                    {section.bullets && (
                      <ul className="pt-1 space-y-2 pl-1">
                        {section.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2.5 text-deep-navy/90"
                          >
                            <span
                              className="mt-2 h-1.5 w-1.5 rounded-full bg-tech-teal shrink-0"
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

            {/* Footer Action Link */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-sm">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-1.5 font-medium text-tech-teal hover:text-tech-teal-hover transition-colors"
              >
                <span>Request Formal Service Agreement Info</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/privacy"
                className="font-medium text-slate hover:text-deep-navy transition-colors"
              >
                View Privacy Policy
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
