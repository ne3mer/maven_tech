import type { Metadata } from "next";
import {
  FadeInUp,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import { PageHeader } from "@/components/PageHeader";
import { ArchitecturalGridRails } from "@/components/visuals/ArchitecturalGridRails";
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

/**
 * Minimalist Swiss technical schematics with restrained Luminous Artwork Spectrum wash.
 */
function WorkSchematicPlate({
  variant,
}: {
  variant: WorkEntry["previewVariant"];
}) {
  if (variant === "api-pipeline") {
    return (
      <div
        className="relative h-[176px] border-b border-border-subtle/75 bg-[#F6FAFB] overflow-hidden flex items-center justify-center px-8"
        aria-hidden="true"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(58%_80%_at_86%_18%,rgba(34,211,238,0.22)_0%,rgba(6,182,212,0.08)_45%,transparent_76%),radial-gradient(52%_75%_at_14%_86%,rgba(37,99,235,0.12)_0%,transparent_72%)]" />
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 540 120"
          className="relative w-full max-w-[480px] h-auto"
        >
          <defs>
            <linearGradient id="work-api-line" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#2563EB" stopOpacity="0.65" />
              <stop offset="50%" stopColor="#006D77" stopOpacity="0.75" />
              <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.85" />
            </linearGradient>
          </defs>
          <line
            x1="28"
            y1="60"
            x2="512"
            y2="60"
            stroke="url(#work-api-line)"
            strokeWidth="1.4"
          />
          <rect
            x="48"
            y="40"
            width="98"
            height="40"
            rx="6"
            fill="#FFFFFF"
            stroke="#DCE4EC"
          />
          <circle cx="66" cy="60" r="3" fill="#2563EB" />
          <line x1="78" y1="60" x2="128" y2="60" stroke="#0B1F33" strokeOpacity="0.4" strokeWidth="1.5" />

          <rect
            x="216"
            y="34"
            width="108"
            height="52"
            rx="6"
            fill="#FFFFFF"
            stroke="#006D77"
            strokeOpacity="0.4"
          />
          <circle cx="236" cy="60" r="3.5" fill="#006D77" />
          <line x1="250" y1="54" x2="302" y2="54" stroke="#006D77" strokeOpacity="0.65" strokeWidth="1.5" />
          <line x1="250" y1="66" x2="288" y2="66" stroke="#0B1F33" strokeOpacity="0.2" strokeWidth="1.5" />

          <rect
            x="394"
            y="40"
            width="98"
            height="40"
            rx="6"
            fill="#FFFFFF"
            stroke="#DCE4EC"
          />
          <circle cx="412" cy="60" r="3" fill="#06B6D4" />
          <line x1="424" y1="60" x2="474" y2="60" stroke="#00B3A4" strokeOpacity="0.7" strokeWidth="1.5" />
        </svg>
      </div>
    );
  }

  if (variant === "client-portal") {
    return (
      <div
        className="relative h-[176px] border-b border-border-subtle/75 bg-[#F6FAFB] overflow-hidden flex items-center justify-center px-8"
        aria-hidden="true"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(58%_80%_at_18%_18%,rgba(37,99,235,0.16)_0%,rgba(79,70,229,0.07)_45%,transparent_76%),radial-gradient(52%_75%_at_86%_86%,rgba(34,211,238,0.20)_0%,transparent_72%)]" />
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 540 120"
          className="relative w-full max-w-[480px] h-auto"
        >
          <rect
            x="64"
            y="18"
            width="412"
            height="84"
            rx="8"
            fill="#FFFFFF"
            stroke="#DCE4EC"
          />
          <line x1="176" y1="18" x2="176" y2="102" stroke="#DCE4EC" strokeWidth="1" />
          <line x1="176" y1="48" x2="476" y2="48" stroke="#DCE4EC" strokeWidth="1" />
          <line x1="88" y1="40" x2="148" y2="40" stroke="#006D77" strokeOpacity="0.7" strokeWidth="2" />
          <line x1="88" y1="56" x2="134" y2="56" stroke="#0B1F33" strokeOpacity="0.18" strokeWidth="2" />
          <line x1="88" y1="72" x2="142" y2="72" stroke="#0B1F33" strokeOpacity="0.18" strokeWidth="2" />
          <line x1="198" y1="33" x2="294" y2="33" stroke="#0B1F33" strokeOpacity="0.55" strokeWidth="2" />
          <circle cx="452" cy="33" r="3" fill="#22D3EE" />
          <rect x="198" y="60" width="120" height="26" rx="4" fill="#F4F7F9" />
          <rect x="332" y="60" width="120" height="26" rx="4" fill="#E6F7F5" />
        </svg>
      </div>
    );
  }

  return (
    <div
      className="relative h-[176px] border-b border-border-subtle/75 bg-[#F6FAFB] overflow-hidden flex items-center justify-center px-8"
      aria-hidden="true"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(58%_80%_at_80%_20%,rgba(0,179,164,0.20)_0%,transparent_74%),radial-gradient(46%_60%_at_90%_88%,rgba(245,158,11,0.14)_0%,transparent_70%)]" />
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 540 120"
        className="relative w-full max-w-[480px] h-auto"
      >
        <defs>
          <linearGradient id="work-wh-arc" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00B3A4" />
            <stop offset="100%" stopColor="#F59E0B" />
          </linearGradient>
        </defs>
        <path
          d="M 70 64 Q 270 16 470 64"
          fill="none"
          stroke="url(#work-wh-arc)"
          strokeWidth="1.5"
        />
        <line x1="70" y1="64" x2="470" y2="64" stroke="#0B1F33" strokeOpacity="0.12" strokeWidth="1" />
        <circle cx="70" cy="64" r="5" fill="#FFFFFF" stroke="#0B1F33" strokeWidth="1.5" />
        <circle cx="270" cy="64" r="6" fill="#FFFFFF" stroke="#006D77" strokeWidth="1.75" />
        <circle cx="270" cy="64" r="2.2" fill="#00B3A4" />
        <circle cx="470" cy="64" r="5" fill="#FFFFFF" stroke="#F59E0B" strokeWidth="1.5" />
      </svg>
    </div>
  );
}

export default function WorkPage() {
  return (
    <>
      <PageHeader {...WORK_HEADER} />

      <section className="relative bg-light-surface py-20 lg:py-28 overflow-hidden">
        <ArchitecturalGridRails />

        <div className="container-site relative z-10">
          {/* Dignified Editorial Attribution Statement */}
          <FadeInUp>
            <div className="mb-14 max-w-3xl border-l-2 border-tech-teal/45 pl-5">
              <p className="text-xs font-medium uppercase tracking-[0.1em] text-tech-teal mb-2">
                {WORK_ATTRIBUTION_BANNER.title}
              </p>
              <p className="text-sm sm:text-[15px] text-[#475569] leading-[1.7]">
                {WORK_ATTRIBUTION_BANNER.body}
              </p>
            </div>
          </FadeInUp>

          {/* Spacious Editorial Specification Plates */}
          <StaggerGroup className="space-y-10">
            {WORK_ENTRIES.map((entry) => (
              <StaggerItem key={entry.id}>
                <article className="overflow-hidden rounded-panel border border-border-subtle/75 bg-white transition-colors duration-500 hover:border-tech-teal/35">
                  <WorkSchematicPlate variant={entry.previewVariant} />

                  <div className="p-7 sm:p-9 lg:p-11">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-5 mb-7 border-b border-border-subtle/80 text-xs">
                      <span className="font-medium text-tech-teal">
                        {entry.attribution}
                      </span>
                      <span className="text-slate">{entry.domain}</span>
                    </div>

                    <h2 className="text-2xl sm:text-[26px] font-semibold leading-[1.24] tracking-[-0.02em] text-deep-navy mb-7">
                      {entry.title}
                    </h2>

                    <dl className="divide-y divide-border-subtle/80 text-sm">
                      <div className="py-4.5 first:pt-0 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-8">
                        <dt className="md:col-span-3 font-medium text-deep-navy">
                          Problem
                        </dt>
                        <dd className="md:col-span-9 prose-measure text-[#475569] leading-[1.68]">
                          {entry.problem}
                        </dd>
                      </div>

                      <div className="py-4.5 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-8">
                        <dt className="md:col-span-3 font-medium text-deep-navy">
                          Role / Attribution
                        </dt>
                        <dd className="md:col-span-9 prose-measure text-[#475569] leading-[1.68]">
                          {entry.roleAttribution}
                        </dd>
                      </div>

                      <div className="py-4.5 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-8">
                        <dt className="md:col-span-3 font-medium text-deep-navy">
                          Approach
                        </dt>
                        <dd className="md:col-span-9 prose-measure text-[#475569] leading-[1.68]">
                          {entry.approach}
                        </dd>
                      </div>

                      <div className="py-4.5 last:pb-0 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-8 items-center">
                        <dt className="md:col-span-3 font-medium text-deep-navy">
                          Stack
                        </dt>
                        <dd className="md:col-span-9 flex flex-wrap gap-2">
                          {entry.stack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-[6px] bg-tonal-pill px-2.5 py-1 text-xs font-medium text-deep-navy"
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
            ))}
          </StaggerGroup>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
