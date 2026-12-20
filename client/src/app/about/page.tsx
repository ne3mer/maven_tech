import type { Metadata } from "next";
import {
  FadeInUp,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import { PageHeader } from "@/components/PageHeader";
import { ArchitecturalGridRails } from "@/components/visuals/ArchitecturalGridRails";
import {
  ABOUT_HEADER,
  ABOUT_PAGE_METADATA,
  COMPANY_OVERVIEW,
  TEAM_MEMBERS,
  TECHNICAL_LEAD_NOTE,
  TRANSPARENCY_PRINCIPLES,
} from "@/data/about";
import { CtaSection } from "@/sections/CtaSection";

export const metadata: Metadata = {
  title: ABOUT_PAGE_METADATA.title,
  description: ABOUT_PAGE_METADATA.description,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader {...ABOUT_HEADER} />

      {/* Company Overview */}
      <section className="relative bg-white py-20 lg:py-28 overflow-hidden">
        <ArchitecturalGridRails />

        <div className="container-site relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <FadeInUp className="lg:col-span-7 space-y-5">
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-tech-teal">
                Company Overview
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold leading-[1.18] tracking-[-0.025em] text-deep-navy">
                {COMPANY_OVERVIEW.heading}
              </h2>
              {COMPANY_OVERVIEW.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="prose-measure text-base text-[#475569] leading-[1.72]"
                >
                  {paragraph}
                </p>
              ))}
            </FadeInUp>

            <FadeInUp delay={0.1} className="lg:col-span-5">
              <div className="rounded-panel bg-light-surface p-7 sm:p-8">
                <p className="text-[11px] font-medium uppercase tracking-[0.1em] text-slate mb-5">
                  Corporate Fundamentals
                </p>
                <dl className="divide-y divide-border-subtle/80 text-sm">
                  {COMPANY_OVERVIEW.facts.map((fact) => (
                    <div
                      key={fact.label}
                      className="py-4 first:pt-0 last:pb-0 flex items-center justify-between gap-4"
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

      {/* Transparency Principles — Borderless 3-Column Hairline Band */}
      <section className="relative bg-light-surface border-y border-border-subtle/80 py-20 lg:py-28 overflow-hidden">
        <ArchitecturalGridRails />

        <div className="container-site relative z-10">
          <FadeInUp className="max-w-2xl mb-14">
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-tech-teal mb-3">
              Working Approach
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold leading-[1.18] tracking-[-0.025em] text-deep-navy">
              Transparency Principles We Operate By
            </h2>
          </FadeInUp>

          <StaggerGroup className="grid grid-cols-1 lg:grid-cols-3 border-t border-b border-border-subtle divide-y lg:divide-y-0 lg:divide-x divide-border-subtle/80">
            {TRANSPARENCY_PRINCIPLES.map((principle, index) => (
              <StaggerItem key={principle.number} className="flex">
                <article
                  className={`py-9 sm:py-10 w-full ${
                    index === 0
                      ? "lg:pr-9"
                      : index === TRANSPARENCY_PRINCIPLES.length - 1
                        ? "lg:pl-9"
                        : "lg:px-9"
                  }`}
                >
                  <span className="block text-xs font-medium tabular-nums text-tech-teal mb-3.5">
                    {principle.number}
                  </span>
                  <h3 className="text-lg font-semibold text-deep-navy mb-3">
                    {principle.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[#475569] leading-[1.7]">
                    {principle.description}
                  </p>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Team & Roles Structure */}
      <section className="relative bg-white py-20 lg:py-28 overflow-hidden">
        <ArchitecturalGridRails />

        <div className="container-site relative z-10">
          <FadeInUp className="max-w-2xl mb-14">
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-tech-teal mb-3">
              Team &amp; Roles
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold leading-[1.18] tracking-[-0.025em] text-deep-navy mb-3.5">
              Clear Ownership Across Operations and Delivery
            </h2>
            <p className="prose-measure text-base text-[#475569] leading-[1.68]">
              You know who handles commercial communication, day-to-day
              coordination, corporate governance, and technical oversight.
            </p>
          </FadeInUp>

          <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {TEAM_MEMBERS.map((member) => (
              <StaggerItem key={member.name} className="flex">
                <article className="rounded-surface border border-border-subtle/75 bg-white p-7 sm:p-8 flex items-start gap-5 w-full transition-colors duration-500 hover:border-tech-teal/35">
                  <span
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-control bg-tonal-pill text-xs font-semibold tracking-[0.06em] text-deep-navy"
                    aria-hidden="true"
                  >
                    {member.initials}
                  </span>

                  <div>
                    <h3 className="text-base font-semibold text-deep-navy">
                      {member.name}
                    </h3>
                    <p className="text-sm font-medium text-tech-teal mt-0.5 mb-2.5">
                      {member.role}
                    </p>
                    <p className="text-sm text-[#475569] leading-[1.66]">
                      {member.focus}
                    </p>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>

          {/* Quiet Left-Ruled Technical Leadership & QA Oversight Note */}
          <FadeInUp delay={0.12}>
            <div className="mt-12 max-w-3xl border-l-2 border-tech-teal/45 pl-5">
              <h3 className="text-xs font-medium uppercase tracking-[0.1em] text-tech-teal mb-1.5">
                {TECHNICAL_LEAD_NOTE.title}
              </h3>
              <p className="text-sm sm:text-[15px] text-[#475569] leading-[1.68]">
                {TECHNICAL_LEAD_NOTE.body}
              </p>
            </div>
          </FadeInUp>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
