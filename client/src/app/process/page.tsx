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

export default function ProcessPage() {
  return (
    <>
      <PageHeader {...PROCESS_HEADER} />

      {/* 8-Stage Delivery Workflow — Calm Continuous Gradient Spine + Hairline Rows */}
      <section className="relative bg-white py-20 lg:py-28 overflow-hidden">
        <ArchitecturalGridRails />

        <div className="container-site relative z-10">
          <div className="relative pl-6 sm:pl-10">
            {/* Continuous Oceanic Progressive Vertical Spine */}
            <div
              className="pointer-events-none absolute left-0 top-2 bottom-2 w-[2px] bg-gradient-to-b from-deep-navy via-tech-teal to-bright-teal"
              aria-hidden="true"
            />

            <StaggerGroup staggerDelay={0.08}>
              <ol className="divide-y divide-border-subtle border-t border-b border-border-subtle">
                {DELIVERY_STAGES.map((stage) => (
                  <li key={stage.number} className="relative">
                    <StaggerItem>
                      <div className="py-9 sm:py-11 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-baseline">
                        {/* Left Stage Index, Title & Phase */}
                        <div className="lg:col-span-4">
                          <div className="flex items-center gap-3 mb-2">
                            <span className="text-xs font-medium tabular-nums text-tech-teal">
                              {stage.number}
                            </span>
                            <span className="text-[11px] font-medium uppercase tracking-[0.08em] text-slate">
                              {stage.phase}
                            </span>
                          </div>
                          <h2 className="text-xl font-semibold leading-[1.28] tracking-[-0.015em] text-deep-navy">
                            {stage.title}
                          </h2>
                        </div>

                        {/* Middle: What Happens */}
                        <div className="lg:col-span-4">
                          <p className="text-[11px] font-medium uppercase tracking-[0.1em] text-slate mb-2">
                            What Happens
                          </p>
                          <p className="text-sm sm:text-[15px] text-[#475569] leading-[1.68]">
                            {stage.whatHappens}
                          </p>
                        </div>

                        {/* Right: Deliverable / Output */}
                        <div className="lg:col-span-4 lg:border-l lg:border-border-subtle/80 lg:pl-8">
                          <p className="text-[11px] font-medium uppercase tracking-[0.1em] text-tech-teal mb-2">
                            Deliverable / Output
                          </p>
                          <p className="text-sm sm:text-[15px] text-deep-navy/90 leading-[1.68]">
                            {stage.deliverable}
                          </p>
                        </div>
                      </div>
                    </StaggerItem>
                  </li>
                ))}
              </ol>
            </StaggerGroup>
          </div>
        </div>
      </section>

      {/* Pilot-First Option Callout with Subtle Luminous Corner Accent */}
      <section className="relative bg-light-surface border-t border-border-subtle/80 py-20 lg:py-28 overflow-hidden">
        <ArchitecturalGridRails />

        <div className="container-site relative z-10">
          <FadeInUp>
            <div className="relative overflow-hidden rounded-panel border border-border-subtle/75 bg-white p-8 sm:p-10 lg:p-12 shadow-ambient">
              <div
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_80%_at_96%_10%,rgba(34,211,238,0.16)_0%,rgba(37,99,235,0.06)_48%,transparent_76%)]"
                aria-hidden="true"
              />

              <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8">
                  <p className="text-xs font-medium uppercase tracking-[0.12em] text-tech-teal mb-4">
                    {PILOT_CALLOUT.eyebrow}
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-semibold leading-[1.18] tracking-[-0.025em] text-deep-navy mb-4">
                    {PILOT_CALLOUT.title}
                  </h2>
                  <p className="prose-measure text-base text-[#475569] leading-[1.68]">
                    {PILOT_CALLOUT.description}
                  </p>
                </div>

                <div className="lg:col-span-4 lg:flex lg:justify-end">
                  <Button
                    href={PILOT_CALLOUT.ctaHref}
                    variant="primary"
                    size="lg"
                    className="group transition-colors duration-300"
                  >
                    <span>{PILOT_CALLOUT.ctaLabel}</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1"
                      strokeWidth={1.6}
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
