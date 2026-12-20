"use client";

import { ArrowRight, Check } from "lucide-react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import Link from "next/link";
import type { MouseEvent } from "react";
import {
  FadeInUp,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import { ParticleGlobe } from "@/components/visuals/ParticleGlobe";
import { SERVICES_CONTENT } from "@/data/home";

/** Card 1 Visual: Floating Miniature Web App over Soft Teal-to-Cobalt Ambient Glow */
function WebMicroUiCanvas() {
  return (
    <div
      className="relative h-[276px] w-full overflow-hidden border-t border-border-subtle bg-light-surface/65 bg-hairline-grid p-5 flex items-center justify-center"
      aria-hidden="true"
    >
      {/* Localized soft Aqua / Bright Teal / Electric Cobalt corner mesh */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(65%_70%_at_85%_15%,rgba(124,235,224,0.45)_0%,rgba(0,179,164,0.18)_42%,transparent_75%),radial-gradient(60%_65%_at_15%_90%,rgba(37,99,235,0.16)_0%,rgba(0,109,119,0.12)_48%,transparent_75%)]" />

      {/* Floating Crisp White Miniature Application Window */}
      <div className="relative z-10 w-full max-w-[292px] rounded-[11px] border border-white/90 bg-white shadow-ambient overflow-hidden transition-transform duration-300 ease-out group-hover:-translate-y-1">
        {/* Mini Window Top Bar */}
        <div className="flex items-center justify-between border-b border-border-subtle bg-light-surface/70 px-3.5 py-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-deep-navy/25" />
            <span className="h-2 w-2 rounded-full bg-tech-teal/45" />
            <span className="h-2 w-2 rounded-full bg-bright-teal/80" />
          </div>
          <span className="text-[10px] font-medium tabular-nums text-slate">
            portal.maven.app
          </span>
        </div>

        {/* Mini App Body: Typed Table / Form Preview */}
        <div className="p-3.5 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-semibold text-deep-navy">
              Client Release Queue
            </span>
            <span className="rounded-[5px] bg-ice-teal px-1.5 py-0.5 text-[10px] font-medium text-tech-teal">
              Next.js · TS
            </span>
          </div>

          <div className="rounded-[7px] border border-border-subtle bg-light-surface/55 divide-y divide-border-subtle text-[10.5px]">
            <div className="flex items-center justify-between px-2.5 py-1.5">
              <span className="inline-flex items-center gap-1.5 font-medium text-deep-navy">
                <span className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-full bg-ice-teal text-tech-teal">
                  <Check className="h-2.5 w-2.5" strokeWidth={2.5} />
                </span>
                Auth &amp; Roles UI
              </span>
              <span className="font-medium tabular-nums text-tech-teal">
                Ready
              </span>
            </div>

            <div className="flex items-center justify-between px-2.5 py-1.5">
              <span className="inline-flex items-center gap-1.5 font-medium text-deep-navy">
                <span className="h-2 w-2 rounded-full bg-[#2563EB]" />
                Reporting Table
              </span>
              <span className="font-medium tabular-nums text-[#2563EB]">
                Typed
              </span>
            </div>
          </div>

          {/* Live Build Status Bar animating smoothly on card hover */}
          <div className="pt-1 space-y-1.5">
            <div className="flex items-center justify-between text-[10px]">
              <span className="font-medium text-slate">Production Build</span>
              <span className="font-medium tabular-nums text-deep-navy">
                Passed
              </span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-light-surface overflow-hidden border border-border-subtle/80">
              <div className="h-full w-[76%] rounded-full bg-gradient-to-r from-deep-navy via-tech-teal to-[#2DD4BF] transition-all duration-500 ease-out group-hover:w-full" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Card 2 Visual: Holographic Frosted Architecture Card with Cursor Tilt & Specular Shimmer */
function BackendFrostedCanvas() {
  const prefersReducedMotion = useReducedMotion();

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const smoothX = useSpring(mouseX, { stiffness: 220, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 220, damping: 24 });

  const rotateX = useTransform(smoothY, [0, 1], [7, -7]);
  const rotateY = useTransform(smoothX, [0, 1], [-8, 8]);
  const sheenX = useTransform(smoothX, [0, 1], ["0%", "100%"]);
  const sheenY = useTransform(smoothY, [0, 1], ["0%", "100%"]);
  const specularBg = useMotionTemplate`radial-gradient(circle at ${sheenX} ${sheenY}, rgba(255, 255, 255, 0.72) 0%, rgba(124, 235, 224, 0.24) 36%, transparent 72%)`;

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

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative h-[276px] w-full overflow-hidden border-t border-border-subtle bg-[#EFF8F7] bg-hairline-grid p-5 flex items-center justify-center [perspective:900px]"
      aria-hidden="true"
    >
      {/* Soft Icy-Teal & Oceanic Radial Surface */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(75%_75%_at_50%_45%,rgba(124,235,224,0.36)_0%,rgba(0,179,164,0.12)_45%,rgba(14,59,92,0.06)_100%)]" />

      {/* Translucent Frosted Vertical Architecture Module */}
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : { rotateX, rotateY, transformStyle: "preserve-3d" }
        }
        className="relative z-10 w-[238px] rounded-[14px] border border-white/85 bg-white/76 backdrop-blur-md p-4 shadow-ambient overflow-hidden"
      >
        {/* Dynamic Cursor Specular Shimmer */}
        {!prefersReducedMotion && (
          <motion.div
            style={{ background: specularBg }}
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
          />
        )}

        <div className="relative space-y-3.5">
          {/* Top Row: Minimalist Geometric M Mark + Live Status */}
          <div className="flex items-center justify-between gap-2">
            <div className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] border border-border-subtle/80 bg-white/90 shadow-card-subtle">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="22 24 56 52"
                className="h-4 w-auto"
              >
                <polygon
                  points="22.64,24.80 33.44,24.80 50.00,41.36 43.52,47.84 32.72,37.04 32.72,62.96 44.24,51.44 44.24,62.96 32.00,75.20 22.64,75.20"
                  fill="#0B1F33"
                />
                <polygon
                  points="77.36,24.80 66.56,24.80 50.00,41.36 56.48,47.84 67.28,37.04 67.28,62.96 55.76,51.44 55.76,62.96 68.00,75.20 77.36,75.20"
                  fill="#0B1F33"
                />
                <polygon
                  points="67.28,37.04 67.28,58.64 61.88,53.24"
                  fill="#00B3A4"
                />
                <polygon
                  points="67.28,37.04 56.48,47.84 61.88,53.24 67.28,47.84"
                  fill="#006D77"
                />
              </svg>
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-[6px] border border-tech-teal/20 bg-ice-teal/90 px-2 py-0.5 text-[10.5px] font-medium tabular-nums text-tech-teal">
              <span className="relative flex h-1.5 w-1.5">
                {!prefersReducedMotion && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-bright-teal opacity-60" />
                )}
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-bright-teal" />
              </span>
              200 OK · 38ms
            </span>
          </div>

          {/* Core Service Title */}
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-slate">
              Core API Engine
            </p>
            <p className="text-xs font-semibold text-deep-navy mt-0.5">
              Typed Service &amp; Data Layer
            </p>
          </div>

          {/* Compact Architectural Specification Rows */}
          <div className="space-y-1.5 text-[10.5px]">
            <div className="flex items-center justify-between rounded-[6px] border border-border-subtle/80 bg-white/85 px-2.5 py-1.5">
              <span className="text-slate">Auth Guard</span>
              <span className="font-medium text-deep-navy">RBAC · JWT</span>
            </div>
            <div className="flex items-center justify-between rounded-[6px] border border-border-subtle/80 bg-white/85 px-2.5 py-1.5">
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

/** Card 3 Visual: Interactive Particle Dot-Matrix Globe */
function IntegrationGlobeCanvas() {
  return (
    <div
      className="relative h-[276px] w-full overflow-hidden border-t border-border-subtle bg-white"
      aria-hidden="true"
    >
      <ParticleGlobe className="h-full w-full block" />

      {/* Understated Floating Hub Legend Chips */}
      <div className="pointer-events-none absolute inset-x-4 bottom-3.5 flex items-center justify-center gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-[6px] border border-border-subtle bg-white/92 backdrop-blur-sm px-2 py-0.5 text-[10px] font-medium text-deep-navy shadow-card-subtle">
          <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
          CRM
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-[6px] border border-tech-teal/20 bg-white/92 backdrop-blur-sm px-2 py-0.5 text-[10px] font-medium text-tech-teal shadow-card-subtle">
          <span className="h-1.5 w-1.5 rounded-full bg-tech-teal" />
          REST API
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-[6px] border border-border-subtle bg-white/92 backdrop-blur-sm px-2 py-0.5 text-[10px] font-medium text-deep-navy shadow-card-subtle">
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
    <section className="bg-white py-20 lg:py-24">
      <div className="container-site">
        {/* Section Header */}
        <FadeInUp className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12 lg:mb-14">
          <div className="lg:col-span-8">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-tech-teal mb-3">
              {SERVICES_CONTENT.eyebrow}
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold leading-[1.18] tracking-[-0.025em] text-deep-navy mb-4">
              {SERVICES_CONTENT.heading}
            </h2>
            <p className="prose-measure text-base text-slate">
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
        <StaggerGroup className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {SERVICES_CONTENT.coreServices.map((service) => (
            <StaggerItem key={service.slug} className="flex">
              <article className="group flex flex-col justify-between w-full overflow-hidden rounded-panel border border-border-subtle bg-white shadow-card-subtle transition-all duration-200 hover:-translate-y-0.5 hover:border-tech-teal/45 hover:shadow-card-hover">
                {/* Top Editorial Specification */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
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

                    <h3 className="text-xl font-semibold leading-[1.28] tracking-[-0.015em] text-deep-navy mb-2.5">
                      {service.title}
                    </h3>

                    <p className="text-sm text-slate leading-[1.62] mb-5">
                      {service.description}
                    </p>
                  </div>

                  <ul className="flex flex-wrap gap-1.5">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="rounded-[6px] border border-border-subtle bg-light-surface px-2.5 py-1 text-[11px] font-medium text-deep-navy"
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
          <div className="mt-8 rounded-surface border border-border-subtle bg-light-surface p-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-center">
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-deep-navy">
                  {SERVICES_CONTENT.additionalNoteLabel}
                </p>
                <p className="text-sm text-slate mt-1">
                  {SERVICES_CONTENT.additionalNoteDescription}
                </p>
              </div>

              <ul className="lg:col-span-7 flex flex-wrap gap-2.5 text-sm font-medium text-deep-navy">
                {SERVICES_CONTENT.additionalCapabilities.map((capability) => (
                  <li
                    key={capability}
                    className="inline-flex items-center gap-2 rounded-control border border-border-subtle bg-white px-3 py-1.5 text-xs font-medium text-deep-navy"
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
