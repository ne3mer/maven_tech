import { ArrowRight, Compass } from "lucide-react";
import type { Metadata } from "next";
import {
  FadeInUp,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/Button";
import {
  DELIVERY_STAGES,
  PILOT_CALLOUT,
  PROCESS_HEADER,
  PROCESS_PAGE_METADATA,
} from "@/data/process";
import { CtaSection } from "@/sections/CtaSection";

export const metadata: Metadata = {
  title: PROCESS_PAGE_METADATA.title,
  description: PROCESS_PAGE_METADATA.description,
  alternates: { canonical: "/process" },
};

const STAGE_BADGE_STYLES = [
  "border-deep-navy/25 bg-light-surface text-deep-navy",
  "border-deep-navy/30 bg-sky-slate text-deep-navy",
  "border-crisp-indigo/25 bg-sky-slate text-crisp-indigo",
  "border-tech-teal/25 bg-ice-teal/70 text-tech-teal",
  "border-tech-teal/35 bg-ice-teal text-tech-teal",
  "border-tech-teal/45 bg-ice-teal text-tech-teal",
  "border-bright-teal/50 bg-ice-teal text-tech-teal",
  "border-bright-teal bg-deep-navy text-white",
] as const;

export default function ProcessPage() {
  return (
    <>
      <PageHeader {...PROCESS_HEADER} />

      {/* 8-Stage Delivery Workflow */}
      <section className="bg-white py-16 lg:py-24">
        <div className="container-site">
          <div className="relative">
            {/* Progressive Vertical Connector Rail */}
            <div
              className="pointer-events-none hidden sm:block absolute left-[19px] top-6 bottom-6 w-[2px] bg-gradient-to-b from-deep-navy via-tech-teal to-bright-teal"
              aria-hidden="true"
            />

            <StaggerGroup staggerDelay={0.05}>
              <ol className="space-y-5">
                {DELIVERY_STAGES.map((stage, index) => {
                  const badgeClass =
                    STAGE_BADGE_STYLES[index] ?? STAGE_BADGE_STYLES[0];

                  return (
                    <li key={stage.number} className="relative sm:pl-14">
                      <StaggerItem>
                        {/* Step Badge */}
                        <span
                          className={`sm:absolute sm:left-0 sm:top-6 mb-3 sm:mb-0 inline-flex h-10 w-10 items-center justify-center rounded-control border text-xs font-semibold tabular-nums shadow-card-subtle ${badgeClass}`}
                        >
                          {stage.number}
                        </span>

                        <div className="rounded-panel border border-border-subtle bg-white p-6 sm:p-7 shadow-card-subtle transition-all duration-200 hover:-translate-y-0.5 hover:border-tech-teal/45 hover:shadow-card-hover">
                          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-border-subtle">
                            <h2 className="text-lg sm:text-xl font-semibold leading-[1.3] tracking-[-0.015em] text-deep-navy">
                              {stage.title}
                            </h2>
                            <span className="rounded-control border border-border-subtle bg-light-surface px-2.5 py-1 text-[11px] font-medium text-slate">
                              {stage.phase}
                            </span>
                          </div>

                          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                            <div className="lg:col-span-7">
                              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-slate mb-1.5">
                                What Happens
                              </p>
                              <p className="prose-measure text-sm sm:text-base text-deep-navy/90 leading-[1.62]">
                                {stage.whatHappens}
                              </p>
                            </div>

                            <div className="lg:col-span-5 lg:border-l lg:border-border-subtle lg:pl-6">
                              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-tech-teal mb-1.5">
                                Deliverable / Output
                              </p>
                              <p className="text-sm text-slate leading-[1.6]">
                                {stage.deliverable}
                              </p>
                            </div>
                          </div>
                        </div>
                      </StaggerItem>
                    </li>
                  );
                })}
              </ol>
            </StaggerGroup>
          </div>
        </div>
      </section>

      {/* Pilot-First Option Callout */}
      <section className="relative bg-light-surface border-t border-border-subtle py-16 lg:py-20 overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 bg-dot-grid opacity-45"
          aria-hidden="true"
        />
        <div className="container-site relative">
          <FadeInUp>
            <div className="rounded-panel border border-tech-teal/25 bg-white p-6 sm:p-8 lg:p-10 shadow-ambient">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8">
                  <div className="inline-flex items-center gap-2 rounded-control border border-tech-teal/20 bg-ice-teal px-3 py-1 text-xs font-medium text-tech-teal mb-4">
                    <Compass
                      className="h-3.5 w-3.5"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span>{PILOT_CALLOUT.eyebrow}</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-semibold leading-[1.2] tracking-[-0.02em] text-deep-navy mb-3">
                    {PILOT_CALLOUT.title}
                  </h2>
                  <p className="prose-measure text-base text-slate leading-[1.65]">
                    {PILOT_CALLOUT.description}
                  </p>
                </div>

                <div className="lg:col-span-4 lg:flex lg:justify-end">
                  <Button
                    href={PILOT_CALLOUT.ctaHref}
                    variant="primary"
                    size="lg"
                    className="group"
                  >
                    <span>{PILOT_CALLOUT.ctaLabel}</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </Button>
                </div>
              </div>
            </div>
          </FadeInUp>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
