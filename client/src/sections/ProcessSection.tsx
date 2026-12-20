"use client";

import * as Tabs from "@radix-ui/react-tabs";
import { ArrowRight } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import Link from "next/link";
import { useRef, useState } from "react";
import {
  EASE_OUT_EXPO,
  FadeInUp,
} from "@/components/motion/MotionPrimitives";
import { ArchitecturalGridRails } from "@/components/visuals/ArchitecturalGridRails";
import { PROCESS_CONTENT } from "@/data/home";
import { cn } from "@/lib/cn";

const STEP_BADGE_STYLES = [
  "bg-tonal-pill text-deep-navy",
  "bg-sky-slate text-deep-navy",
  "bg-ice-teal/75 text-tech-teal",
  "bg-ice-teal text-tech-teal",
  "bg-ice-teal text-tech-teal",
  "bg-deep-navy text-white",
] as const;

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 82%", "center 45%"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  const [activeNumber, setActiveNumber] = useState<string>(
    PROCESS_CONTENT.steps[0].number
  );

  const activeStep =
    PROCESS_CONTENT.steps.find((step) => step.number === activeNumber) ??
    PROCESS_CONTENT.steps[0];

  return (
    <section
      ref={sectionRef}
      className="relative bg-white py-20 lg:py-24 overflow-hidden"
    >
      <ArchitecturalGridRails />

      <div className="container-site relative z-10">
        {/* Section Header */}
        <FadeInUp className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12 lg:mb-14">
          <div className="lg:col-span-8">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-tech-teal mb-3">
              {PROCESS_CONTENT.eyebrow}
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold leading-[1.18] tracking-[-0.025em] text-deep-navy mb-4">
              {PROCESS_CONTENT.heading}
            </h2>
            <p className="prose-measure text-base text-[#475569] leading-[1.65]">
              {PROCESS_CONTENT.intro}
            </p>
          </div>

          <div className="lg:col-span-4 lg:flex lg:justify-end">
            <Link
              href="/process"
              className="group inline-flex items-center gap-2 text-sm font-medium text-tech-teal hover:text-tech-teal-hover transition-colors duration-150"
            >
              <span>Review full 8-stage workflow</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </Link>
          </div>
        </FadeInUp>

        {/* Interactive Progressive Step Selector (Radix Tabs + Scroll-Linked Rail + layoutId) */}
        <FadeInUp delay={0.08}>
          <Tabs.Root value={activeNumber} onValueChange={setActiveNumber}>
            <div className="relative">
              {/* Desktop Base Track + Scroll-Linked Illuminated Connector Beam */}
              <div
                className="pointer-events-none hidden lg:block absolute left-4 right-4 top-[30px] h-[2px] bg-border-subtle/80"
                aria-hidden="true"
              />
              <motion.div
                style={
                  prefersReducedMotion
                    ? undefined
                    : { scaleX: smoothProgress, originX: 0 }
                }
                className="pointer-events-none hidden lg:block absolute left-4 right-4 top-[30px] h-[2px] bg-gradient-to-r from-deep-navy via-tech-teal to-bright-teal"
                aria-hidden="true"
              />

              <Tabs.List
                aria-label="Delivery process stages"
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3"
              >
                {PROCESS_CONTENT.steps.map((step, index) => {
                  const isActive = step.number === activeNumber;
                  const badgeStyle =
                    STEP_BADGE_STYLES[index] ?? STEP_BADGE_STYLES[0];

                  return (
                    <Tabs.Trigger
                      key={step.number}
                      value={step.number}
                      className={cn(
                        "group relative flex flex-col items-start text-left rounded-surface border p-4 transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tech-teal",
                        isActive
                          ? "border-tech-teal/40 bg-white shadow-card-hover"
                          : "border-border-subtle/75 bg-white/95 hover:border-tech-teal/30 hover:bg-light-surface/50"
                      )}
                    >
                      {/* Animated Active Indicator Pill gliding along the progressive bar */}
                      {isActive && (
                        <motion.span
                          layoutId="process-active-indicator"
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 34,
                          }}
                          className="pointer-events-none absolute inset-x-3 -top-[1px] h-[3px] rounded-full bg-gradient-to-r from-tech-teal to-bright-teal"
                          aria-hidden="true"
                        />
                      )}

                      <div className="flex items-center justify-between w-full mb-3.5">
                        <span
                          className={cn(
                            "relative z-10 inline-flex h-8 w-8 items-center justify-center rounded-control text-xs font-semibold tabular-nums transition-transform duration-150",
                            isActive
                              ? "bg-tech-teal text-white scale-[1.04]"
                              : badgeStyle
                          )}
                        >
                          {step.number}
                        </span>

                        {isActive && (
                          <span
                            className="h-1.5 w-1.5 rounded-full bg-bright-teal"
                            aria-hidden="true"
                          />
                        )}
                      </div>

                      <span className="text-[15px] font-semibold leading-[1.3] text-deep-navy mb-1.5">
                        {step.title}
                      </span>
                      <span className="text-xs text-slate leading-[1.5]">
                        {step.outcome}
                      </span>
                    </Tabs.Trigger>
                  );
                })}
              </Tabs.List>
            </div>

            {/* Animated Detail Panel for Selected Stage */}
            <div className="mt-6">
              {PROCESS_CONTENT.steps.map((step) => (
                <Tabs.Content
                  key={step.number}
                  value={step.number}
                  className="focus-visible:outline-none"
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeStep.number}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                      className="rounded-panel border border-border-subtle/75 bg-light-surface/80 p-6 sm:p-8"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-6 border-b border-border-subtle/80">
                        <div className="flex items-center gap-3">
                          <span className="inline-flex h-7 items-center rounded-control bg-deep-navy px-2.5 text-xs font-medium tabular-nums text-white">
                            Stage {activeStep.number}
                          </span>
                          <h3 className="text-lg sm:text-xl font-semibold text-deep-navy">
                            {activeStep.title}
                          </h3>
                        </div>
                        <span className="text-xs font-medium text-slate">
                          Select any stage above to inspect deliverables
                        </span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-tech-teal mb-2">
                            What Happens
                          </p>
                          <p className="text-sm text-deep-navy/90 leading-[1.62]">
                            {activeStep.whatHappens}
                          </p>
                        </div>

                        <div className="md:border-l md:border-border-subtle/80 md:pl-6 lg:pl-8">
                          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-tech-teal mb-2">
                            Tangible Output
                          </p>
                          <p className="text-sm text-[#475569] leading-[1.62]">
                            {activeStep.outcome}
                          </p>
                        </div>

                        <div className="md:border-l md:border-border-subtle/80 md:pl-6 lg:pl-8">
                          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-slate mb-2">
                            Typical Milestone Focus
                          </p>
                          <p className="text-sm font-medium text-deep-navy leading-[1.6]">
                            {activeStep.milestoneFocus}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </Tabs.Content>
              ))}
            </div>
          </Tabs.Root>
        </FadeInUp>
      </div>
    </section>
  );
}
