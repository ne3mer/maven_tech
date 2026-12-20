import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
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
  PLANNED_TOPIC_TRACKS,
  PUBLISHING_SOON_BANNER,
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
          {/* Calm Editorial Category Index & Publishing Status */}
          <FadeInUp className="mb-12 flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-border-subtle">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-deep-navy">
              <span className="uppercase tracking-[0.1em] text-slate">
                Tracks
              </span>
              {INSIGHT_CATEGORIES.map((category) => (
                <span key={category}>{category}</span>
              ))}
            </div>
            <span className="text-xs font-medium uppercase tracking-[0.1em] text-tech-teal">
              {PUBLISHING_SOON_BANNER.statusLabel}
            </span>
          </FadeInUp>

          {/* Quiet Publishing Soon Editorial Statement */}
          <FadeInUp delay={0.06}>
            <div className="mb-16 rounded-panel border border-border-subtle/75 bg-white p-8 sm:p-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8">
                  <h2 className="text-xl sm:text-2xl font-semibold leading-[1.25] tracking-[-0.02em] text-deep-navy mb-3">
                    {PUBLISHING_SOON_BANNER.title}
                  </h2>
                  <p className="prose-measure text-sm sm:text-base text-[#475569] leading-[1.7]">
                    {PUBLISHING_SOON_BANNER.description}
                  </p>
                </div>

                <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
                  <Button
                    href="/contact"
                    variant="primary"
                    size="sm"
                    className="group transition-colors duration-300"
                  >
                    <span>Ask a Question</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:translate-x-0.5"
                      strokeWidth={1.6}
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

          {/* Planned Practical Topic Tracks — Spacious Editorial Columns */}
          <FadeInUp delay={0.1} className="mb-8">
            <h2 className="text-xs font-medium uppercase tracking-[0.12em] text-tech-teal">
              Planned Topic Tracks
            </h2>
          </FadeInUp>

          <StaggerGroup className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {PLANNED_TOPIC_TRACKS.map((track) => (
              <StaggerItem key={track.number} className="flex">
                <article className="flex flex-col justify-between w-full rounded-panel border border-border-subtle/75 bg-white p-7 sm:p-8 transition-colors duration-500 hover:border-tech-teal/35">
                  <div>
                    <div className="flex items-center justify-between gap-2 pb-5 mb-6 border-b border-border-subtle/80 text-xs">
                      <span className="font-medium text-tech-teal">
                        {track.category}
                      </span>
                      <span className="font-medium tabular-nums text-slate">
                        {track.number}
                      </span>
                    </div>

                    <h3 className="text-lg font-semibold leading-[1.3] tracking-[-0.015em] text-deep-navy mb-3">
                      {track.title}
                    </h3>

                    <p className="text-sm text-[#475569] leading-[1.66] mb-7">
                      {track.summary}
                    </p>
                  </div>

                  <div className="pt-6 border-t border-border-subtle/80">
                    <p className="text-[11px] font-medium uppercase tracking-[0.1em] text-slate mb-3">
                      Topics Covered
                    </p>
                    <ul className="space-y-2.5">
                      {track.keyAreas.map((area) => (
                        <li
                          key={area}
                          className="flex items-start gap-2.5 text-xs text-deep-navy"
                        >
                          <span
                            className="mt-1.5 h-1 w-1 rounded-full bg-tech-teal shrink-0"
                            aria-hidden="true"
                          />
                          <span className="leading-[1.55]">{area}</span>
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
