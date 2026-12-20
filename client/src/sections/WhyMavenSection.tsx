"use client";

import {
  Check,
  ClipboardCheck,
  MessageSquare,
  SlidersHorizontal,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import {
  AnimatedBeam,
  EASE_OUT_EXPO,
  FadeInUp,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import { ArchitecturalGridRails } from "@/components/visuals/ArchitecturalGridRails";
import { WHY_MAVEN_CONTENT } from "@/data/home";
import { cn } from "@/lib/cn";

const PRINCIPLE_ACCENTS = [
  {
    Icon: MessageSquare,
    badgeClass: "bg-ice-teal text-tech-teal",
    barClass: "bg-tech-teal",
  },
  {
    Icon: SlidersHorizontal,
    badgeClass: "bg-sky-slate text-crisp-indigo",
    barClass: "bg-[#2563EB]",
  },
  {
    Icon: ClipboardCheck,
    badgeClass: "bg-ice-teal text-tech-teal",
    barClass: "bg-bright-teal",
  },
] as const;

function EngineeringBlueprintPanel({ activeNumber }: { activeNumber: string }) {
  return (
    <div className="relative mt-8 overflow-hidden rounded-panel border border-deep-navy bg-deep-navy text-white shadow-ambient">
      <AnimatedBeam edge="top" duration={5.2} delay={0.3} />

      {/* Top Terminal Header */}
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 text-[11px]">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-bright-teal" />
          <span className="font-medium text-white/90">
            {activeNumber === "01"
              ? "weekly-digest.md"
              : activeNumber === "02"
                ? "inquiries.service.ts"
                : "handover-verify.sh"}
          </span>
        </div>
        <span className="font-medium tabular-nums text-[#7CEBE0]">
          Principle {activeNumber}
        </span>
      </div>

      {/* Animated Technical Artifact Body */}
      <div className="p-4 sm:p-5 min-h-[168px]">
        <AnimatePresence mode="wait">
          {activeNumber === "01" && (
            <motion.div
              key="bp-01"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
              className="space-y-3 text-xs"
            >
              <div className="flex items-center justify-between text-[11px] text-on-dark-muted">
                <span>Sprint Checkpoint · Budapest CET</span>
                <span className="rounded bg-white/10 px-2 py-0.5 text-[#7CEBE0]">
                  On Schedule
                </span>
              </div>

              <div className="space-y-2">
                {[
                  "Auth & role permissions deployed to staging",
                  "CRM webhook retry edge case documented",
                  "Next review: Milestone 03 acceptance sign-off",
                ].map((line) => (
                  <div
                    key={line}
                    className="flex items-start gap-2 rounded-[7px] bg-white/[0.05] px-3 py-2 text-white/90"
                  >
                    <Check
                      className="h-3.5 w-3.5 shrink-0 text-bright-teal mt-0.5"
                      strokeWidth={2.25}
                      aria-hidden="true"
                    />
                    <span>{line}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeNumber === "02" && (
            <motion.pre
              key="bp-02"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
              className="font-mono text-[11.5px] leading-[1.68] text-on-dark-muted overflow-x-auto"
            >
              <code>
                <span className="text-[#7CEBE0]">export async function</span>{" "}
                <span className="text-white">syncLead</span>(input:{" "}
                <span className="text-[#2DD4BF]">LeadInput</span>) {"{\n"}
                {"  "}
                <span className="text-[#7CEBE0]">const</span> parsed =
                leadSchema.<span className="text-white">parse</span>(input);
                {"\n"}
                {"  "}
                <span className="text-[#7CEBE0]">return</span> crmClient.
                <span className="text-white">upsert</span>(parsed, {"{\n"}
                {"    "}idempotencyKey:{" "}
                <span className="text-[#F59E0B]">parsed.requestId</span>,{"\n"}
                {"  }"});{"\n}"}
              </code>
            </motion.pre>
          )}

          {activeNumber === "03" && (
            <motion.div
              key="bp-03"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
              className="font-mono text-[11.5px] space-y-2"
            >
              {[
                { cmd: "tsc --noEmit", status: "0 errors" },
                { cmd: "eslint src/", status: "clean" },
                { cmd: "next build", status: "verified" },
                { cmd: "docs/HANDOVER.md", status: "ready" },
              ].map((row) => (
                <div
                  key={row.cmd}
                  className="flex items-center justify-between rounded-[6px] bg-white/[0.05] px-3 py-1.5"
                >
                  <span className="text-white/90">
                    <span className="text-bright-teal mr-2">$</span>
                    {row.cmd}
                  </span>
                  <span className="tabular-nums text-[#7CEBE0]">
                    &#10003; {row.status}
                  </span>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export function WhyMavenSection() {
  const [activeNumber, setActiveNumber] = useState<string>(
    WHY_MAVEN_CONTENT.principles[0].number
  );

  return (
    <section className="relative bg-light-surface border-y border-border-subtle py-20 lg:py-24 overflow-hidden">
      <ArchitecturalGridRails />

      <div className="container-site relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Intro Column + Synchronized Engineering Blueprint Console */}
          <FadeInUp className="lg:col-span-5 lg:sticky lg:top-24">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-tech-teal mb-3">
              {WHY_MAVEN_CONTENT.eyebrow}
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold leading-[1.18] tracking-[-0.025em] text-deep-navy mb-4">
              {WHY_MAVEN_CONTENT.heading}
            </h2>
            <p className="prose-measure text-base text-[#475569] leading-[1.65]">
              {WHY_MAVEN_CONTENT.intro}
            </p>

            <EngineeringBlueprintPanel activeNumber={activeNumber} />
          </FadeInUp>

          {/* Right Interactive Stacked Principles */}
          <StaggerGroup className="lg:col-span-7 space-y-4">
            {WHY_MAVEN_CONTENT.principles.map((principle, index) => {
              const { Icon, badgeClass, barClass } =
                PRINCIPLE_ACCENTS[index] ?? PRINCIPLE_ACCENTS[0];
              const isActive = activeNumber === principle.number;

              return (
                <StaggerItem key={principle.number}>
                  <button
                    type="button"
                    onClick={() => setActiveNumber(principle.number)}
                    onMouseEnter={() => setActiveNumber(principle.number)}
                    aria-pressed={isActive}
                    className={cn(
                      "group relative w-full text-left overflow-hidden rounded-surface border bg-white p-6 sm:p-8 transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tech-teal",
                      isActive
                        ? "border-tech-teal/40 shadow-card-hover -translate-y-0.5"
                        : "border-border-subtle/75 shadow-card-subtle hover:border-tech-teal/30"
                    )}
                  >
                    {/* Animated gliding left accent bar */}
                    {isActive ? (
                      <motion.span
                        layoutId="why-maven-active-bar"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 34,
                        }}
                        className={cn(
                          "absolute inset-y-0 left-0 w-[3.5px]",
                          barClass
                        )}
                        aria-hidden="true"
                      />
                    ) : (
                      <span
                        className="absolute inset-y-0 left-0 w-[3px] bg-border-subtle/70"
                        aria-hidden="true"
                      />
                    )}

                    <div className="flex items-start gap-4 sm:gap-5">
                      <span
                        className={cn(
                          "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-control transition-transform duration-200",
                          isActive ? "scale-[1.05]" : "group-hover:scale-[1.04]",
                          badgeClass
                        )}
                        aria-hidden="true"
                      >
                        <Icon className="h-4.5 w-4.5" strokeWidth={1.75} />
                      </span>

                      <div className="flex-1">
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <div className="flex items-center gap-2.5">
                            <span className="text-xs font-medium tabular-nums text-tech-teal">
                              {principle.number}
                            </span>
                            <h3 className="text-lg font-semibold leading-[1.35] tracking-[-0.015em] text-deep-navy">
                              {principle.title}
                            </h3>
                          </div>
                          {isActive && (
                            <span className="hidden sm:inline-flex items-center gap-1.5 rounded-[5px] bg-ice-teal px-2 py-0.5 text-[10px] font-medium text-tech-teal">
                              <span
                                className="h-1.5 w-1.5 rounded-full bg-bright-teal"
                                aria-hidden="true"
                              />
                              Active Preview
                            </span>
                          )}
                        </div>
                        <p className="prose-measure text-base text-[#475569] leading-[1.64]">
                          {principle.description}
                        </p>
                      </div>
                    </div>
                  </button>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}
