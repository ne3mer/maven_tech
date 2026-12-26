import { ArrowRight } from "lucide-react";
import Link from "next/link";
import {
  FadeInUp,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import { PageHeader } from "@/components/PageHeader";
import { FaqPageJsonLd, ServiceJsonLd } from "@/components/seo/JsonLd";
import { ServiceFaqAccordion } from "@/components/services/ServiceFaqAccordion";
import { Button } from "@/components/ui/Button";
import { ArchitecturalGridRails } from "@/components/visuals/ArchitecturalGridRails";
import {
  SERVICE_LANDING_PAGES,
  type ServiceLandingPageData,
} from "@/data/servicePages";
import { CtaSection } from "@/sections/CtaSection";

export function ServiceLandingPage({
  data,
}: {
  data: ServiceLandingPageData;
}) {
  const otherCapabilities = SERVICE_LANDING_PAGES.filter(
    (item) => item.slug !== data.slug
  );
  const contactHref = `/contact?type=${data.contactType}`;

  return (
    <>
      <ServiceJsonLd
        name={data.seo.serviceName}
        serviceType={data.seo.serviceType}
        description={data.seo.description}
        path={data.path}
      />
      <FaqPageJsonLd items={data.faqs} />

      <PageHeader
        parentBreadcrumb={{ label: "Services", href: "/services" }}
        breadcrumbLabel={data.header.breadcrumbLabel}
        eyebrow={data.header.eyebrow}
        title={data.header.title}
        description={data.header.description}
        actions={
          <>
            <Button
              href={contactHref}
              variant="primary"
              size="lg"
              className="group transition-colors duration-300"
            >
              <span>{data.header.primaryCtaLabel}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1"
                strokeWidth={1.6}
                aria-hidden="true"
              />
            </Button>
            <Button
              href={data.header.secondaryCtaHref}
              variant="secondary"
              size="lg"
              className="bg-white/95 transition-colors duration-300"
            >
              {data.header.secondaryCtaLabel}
            </Button>
          </>
        }
      />

      {/* Editorial Overview & Key Guarantees */}
      <section className="relative bg-white py-20 lg:py-28 overflow-hidden">
        <ArchitecturalGridRails />

        <div className="container-site relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            <FadeInUp className="lg:col-span-5">
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-tech-teal mb-3.5">
                {data.overview.eyebrow}
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold leading-[1.18] tracking-[-0.025em] text-deep-navy mb-5">
                {data.overview.heading}
              </h2>
              <p className="prose-measure text-base text-[#334155] leading-[1.72]">
                {data.overview.body}
              </p>
            </FadeInUp>

            <StaggerGroup className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {data.overview.highlights.map((highlight, idx) => (
                <StaggerItem key={highlight.label} className="flex">
                  <div className="flex flex-col w-full rounded-surface border border-border-subtle/80 bg-white p-7 sm:p-8 shadow-card-subtle">
                    <span className="text-[11px] font-medium tabular-nums text-tech-teal mb-3">
                      0{idx + 1}
                    </span>
                    <h3 className="text-base font-semibold leading-[1.35] text-deep-navy mb-2.5">
                      {highlight.label}
                    </h3>
                    <p className="text-sm text-[#334155] leading-[1.68]">
                      {highlight.detail}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </section>

      {/* Core Capabilities 2x2 Editorial Grid */}
      <section className="relative bg-light-surface border-y border-border-subtle/80 py-20 lg:py-28 overflow-hidden">
        <ArchitecturalGridRails />

        <div className="container-site relative z-10">
          <FadeInUp className="max-w-2xl mb-12 lg:mb-14">
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-tech-teal mb-3">
              {data.capabilities.eyebrow}
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold leading-[1.18] tracking-[-0.025em] text-deep-navy mb-3.5">
              {data.capabilities.heading}
            </h2>
            <p className="prose-measure text-base text-[#334155] leading-[1.68]">
              {data.capabilities.intro}
            </p>
          </FadeInUp>

          <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {data.capabilities.items.map((item) => (
              <StaggerItem key={item.number} className="flex">
                <article className="flex flex-col justify-between gap-7 w-full rounded-panel border border-border-subtle/80 bg-white p-7 sm:p-9 shadow-card-subtle transition-colors duration-300 hover:border-tech-teal/40">
                  <div>
                    <span className="block text-xs font-medium tabular-nums text-tech-teal mb-3.5">
                      {item.number}
                    </span>
                    <h3 className="text-lg sm:text-xl font-semibold leading-[1.28] tracking-[-0.015em] text-deep-navy mb-3">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-[15px] text-[#334155] leading-[1.7]">
                      {item.description}
                    </p>
                  </div>

                  <ul className="flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-[6px] bg-tonal-pill px-3 py-1 text-xs font-medium text-deep-navy/90"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Deliverables, Fit & Tailored Engagement Workflow */}
      <section className="relative bg-white py-20 lg:py-28 overflow-hidden">
        <ArchitecturalGridRails />

        <div className="container-site relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left: Deliverables, Ideal Fit & Stack */}
            <FadeInUp className="lg:col-span-6 space-y-10">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.12em] text-tech-teal mb-3">
                  {data.deliverablesSection.eyebrow}
                </p>
                <h2 className="text-2xl sm:text-3xl font-semibold leading-[1.18] tracking-[-0.025em] text-deep-navy mb-6">
                  {data.deliverablesSection.heading}
                </h2>
                <ul className="space-y-3.5">
                  {data.deliverablesSection.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3.5 text-sm sm:text-[15px] text-deep-navy"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 rounded-full bg-tech-teal shrink-0"
                        aria-hidden="true"
                      />
                      <span className="leading-[1.65]">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-8 border-t border-border-subtle/80">
                <h3 className="text-[11px] font-medium uppercase tracking-[0.1em] text-tech-teal mb-4">
                  Best Fit For
                </h3>
                <ul className="space-y-2.5">
                  {data.deliverablesSection.idealFor.map((fit) => (
                    <li
                      key={fit}
                      className="text-sm sm:text-[15px] text-[#334155] leading-[1.65]"
                    >
                      {fit}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-8 border-t border-border-subtle/80">
                <h3 className="text-[11px] font-medium uppercase tracking-[0.1em] text-slate mb-4">
                  Typical Technologies & Standards
                </h3>
                <div className="flex flex-wrap gap-2">
                  {data.deliverablesSection.stackNotes.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-[6px] bg-tonal-pill px-3 py-1.5 text-xs font-medium text-deep-navy"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </FadeInUp>

            {/* Right: Tailored 4-Step Workflow */}
            <FadeInUp
              delay={0.08}
              className="lg:col-span-6 lg:border-l lg:border-border-subtle/80 lg:pl-14"
            >
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-tech-teal mb-3">
                {data.workflow.eyebrow}
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold leading-[1.18] tracking-[-0.025em] text-deep-navy mb-8">
                {data.workflow.heading}
              </h2>

              <ol className="border-t border-b border-border-subtle divide-y divide-border-subtle">
                {data.workflow.steps.map((step) => (
                  <li key={step.number} className="py-6 sm:py-7 px-1">
                    <div className="flex items-start gap-4">
                      <span className="mt-0.5 text-xs font-medium tabular-nums text-tech-teal shrink-0">
                        {step.number}
                      </span>
                      <div>
                        <h3 className="text-base font-semibold text-deep-navy mb-2">
                          {step.title}
                        </h3>
                        <p className="text-sm sm:text-[15px] text-[#334155] leading-[1.68]">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-8">
                <Link
                  href="/process"
                  className="group inline-flex items-center gap-2 text-sm font-medium text-tech-teal hover:text-tech-teal-hover transition-colors duration-300"
                >
                  <span>View our full 8-stage delivery process</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="relative bg-light-surface border-y border-border-subtle/80 py-20 lg:py-28 overflow-hidden">
        <ArchitecturalGridRails />

        <div className="container-site relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            <FadeInUp className="lg:col-span-4 lg:sticky lg:top-28">
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-tech-teal mb-3">
                Frequently Asked Questions
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold leading-[1.18] tracking-[-0.025em] text-deep-navy mb-4">
                Practical Answers Before You Reach Out
              </h2>
              <p className="prose-measure text-sm sm:text-base text-[#334155] leading-[1.68] mb-7">
                Straightforward details on confidentiality, architecture,
                timelines, and how we work with European teams.
              </p>
              <Button
                href={contactHref}
                variant="secondary"
                size="md"
                className="bg-white"
              >
                Ask a Specific Question
              </Button>
            </FadeInUp>

            <FadeInUp delay={0.08} className="lg:col-span-8">
              <ServiceFaqAccordion items={data.faqs} />
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* Explore Other Capabilities — Internal Cross-Linking */}
      <section className="relative bg-white py-20 lg:py-24 overflow-hidden">
        <ArchitecturalGridRails />

        <div className="container-site relative z-10">
          <FadeInUp className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-tech-teal mb-3">
                Explore Other Capabilities
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold leading-[1.18] tracking-[-0.025em] text-deep-navy">
                Related Engineering Services
              </h2>
            </div>

            <Link
              href="/services"
              className="group inline-flex items-center gap-2 text-sm font-medium text-tech-teal hover:text-tech-teal-hover transition-colors duration-300"
            >
              <span>View all services overview</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1"
                strokeWidth={1.6}
                aria-hidden="true"
              />
            </Link>
          </FadeInUp>

          <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {otherCapabilities.map((item) => (
              <StaggerItem key={item.slug} className="flex">
                <article className="group flex flex-col justify-between gap-6 w-full rounded-panel border border-border-subtle/80 bg-white p-7 sm:p-8 shadow-card-subtle transition-colors duration-300 hover:border-tech-teal/40">
                  <div>
                    <span className="block text-xs font-medium tabular-nums text-tech-teal mb-3">
                      {item.number}
                    </span>
                    <h3 className="text-lg font-semibold leading-[1.3] text-deep-navy mb-2.5">
                      {item.shortTitle}
                    </h3>
                    <p className="text-sm text-[#334155] leading-[1.68]">
                      {item.shortSummary}
                    </p>
                  </div>

                  <Link
                    href={item.path}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-tech-teal hover:text-tech-teal-hover transition-colors duration-300"
                  >
                    <span>{item.anchorText}</span>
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

      <CtaSection
        eyebrow={data.cta.eyebrow}
        heading={data.cta.heading}
        supportingCopy={data.cta.supportingCopy}
        primaryCta={{
          label: data.cta.primaryCtaLabel,
          href: contactHref,
        }}
      />
    </>
  );
}
