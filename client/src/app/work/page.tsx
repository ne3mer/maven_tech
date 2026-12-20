import { Check, Info } from "lucide-react";
import type { Metadata } from "next";
import {
  FadeInUp,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import { PageHeader } from "@/components/PageHeader";
import {
  WORK_ATTRIBUTION_BANNER,
  WORK_ENTRIES,
  WORK_HEADER,
  WORK_PAGE_METADATA,
  type WorkEntry,
} from "@/data/work";
import { CtaSection } from "@/sections/CtaSection";

export const metadata: Metadata = {
  title: WORK_PAGE_METADATA.title,
  description: WORK_PAGE_METADATA.description,
  alternates: { canonical: "/work" },
};

function WorkPreviewHeader({
  variant,
}: {
  variant: WorkEntry["previewVariant"];
}) {
  if (variant === "api-pipeline") {
    return (
      <div
        className="border-b border-border-subtle bg-light-surface/75 bg-hairline-grid px-6 py-5 sm:px-8 transition-colors duration-200 group-hover:bg-light-surface"
        aria-hidden="true"
      >
        <div className="flex items-center justify-between gap-2 mb-3.5">
          <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-slate">
            Integration Pipeline Architecture
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-[6px] border border-tech-teal/20 bg-ice-teal px-2 py-0.5 text-[10px] font-medium text-tech-teal">
            <span className="h-1.5 w-1.5 rounded-full bg-bright-teal" />
            Idempotent Sync
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          <div className="rounded-[6px] border border-border-subtle bg-white px-2.5 py-2 shadow-card-subtle transition-all duration-200 group-hover:border-[#2563EB]/30 group-hover:-translate-y-0.5">
            <div className="flex items-center gap-1.5 mb-0.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
              <span className="text-[11px] font-semibold text-deep-navy">
                Intake
              </span>
            </div>
            <p className="text-[10px] text-slate">Typed Payload</p>
          </div>
          <div className="rounded-[6px] border border-tech-teal/30 bg-white px-2.5 py-2 shadow-card-subtle transition-all duration-200 group-hover:border-tech-teal/55 group-hover:-translate-y-0.5">
            <div className="flex items-center gap-1.5 mb-0.5">
              <span className="h-1.5 w-1.5 rounded-full bg-tech-teal" />
              <span className="text-[11px] font-semibold text-deep-navy">
                Queue
              </span>
            </div>
            <p className="text-[10px] text-slate">Retry Safe</p>
          </div>
          <div className="rounded-[6px] border border-border-subtle bg-white px-2.5 py-2 shadow-card-subtle transition-all duration-200 group-hover:border-bright-teal/45 group-hover:-translate-y-0.5">
            <div className="flex items-center gap-1.5 mb-0.5">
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

  if (variant === "client-portal") {
    return (
      <div
        className="border-b border-border-subtle bg-light-surface/75 bg-hairline-grid px-6 py-5 sm:px-8 transition-colors duration-200 group-hover:bg-light-surface"
        aria-hidden="true"
      >
        <div className="flex items-center justify-between gap-2 mb-3.5">
          <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-slate">
            Portal Workspace Structure
          </span>
          <span className="rounded-[6px] border border-crisp-indigo/20 bg-sky-slate px-2 py-0.5 text-[10px] font-medium text-crisp-indigo">
            Role-Scoped Views
          </span>
        </div>
        <div className="rounded-[8px] border border-border-subtle bg-white p-3 shadow-card-subtle space-y-2 transition-all duration-200 group-hover:border-tech-teal/35 group-hover:-translate-y-0.5">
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
          <div className="border-t border-border-subtle pt-2 flex items-center justify-between gap-2 text-[11px]">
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

  return (
    <div
      className="border-b border-border-subtle bg-light-surface/75 bg-hairline-grid px-6 py-5 sm:px-8 transition-colors duration-200 group-hover:bg-light-surface"
      aria-hidden="true"
    >
      <div className="flex items-center justify-between gap-2 mb-3.5">
        <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-slate">
          Webhook Verification Pattern
        </span>
        <span className="rounded-[6px] border border-tech-teal/20 bg-ice-teal px-2 py-0.5 text-[10px] font-medium text-tech-teal">
          HMAC Verified
        </span>
      </div>
      <div className="rounded-[8px] border border-border-subtle bg-white p-3 shadow-card-subtle flex items-center justify-between gap-2 text-[11px] transition-all duration-200 group-hover:border-tech-teal/35 group-hover:-translate-y-0.5">
        <span className="font-semibold text-deep-navy">
          event.invoice.paid
        </span>
        <span className="text-border-strong">&rarr;</span>
        <span className="rounded-[4px] bg-sky-slate px-2 py-0.5 text-[10px] font-medium text-crisp-indigo">
          Normalized
        </span>
        <span className="text-border-strong">&rarr;</span>
        <span className="rounded-[4px] bg-ice-teal px-2 py-0.5 text-[10px] font-medium text-tech-teal">
          Audit Log
        </span>
      </div>
    </div>
  );
}

export default function WorkPage() {
  return (
    <>
      <PageHeader {...WORK_HEADER} />

      <section className="bg-light-surface py-16 lg:py-24">
        <div className="container-site">
          {/* Dignified Attribution Banner */}
          <FadeInUp>
            <div className="mb-12 rounded-panel border border-border-subtle bg-white p-6 sm:p-7 shadow-card-subtle flex items-start gap-4">
              <span
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-control border border-tech-teal/20 bg-ice-teal text-tech-teal mt-0.5"
                aria-hidden="true"
              >
                <Info className="h-4 w-4" strokeWidth={1.75} />
              </span>
              <div>
                <h2 className="text-sm font-semibold text-deep-navy mb-1.5">
                  {WORK_ATTRIBUTION_BANNER.title}
                </h2>
                <p className="prose-measure text-sm text-slate leading-[1.6]">
                  {WORK_ATTRIBUTION_BANNER.body}
                </p>
              </div>
            </div>
          </FadeInUp>

          {/* Editorial Cards */}
          <StaggerGroup className="space-y-8">
            {WORK_ENTRIES.map((entry) => {
              const isDemo = entry.attribution === "Reference Demo";

              return (
                <StaggerItem key={entry.id}>
                  <article className="group overflow-hidden rounded-panel border border-border-subtle bg-white shadow-card-subtle transition-all duration-200 hover:-translate-y-0.5 hover:border-tech-teal/45 hover:shadow-card-hover">
                    <WorkPreviewHeader variant={entry.previewVariant} />

                    <div className="p-6 sm:p-8 lg:p-9">
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-6 border-b border-border-subtle">
                        <span
                          className={`inline-flex items-center gap-2 rounded-control border px-2.5 py-1 text-xs font-medium ${
                            isDemo
                              ? "border-tech-teal/20 bg-ice-teal text-tech-teal"
                              : "border-crisp-indigo/20 bg-sky-slate text-crisp-indigo"
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              isDemo ? "bg-bright-teal" : "bg-[#2563EB]"
                            }`}
                            aria-hidden="true"
                          />
                          {entry.attribution}
                        </span>
                        <span className="text-xs font-medium text-slate">
                          {entry.domain}
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-semibold leading-[1.28] tracking-[-0.015em] text-deep-navy mb-6">
                        {entry.title}
                      </h3>

                      <dl className="divide-y divide-border-subtle text-sm">
                        <div className="py-4 first:pt-0 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6">
                          <dt className="md:col-span-3 font-medium text-deep-navy">
                            Problem
                          </dt>
                          <dd className="md:col-span-9 prose-measure text-slate leading-[1.65]">
                            {entry.problem}
                          </dd>
                        </div>

                        <div className="py-4 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6">
                          <dt className="md:col-span-3 font-medium text-deep-navy">
                            Role / Attribution
                          </dt>
                          <dd className="md:col-span-9 prose-measure text-slate leading-[1.65]">
                            {entry.roleAttribution}
                          </dd>
                        </div>

                        <div className="py-4 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6">
                          <dt className="md:col-span-3 font-medium text-deep-navy">
                            Approach
                          </dt>
                          <dd className="md:col-span-9 prose-measure text-slate leading-[1.65]">
                            {entry.approach}
                          </dd>
                        </div>

                        <div className="py-4 last:pb-0 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-center">
                          <dt className="md:col-span-3 font-medium text-deep-navy">
                            Stack
                          </dt>
                          <dd className="md:col-span-9 flex flex-wrap gap-2">
                            {entry.stack.map((tech) => (
                              <span
                                key={tech}
                                className="rounded-control border border-border-subtle bg-light-surface px-2.5 py-1 text-xs font-medium text-deep-navy"
                              >
                                {tech}
                              </span>
                            ))}
                          </dd>
                        </div>
                      </dl>
                    </div>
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
