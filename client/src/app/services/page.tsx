import {
  ArrowRight,
  Briefcase,
  Check,
  Clock,
  Compass,
  Database,
  FileCheck2,
  GitBranch,
  LayoutGrid,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  FadeInUp,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/Button";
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

const SERVICE_VISUALS: Record<
  ServiceSlug,
  {
    Icon: typeof LayoutGrid;
    badgeClass: string;
    accentBarClass: string;
  }
> = {
  "web-development": {
    Icon: LayoutGrid,
    badgeClass: "bg-ice-teal border-tech-teal/20 text-tech-teal",
    accentBarClass: "bg-tech-teal",
  },
  "backend-engineering": {
    Icon: Database,
    badgeClass: "bg-sky-slate border-crisp-indigo/20 text-crisp-indigo",
    accentBarClass: "bg-[#2563EB]",
  },
  "api-integration": {
    Icon: GitBranch,
    badgeClass: "bg-ice-teal border-bright-teal/35 text-tech-teal",
    accentBarClass: "bg-bright-teal",
  },
};

const MODEL_ICONS = [FileCheck2, Clock, Compass, Briefcase] as const;

function ServiceArchitecturalMotif({ slug }: { slug: ServiceSlug }) {
  if (slug === "web-development") {
    return (
      <div
        className="rounded-control border border-border-subtle bg-light-surface/75 bg-hairline-grid p-4 transition-colors duration-200 group-hover:border-tech-teal/30"
        aria-hidden="true"
      >
        <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-border-subtle">
          <span className="text-[11px] font-semibold text-deep-navy">
            Frontend Architecture
          </span>
          <span className="rounded-[5px] bg-ice-teal px-2 py-0.5 text-[10px] font-medium text-tech-teal">
            Next.js · TS
          </span>
        </div>
        <div className="grid grid-cols-12 gap-2">
          <div className="col-span-4 rounded-[6px] border border-tech-teal/20 bg-white p-2 space-y-1.5">
            <div className="h-1.5 w-3/4 rounded-full bg-tech-teal/65 transition-all duration-200 group-hover:w-full" />
            <div className="h-1.5 w-full rounded-full bg-border-subtle" />
            <div className="h-1.5 w-2/3 rounded-full bg-border-subtle" />
          </div>
          <div className="col-span-8 rounded-[6px] border border-border-subtle bg-white p-2 space-y-2">
            <div className="h-2 w-1/2 rounded-full bg-deep-navy/75 transition-all duration-200 group-hover:w-2/3" />
            <div className="grid grid-cols-2 gap-1.5">
              <div className="h-6 rounded-[4px] bg-light-surface border border-border-subtle" />
              <div className="h-6 rounded-[4px] bg-sky-slate border border-crisp-indigo/15" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (slug === "backend-engineering") {
    return (
      <div
        className="rounded-control border border-border-subtle bg-light-surface/75 bg-hairline-grid p-4 space-y-2.5 transition-colors duration-200 group-hover:border-crisp-indigo/30"
        aria-hidden="true"
      >
        <div className="flex items-center justify-between rounded-[6px] border border-border-subtle bg-white px-3 py-2">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-deep-navy">
            <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
            Domain Service Layer
          </span>
          <span className="rounded-[5px] bg-sky-slate px-2 py-0.5 text-[10px] font-medium text-crisp-indigo">
            Typed · Auth
          </span>
        </div>
        <div className="grid grid-cols-3 gap-1.5 text-center text-[10px] font-medium">
          <span className="rounded-[5px] border border-border-subtle bg-white py-1.5 text-deep-navy">
            Controllers
          </span>
          <span className="rounded-[5px] border border-crisp-indigo/20 bg-sky-slate py-1.5 text-crisp-indigo">
            Data Schema
          </span>
          <span className="rounded-[5px] border border-tech-teal/20 bg-ice-teal py-1.5 text-tech-teal">
            Job Queue
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      className="rounded-control border border-border-subtle bg-light-surface/75 bg-hairline-grid p-4 transition-colors duration-200 group-hover:border-tech-teal/35"
      aria-hidden="true"
    >
      <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-border-subtle">
        <span className="text-[11px] font-semibold text-deep-navy">
          System Integration Flow
        </span>
        <span className="rounded-[5px] bg-ice-teal px-2 py-0.5 text-[10px] font-medium text-tech-teal">
          REST · Webhooks
        </span>
      </div>
      <div className="flex items-center justify-between gap-2">
        <span className="flex-1 text-center rounded-[6px] border border-crisp-indigo/20 bg-sky-slate py-1.5 text-[11px] font-semibold text-crisp-indigo">
          CRM
        </span>
        <span className="text-xs text-tech-teal">&harr;</span>
        <span className="flex-1 text-center rounded-[6px] border border-tech-teal/25 bg-ice-teal py-1.5 text-[11px] font-semibold text-tech-teal">
          REST API
        </span>
        <span className="text-xs text-tech-teal">&harr;</span>
        <span className="flex-1 text-center rounded-[6px] border border-border-strong bg-white py-1.5 text-[11px] font-semibold text-deep-navy">
          Database
        </span>
      </div>
    </div>
  );
}

export default function ServicesPage() {
  return (
    <>
      <PageHeader {...SERVICES_HEADER} />

      {/* Core 90-Day Engineering Services */}
      <section className="bg-white py-16 lg:py-24">
        <div className="container-site">
          <StaggerGroup className="space-y-8">
            {CORE_SERVICES_DETAIL.map((service) => {
              const { Icon, badgeClass, accentBarClass } =
                SERVICE_VISUALS[service.slug];

              return (
                <StaggerItem key={service.slug}>
                  <article
                    id={service.slug}
                    className="group scroll-mt-24 relative overflow-hidden rounded-panel border border-border-subtle bg-white p-6 sm:p-8 lg:p-10 shadow-card-subtle transition-all duration-200 hover:-translate-y-0.5 hover:border-tech-teal/45 hover:shadow-card-hover"
                  >
                    <span
                      className={`absolute inset-y-0 left-0 w-[3px] ${accentBarClass}`}
                      aria-hidden="true"
                    />

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                      {/* Left Summary, Motif & Direct CTA */}
                      <div className="lg:col-span-5 space-y-6">
                        <div className="flex items-start gap-3.5">
                          <span
                            className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-control border transition-transform duration-200 group-hover:scale-[1.04] ${badgeClass}`}
                            aria-hidden="true"
                          >
                            <Icon className="h-4.5 w-4.5" strokeWidth={1.75} />
                          </span>
                          <div>
                            <span className="block text-xs font-medium tabular-nums text-tech-teal mb-1">
                              Core Focus · {service.number}
                            </span>
                            <h2 className="text-2xl sm:text-[26px] font-semibold leading-[1.2] tracking-[-0.02em] text-deep-navy">
                              {service.title}
                            </h2>
                          </div>
                        </div>

                        <p className="prose-measure text-base text-slate leading-[1.65]">
                          {service.summary}
                        </p>

                        <ServiceArchitecturalMotif slug={service.slug} />

                        <div>
                          <Button
                            href={`/contact?type=${service.slug}`}
                            variant="primary"
                            size="md"
                            className="group/btn"
                          >
                            <span>{service.ctaLabel}</span>
                            <ArrowRight
                              className="h-4 w-4 transition-transform duration-150 group-hover/btn:translate-x-0.5"
                              strokeWidth={1.75}
                              aria-hidden="true"
                            />
                          </Button>
                        </div>
                      </div>

                      {/* Right Problem Solved, Concrete Deliverables & Fit */}
                      <div className="lg:col-span-7 space-y-7 lg:border-l lg:border-border-subtle lg:pl-10">
                        <div>
                          <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-tech-teal mb-2.5">
                            Problem Solved
                          </h3>
                          <p className="prose-measure text-sm sm:text-base text-slate leading-[1.65]">
                            {service.problemSolved}
                          </p>
                        </div>

                        <div className="pt-6 border-t border-border-subtle">
                          <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-tech-teal mb-3.5">
                            Concrete Deliverables
                          </h3>
                          <ul className="space-y-2.5">
                            {service.deliverables.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-3 text-sm text-deep-navy"
                              >
                                <span
                                  className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-ice-teal text-tech-teal mt-0.5"
                                  aria-hidden="true"
                                >
                                  <Check className="h-3 w-3" strokeWidth={2.5} />
                                </span>
                                <span className="leading-[1.55]">{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="pt-6 border-t border-border-subtle">
                          <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-slate mb-3">
                            Typical Engagement Fit
                          </h3>
                          <div className="flex flex-wrap gap-2">
                            {service.engagementFit.map((fit) => (
                              <span
                                key={fit}
                                className="rounded-control border border-border-subtle bg-light-surface px-3 py-1 text-xs font-medium text-deep-navy"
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
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* Additional Project-Dependent Capabilities */}
      <section className="relative bg-light-surface border-y border-border-subtle py-16 lg:py-20 overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 bg-dot-grid opacity-45"
          aria-hidden="true"
        />
        <div className="container-site relative">
          <FadeInUp className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-tech-teal mb-2">
              Project-Dependent Scope
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold leading-[1.2] tracking-[-0.02em] text-deep-navy mb-3">
              Additional Capabilities When Scope Requires Them
            </h2>
            <p className="prose-measure text-base text-slate">
              While our core focus stays on web, backend, and integrations, we
              support adjacent disciplines when a broader product delivery calls
              for them.
            </p>
          </FadeInUp>

          <FadeInUp delay={0.08}>
            <div className="rounded-panel border border-border-subtle bg-white divide-y divide-border-subtle shadow-card-subtle">
              {ADDITIONAL_CAPABILITIES.map((cap) => (
                <div
                  key={cap.title}
                  className="p-6 sm:px-8 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline transition-colors duration-150 hover:bg-light-surface/55"
                >
                  <div className="md:col-span-4 flex items-center gap-2.5">
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-bright-teal shrink-0"
                      aria-hidden="true"
                    />
                    <h3 className="text-base font-semibold text-deep-navy">
                      {cap.title}
                    </h3>
                  </div>
                  <p className="md:col-span-6 text-sm text-slate leading-[1.6]">
                    {cap.description}
                  </p>
                  <div className="md:col-span-2 md:text-right">
                    <span className="inline-flex rounded-control border border-border-subtle bg-light-surface px-2.5 py-1 text-[11px] font-medium text-slate">
                      {cap.availability}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* Engagement Models Strip */}
      <section className="bg-white py-16 lg:py-24">
        <div className="container-site">
          <FadeInUp className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-tech-teal mb-2">
              Engagement Models
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold leading-[1.2] tracking-[-0.02em] text-deep-navy mb-3">
              Flexible Commercial Structures Matched to Project Risk
            </h2>
            <p className="prose-measure text-base text-slate">
              Every model starts with written expectations and transparent
              milestones—choose the fit that aligns with your internal team.
            </p>
          </FadeInUp>

          <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ENGAGEMENT_MODELS.map((model, index) => {
              const Icon = MODEL_ICONS[index] ?? FileCheck2;

              return (
                <StaggerItem key={model.id} className="flex">
                  <article className="group rounded-surface border border-border-subtle bg-white p-6 shadow-card-subtle transition-all duration-200 hover:-translate-y-0.5 hover:border-tech-teal/45 hover:shadow-card-hover flex flex-col justify-between gap-6 w-full">
                    <div>
                      <span
                        className="inline-flex h-9 w-9 items-center justify-center rounded-control border border-tech-teal/20 bg-ice-teal text-tech-teal mb-4 transition-transform duration-200 group-hover:scale-[1.04]"
                        aria-hidden="true"
                      >
                        <Icon className="h-4 w-4" strokeWidth={1.75} />
                      </span>
                      <h3 className="text-base font-semibold text-deep-navy mb-1.5">
                        {model.title}
                      </h3>
                      <p className="text-xs font-medium text-tech-teal mb-3">
                        {model.bestFor}
                      </p>
                      <p className="text-sm text-slate leading-[1.6]">
                        {model.description}
                      </p>
                    </div>

                    <Link
                      href={`/contact?type=${model.contactType}`}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-tech-teal hover:text-tech-teal-hover transition-colors"
                    >
                      <span>Inquire</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-1"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </Link>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
