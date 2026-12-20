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

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 84%", "center 45%"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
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
      className="relative bg-white py-24 lg:py-32 overflow-hidden"
    >
      <ArchitecturalGridRails />

      <div className="container-site relative z-10">
        {/* Section Header */}
        <FadeInUp className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-14 lg:mb-16">
          <div className="lg:col-span-8">
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-tech-teal mb-4">
              {PROCESS_CONTENT.eyebrow}
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold leading-[1.16] tracking-[-0.025em] text-deep-navy mb-4">
              {PROCESS_CONTENT.heading}
            </h2>
            <p className="prose-measure text-base text-[#475569] leading-[1.68]">
              {PROCESS_CONTENT.intro}
            </p>
          </div>

          <div className="lg:col-span-4 lg:flex lg:justify-end">
            <Link
              href="/process"
              className="group inline-flex items-center gap-2 text-sm font-medium text-tech-teal hover:text-tech-teal-hover transition-colors duration-300"
            >
              <span>Review full 8-stage workflow</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1"
                strokeWidth={1.6}
                aria-hidden="true"
              />
            </Link>
          </div>
        </FadeInUp>

        {/* Borderless Typographic Step Selector under the Scroll-Illuminated Rail */}
        <FadeInUp delay={0.1}>
          <Tabs.Root value={activeNumber} onValueChange={setActiveNumber}>
            <div className="relative">
              {/* Base Hairline Rail + Slow Scroll-Illuminated Oceanic Line */}
              <div
                className="pointer-events-none hidden lg:block absolute inset-x-0 top-0 h-px bg-border-subtle"
                aria-hidden="true"
              />
              <motion.div
                style={
                  prefersReducedMotion
                    ? undefined
                    : { scaleX: smoothProgress, originX: 0 }
                }
                className="pointer-events-none hidden lg:block absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-deep-navy via-tech-teal to-bright-teal"
                aria-hidden="true"
              />

              <Tabs.List
                aria-label="Delivery process stages"
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 divide-y sm:divide-y-0 lg:divide-x divide-border-subtle/70 border-b border-border-subtle/80"
              >
                {PROCESS_CONTENT.steps.map((step, index) => {
                  const isActive = step.number === activeNumber;

                  return (
                    <Tabs.Trigger
                      key={step.number}
                      value={step.number}
                      className={cn(
                        "group relative flex flex-col items-start text-left py-6 lg:pt-7 lg:pb-8 transition-colors duration-500 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tech-teal",
                        index === 0
                          ? "lg:pr-5"
                          : index === PROCESS_CONTENT.steps.length - 1
                            ? "lg:pl-5"
                            : "lg:px-5",
                        isActive
                          ? "bg-light-surface/65 lg:bg-transparent"
                          : "hover:bg-light-surface/35 lg:hover:bg-transparent"
                      )}
                    >
                      {/* Slow Gliding Active Indicator Bar */}
                      {isActive && (
                        <motion.span
                          layoutId="process-active-indicator"
                          transition={{
                            type: "spring",
                            stiffness: 160,
                            damping: 28,
                          }}
                          className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-tech-teal"
                          aria-hidden="true"
                        />
                      )}

                      <span
                        className={cn(
                          "text-xs font-medium tabular-nums mb-3 transition-colors duration-500",
                          isActive
                            ? "text-tech-teal"
                            : "text-slate group-hover:text-deep-navy"
                        )}
                      >
                        {step.number}
                      </span>

                      <span
                        className={cn(
                          "text-[15px] font-semibold leading-[1.35] mb-2 transition-colors duration-500",
                          isActive
                            ? "text-deep-navy"
                            : "text-deep-navy/75 group-hover:text-deep-navy"
                        )}
                      >
                        {step.title}
                      </span>

                      <span className="text-xs text-[#475569] leading-[1.58]">
                        {step.outcome}
                      </span>
                    </Tabs.Trigger>
                  );
                })}
              </Tabs.List>
            </div>

            {/* Calm Spacious Editorial Detail Band */}
            <div className="mt-8">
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
                      transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
                      className="rounded-panel bg-light-surface p-7 sm:p-10"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-3 pb-5 mb-7 border-b border-border-subtle/80">
                        <div className="flex items-baseline gap-3">
                          <span className="text-xs font-medium tabular-nums text-tech-teal">
                            Stage {activeStep.number}
                          </span>
                          <h3 className="text-xl font-semibold text-deep-navy">
                            {activeStep.title}
                          </h3>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
                        <div>
                          <p className="text-[11px] font-medium uppercase tracking-[0.1em] text-tech-teal mb-2.5">
                            What Happens
                          </p>
                          <p className="text-sm text-deep-navy/90 leading-[1.68]">
                            {activeStep.whatHappens}
                          </p>
                        </div>

                        <div className="md:border-l md:border-border-subtle/80 md:pl-8 lg:pl-10">
                          <p className="text-[11px] font-medium uppercase tracking-[0.1em] text-tech-teal mb-2.5">
                            Tangible Output
                          </p>
                          <p className="text-sm text-[#475569] leading-[1.68]">
                            {activeStep.outcome}
                          </p>
                        </div>

                        <div className="md:border-l md:border-border-subtle/80 md:pl-8 lg:pl-10">
                          <p className="text-[11px] font-medium uppercase tracking-[0.1em] text-slate mb-2.5">
                            Typical Milestone Focus
                          </p>
                          <p className="text-sm font-medium text-deep-navy leading-[1.65]">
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
