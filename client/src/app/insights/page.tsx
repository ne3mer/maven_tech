import { ArrowRight, BookOpen, Check, Clock } from "lucide-react";
import type { Metadata } from "next";
import {
  FadeInUp,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/Button";
import {
  INSIGHT_CATEGORIES,
  INSIGHTS_HEADER,
  INSIGHTS_PAGE_METADATA,
  PLANNED_TOPIC_TRACKS,
  PUBLISHING_SOON_BANNER,
  type InsightCategory,
} from "@/data/insights";
import { CtaSection } from "@/sections/CtaSection";

export const metadata: Metadata = {
  title: INSIGHTS_PAGE_METADATA.title,
  description: INSIGHTS_PAGE_METADATA.description,
  alternates: { canonical: "/insights" },
};

const CATEGORY_BADGE_CLASS: Record<InsightCategory, string> = {
  Engineering: "border-tech-teal/20 bg-ice-teal text-tech-teal",
  "Backend & APIs": "border-crisp-indigo/20 bg-sky-slate text-crisp-indigo",
  "Delivery & Process": "border-bright-teal/35 bg-ice-teal text-tech-teal",
};

export default function InsightsPage() {
  return (
    <>
      <PageHeader {...INSIGHTS_HEADER} />

      <section className="relative bg-light-surface py-16 lg:py-24 overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 bg-dot-grid opacity-45"
          aria-hidden="true"
        />

        <div className="container-site relative">
          {/* Editorial Category Index Bar */}
          <FadeInUp className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-[0.08em] text-slate mr-1">
                Editorial Tracks:
              </span>
              {INSIGHT_CATEGORIES.map((category) => (
                <span
                  key={category}
                  className="inline-flex items-center gap-1.5 rounded-control border border-border-subtle bg-white px-3 py-1 text-xs font-medium text-deep-navy shadow-card-subtle"
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-bright-teal"
                    aria-hidden="true"
                  />
                  {category}
                </span>
              ))}
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-control border border-warm-amber/25 bg-amber-soft px-2.5 py-1 text-xs font-medium text-warm-amber">
              <Clock className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              {PUBLISHING_SOON_BANNER.statusLabel}
            </span>
          </FadeInUp>

          {/* Publishing Soon Notice Panel */}
          <FadeInUp delay={0.05}>
            <div className="mb-12 rounded-panel border border-border-subtle bg-white p-6 sm:p-8 shadow-card-subtle">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
                <div className="lg:col-span-8 flex items-start gap-4">
                  <span
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-control border border-tech-teal/20 bg-ice-teal text-tech-teal mt-0.5"
                    aria-hidden="true"
                  >
                    <BookOpen className="h-4.5 w-4.5" strokeWidth={1.75} />
                  </span>
                  <div>
                    <h2 className="text-lg sm:text-xl font-semibold text-deep-navy mb-2">
                      {PUBLISHING_SOON_BANNER.title}
                    </h2>
                    <p className="prose-measure text-sm sm:text-base text-slate leading-[1.65]">
                      {PUBLISHING_SOON_BANNER.description}
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
                  <Button
                    href="/contact"
                    variant="primary"
                    size="sm"
                    className="group"
                  >
                    <span>Ask a Technical Question</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </Button>
                  <Button href="/process" variant="secondary" size="sm">
                    Review Our Process
                  </Button>
                </div>
              </div>
            </div>
          </FadeInUp>

          {/* Planned Practical Topic Tracks */}
          <FadeInUp delay={0.08} className="mb-6">
            <h2 className="text-xs font-semibold uppercase tracking-[0.08em] text-tech-teal">
              Planned Topic Tracks
            </h2>
          </FadeInUp>

          <StaggerGroup className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {PLANNED_TOPIC_TRACKS.map((track) => (
              <StaggerItem key={track.number} className="flex">
                <article className="group flex flex-col justify-between w-full rounded-panel border border-border-subtle bg-white p-6 sm:p-7 shadow-card-subtle transition-all duration-200 hover:-translate-y-0.5 hover:border-tech-teal/40 hover:shadow-card-hover">
                  <div>
                    <div className="flex items-center justify-between gap-2 pb-4 mb-5 border-b border-border-subtle">
                      <span
                        className={`inline-flex items-center rounded-control border px-2.5 py-0.5 text-[11px] font-medium ${CATEGORY_BADGE_CLASS[track.category]}`}
                      >
                        {track.category}
                      </span>
                      <span className="text-xs font-medium tabular-nums text-slate">
                        Track {track.number}
                      </span>
                    </div>

                    <h3 className="text-lg font-semibold leading-[1.3] tracking-[-0.015em] text-deep-navy mb-3">
                      {track.title}
                    </h3>

                    <p className="text-sm text-slate leading-[1.62] mb-6">
                      {track.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-border-subtle">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-slate mb-3">
                      Topics Covered
                    </p>
                    <ul className="space-y-2">
                      {track.keyAreas.map((area) => (
                        <li
                          key={area}
                          className="flex items-start gap-2.5 text-xs text-deep-navy"
                        >
                          <span
                            className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-ice-teal text-tech-teal mt-0.5"
                            aria-hidden="true"
                          >
                            <Check className="h-2.5 w-2.5" strokeWidth={2.5} />
                          </span>
                          <span className="leading-[1.5]">{area}</span>
                        </li>
                      ))}
                    </ul>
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
