import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { MavenLogo } from "@/components/MavenLogo";
import {
  FadeInUp,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/Button";
import { ArchitecturalGridRails } from "@/components/visuals/ArchitecturalGridRails";
import { SERVICE_LANDING_PAGES } from "@/data/servicePages";
import {
  ADDITIONAL_CAPABILITIES,
  CORE_SERVICES_DETAIL,
  ENGAGEMENT_MODELS,
  SERVICES_HEADER,
  SERVICES_PAGE_METADATA,
  type ServiceSlug,
} from "@/data/services";
import { CtaSection } from "@/sections/CtaSection";

export const metadata: Metadata = {
  title: SERVICES_PAGE_METADATA.title,
  description: SERVICES_PAGE_METADATA.description,
  alternates: { canonical: "/services" },
};

/**
 * Calm Luminous Artwork Spectrum architectural plates for each core service.
 */
function ServiceArchitecturalPlate({ slug }: { slug: ServiceSlug }) {
  if (slug === "web-development") {
    return (
      <div
        className="relative h-[196px] overflow-hidden rounded-surface border border-border-subtle/70 bg-[#F4F9FB] flex items-center justify-center"
        aria-hidden="true"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(68%_74%_at_82%_16%,rgba(34,211,238,0.40)_0%,rgba(6,182,212,0.16)_42%,transparent_76%),radial-gradient(64%_70%_at_14%_84%,rgba(37,99,235,0.24)_0%,rgba(79,70,229,0.12)_44%,transparent_76%),radial-gradient(46%_50%_at_92%_92%,rgba(245,158,11,0.18)_0%,rgba(251,113,133,0.10)_45%,transparent_74%)]" />
        <div className="relative h-[116px] w-[198px] rounded-[10px] border border-white/95 bg-white/88 backdrop-blur-md p-5 shadow-ambient flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="h-[2px] w-9 bg-deep-navy/75" />
            <span className="h-[2px] w-5 bg-bright-teal" />
          </div>
          <div className="grid grid-cols-12 gap-2">
            <div className="col-span-4 space-y-1.5">
              <div className="h-1.5 w-full rounded-full bg-tech-teal/35" />
              <div className="h-1.5 w-3/4 rounded-full bg-deep-navy/10" />
            </div>
            <div className="col-span-8 h-9 rounded-[5px] bg-light-surface/90 border border-border-subtle/60" />
          </div>
          <div className="h-px w-full bg-gradient-to-r from-deep-navy/25 via-tech-teal/40 to-transparent" />
        </div>
      </div>
    );
  }

  if (slug === "backend-engineering") {
    return (
      <div
        className="relative h-[196px] overflow-hidden rounded-surface border border-border-subtle/70 bg-[#EAF6F9] flex items-center justify-center"
        aria-hidden="true"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(68%_70%_at_30%_26%,rgba(34,211,238,0.40)_0%,rgba(6,182,212,0.16)_44%,transparent_76%),radial-gradient(70%_72%_at_78%_80%,rgba(37,99,235,0.26)_0%,rgba(79,70,229,0.16)_45%,transparent_78%)]" />
        <div className="relative h-[136px] w-[156px] rounded-[12px] border border-white/90 bg-white/76 backdrop-blur-md p-5 shadow-ambient flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <MavenLogo variant="dark" markOnly size="sm" />
            <span className="text-[9.5px] font-medium uppercase tracking-[0.08em] text-tech-teal/80">
              Core
            </span>
          </div>
          <div className="space-y-1.5">
            <div className="h-[2px] w-full bg-gradient-to-r from-deep-navy/40 via-tech-teal/35 to-transparent" />
            <div className="h-[2px] w-4/5 bg-gradient-to-r from-tech-teal/45 to-transparent" />
            <div className="h-[2px] w-3/5 bg-gradient-to-r from-bright-teal/55 to-transparent" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="relative h-[196px] overflow-hidden rounded-surface border border-border-subtle/70 bg-white flex items-center justify-center px-6"
      aria-hidden="true"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_70%_at_50%_50%,rgba(34,211,238,0.18)_0%,rgba(37,99,235,0.06)_52%,transparent_78%)]" />
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 340 120"
        className="relative w-full max-w-[300px] h-auto"
      >
        <defs>
          <linearGradient id="svc-arc-1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#22D3EE" />
            <stop offset="100%" stopColor="#4F46E5" />
          </linearGradient>
          <linearGradient id="svc-arc-2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00B3A4" />
            <stop offset="100%" stopColor="#F59E0B" />
          </linearGradient>
        </defs>
        <line
          x1="28"
          y1="62"
          x2="312"
          y2="62"
          stroke="#0B1F33"
          strokeOpacity="0.12"
          strokeWidth="1"
        />
        <path
          d="M 52 62 Q 170 12 288 62"
          fill="none"
          stroke="url(#svc-arc-1)"
          strokeWidth="1.5"
        />
        <path
          d="M 52 62 Q 170 108 288 62"
          fill="none"
          stroke="url(#svc-arc-2)"
          strokeOpacity="0.85"
          strokeWidth="1.35"
        />
        <circle cx="52" cy="62" r="5" fill="#FFFFFF" stroke="#0B1F33" strokeWidth="1.5" />
        <circle cx="170" cy="62" r="6" fill="#FFFFFF" stroke="#006D77" strokeWidth="1.75" />
        <circle cx="170" cy="62" r="2.2" fill="#22D3EE" />
        <circle cx="288" cy="62" r="5" fill="#FFFFFF" stroke="#2563EB" strokeWidth="1.5" />
      </svg>
    </div>
  );
}

export default function ServicesPage() {
  return (
    <>
      <PageHeader {...SERVICES_HEADER} />

      {/* Core 90-Day Engineering Services — Spacious Editorial Architecture */}
      <section className="relative bg-white py-20 lg:py-28 overflow-hidden">
        <ArchitecturalGridRails />

        <div className="container-site relative z-10">
          <StaggerGroup className="divide-y divide-border-subtle border-b border-border-subtle">
            {CORE_SERVICES_DETAIL.map((service) => (
              <StaggerItem key={service.slug}>
                <article
                  id={service.slug}
                  className="scroll-mt-24 py-14 first:pt-0 lg:py-20"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                    {/* Left Title, Luminous Plate & Direct CTA */}
                    <div className="lg:col-span-5 space-y-6">
                      <div>
                        <span className="block text-xs font-medium tabular-nums tracking-[0.08em] text-tech-teal mb-3">
                          {service.number} · Core Focus
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-semibold leading-[1.18] tracking-[-0.025em] text-deep-navy mb-3.5">
                          {service.title}
                        </h2>
                        <p className="prose-measure text-base text-[#475569] leading-[1.68]">
                          {service.summary}
                        </p>
                      </div>

                      <ServiceArchitecturalPlate slug={service.slug} />

                      <div className="flex flex-wrap items-center gap-4">
                        <Button
                          href={`/contact?type=${service.slug}`}
                          variant="primary"
                          size="md"
                          className="group transition-colors duration-300"
                        >
                          <span>{service.ctaLabel}</span>
                          <ArrowRight
                            className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1"
                            strokeWidth={1.6}
                            aria-hidden="true"
                          />
                        </Button>

                        <Link
                          href={service.detailPageHref}
                          className="group inline-flex items-center gap-1.5 text-sm font-medium text-tech-teal hover:text-tech-teal-hover transition-colors duration-300"
                        >
                          <span>{service.detailPageLabel}</span>
                          <ArrowRight
                            className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:translate-x-1"
                            strokeWidth={1.6}
                            aria-hidden="true"
                          />
                        </Link>
                      </div>
                    </div>

                    {/* Right Problem Solved, Concrete Deliverables & Fit */}
                    <div className="lg:col-span-7 space-y-8 lg:border-l lg:border-border-subtle/80 lg:pl-12">
                      <div>
                        <h3 className="text-[11px] font-medium uppercase tracking-[0.1em] text-tech-teal mb-3">
                          Problem Solved
                        </h3>
                        <p className="prose-measure text-sm sm:text-base text-[#475569] leading-[1.72]">
                          {service.problemSolved}
                        </p>
                      </div>

                      <div className="pt-7 border-t border-border-subtle/80">
                        <h3 className="text-[11px] font-medium uppercase tracking-[0.1em] text-tech-teal mb-4">
                          Concrete Deliverables
                        </h3>
                        <ul className="space-y-3">
                          {service.deliverables.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-3 text-sm sm:text-[15px] text-deep-navy"
                            >
                              <span
                                className="mt-2 h-1.5 w-1.5 rounded-full bg-tech-teal shrink-0"
                                aria-hidden="true"
                              />
                              <span className="leading-[1.6]">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-7 border-t border-border-subtle/80">
                        <h3 className="text-[11px] font-medium uppercase tracking-[0.1em] text-slate mb-3.5">
                          Typical Engagement Fit
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {service.engagementFit.map((fit) => (
                            <span
                              key={fit}
                              className="rounded-[6px] bg-tonal-pill px-3 py-1.5 text-xs font-medium text-deep-navy"
                            >
                              {fit}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Dedicated Service Detail Guides — Clean Internal Linking Hub */}
      <section className="relative bg-light-surface border-t border-border-subtle/80 py-20 lg:py-24 overflow-hidden">
        <ArchitecturalGridRails />

        <div className="container-site relative z-10">
          <FadeInUp className="max-w-2xl mb-12">
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-tech-teal mb-3">
              Dedicated Service Guides
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold leading-[1.18] tracking-[-0.025em] text-deep-navy mb-3.5">
              Deep-Dive Pages by Engagement &amp; System Type
            </h2>
            <p className="prose-measure text-base text-[#334155] leading-[1.68]">
              Review detailed deliverables, technical standards, and answers to
              common questions for each core area we deliver from Budapest.
            </p>
          </FadeInUp>

          <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SERVICE_LANDING_PAGES.map((page) => (
              <StaggerItem key={page.slug} className="flex">
                <article className="group flex flex-col justify-between gap-6 w-full rounded-panel border border-border-subtle/80 bg-white p-7 sm:p-8 shadow-card-subtle transition-colors duration-300 hover:border-tech-teal/40">
                  <div>
                    <span className="block text-xs font-medium tabular-nums text-tech-teal mb-3">
                      {page.number}
                    </span>
                    <h3 className="text-lg sm:text-xl font-semibold leading-[1.3] text-deep-navy mb-2.5">
                      {page.shortTitle}
                    </h3>
                    <p className="text-sm sm:text-[15px] text-[#334155] leading-[1.68]">
                      {page.shortSummary}
                    </p>
                  </div>

                  <Link
                    href={page.path}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-tech-teal hover:text-tech-teal-hover transition-colors duration-300"
                  >
                    <span>{page.anchorText}</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:translate-x-1"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                  </Link>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Additional Project-Dependent Capabilities — Hairline Editorial Table */}
      <section className="relative bg-white border-y border-border-subtle/80 py-20 lg:py-28 overflow-hidden">
        <ArchitecturalGridRails />

        <div className="container-site relative z-10">
          <FadeInUp className="max-w-2xl mb-12">
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-tech-teal mb-3">
              Project-Dependent Scope
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold leading-[1.18] tracking-[-0.025em] text-deep-navy mb-3.5">
              Additional Capabilities When Scope Requires Them
            </h2>
            <p className="prose-measure text-base text-[#475569] leading-[1.68]">
              While our core focus stays on web, backend, and integrations, we
              support adjacent disciplines when a broader product delivery calls
              for them.
            </p>
          </FadeInUp>

          <FadeInUp delay={0.08}>
            <div className="border-t border-b border-border-subtle divide-y divide-border-subtle">
              {ADDITIONAL_CAPABILITIES.map((cap) => (
                <div
                  key={cap.title}
                  className="px-2 py-6 sm:px-3 sm:py-7 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline"
                >
                  <h3 className="md:col-span-4 text-base font-semibold text-deep-navy">
                    {cap.title}
                  </h3>
                  <p className="md:col-span-6 text-sm text-[#475569] leading-[1.65]">
                    {cap.description}
                  </p>
                  <div className="md:col-span-2 md:text-right">
                    <span className="text-xs font-medium text-slate">
                      {cap.availability}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* Engagement Models — 4-Column Hairline Architectural Strip */}
      <section className="relative bg-light-surface py-20 lg:py-28 overflow-hidden">
        <ArchitecturalGridRails />

        <div className="container-site relative z-10">
          <FadeInUp className="max-w-2xl mb-14">
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-tech-teal mb-3">
              Engagement Models
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold leading-[1.18] tracking-[-0.025em] text-deep-navy mb-3.5">
              Flexible Commercial Structures Matched to Project Risk
            </h2>
            <p className="prose-measure text-base text-[#475569] leading-[1.68]">
              Every model starts with written expectations and transparent
              milestones—choose the fit that aligns with your internal team.
            </p>
          </FadeInUp>

          <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 sm:gap-x-8 lg:gap-x-0 border-t border-b border-border-subtle divide-y sm:divide-y-0 lg:divide-x divide-border-subtle/80">
            {ENGAGEMENT_MODELS.map((model, index) => (
              <StaggerItem key={model.id} className="flex">
                <article
                  className={`group flex flex-col justify-between gap-7 py-8 sm:py-9 px-1 sm:px-2 w-full ${
                    index === 0
                      ? "lg:pl-0 lg:pr-7"
                      : index === ENGAGEMENT_MODELS.length - 1
                        ? "lg:pl-7 lg:pr-0"
                        : "lg:px-7"
                  }`}
                >
                  <div>
                    <span className="block text-[11px] font-medium tabular-nums text-tech-teal mb-3">
                      0{index + 1}
                    </span>
                    <h3 className="text-base font-semibold text-deep-navy mb-1.5">
                      {model.title}
                    </h3>
                    <p className="text-xs font-medium text-tech-teal mb-3.5">
                      {model.bestFor}
                    </p>
                    <p className="text-sm text-[#475569] leading-[1.65]">
                      {model.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                    <Link
                      href={`/contact?type=${model.contactType}`}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-tech-teal hover:text-tech-teal-hover transition-colors duration-300"
                    >
                      <span>Inquire</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:translate-x-1"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                    </Link>

                    {model.id === "white-label" ? (
                      <Link
                        href="/services/agency-partner"
                        className="text-xs font-medium text-slate hover:text-tech-teal transition-colors duration-300"
                      >
                        Agency Partner Guide
                      </Link>
                    ) : null}
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
