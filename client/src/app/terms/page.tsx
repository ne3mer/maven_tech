import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { FadeInUp } from "@/components/motion/MotionPrimitives";
import { PageHeader } from "@/components/PageHeader";
import { ArchitecturalGridRails } from "@/components/visuals/ArchitecturalGridRails";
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

      <section className="relative bg-white py-18 sm:py-22 lg:py-26 overflow-hidden">
        <ArchitecturalGridRails />

        <div className="container-site relative z-10">
          <div className="max-w-[70ch]">
            {/* Clearly Visible Left-Ruled Draft Notice */}
            <FadeInUp>
              <div
                role="note"
                className="mb-12 border-l-2 border-warm-amber bg-amber-soft/65 px-5 py-4"
              >
                <p className="text-xs font-medium uppercase tracking-[0.1em] text-warm-amber mb-1">
                  Legal Review Pending
                </p>
                <p className="text-sm font-medium text-deep-navy leading-[1.65]">
                  {LEGAL_DRAFT_NOTICE}
                </p>
              </div>
            </FadeInUp>

            {/* Editorial Sections */}
            <div className="divide-y divide-border-subtle border-t border-b border-border-subtle">
              {TERMS_SECTIONS.map((section) => (
                <article key={section.number} className="py-8 sm:py-9">
                  <div className="flex items-baseline gap-3 mb-3.5">
                    <span className="text-xs font-medium tabular-nums text-tech-teal">
                      {section.number}
                    </span>
                    <h2 className="text-lg sm:text-xl font-semibold text-deep-navy">
                      {section.heading}
                    </h2>
                  </div>

                  <div className="space-y-4 text-sm sm:text-base text-[#475569] leading-[1.72]">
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
                <span>Request Formal Service Agreement Info</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/privacy"
                className="font-medium text-slate hover:text-deep-navy transition-colors duration-300"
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
