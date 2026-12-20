"use client";

import { ArrowRight } from "lucide-react";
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
import { MavenLogo } from "@/components/MavenLogo";
import {
  FadeInUp,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import { ArchitecturalGridRails } from "@/components/visuals/ArchitecturalGridRails";
import { ParticleGlobe } from "@/components/visuals/ParticleGlobe";
import { SERVICES_CONTENT } from "@/data/home";

/**
 * Study 01 — Kinetic Architectural Planes
 * Pure Swiss geometric planes drifting with slow pointer parallax over misty oceanic light.
 */
function WebArchitectureStudy() {
  const prefersReducedMotion = useReducedMotion();
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const smoothX = useSpring(mouseX, { stiffness: 70, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 70, damping: 24 });

  const backShiftX = useTransform(smoothX, [0, 1], [-8, 8]);
  const backShiftY = useTransform(smoothY, [0, 1], [-6, 6]);
  const frontShiftX = useTransform(smoothX, [0, 1], [10, -10]);
  const frontShiftY = useTransform(smoothY, [0, 1], [8, -8]);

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
      className="relative h-[280px] w-full overflow-hidden border-t border-border-subtle/75 bg-[#F4F9FB] flex items-center justify-center"
      aria-hidden="true"
    >
      {/* Luminous Artwork Spectrum mesh: Electric Cyan + Cobalt/Indigo + whisper of Warm Amber/Peach */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(68%_74%_at_82%_16%,rgba(34,211,238,0.44)_0%,rgba(6,182,212,0.18)_42%,transparent_76%),radial-gradient(64%_70%_at_14%_84%,rgba(37,99,235,0.28)_0%,rgba(79,70,229,0.14)_44%,transparent_76%),radial-gradient(48%_52%_at_92%_92%,rgba(245,158,11,0.22)_0%,rgba(251,113,133,0.12)_45%,transparent_74%)]" />

      {/* Architectural SVG Hairline Grid */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 360 280"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <line
          x1="90"
          y1="0"
          x2="90"
          y2="280"
          stroke="#0B1F33"
          strokeOpacity="0.06"
          strokeWidth="1"
        />
        <line
          x1="270"
          y1="0"
          x2="270"
          y2="280"
          stroke="#0B1F33"
          strokeOpacity="0.06"
          strokeWidth="1"
        />
        <line
          x1="0"
          y1="92"
          x2="360"
          y2="92"
          stroke="#0B1F33"
          strokeOpacity="0.06"
          strokeWidth="1"
        />
        <line
          x1="0"
          y1="188"
          x2="360"
          y2="188"
          stroke="#0B1F33"
          strokeOpacity="0.06"
          strokeWidth="1"
        />
      </svg>

      {/* Back Structural Plane */}
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : { x: backShiftX, y: backShiftY }
        }
        className="absolute h-[144px] w-[206px] -translate-x-5 -translate-y-4 rounded-[12px] border border-tech-teal/15 bg-white/55 backdrop-blur-sm"
      />

      {/* Middle Precision Plane */}
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : { x: frontShiftX, y: frontShiftY }
        }
        className="relative z-10 h-[146px] w-[224px] translate-x-3 translate-y-3 rounded-[12px] border border-white/95 bg-white/88 backdrop-blur-md p-6 shadow-ambient flex flex-col justify-between"
      >
        <div className="flex items-center justify-between">
          <span className="h-[2px] w-10 bg-deep-navy/75" />
          <span className="h-[2px] w-5 bg-bright-teal" />
        </div>

        <div className="grid grid-cols-12 gap-2.5">
          <div className="col-span-4 space-y-2">
            <div className="h-1.5 w-full rounded-full bg-tech-teal/35" />
            <div className="h-1.5 w-3/4 rounded-full bg-deep-navy/10" />
            <div className="h-1.5 w-5/6 rounded-full bg-deep-navy/10" />
          </div>
          <div className="col-span-8 space-y-2">
            <div className="h-10 rounded-[6px] bg-light-surface/90 border border-border-subtle/60" />
            <div className="h-1.5 w-2/3 rounded-full bg-deep-navy/15" />
          </div>
        </div>

        <div className="h-px w-full bg-gradient-to-r from-deep-navy/25 via-tech-teal/40 to-transparent" />
      </motion.div>
    </div>
  );
}

/**
 * Study 02 — Frosted Architectural Monolith
 * Serene translucent vertical plane with slow buttery tilt & optical specular drift.
 */
function BackendMonolithStudy() {
  const prefersReducedMotion = useReducedMotion();

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const smoothX = useSpring(mouseX, { stiffness: 75, damping: 26 });
  const smoothY = useSpring(mouseY, { stiffness: 75, damping: 26 });

  const rotateX = useTransform(smoothY, [0, 1], [6, -6]);
  const rotateY = useTransform(smoothX, [0, 1], [-7, 7]);
  const sheenX = useTransform(smoothX, [0, 1], ["0%", "100%"]);
  const sheenY = useTransform(smoothY, [0, 1], ["0%", "100%"]);
  const specularBg = useMotionTemplate`radial-gradient(circle at ${sheenX} ${sheenY}, rgba(255, 255, 255, 0.86) 0%, rgba(34, 211, 238, 0.28) 36%, transparent 72%)`;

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
      className="relative h-[280px] w-full overflow-hidden border-t border-border-subtle/75 bg-[#EAF6F9] flex items-center justify-center [perspective:1000px]"
      aria-hidden="true"
    >
      {/* Bright Aqua + Electric Blue / Indigo luminous radial caustic */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                opacity: [0.82, 1, 0.82],
                scale: [1, 1.045, 1],
              }
        }
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(68%_70%_at_30%_26%,rgba(34,211,238,0.44)_0%,rgba(6,182,212,0.18)_44%,transparent_76%),radial-gradient(70%_72%_at_78%_80%,rgba(37,99,235,0.30)_0%,rgba(79,70,229,0.18)_45%,transparent_78%)]"
      />

      {/* Quiet Vertical Frosted Monolith */}
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : { rotateX, rotateY, transformStyle: "preserve-3d" }
        }
        className="relative z-10 h-[196px] w-[172px] rounded-[14px] border border-white/90 bg-white/74 backdrop-blur-md p-6 shadow-ambient overflow-hidden flex flex-col justify-between"
      >
        {!prefersReducedMotion && (
          <motion.div
            style={{ background: specularBg }}
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
        )}

        <div className="relative flex items-center justify-between">
          <MavenLogo
            variant="dark"
            markOnly
            className="[&>svg]:h-7 [&>svg]:w-7"
          />
          <span className="text-[10px] font-medium tabular-nums tracking-[0.08em] text-tech-teal/80 uppercase">
            Core
          </span>
        </div>

        {/* Minimal Architectural Strata Lines */}
        <div className="relative space-y-3">
          <div className="space-y-1.5">
            <div className="h-[2px] w-full bg-gradient-to-r from-deep-navy/40 via-tech-teal/35 to-transparent" />
            <div className="h-[2px] w-4/5 bg-gradient-to-r from-tech-teal/45 to-transparent" />
            <div className="h-[2px] w-3/5 bg-gradient-to-r from-bright-teal/55 to-transparent" />
          </div>
          <p className="text-[10px] font-medium tracking-[0.06em] uppercase text-slate">
            Typed · Isolated · Resilient
          </p>
        </div>
      </motion.div>
    </div>
  );
}

/**
 * Study 03 — Pure Rotating Particle Sphere in White Negative Space
 */
function IntegrationSphereStudy() {
  return (
    <div className="relative h-[280px] w-full overflow-hidden border-t border-border-subtle/75 bg-white">
      <ParticleGlobe className="h-full w-full block" />
    </div>
  );
}

function ServiceArtStudy({ slug }: { slug: string }) {
  if (slug === "web-development") {
    return <WebArchitectureStudy />;
  }
  if (slug === "backend-engineering") {
    return <BackendMonolithStudy />;
  }
  return <IntegrationSphereStudy />;
}

export function ServicesSection() {
  return (
    <section className="relative bg-white py-24 lg:py-32 overflow-hidden">
      <ArchitecturalGridRails />

      <div className="container-site relative z-10">
        {/* Section Header */}
        <FadeInUp className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-14 lg:mb-16">
          <div className="lg:col-span-8">
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-tech-teal mb-4">
              {SERVICES_CONTENT.eyebrow}
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold leading-[1.16] tracking-[-0.025em] text-deep-navy mb-4">
              {SERVICES_CONTENT.heading}
            </h2>
            <p className="prose-measure text-base text-[#475569] leading-[1.68]">
              {SERVICES_CONTENT.intro}
            </p>
          </div>

          <div className="lg:col-span-4 lg:flex lg:justify-end">
            <Link
              href={SERVICES_CONTENT.allServicesLink.href}
              className="group inline-flex items-center gap-2 text-sm font-medium text-tech-teal hover:text-tech-teal-hover transition-colors duration-300"
            >
              <span>{SERVICES_CONTENT.allServicesLink.label}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1"
                strokeWidth={1.6}
                aria-hidden="true"
              />
            </Link>
          </div>
        </FadeInUp>

        {/* 3-Column Museum-Grade Bento Showcase */}
        <StaggerGroup className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {SERVICES_CONTENT.coreServices.map((service) => (
            <StaggerItem key={service.slug} className="flex">
              <article className="group flex flex-col w-full overflow-hidden rounded-panel border border-border-subtle/70 bg-white transition-colors duration-500 hover:border-tech-teal/35">
                <div className="p-7 sm:p-8 flex-1 flex flex-col">
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-xs font-medium tabular-nums text-tech-teal">
                      {service.number}
                    </span>
                    <Link
                      href={`/services#${service.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-medium text-slate hover:text-tech-teal transition-colors duration-300"
                    >
                      <span>Explore</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:translate-x-0.5"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                    </Link>
                  </div>

                  <h3 className="text-xl font-semibold leading-[1.28] tracking-[-0.015em] text-deep-navy lg:min-h-[3.25rem] mb-2.5">
                    {service.title}
                  </h3>

                  <p className="text-sm text-[#475569] leading-[1.66] lg:min-h-[4.75rem] mb-6">
                    {service.description}
                  </p>

                  <ul className="flex flex-wrap content-start gap-1.5">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="rounded-[6px] bg-tonal-pill px-2.5 py-1 text-[11px] font-medium text-deep-navy/90"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <ServiceArtStudy slug={service.slug} />
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>

        {/* Quiet Additional Capabilities Strip */}
        <FadeInUp delay={0.12}>
          <div className="mt-10 rounded-surface bg-light-surface px-6 py-6 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-center">
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-deep-navy">
                  {SERVICES_CONTENT.additionalNoteLabel}
                </p>
                <p className="text-sm text-slate mt-1">
                  {SERVICES_CONTENT.additionalNoteDescription}
                </p>
              </div>

              <ul className="lg:col-span-7 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-deep-navy">
                {SERVICES_CONTENT.additionalCapabilities.map((capability) => (
                  <li key={capability} className="inline-flex items-center gap-2">
                    <span
                      className="h-1 w-1 rounded-full bg-tech-teal shrink-0"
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
