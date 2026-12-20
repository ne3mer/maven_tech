import {
  FileCheck2,
  Scale,
  ShieldCheck,
  SlidersHorizontal,
} from "lucide-react";
import type { Metadata } from "next";
import {
  FadeInUp,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import { PageHeader } from "@/components/PageHeader";
import {
  ABOUT_HEADER,
  ABOUT_PAGE_METADATA,
  COMPANY_OVERVIEW,
  TEAM_MEMBERS,
  TECHNICAL_LEAD_NOTE,
  TRANSPARENCY_PRINCIPLES,
  type TeamMember,
} from "@/data/about";
import { CtaSection } from "@/sections/CtaSection";

export const metadata: Metadata = {
  title: ABOUT_PAGE_METADATA.title,
  description: ABOUT_PAGE_METADATA.description,
  alternates: { canonical: "/about" },
};

const PRINCIPLE_STYLES = [
  {
    Icon: Scale,
    badgeClass: "bg-ice-teal border-tech-teal/20 text-tech-teal",
    barClass: "bg-tech-teal/30 group-hover:bg-tech-teal",
  },
  {
    Icon: FileCheck2,
    badgeClass: "bg-sky-slate border-crisp-indigo/20 text-crisp-indigo",
    barClass: "bg-[#2563EB]/25 group-hover:bg-[#2563EB]",
  },
  {
    Icon: SlidersHorizontal,
    badgeClass: "bg-ice-teal border-bright-teal/35 text-tech-teal",
    barClass: "bg-bright-teal/35 group-hover:bg-bright-teal",
  },
] as const;

const INITIALS_ACCENT: Record<TeamMember["accent"], string> = {
  teal: "bg-ice-teal border-tech-teal/25 text-tech-teal",
  indigo: "bg-sky-slate border-crisp-indigo/25 text-crisp-indigo",
  bright: "bg-ice-teal border-bright-teal/40 text-tech-teal",
  navy: "bg-light-surface border-border-strong text-deep-navy",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader {...ABOUT_HEADER} />

      {/* Company Overview */}
      <section className="bg-white py-16 lg:py-24">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <FadeInUp className="lg:col-span-7 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-tech-teal">
                Company Overview
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold leading-[1.2] tracking-[-0.02em] text-deep-navy">
                {COMPANY_OVERVIEW.heading}
              </h2>
              {COMPANY_OVERVIEW.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="prose-measure text-base text-slate leading-[1.68]"
                >
                  {paragraph}
                </p>
              ))}
            </FadeInUp>

            <FadeInUp delay={0.08} className="lg:col-span-5">
              <div className="rounded-panel border border-border-subtle bg-light-surface p-6 sm:p-7 shadow-card-subtle">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-slate mb-4">
                  Corporate Fundamentals
                </p>
                <dl className="divide-y divide-border-subtle text-sm">
                  {COMPANY_OVERVIEW.facts.map((fact) => (
                    <div
                      key={fact.label}
                      className="py-3.5 first:pt-0 last:pb-0 flex items-center justify-between gap-4"
                    >
                      <dt className="text-slate">{fact.label}</dt>
                      <dd className="font-medium text-deep-navy text-right">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* Working Approach & Transparency Principles */}
      <section className="relative bg-light-surface border-y border-border-subtle py-16 lg:py-24 overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 bg-dot-grid opacity-45"
          aria-hidden="true"
        />
        <div className="container-site relative">
          <FadeInUp className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-tech-teal mb-2">
              Working Approach
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold leading-[1.2] tracking-[-0.02em] text-deep-navy">
              Transparency Principles We Operate By
            </h2>
          </FadeInUp>

          <StaggerGroup className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {TRANSPARENCY_PRINCIPLES.map((principle, index) => {
              const { Icon, badgeClass, barClass } =
                PRINCIPLE_STYLES[index] ?? PRINCIPLE_STYLES[0];

              return (
                <StaggerItem key={principle.number} className="flex">
                  <article className="group relative overflow-hidden rounded-surface border border-border-subtle bg-white p-6 sm:p-7 shadow-card-subtle transition-all duration-200 hover:-translate-y-0.5 hover:border-tech-teal/45 hover:shadow-card-hover w-full">
                    <span
                      className={`absolute inset-x-0 top-0 h-[3px] transition-colors duration-150 ${barClass}`}
                      aria-hidden="true"
                    />
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <span
                        className={`inline-flex h-9 w-9 items-center justify-center rounded-control border transition-transform duration-200 group-hover:scale-[1.04] ${badgeClass}`}
                        aria-hidden="true"
                      >
                        <Icon className="h-4 w-4" strokeWidth={1.75} />
                      </span>
                      <span className="text-xs font-medium tabular-nums text-slate">
                        {principle.number}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-deep-navy mb-2">
                      {principle.title}
                    </h3>
                    <p className="text-sm text-slate leading-[1.65]">
                      {principle.description}
                    </p>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* Team & Roles Structure */}
      <section className="bg-white py-16 lg:py-24">
        <div className="container-site">
          <FadeInUp className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-tech-teal mb-2">
              Team &amp; Roles
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold leading-[1.2] tracking-[-0.02em] text-deep-navy mb-3">
              Clear Ownership Across Operations and Delivery
            </h2>
            <p className="prose-measure text-base text-slate">
              You know who handles commercial communication, day-to-day
              coordination, corporate governance, and technical oversight.
            </p>
          </FadeInUp>

          <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {TEAM_MEMBERS.map((member) => (
              <StaggerItem key={member.name} className="flex">
                <article className="group rounded-surface border border-border-subtle bg-white p-6 sm:p-7 shadow-card-subtle transition-all duration-200 hover:-translate-y-0.5 hover:border-tech-teal/40 hover:shadow-card-hover flex items-start gap-4 w-full">
                  <span
                    className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-control border text-sm font-semibold tracking-tight ${INITIALS_ACCENT[member.accent]}`}
                    aria-hidden="true"
                  >
                    {member.initials}
                  </span>

                  <div>
                    <h3 className="text-base font-semibold text-deep-navy">
                      {member.name}
                    </h3>
                    <p className="text-sm font-medium text-tech-teal mt-0.5 mb-2">
                      {member.role}
                    </p>
                    <p className="text-sm text-slate leading-[1.6]">
                      {member.focus}
                    </p>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>

          {/* Technical Leadership & QA Oversight Note */}
          <FadeInUp delay={0.1}>
            <div className="mt-8 rounded-surface border border-border-subtle bg-light-surface p-6 sm:px-8 flex items-start gap-4">
              <span
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-control border border-tech-teal/20 bg-white text-tech-teal mt-0.5"
                aria-hidden="true"
              >
                <ShieldCheck className="h-4.5 w-4.5" strokeWidth={1.75} />
              </span>
              <div>
                <h3 className="text-sm font-semibold text-deep-navy mb-1">
                  {TECHNICAL_LEAD_NOTE.title}
                </h3>
                <p className="prose-measure text-sm text-slate leading-[1.6]">
                  {TECHNICAL_LEAD_NOTE.body}
                </p>
              </div>
            </div>
          </FadeInUp>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
