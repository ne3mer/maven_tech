import { PROCESS_CONTENT } from "@/data/home";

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

        {/* Numbered Timeline: Vertical Rail on Mobile, Horizontal 6-Step Strip on Desktop */}
        <ol className="grid grid-cols-1 lg:grid-cols-6 border-l lg:border-l-0 lg:border-t border-border-subtle">
          {PROCESS_CONTENT.steps.map((step, index) => (
            <li
              key={step.number}
              className={`relative pl-6 pb-8 last:pb-0 lg:pb-0 lg:pt-8 lg:pl-0 ${
                index > 0 ? "lg:border-l lg:border-border-subtle lg:pl-5" : ""
              } ${index < PROCESS_CONTENT.steps.length - 1 ? "lg:pr-5" : ""}`}
            >
              {/* Timeline marker dot aligned with vertical (mobile) / horizontal (desktop) hairline */}
              <span
                className={`absolute -left-[5px] top-1 lg:top-[-5px] h-2.5 w-2.5 rounded-[2px] border border-tech-teal bg-white ${
                  index === 0 ? "lg:left-0" : "lg:-left-[5px]"
                }`}
                aria-hidden="true"
              />

              <p className="text-xs font-medium tabular-nums text-tech-teal mb-2">
                {step.number}
              </p>
              <h3 className="text-[15px] font-semibold leading-[1.35] text-deep-navy mb-2">
                {step.title}
              </h3>
              <p className="text-sm text-slate leading-[1.55]">
                {step.outcome}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
