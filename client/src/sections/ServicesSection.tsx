"use client";

import { ArrowRight, Check, RefreshCw } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import Link from "next/link";
import { type MouseEvent, useState } from "react";
import { MavenLogo } from "@/components/MavenLogo";
import {
  EASE_OUT_EXPO,
  FadeInUp,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import { ArchitecturalGridRails } from "@/components/visuals/ArchitecturalGridRails";
import { ParticleGlobe } from "@/components/visuals/ParticleGlobe";
import { SERVICES_CONTENT } from "@/data/home";
import { cn } from "@/lib/cn";

type QueueFilter = "all" | "ready" | "typed";

const QUEUE_ITEMS = [
  { id: "auth", label: "Auth & Roles UI", state: "ready" as const, tag: "Ready" },
  {
    id: "table",
    label: "Reporting Table",
    state: "typed" as const,
    tag: "Typed",
  },
  {
    id: "handoff",
    label: "QA Acceptance",
    state: "ready" as const,
    tag: "Ready",
  },
] as const;

/** Card 1 Visual: Interactive Miniature Web App over Soft Teal-to-Cobalt Glow */
function WebMicroUiCanvas() {
  const [filter, setFilter] = useState<QueueFilter>("all");
  const visibleItems =
    filter === "all"
      ? QUEUE_ITEMS.slice(0, 2)
      : QUEUE_ITEMS.filter((item) => item.state === filter);

  return (
    <div className="relative h-[276px] w-full overflow-hidden border-t border-border-subtle/80 bg-light-surface/65 bg-hairline-grid p-5 flex items-center justify-center">
      {/* Localized soft Aqua / Bright Teal / Electric Cobalt corner mesh */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(65%_70%_at_85%_15%,rgba(124,235,224,0.45)_0%,rgba(0,179,164,0.18)_42%,transparent_75%),radial-gradient(60%_65%_at_15%_90%,rgba(37,99,235,0.16)_0%,rgba(0,109,119,0.12)_48%,transparent_75%)]"
        aria-hidden="true"
      />

      {/* Floating Crisp White Miniature Application Window */}
      <div className="relative z-10 w-full max-w-[296px] rounded-[11px] border border-white/90 bg-white shadow-ambient overflow-hidden transition-transform duration-300 ease-out group-hover:-translate-y-1">
        {/* Mini Window Top Bar with Interactive Filter Tabs */}
        <div className="flex items-center justify-between border-b border-border-subtle/80 bg-light-surface/75 px-3 py-2">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-deep-navy/25" />
            <span className="h-2 w-2 rounded-full bg-tech-teal/45" />
            <span className="h-2 w-2 rounded-full bg-bright-teal/80" />
          </div>

          <div className="inline-flex items-center gap-0.5 rounded-[5px] bg-white/90 p-0.5 text-[10px]">
            {(["all", "ready", "typed"] as const).map((tab) => {
              const active = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={cn(
                    "relative rounded-[4px] px-1.5 py-0.5 font-medium capitalize transition-colors cursor-pointer",
                    active ? "text-tech-teal" : "text-slate hover:text-deep-navy"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="bento-web-filter"
                      transition={{
                        type: "spring",
                        stiffness: 480,
                        damping: 34,
                      }}
                      className="absolute inset-0 rounded-[4px] bg-ice-teal"
                    />
                  )}
                  <span className="relative z-10">{tab}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Mini App Body */}
        <div className="p-3.5 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-semibold text-deep-navy">
              Client Release Queue
            </span>
            <span className="rounded-[5px] bg-ice-teal px-1.5 py-0.5 text-[10px] font-medium text-tech-teal">
              Next.js · TS
            </span>
          </div>

          <div className="rounded-[7px] bg-light-surface/65 divide-y divide-border-subtle/70 text-[10.5px] min-h-[62px]">
            <AnimatePresence mode="popLayout" initial={false}>
              {visibleItems.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
                  className="flex items-center justify-between px-2.5 py-1.5"
                >
                  <span className="inline-flex items-center gap-1.5 font-medium text-deep-navy">
                    {item.state === "ready" ? (
                      <span className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-full bg-ice-teal text-tech-teal">
                        <Check className="h-2.5 w-2.5" strokeWidth={2.5} />
                      </span>
                    ) : (
                      <span className="h-2 w-2 rounded-full bg-[#2563EB] ml-0.5 mr-0.5" />
                    )}
                    {item.label}
                  </span>
                  <span
                    className={cn(
                      "font-medium tabular-nums",
                      item.state === "ready"
                        ? "text-tech-teal"
                        : "text-[#2563EB]"
                    )}
                  >
                    {item.tag}
                  </span>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Live Build Status Bar */}
          <div className="pt-1 space-y-1.5">
            <div className="flex items-center justify-between text-[10px]">
              <span className="font-medium text-slate">Production Build</span>
              <span className="font-medium tabular-nums text-deep-navy">
                Passed
              </span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-tonal-pill overflow-hidden">
              <div className="h-full w-[78%] rounded-full bg-gradient-to-r from-deep-navy via-tech-teal to-[#2DD4BF] transition-all duration-500 ease-out group-hover:w-full" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const SAMPLE_LATENCIES = [38, 34, 41, 36] as const;

/** Card 2 Visual: Interactive Holographic Frosted Card with 3D Cursor Tilt & Live Ping */
function BackendFrostedCanvas() {
  const prefersReducedMotion = useReducedMotion();
  const [pingIndex, setPingIndex] = useState(0);
  const [isPinging, setIsPinging] = useState(false);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const smoothX = useSpring(mouseX, { stiffness: 220, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 220, damping: 24 });

  const rotateX = useTransform(smoothY, [0, 1], [7, -7]);
  const rotateY = useTransform(smoothX, [0, 1], [-8, 8]);
  const sheenX = useTransform(smoothX, [0, 1], ["0%", "100%"]);
  const sheenY = useTransform(smoothY, [0, 1], ["0%", "100%"]);
  const specularBg = useMotionTemplate`radial-gradient(circle at ${sheenX} ${sheenY}, rgba(255, 255, 255, 0.78) 0%, rgba(124, 235, 224, 0.26) 36%, transparent 72%)`;

  function handleMouseMove(event: MouseEvent<HTMLDivElement>) {
    if (prefersReducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    mouseX.set((event.clientX - rect.left) / rect.width);
    mouseY.set((event.clientY - rect.top) / rect.height);
  }

  function handleMouseLeave() {
    mouseX.set(0.5);
    mouseY.set(0.5);
  }

  function handlePing() {
    setIsPinging(true);
    setPingIndex((prev) => (prev + 1) % SAMPLE_LATENCIES.length);
    window.setTimeout(() => setIsPinging(false), 320);
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative h-[276px] w-full overflow-hidden border-t border-border-subtle/80 bg-[#EFF8F7] bg-hairline-grid p-5 flex items-center justify-center [perspective:900px]"
    >
      {/* Soft Icy-Teal & Oceanic Radial Surface */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(75%_75%_at_50%_45%,rgba(124,235,224,0.36)_0%,rgba(0,179,164,0.12)_45%,rgba(14,59,92,0.06)_100%)]"
        aria-hidden="true"
      />

      {/* Translucent Frosted Vertical Architecture Module */}
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : { rotateX, rotateY, transformStyle: "preserve-3d" }
        }
        className="relative z-10 w-[244px] rounded-[14px] border border-white/85 bg-white/78 backdrop-blur-md p-4 shadow-ambient overflow-hidden"
      >
        {/* Dynamic Cursor Specular Shimmer */}
        {!prefersReducedMotion && (
          <motion.div
            style={{ background: specularBg }}
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
            aria-hidden="true"
          />
        )}

        <div className="relative space-y-3.5">
          {/* Top Row: Geometric M Mark + Interactive Ping Pill */}
          <div className="flex items-center justify-between gap-2">
            <div className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] bg-white/95 shadow-card-subtle">
              <MavenLogo
                variant="dark"
                markOnly
                className="[&>svg]:h-6 [&>svg]:w-6"
              />
            </div>

            <button
              type="button"
              onClick={handlePing}
              title="Simulate API health check"
              className="inline-flex items-center gap-1.5 rounded-[6px] bg-ice-teal px-2 py-0.5 text-[10.5px] font-medium tabular-nums text-tech-teal transition-colors hover:bg-[#d5f2ee] cursor-pointer"
            >
              <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                {!prefersReducedMotion && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-bright-teal opacity-60" />
                )}
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-bright-teal" />
              </span>
              <span>200 OK · {SAMPLE_LATENCIES[pingIndex]}ms</span>
              <RefreshCw
                className={cn(
                  "h-2.5 w-2.5 text-tech-teal/80 transition-transform duration-300",
                  isPinging && "rotate-180"
                )}
                strokeWidth={2}
                aria-hidden="true"
              />
            </button>
          </div>

          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-slate">
              Core API Engine
            </p>
            <p className="text-xs font-semibold text-deep-navy mt-0.5">
              Typed Service &amp; Data Layer
            </p>
          </div>

          <div className="space-y-1.5 text-[10.5px]">
            <div className="flex items-center justify-between rounded-[6px] bg-white/88 px-2.5 py-1.5">
              <span className="text-slate">Auth Guard</span>
              <span className="font-medium text-deep-navy">RBAC · JWT</span>
            </div>
            <div className="flex items-center justify-between rounded-[6px] bg-white/88 px-2.5 py-1.5">
              <span className="text-slate">Database</span>
              <span className="inline-flex items-center gap-1.5 font-medium text-deep-navy">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F59E0B]" />
                Schema Validated
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

/** Card 3 Visual: Interactive Cursor-Reactive & Drag-Spinnable Particle Globe */
function IntegrationGlobeCanvas() {
  return (
    <div className="relative h-[276px] w-full overflow-hidden border-t border-border-subtle/80 bg-white">
      <ParticleGlobe className="h-full w-full block" />

      <div
        className="pointer-events-none absolute top-3 right-3 rounded-[6px] bg-tonal-pill/90 px-2 py-0.5 text-[9.5px] font-medium text-slate"
        aria-hidden="true"
      >
        Drag to rotate
      </div>

      {/* Understated Floating Hub Legend Chips */}
      <div
        className="pointer-events-none absolute inset-x-4 bottom-3.5 flex items-center justify-center gap-2"
        aria-hidden="true"
      >
        <span className="inline-flex items-center gap-1.5 rounded-[6px] bg-white/92 backdrop-blur-sm px-2.5 py-0.5 text-[10px] font-medium text-deep-navy shadow-card-subtle">
          <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
          CRM
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-[6px] bg-ice-teal/95 backdrop-blur-sm px-2.5 py-0.5 text-[10px] font-medium text-tech-teal shadow-card-subtle">
          <span className="h-1.5 w-1.5 rounded-full bg-tech-teal" />
          REST API
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-[6px] bg-white/92 backdrop-blur-sm px-2.5 py-0.5 text-[10px] font-medium text-deep-navy shadow-card-subtle">
          <span className="h-1.5 w-1.5 rounded-full bg-bright-teal" />
          Cloud
        </span>
      </div>
    </div>
  );
}

function BentoVisual({ slug }: { slug: string }) {
  if (slug === "web-development") {
    return <WebMicroUiCanvas />;
  }
  if (slug === "backend-engineering") {
    return <BackendFrostedCanvas />;
  }
  return <IntegrationGlobeCanvas />;
}

export function ServicesSection() {
  return (
    <section className="relative bg-white py-20 lg:py-24 overflow-hidden">
      <ArchitecturalGridRails />

      <div className="container-site relative z-10">
        {/* Section Header */}
        <FadeInUp className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12 lg:mb-14">
          <div className="lg:col-span-8">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-tech-teal mb-3">
              {SERVICES_CONTENT.eyebrow}
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold leading-[1.18] tracking-[-0.025em] text-deep-navy mb-4">
              {SERVICES_CONTENT.heading}
            </h2>
            <p className="prose-measure text-base text-[#475569]">
              {SERVICES_CONTENT.intro}
            </p>
          </div>

          <div className="lg:col-span-4 lg:flex lg:justify-end">
            <Link
              href={SERVICES_CONTENT.allServicesLink.href}
              className="group inline-flex items-center gap-2 text-sm font-medium text-tech-teal hover:text-tech-teal-hover transition-colors duration-150"
            >
              <span>{SERVICES_CONTENT.allServicesLink.label}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </Link>
          </div>
        </FadeInUp>

        {/* 3-Column Living Bento Showcase */}
        <StaggerGroup className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {SERVICES_CONTENT.coreServices.map((service) => (
            <StaggerItem key={service.slug} className="flex">
              <article className="group flex flex-col w-full overflow-hidden rounded-panel border border-border-subtle/75 bg-white shadow-card-subtle transition-all duration-200 hover:-translate-y-0.5 hover:border-tech-teal/40 hover:shadow-card-hover">
                {/* Top Editorial Specification — consistent horizontal baselines across all 3 cards */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col">
                  <div className="flex items-center justify-between gap-2 mb-3.5">
                    <span className="text-xs font-semibold tabular-nums text-tech-teal">
                      {service.number}
                    </span>
                    <Link
                      href={`/services#${service.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-medium text-tech-teal hover:text-tech-teal-hover transition-colors"
                    >
                      <span>Explore</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </Link>
                  </div>

                  <h3 className="text-xl font-semibold leading-[1.28] tracking-[-0.015em] text-deep-navy lg:min-h-[3.25rem] mb-2.5">
                    {service.title}
                  </h3>

                  <p className="text-sm text-[#475569] leading-[1.62] lg:min-h-[4.6rem] mb-5">
                    {service.description}
                  </p>

                  <ul className="flex flex-wrap content-start gap-1.5">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="rounded-[6px] bg-tonal-pill px-2.5 py-1 text-[11px] font-medium text-deep-navy"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom Living Interactive Art Canvas */}
                <BentoVisual slug={service.slug} />
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>

        {/* Compact Understated Additional Capabilities Bar */}
        <FadeInUp delay={0.1}>
          <div className="mt-8 rounded-surface bg-light-surface p-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-center">
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-deep-navy">
                  {SERVICES_CONTENT.additionalNoteLabel}
                </p>
                <p className="text-sm text-slate mt-1">
                  {SERVICES_CONTENT.additionalNoteDescription}
                </p>
              </div>

              <ul className="lg:col-span-7 flex flex-wrap gap-2 text-sm font-medium text-deep-navy">
                {SERVICES_CONTENT.additionalCapabilities.map((capability) => (
                  <li
                    key={capability}
                    className="inline-flex items-center gap-2 rounded-control bg-white px-3 py-1.5 text-xs font-medium text-deep-navy shadow-card-subtle"
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-bright-teal shrink-0"
                      aria-hidden="true"
                    />
                    <span>{capability}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </FadeInUp>
      </div>
    </section>
  );
}
