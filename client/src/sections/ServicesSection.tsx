"use client";

import { ArrowRight, Database, GitBranch, LayoutGrid } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import {
  FadeInUp,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import { SERVICES_CONTENT } from "@/data/home";

const SERVICE_META = {
  "web-development": {
    Icon: LayoutGrid,
    badgeClass: "bg-ice-teal border-tech-teal/20 text-tech-teal",
  },
  "backend-engineering": {
    Icon: Database,
    badgeClass: "bg-sky-slate border-crisp-indigo/20 text-crisp-indigo",
  },
  "api-integration": {
    Icon: GitBranch,
    badgeClass: "bg-ice-teal border-bright-teal/30 text-tech-teal",
  },
} as const;

function ServiceMiniDiagram({ slug }: { slug: string }) {
  const prefersReducedMotion = useReducedMotion();

  if (slug === "web-development") {
    return (
      <div
        className="mt-5 max-w-[270px] rounded-control border border-border-subtle bg-light-surface/70 p-2.5 transition-colors duration-200 group-hover:border-tech-teal/30 group-hover:bg-light-surface"
        aria-hidden="true"
      >
        <div className="flex items-center justify-between pb-2 mb-2 border-b border-border-subtle">
          <div className="flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-deep-navy/40" />
            <span className="h-1.5 w-1.5 rounded-full bg-tech-teal/60" />
            <span className="h-1.5 w-1.5 rounded-full bg-bright-teal" />
          </div>
          <span className="text-[10px] font-medium text-slate">
            UI · Components
          </span>
        </div>
        <div className="grid grid-cols-12 gap-1.5">
          <div className="col-span-4 rounded-[4px] border border-tech-teal/20 bg-ice-teal/70 p-1.5 space-y-1 transition-colors duration-200 group-hover:border-tech-teal/40">
            <div className="h-1.5 w-3/4 rounded-full bg-tech-teal/65 transition-all duration-200 group-hover:w-full" />
            <div className="h-1 w-full rounded-full bg-tech-teal/25" />
            <div className="h-1 w-2/3 rounded-full bg-tech-teal/25" />
          </div>
          <div className="col-span-8 rounded-[4px] border border-border-subtle bg-white p-1.5 space-y-1.5 transition-colors duration-200 group-hover:border-tech-teal/25">
            <div className="h-1.5 w-1/2 rounded-full bg-deep-navy/70 transition-all duration-200 group-hover:w-2/3" />
            <div className="grid grid-cols-2 gap-1">
              <div className="h-4 rounded-[3px] bg-light-surface border border-border-subtle transition-colors duration-200 group-hover:bg-ice-teal/55 group-hover:border-tech-teal/25" />
              <div className="h-4 rounded-[3px] bg-sky-slate border border-crisp-indigo/15 transition-colors duration-200 group-hover:border-crisp-indigo/35" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (slug === "backend-engineering") {
    return (
      <div
        className="mt-5 max-w-[270px] rounded-control border border-border-subtle bg-light-surface/70 p-2.5 space-y-2 transition-colors duration-200 group-hover:border-crisp-indigo/30 group-hover:bg-light-surface"
        aria-hidden="true"
      >
        <div className="flex items-center justify-between rounded-[5px] border border-border-subtle bg-white px-2.5 py-1.5 transition-colors duration-200 group-hover:border-crisp-indigo/25">
          <div className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-crisp-indigo transition-transform duration-200 group-hover:scale-125" />
            <span className="text-[11px] font-semibold text-deep-navy">
              Service Core
            </span>
          </div>
          <span className="rounded-[4px] bg-ice-teal px-1.5 py-0.5 text-[10px] font-medium text-tech-teal">
            Typed · RBAC
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-[10px] font-medium text-slate">
          <span className="flex-1 rounded-[4px] border border-border-subtle bg-white px-2 py-1 text-center text-deep-navy transition-colors duration-200 group-hover:border-deep-navy/25">
            Auth Layer
          </span>
          <span className="flex-1 rounded-[4px] border border-crisp-indigo/20 bg-sky-slate px-2 py-1 text-center text-crisp-indigo transition-colors duration-200 group-hover:border-crisp-indigo/40">
            Schema
          </span>
          <span className="flex-1 rounded-[4px] border border-tech-teal/20 bg-ice-teal px-2 py-1 text-center text-tech-teal transition-colors duration-200 group-hover:border-tech-teal/40">
            Workers
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      className="mt-5 max-w-[270px] rounded-control border border-border-subtle bg-light-surface/70 px-3 py-2.5 transition-colors duration-200 group-hover:border-tech-teal/35 group-hover:bg-light-surface"
      aria-hidden="true"
    >
      <div className="flex items-center justify-between gap-1.5">
        <span className="inline-flex items-center gap-1.5 rounded-[5px] border border-crisp-indigo/20 bg-sky-slate px-2 py-1 text-[11px] font-semibold text-crisp-indigo">
          <span className="h-1.5 w-1.5 rounded-full bg-crisp-indigo" />
          CRM
        </span>

        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 36 12"
          className="h-3 w-7 shrink-0"
        >
          <line
            x1="2"
            y1="6"
            x2="34"
            y2="6"
            stroke="#006D77"
            strokeOpacity="0.45"
            strokeWidth="1.25"
          />
          <circle cx="4" cy="6" r="1.75" fill="#3B5BDB" />
          <circle cx="32" cy="6" r="1.75" fill="#006D77" />
          {!prefersReducedMotion && (
            <motion.circle
              cy="6"
              r="2"
              fill="#00B3A4"
              animate={{ cx: [5, 31], opacity: [0.2, 1, 0.2] }}
              transition={{
                duration: 1.8,
                repeat: Infinity,
                repeatDelay: 1.2,
                ease: "easeInOut",
              }}
            />
          )}
        </svg>

        <span className="inline-flex items-center gap-1.5 rounded-[5px] border border-tech-teal/25 bg-ice-teal px-2 py-1 text-[11px] font-semibold text-tech-teal">
          <span className="h-1.5 w-1.5 rounded-full bg-bright-teal" />
          API
        </span>

        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 36 12"
          className="h-3 w-7 shrink-0"
        >
          <line
            x1="2"
            y1="6"
            x2="34"
            y2="6"
            stroke="#006D77"
            strokeOpacity="0.45"
            strokeWidth="1.25"
          />
          <circle cx="4" cy="6" r="1.75" fill="#00B3A4" />
          <circle cx="32" cy="6" r="1.75" fill="#0B1F33" />
          {!prefersReducedMotion && (
            <motion.circle
              cy="6"
              r="2"
              fill="#006D77"
              animate={{ cx: [5, 31], opacity: [0.2, 1, 0.2] }}
              transition={{
                duration: 1.8,
                delay: 0.9,
                repeat: Infinity,
                repeatDelay: 1.2,
                ease: "easeInOut",
              }}
            />
          )}
        </svg>

        <span className="inline-flex items-center gap-1.5 rounded-[5px] border border-border-strong bg-white px-2 py-1 text-[11px] font-semibold text-deep-navy">
          <span className="h-1.5 w-1.5 rounded-full bg-deep-navy" />
          DB
        </span>
      </div>
    </div>
  );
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
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </Link>
          </div>
        </FadeInUp>

        {/* Structured Horizontal Editorial Rows with Scroll Stagger & Hover Lift */}
        <StaggerGroup className="space-y-4">
          {SERVICES_CONTENT.coreServices.map((service) => {
            const meta =
              SERVICE_META[service.slug as keyof typeof SERVICE_META];
            const Icon = meta.Icon;

            return (
              <StaggerItem key={service.slug}>
                <article className="group rounded-panel border border-border-subtle bg-white p-6 sm:p-8 lg:px-9 lg:py-9 shadow-card-subtle transition-all duration-200 hover:-translate-y-0.5 hover:border-tech-teal/55 hover:shadow-card-hover">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
                    {/* Left: Tinted Icon Badge + Number + Title + Compact Preview */}
                    <div className="lg:col-span-5">
                      <div className="flex items-start gap-3.5">
                        <span
                          className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-control border transition-transform duration-200 group-hover:scale-[1.04] ${meta.badgeClass}`}
                          aria-hidden="true"
                        >
                          <Icon className="h-4.5 w-4.5" strokeWidth={1.75} />
                        </span>

                        <div>
                          <span className="block text-xs font-medium tabular-nums text-tech-teal mb-1">
                            {service.number}
                          </span>
                          <h3 className="text-xl sm:text-2xl font-semibold leading-[1.25] tracking-[-0.015em] text-deep-navy">
                            {service.title}
                          </h3>
                        </div>
                      </div>

                      <div className="sm:pl-[54px]">
                        <ServiceMiniDiagram slug={service.slug} />
                      </div>
                    </div>

                    {/* Right: Description + Concrete Deliverables + Link */}
                    <div className="lg:col-span-7 space-y-5 lg:pt-1">
                      <p className="prose-measure text-base text-slate leading-[1.65]">
                        {service.description}
                      </p>

                      <ul className="flex flex-wrap gap-2">
                        {service.deliverables.map((item) => (
                          <li
                            key={item}
                            className="rounded-control border border-border-subtle bg-light-surface px-3 py-1.5 text-xs font-medium text-deep-navy transition-colors duration-150 group-hover:border-tech-teal/25 group-hover:bg-ice-teal/45"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>

                      <div>
                        <Link
                          href={`/services#${service.slug}`}
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-tech-teal hover:text-tech-teal-hover transition-colors duration-150"
                        >
                          <span>View service details</span>
                          <ArrowRight
                            className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            );
          })}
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
