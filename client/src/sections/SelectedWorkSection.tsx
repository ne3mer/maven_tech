"use client";

import { ArrowRight } from "lucide-react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
} from "motion/react";
import Link from "next/link";
import type { MouseEvent, ReactNode } from "react";
import {
  FadeInUp,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import { ArchitecturalGridRails } from "@/components/visuals/ArchitecturalGridRails";
import { SELECTED_WORK_CONTENT } from "@/data/home";

function QuietSpotlightPlate({ children }: { children: ReactNode }) {
  const prefersReducedMotion = useReducedMotion();
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);

  const spotlight = useMotionTemplate`radial-gradient(380px circle at ${mouseX}px ${mouseY}px, rgba(0, 179, 164, 0.055), transparent 72%)`;

  function handleMouseMove(event: MouseEvent<HTMLElement>) {
    if (prefersReducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set(event.clientX - rect.left);
    mouseY.set(event.clientY - rect.top);
  }

  return (
    <article
      onMouseMove={handleMouseMove}
      className="group relative overflow-hidden rounded-panel border border-border-subtle/70 bg-white transition-colors duration-500 hover:border-tech-teal/35 flex flex-col w-full"
    >
      {!prefersReducedMotion && (
        <motion.div
          style={{ background: spotlight }}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          aria-hidden="true"
        />
      )}
      {children}
    </article>
  );
}

/**
 * Minimalist Swiss technical schematic plates — zero fake dashboard chrome.
 */
function ArchitecturalSchematicPlate({ id }: { id: string }) {
  if (id === "reference-b2b-api-foundation") {
    return (
      <div
        className="relative h-[156px] border-b border-border-subtle/75 bg-[#F8FBFA] overflow-hidden flex items-center justify-center px-8"
        aria-hidden="true"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 460 120"
          className="w-full max-w-[420px] h-auto"
        >
          {/* Quiet horizontal datum */}
          <line
            x1="20"
            y1="60"
            x2="440"
            y2="60"
            stroke="#0B1F33"
            strokeOpacity="0.14"
            strokeWidth="1"
          />
          <line
            x1="120"
            y1="60"
            x2="340"
            y2="60"
            stroke="#006D77"
            strokeOpacity="0.45"
            strokeWidth="1.25"
          />
          {/* Node 1: Intake */}
          <rect
            x="38"
            y="40"
            width="82"
            height="40"
            rx="6"
            fill="#FFFFFF"
            stroke="#DCE4EC"
          />
          <circle cx="54" cy="60" r="3" fill="#0B1F33" />
          <line
            x1="66"
            y1="60"
            x2="104"
            y2="60"
            stroke="#0B1F33"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />

          {/* Node 2: Queue / Validation */}
          <rect
            x="184"
            y="34"
            width="92"
            height="52"
            rx="6"
            fill="#FFFFFF"
            stroke="#006D77"
            strokeOpacity="0.4"
          />
          <circle cx="202" cy="60" r="3.5" fill="#006D77" />
          <line
            x1="216"
            y1="55"
            x2="258"
            y2="55"
            stroke="#006D77"
            strokeOpacity="0.65"
            strokeWidth="1.5"
          />
          <line
            x1="216"
            y1="65"
            x2="246"
            y2="65"
            stroke="#0B1F33"
            strokeOpacity="0.2"
            strokeWidth="1.5"
          />

          {/* Node 3: CRM Sync */}
          <rect
            x="340"
            y="40"
            width="82"
            height="40"
            rx="6"
            fill="#FFFFFF"
            stroke="#DCE4EC"
          />
          <circle cx="356" cy="60" r="3" fill="#00B3A4" />
          <line
            x1="368"
            y1="60"
            x2="406"
            y2="60"
            stroke="#00B3A4"
            strokeOpacity="0.7"
            strokeWidth="1.5"
          />
        </svg>
      </div>
    );
  }

  return (
    <div
      className="relative h-[156px] border-b border-border-subtle/75 bg-[#F8FBFA] overflow-hidden flex items-center justify-center px-8"
      aria-hidden="true"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 460 120"
        className="w-full max-w-[420px] h-auto"
      >
        {/* Minimal modular layout wire schematic */}
        <rect
          x="52"
          y="20"
          width="356"
          height="80"
          rx="8"
          fill="#FFFFFF"
          stroke="#DCE4EC"
        />
        <line
          x1="152"
          y1="20"
          x2="152"
          y2="100"
          stroke="#DCE4EC"
          strokeWidth="1"
        />
        <line
          x1="152"
          y1="48"
          x2="408"
          y2="48"
          stroke="#DCE4EC"
          strokeWidth="1"
        />
        {/* Sidebar quiet lines */}
        <line
          x1="72"
          y1="42"
          x2="128"
          y2="42"
          stroke="#006D77"
          strokeOpacity="0.65"
          strokeWidth="2"
        />
        <line
          x1="72"
          y1="58"
          x2="116"
          y2="58"
          stroke="#0B1F33"
          strokeOpacity="0.18"
          strokeWidth="2"
        />
        <line
          x1="72"
          y1="74"
          x2="122"
          y2="74"
          stroke="#0B1F33"
          strokeOpacity="0.18"
          strokeWidth="2"
        />
        {/* Content plane markers */}
        <line
          x1="174"
          y1="34"
          x2="262"
          y2="34"
          stroke="#0B1F33"
          strokeOpacity="0.55"
          strokeWidth="2"
        />
        <circle cx="386" cy="34" r="3" fill="#00B3A4" />
        <rect
          x="174"
          y="60"
          width="100"
          height="24"
          rx="4"
          fill="#F4F7F9"
        />
        <rect
          x="286"
          y="60"
          width="100"
          height="24"
          rx="4"
          fill="#E6F7F5"
        />
      </svg>
    </div>
  );
}

export function SelectedWorkSection() {
  return (
    <section className="relative bg-light-surface border-t border-border-subtle/80 py-24 lg:py-32 overflow-hidden">
      <ArchitecturalGridRails />

      <div className="container-site relative z-10">
        {/* Header Row */}
        <FadeInUp className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-8">
          <div className="lg:col-span-8">
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-tech-teal mb-4">
              {SELECTED_WORK_CONTENT.eyebrow}
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold leading-[1.16] tracking-[-0.025em] text-deep-navy">
              {SELECTED_WORK_CONTENT.heading}
            </h2>
          </div>

          <div className="lg:col-span-4 lg:flex lg:justify-end">
            <Link
              href={SELECTED_WORK_CONTENT.allWorkLink.href}
              className="group inline-flex items-center gap-2 text-sm font-medium text-tech-teal hover:text-tech-teal-hover transition-colors duration-300"
            >
              <span>{SELECTED_WORK_CONTENT.allWorkLink.label}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1"
                strokeWidth={1.6}
                aria-hidden="true"
              />
            </Link>
          </div>
        </FadeInUp>

        {/* Quiet Editorial Attribution Note */}
        <FadeInUp delay={0.06}>
          <p className="prose-measure mb-12 text-sm text-[#475569] leading-[1.68] border-l-2 border-tech-teal/40 pl-4">
            {SELECTED_WORK_CONTENT.attributionNotice}
          </p>
        </FadeInUp>

        {/* 2 Spacious Editorial Specification Plates */}
        <StaggerGroup className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {SELECTED_WORK_CONTENT.items.map((item) => (
            <StaggerItem key={item.id} className="flex">
              <QuietSpotlightPlate>
                <ArchitecturalSchematicPlate id={item.id} />

                <div className="relative p-7 sm:p-9 flex-1 flex flex-col">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-6 border-b border-border-subtle/80 text-xs">
                    <span className="font-medium text-tech-teal">
                      {item.attribution}
                    </span>
                    <span className="text-slate">{item.domain}</span>
                  </div>

                  <h3 className="text-xl sm:text-[22px] font-semibold leading-[1.28] tracking-[-0.015em] text-deep-navy mb-6">
                    {item.title}
                  </h3>

                  <dl className="divide-y divide-border-subtle/75 text-sm">
                    <div className="py-4 first:pt-0 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4">
                      <dt className="sm:col-span-3 font-medium text-deep-navy">
                        Problem
                      </dt>
                      <dd className="sm:col-span-9 text-[#475569] leading-[1.65]">
                        {item.problem}
                      </dd>
                    </div>

                    <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4">
                      <dt className="sm:col-span-3 font-medium text-deep-navy">
                        Stack
                      </dt>
                      <dd className="sm:col-span-9 font-medium text-deep-navy leading-[1.6]">
                        {item.stack}
                      </dd>
                    </div>

                    <div className="py-4 last:pb-0 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4">
                      <dt className="sm:col-span-3 font-medium text-deep-navy">
                        Role
                      </dt>
                      <dd className="sm:col-span-9 text-[#475569] leading-[1.65]">
                        {item.role}
                      </dd>
                    </div>
                  </dl>
                </div>
              </QuietSpotlightPlate>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
