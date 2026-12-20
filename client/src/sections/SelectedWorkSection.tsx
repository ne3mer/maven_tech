"use client";

import { ArrowRight, Check, Info } from "lucide-react";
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

function SpotlightCard({ children }: { children: ReactNode }) {
  const prefersReducedMotion = useReducedMotion();
  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);

  const spotlight = useMotionTemplate`radial-gradient(320px circle at ${mouseX}px ${mouseY}px, rgba(0, 179, 164, 0.08), transparent 72%)`;

  function handleMouseMove(event: MouseEvent<HTMLElement>) {
    if (prefersReducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set(event.clientX - rect.left);
    mouseY.set(event.clientY - rect.top);
  }

  return (
    <article
      onMouseMove={handleMouseMove}
      className="group relative overflow-hidden rounded-panel border border-border-subtle/75 bg-white shadow-card-subtle transition-all duration-200 hover:-translate-y-0.5 hover:border-tech-teal/40 hover:shadow-card-hover flex flex-col w-full"
    >
      {!prefersReducedMotion && (
        <motion.div
          style={{ background: spotlight }}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          aria-hidden="true"
        />
      )}
      {children}
    </article>
  );
}

function WorkCardPreview({ id }: { id: string }) {
  if (id === "reference-b2b-api-foundation") {
    return (
      <div
        className="relative border-b border-border-subtle/80 bg-light-surface/75 bg-hairline-grid px-6 py-5 sm:px-8 transition-colors duration-200 group-hover:bg-light-surface"
        aria-hidden="true"
      >
        <div className="flex items-center justify-between gap-2 mb-3.5">
          <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-slate">
            Integration Pipeline Motif
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-[6px] bg-ice-teal px-2 py-0.5 text-[10px] font-medium text-tech-teal">
            <span className="h-1.5 w-1.5 rounded-full bg-bright-teal" />
            Idempotent Sync
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2 items-center">
          <div className="rounded-[6px] bg-white px-2.5 py-2 shadow-card-subtle transition-transform duration-200 group-hover:-translate-y-0.5">
            <div className="flex items-center gap-1.5 mb-1">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
              <span className="text-[11px] font-semibold text-deep-navy">
                Intake
              </span>
            </div>
            <p className="text-[10px] text-slate">Validated JSON</p>
          </div>

          <div className="rounded-[6px] bg-white px-2.5 py-2 shadow-card-subtle transition-transform duration-200 group-hover:-translate-y-0.5">
            <div className="flex items-center gap-1.5 mb-1">
              <span className="h-1.5 w-1.5 rounded-full bg-tech-teal" />
              <span className="text-[11px] font-semibold text-deep-navy">
                Queue
              </span>
            </div>
            <p className="text-[10px] text-slate">Retry Safe</p>
          </div>

          <div className="rounded-[6px] bg-white px-2.5 py-2 shadow-card-subtle transition-transform duration-200 group-hover:-translate-y-0.5">
            <div className="flex items-center gap-1.5 mb-1">
              <span className="h-1.5 w-1.5 rounded-full bg-bright-teal" />
              <span className="text-[11px] font-semibold text-deep-navy">
                CRM API
              </span>
            </div>
            <p className="text-[10px] text-slate">Webhook Ack</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="relative border-b border-border-subtle/80 bg-light-surface/75 bg-hairline-grid px-6 py-5 sm:px-8 transition-colors duration-200 group-hover:bg-light-surface"
      aria-hidden="true"
    >
      <div className="flex items-center justify-between gap-2 mb-3.5">
        <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-slate">
          Portal Workspace Motif
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-[6px] bg-sky-slate px-2 py-0.5 text-[10px] font-medium text-crisp-indigo">
          Role-Scoped Views
        </span>
      </div>

      <div className="rounded-[8px] bg-white p-3 shadow-card-subtle space-y-2 transition-transform duration-200 group-hover:-translate-y-0.5">
        <div className="flex items-center justify-between gap-2 text-[11px]">
          <span className="inline-flex items-center gap-2 font-medium text-deep-navy">
            <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-ice-teal text-tech-teal">
              <Check className="h-2.5 w-2.5" strokeWidth={2.5} />
            </span>
            Milestone 01 · Architecture Spec
          </span>
          <span className="rounded-[4px] bg-ice-teal px-1.5 py-0.5 text-[10px] font-medium text-tech-teal">
            Approved
          </span>
        </div>

        <div className="border-t border-border-subtle/75 pt-2 flex items-center justify-between gap-2 text-[11px]">
          <span className="inline-flex items-center gap-2 font-medium text-deep-navy">
            <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-amber-soft">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F59E0B]" />
            </span>
            Milestone 02 · Client Acceptance
          </span>
          <span className="rounded-[4px] bg-amber-soft px-1.5 py-0.5 text-[10px] font-medium text-warm-amber">
            In Review
          </span>
        </div>
      </div>
    </div>
  );
}

export function SelectedWorkSection() {
  return (
    <section className="relative bg-light-surface border-t border-border-subtle py-20 lg:py-24 overflow-hidden">
      <ArchitecturalGridRails />

      <div className="container-site relative z-10">
        {/* Header Row */}
        <FadeInUp className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-8">
          <div className="lg:col-span-8">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-tech-teal mb-3">
              {SELECTED_WORK_CONTENT.eyebrow}
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold leading-[1.18] tracking-[-0.025em] text-deep-navy">
              {SELECTED_WORK_CONTENT.heading}
            </h2>
          </div>

          <div className="lg:col-span-4 lg:flex lg:justify-end">
            <Link
              href={SELECTED_WORK_CONTENT.allWorkLink.href}
              className="group inline-flex items-center gap-2 text-sm font-medium text-tech-teal hover:text-tech-teal-hover transition-colors duration-150"
            >
              <span>{SELECTED_WORK_CONTENT.allWorkLink.label}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </Link>
          </div>
        </FadeInUp>

        {/* Transparent Attribution Notice */}
        <FadeInUp delay={0.05}>
          <div className="mb-10 rounded-control bg-white px-4 py-3.5 sm:px-5 shadow-card-subtle flex items-start gap-3">
            <Info
              className="h-4 w-4 text-tech-teal shrink-0 mt-0.5"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <p className="prose-measure text-sm text-[#475569] leading-[1.58]">
              {SELECTED_WORK_CONTENT.attributionNotice}
            </p>
          </div>
        </FadeInUp>

        {/* 2 Understated Editorial Specification Slots with Cursor Spotlight */}
        <StaggerGroup className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {SELECTED_WORK_CONTENT.items.map((item) => {
            const isDemo = item.attribution === "Reference Demo";

            return (
              <StaggerItem key={item.id} className="flex">
                <SpotlightCard>
                  <WorkCardPreview id={item.id} />

                  <div className="relative p-6 sm:p-8 flex-1 flex flex-col">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-border-subtle/80">
                      <span
                        className={`inline-flex items-center gap-2 rounded-control px-2.5 py-1 text-xs font-medium ${
                          isDemo
                            ? "bg-ice-teal text-tech-teal"
                            : "bg-sky-slate text-crisp-indigo"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            isDemo ? "bg-bright-teal" : "bg-[#2563EB]"
                          }`}
                          aria-hidden="true"
                        />
                        {item.attribution}
                      </span>
                      <span className="text-xs font-medium text-slate">
                        {item.domain}
                      </span>
                    </div>

                    <h3 className="text-xl font-semibold leading-[1.3] tracking-[-0.015em] text-deep-navy mb-6">
                      {item.title}
                    </h3>

                    <dl className="divide-y divide-border-subtle/80 text-sm">
                      <div className="py-3.5 first:pt-0 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4">
                        <dt className="sm:col-span-3 font-medium text-deep-navy">
                          Problem
                        </dt>
                        <dd className="sm:col-span-9 text-[#475569] leading-[1.6]">
                          {item.problem}
                        </dd>
                      </div>

                      <div className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4">
                        <dt className="sm:col-span-3 font-medium text-deep-navy">
                          Stack
                        </dt>
                        <dd className="sm:col-span-9 font-medium text-deep-navy leading-[1.55]">
                          {item.stack}
                        </dd>
                      </div>

                      <div className="py-3.5 last:pb-0 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4">
                        <dt className="sm:col-span-3 font-medium text-deep-navy">
                          Role
                        </dt>
                        <dd className="sm:col-span-9 text-[#475569] leading-[1.6]">
                          {item.role}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </SpotlightCard>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
