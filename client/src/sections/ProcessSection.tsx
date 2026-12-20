import { PROCESS_CONTENT } from "@/data/home";

const STEP_BADGE_STYLES = [
  "border-deep-navy/25 bg-light-surface text-deep-navy",
  "border-deep-navy/30 bg-sky-slate text-deep-navy",
  "border-tech-teal/25 bg-ice-teal/70 text-tech-teal",
  "border-tech-teal/35 bg-ice-teal text-tech-teal",
  "border-bright-teal/45 bg-ice-teal text-tech-teal",
  "border-bright-teal bg-deep-navy text-white",
] as const;

export function ProcessSection() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="container-site">
        {/* Section Header */}
        <div className="max-w-2xl mb-12 lg:mb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-tech-teal mb-3">
            {PROCESS_CONTENT.eyebrow}
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold leading-[1.18] tracking-[-0.025em] text-deep-navy mb-4">
            {PROCESS_CONTENT.heading}
          </h2>
          <p className="prose-measure text-base text-slate leading-[1.65]">
            {PROCESS_CONTENT.intro}
          </p>
        </div>

        {/* Progressive Color-Coded Timeline */}
        <div className="relative">
          {/* Desktop Horizontal Progressive Connector Track */}
          <div
            className="pointer-events-none hidden lg:block absolute left-0 right-0 top-[18px] h-[2px] bg-gradient-to-r from-deep-navy via-tech-teal to-bright-teal"
            aria-hidden="true"
          />

          {/* Mobile Vertical Progressive Connector Track */}
          <div
            className="pointer-events-none lg:hidden absolute left-[17px] top-4 bottom-4 w-[2px] bg-gradient-to-b from-deep-navy via-tech-teal to-bright-teal"
            aria-hidden="true"
          />

          <ol className="grid grid-cols-1 lg:grid-cols-6 gap-y-8 lg:gap-y-0">
            {PROCESS_CONTENT.steps.map((step, index) => {
              const badgeStyle =
                STEP_BADGE_STYLES[index] ?? STEP_BADGE_STYLES[0];

              return (
                <li
                  key={step.number}
                  className={`relative flex items-start gap-4 lg:block ${
                    index > 0 ? "lg:pl-5" : ""
                  } ${
                    index < PROCESS_CONTENT.steps.length - 1 ? "lg:pr-5" : ""
                  }`}
                >
                  {/* Step Number Badge sitting directly on the progressive connector track */}
                  <span
                    className={`relative z-10 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-control border text-xs font-semibold tabular-nums shadow-card-subtle ${badgeStyle}`}
                  >
                    {step.number}
                  </span>

                  {/* Step Body with subtle vertical hairline separation on desktop */}
                  <div
                    className={`lg:mt-6 ${
                      index > 0
                        ? "lg:border-l lg:border-border-subtle/80 lg:pl-4 lg:-ml-4"
                        : ""
                    }`}
                  >
                    <h3 className="text-[15px] font-semibold leading-[1.35] text-deep-navy mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm text-slate leading-[1.55]">
                      {step.outcome}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
