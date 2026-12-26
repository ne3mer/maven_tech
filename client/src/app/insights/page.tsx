import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  FadeInUp,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/Button";
import { ArchitecturalGridRails } from "@/components/visuals/ArchitecturalGridRails";
import {
  INSIGHT_CATEGORIES,
  INSIGHTS_HEADER,
  INSIGHTS_PAGE_METADATA,
  PUBLISHED_INSIGHTS,
} from "@/data/insights";
import { CtaSection } from "@/sections/CtaSection";

export const metadata: Metadata = {
  title: INSIGHTS_PAGE_METADATA.title,
  description: INSIGHTS_PAGE_METADATA.description,
  alternates: { canonical: "/insights" },
};

export default function InsightsPage() {
  return (
    <>
      <PageHeader {...INSIGHTS_HEADER} />

      <section className="relative bg-light-surface py-20 lg:py-28 overflow-hidden">
        <ArchitecturalGridRails />

        <div className="container-site relative z-10">
          {/* Calm Editorial Category Index */}
          <FadeInUp className="mb-12 flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-border-subtle">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-deep-navy">
              <span className="uppercase tracking-[0.1em] text-slate">
                Topics
              </span>
              {INSIGHT_CATEGORIES.map((category) => (
                <span key={category}>{category}</span>
              ))}
            </div>
            <span className="text-xs font-medium tabular-nums uppercase tracking-[0.1em] text-tech-teal">
              {PUBLISHED_INSIGHTS.length} Published Guide
              {PUBLISHED_INSIGHTS.length === 1 ? "" : "s"}
            </span>
          </FadeInUp>

          {/* Published Articles */}
          <StaggerGroup className="space-y-6">
            {PUBLISHED_INSIGHTS.map((article) => (
              <StaggerItem key={article.slug}>
                <article className="group rounded-panel border border-border-subtle/85 bg-white p-8 sm:p-10 shadow-card-subtle transition-colors duration-300 hover:border-tech-teal/40">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    <div className="lg:col-span-9">
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-4 text-xs">
                        <span className="rounded-[6px] bg-tonal-pill px-2.5 py-1 font-medium text-tech-teal">
                          {article.category}
                        </span>
                        <time
                          dateTime={article.publishedAt}
                          className="font-medium tabular-nums text-slate"
                        >
                          {article.publishedDisplay}
                        </time>
                        <span
                          className="text-border-strong"
                          aria-hidden="true"
                        >
                          ·
                        </span>
                        <span className="font-medium tabular-nums text-slate">
                          {article.readingTime}
                        </span>
                      </div>

                      <h2 className="text-2xl sm:text-[26px] font-semibold leading-[1.24] tracking-[-0.02em] text-deep-navy mb-3.5">
                        <Link
                          href={article.path}
                          className="transition-colors duration-200 hover:text-tech-teal focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-tech-teal rounded-sm"
                        >
                          {article.title}
                        </Link>
                      </h2>

                      <p className="prose-measure text-sm sm:text-base text-[#334155] leading-[1.7] mb-5">
                        {article.excerpt}
                      </p>

                      <p className="text-xs font-medium text-slate">
                        By {article.author}
                      </p>
                    </div>

                    <div className="lg:col-span-3 flex lg:justify-end">
                      <Button
                        href={article.path}
                        variant="primary"
                        size="md"
                        className="group/btn transition-colors duration-300"
                      >
                        <span>{article.ctaLabel}</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-300 ease-out group-hover/btn:translate-x-1"
                          strokeWidth={1.6}
                          aria-hidden="true"
                        />
                      </Button>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
