"use client";

import { ArrowRight, Check } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { type PointerEvent, useRef, useState } from "react";
import {
  AnimatedBeam,
  EASE_OUT_EXPO,
} from "@/components/motion/MotionPrimitives";
import { Button } from "@/components/ui/Button";
import { ArchitecturalGridRails } from "@/components/visuals/ArchitecturalGridRails";
import {
  FluidRibbon,
  type FluidRibbonPointer,
} from "@/components/visuals/FluidRibbon";
import { HERO_CONTENT } from "@/data/home";
import { cn } from "@/lib/cn";

type ConsoleTab = "portal" | "api" | "webhook";

const CONSOLE_TABS: readonly { id: ConsoleTab; label: string }[] = [
  { id: "portal", label: "Web Portal" },
  { id: "api", label: "REST API" },
  { id: "webhook", label: "Webhook Sync" },
] as const;

function HeroInteractiveConsole() {
  const [activeTab, setActiveTab] = useState<ConsoleTab>("portal");

  return (
    <div className="relative rounded-panel border border-white/80 bg-white/88 backdrop-blur-md shadow-ambient overflow-hidden max-w-[440px] w-full">
      <AnimatedBeam edge="top" duration={4.8} delay={0.5} />

      {/* Top Window Chrome & Interactive Mode Switcher */}
      <div className="flex items-center justify-between gap-2 border-b border-border-subtle/80 bg-white/75 px-4 py-3">
        <div
          role="tablist"
          aria-label="Live engineering architecture preview"
          className="inline-flex items-center gap-1 rounded-[8px] bg-tonal-pill/90 p-1"
        >
          {CONSOLE_TABS.map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "relative rounded-[6px] px-2.5 py-1 text-[11px] font-medium transition-colors duration-150 cursor-pointer",
                  isSelected
                    ? "text-deep-navy"
                    : "text-slate hover:text-deep-navy"
                )}
              >
                {isSelected && (
                  <motion.span
                    layoutId="hero-console-tab"
                    transition={{ type: "spring", stiffness: 460, damping: 34 }}
                    className="absolute inset-0 rounded-[6px] bg-white shadow-card-subtle"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-[6px] bg-ice-teal px-2 py-0.5 text-[10px] font-medium tabular-nums text-tech-teal">
          <span
            className="h-1.5 w-1.5 rounded-full bg-bright-teal"
            aria-hidden="true"
          />
          Live
        </span>
      </div>

      {/* Animated Interactive Canvas Body */}
      <div className="p-4 sm:p-5 min-h-[214px] flex flex-col justify-between">
        <AnimatePresence mode="wait">
          {activeTab === "portal" && (
            <motion.div
              key="portal"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
              className="space-y-3"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.07em] text-slate">
                    Next.js · TypeScript
                  </p>
                  <p className="text-sm font-semibold text-deep-navy">
                    Client Delivery Workspace
                  </p>
                </div>
                <span className="rounded-[6px] bg-tonal-pill px-2 py-0.5 text-[10px] font-medium tabular-nums text-deep-navy">
                  v1.4 Staging
                </span>
              </div>

              <div className="rounded-[9px] bg-light-surface/85 divide-y divide-border-subtle/70 text-xs">
                <div className="flex items-center justify-between px-3 py-2">
                  <span className="inline-flex items-center gap-2 font-medium text-deep-navy">
                    <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-ice-teal text-tech-teal">
                      <Check className="h-2.5 w-2.5" strokeWidth={2.5} />
                    </span>
                    Role-Scoped Views
                  </span>
                  <span className="font-medium text-tech-teal">Verified</span>
                </div>
                <div className="flex items-center justify-between px-3 py-2">
                  <span className="inline-flex items-center gap-2 font-medium text-deep-navy">
                    <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-ice-teal text-tech-teal">
                      <Check className="h-2.5 w-2.5" strokeWidth={2.5} />
                    </span>
                    Design System Tokens
                  </span>
                  <span className="font-medium text-[#2563EB]">Typed</span>
                </div>
              </div>

              <div className="space-y-1.5 pt-1">
                <div className="flex items-center justify-between text-[11px] tabular-nums">
                  <span className="text-slate">Milestone Progress</span>
                  <span className="font-semibold text-deep-navy">
                    Sprint 03 / 04
                  </span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-tonal-pill overflow-hidden">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
                    style={{ originX: 0 }}
                    className="h-full w-4/5 rounded-full bg-gradient-to-r from-deep-navy via-tech-teal to-bright-teal"
                  />
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "api" && (
            <motion.div
              key="api"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
              className="space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="rounded-[5px] bg-sky-slate px-1.5 py-0.5 text-[10px] font-semibold text-[#2563EB]">
                    POST
                  </span>
                  <span className="text-xs font-semibold tabular-nums text-deep-navy">
                    /api/v1/inquiries
                  </span>
                </div>
                <span className="rounded-[5px] bg-ice-teal px-2 py-0.5 text-[10px] font-medium tabular-nums text-tech-teal">
                  200 OK · 38ms
                </span>
              </div>

              <pre className="rounded-[9px] bg-deep-navy p-3.5 text-[11px] leading-[1.6] text-on-dark-muted overflow-x-auto font-mono">
                <code>
                  <span className="text-[#7CEBE0]">{"{"}</span>
                  {"\n  "}
                  <span className="text-white">&quot;status&quot;</span>:{" "}
                  <span className="text-[#2DD4BF]">&quot;accepted&quot;</span>,
                  {"\n  "}
                  <span className="text-white">&quot;idempotencyKey&quot;</span>:{" "}
                  <span className="text-[#7CEBE0]">&quot;inq_8f2a9c&quot;</span>,
                  {"\n  "}
                  <span className="text-white">&quot;schemaValidated&quot;</span>:{" "}
                  <span className="text-[#F59E0B]">true</span>
                  {"\n"}
                  <span className="text-[#7CEBE0]">{"}"}</span>
                </code>
              </pre>
            </motion.div>
          )}

          {activeTab === "webhook" && (
            <motion.div
              key="webhook"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
              className="space-y-2.5"
            >
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold text-deep-navy">
                  Event Delivery Log
                </p>
                <span className="rounded-[5px] bg-ice-teal px-2 py-0.5 text-[10px] font-medium text-tech-teal">
                  HMAC Verified
                </span>
              </div>

              <div className="space-y-2 text-[11px]">
                <div className="flex items-center justify-between rounded-[8px] bg-light-surface/90 px-3 py-2">
                  <span className="inline-flex items-center gap-2 font-medium text-deep-navy">
                    <span className="h-1.5 w-1.5 rounded-full bg-bright-teal" />
                    crm.contact.upserted
                  </span>
                  <span className="tabular-nums text-tech-teal font-medium">
                    200 · 41ms
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-[8px] bg-light-surface/90 px-3 py-2">
                  <span className="inline-flex items-center gap-2 font-medium text-deep-navy">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
                    billing.invoice.synced
                  </span>
                  <span className="tabular-nums text-tech-teal font-medium">
                    200 · 29ms
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-[8px] bg-light-surface/90 px-3 py-2">
                  <span className="inline-flex items-center gap-2 font-medium text-deep-navy">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#F59E0B]" />
                    audit.trail.archived
                  </span>
                  <span className="tabular-nums text-slate font-medium">
                    Queued
                  </span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom Delivery Sequence Footer */}
        <div className="mt-4 pt-3 border-t border-border-subtle/80 flex flex-wrap items-center justify-between gap-2 text-[10.5px] font-medium text-slate">
          <div className="flex items-center gap-1.5">
            {HERO_CONTENT.diagramLayers.map((layer, index) => (
              <span
                key={layer.step}
                className="inline-flex items-center gap-1.5"
              >
                <span
                  className={
                    index === 2
                      ? "text-tech-teal font-semibold"
                      : "text-deep-navy/85"
                  }
                >
                  {layer.label}
                </span>
                {index < HERO_CONTENT.diagramLayers.length - 1 && (
                  <span className="text-border-strong" aria-hidden="true">
                    &rarr;
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function HeroSection() {
  const pointerRef = useRef<FluidRibbonPointer>({
    x: 0.65,
    y: 0.45,
    active: false,
  });

  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    pointerRef.current.x = Math.min(
      1,
      Math.max(0, (event.clientX - rect.left) / rect.width)
    );
    pointerRef.current.y = Math.min(
      1,
      Math.max(0, (event.clientY - rect.top) / rect.height)
    );
    pointerRef.current.active = true;
  }

  function handlePointerLeave() {
    pointerRef.current.active = false;
  }

  return (
    <section
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28"
    >
      {/* Continuous Stripe-inspired Vertical Architectural Grid Spine */}
      <ArchitecturalGridRails />

      {/* Sweeping Mouse-Reactive Z-Space Fluid Kinetic Ribbon */}
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-full sm:w-[76%] lg:w-[60%] xl:w-[56%] opacity-25 sm:opacity-45 lg:opacity-100 [mask-image:linear-gradient(to_right,transparent_0%,rgba(0,0,0,0.08)_16%,rgba(0,0,0,0.82)_46%,black_78%)]"
        aria-hidden="true"
      >
        <FluidRibbon className="h-full w-full block" pointerRef={pointerRef} />
      </div>

      <div className="container-site relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Editorial Typography (7 cols) */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0, ease: EASE_OUT_EXPO }}
              className="inline-flex items-center gap-2.5 rounded-control bg-ice-teal/90 px-3 py-1.5 mb-7"
            >
              <span
                className="relative flex h-2 w-2 shrink-0"
                aria-hidden="true"
              >
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-bright-teal opacity-55" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-bright-teal" />
              </span>
              <span className="text-xs font-medium text-tech-teal">
                {HERO_CONTENT.eyebrow}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.44, delay: 0.08, ease: EASE_OUT_EXPO }}
              className="text-4xl sm:text-5xl lg:text-[56px] font-bold leading-[1.06] tracking-[-0.03em] text-deep-navy mb-6"
            >
              We Build Software{" "}
              <span className="bg-gradient-to-r from-deep-navy via-tech-teal to-bright-teal bg-clip-text text-transparent">
                That Moves Businesses Forward.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.44, delay: 0.16, ease: EASE_OUT_EXPO }}
              className="prose-measure text-lg text-[#475569] leading-[1.64] mb-9"
            >
              {HERO_CONTENT.supportingCopy}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.44, delay: 0.24, ease: EASE_OUT_EXPO }}
              className="flex flex-wrap items-center gap-4"
            >
              <Button
                href={HERO_CONTENT.primaryCta.href}
                variant="primary"
                size="lg"
                className="group hover:-translate-y-0.5 hover:shadow-card-hover"
              >
                <span>{HERO_CONTENT.primaryCta.label}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </Button>
              <Button
                href={HERO_CONTENT.secondaryCta.href}
                variant="secondary"
                size="lg"
                className="hover:-translate-y-0.5 bg-white/95"
              >
                {HERO_CONTENT.secondaryCta.label}
              </Button>
            </motion.div>
          </div>

          {/* Right Interactive Engineering Console Floating Over the Kinetic Ribbon */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22, ease: EASE_OUT_EXPO }}
            className="lg:col-span-5 flex lg:justify-end"
          >
            <HeroInteractiveConsole />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
