import { WHY_MAVEN_CONTENT } from "@/data/home";

export function WhyMavenSection() {
  return (
    <section className="bg-light-surface border-y border-border-subtle py-20 lg:py-24">
      <div className="container-site">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Intro Column (Sticky on Desktop) */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-tech-teal mb-3">
              {WHY_MAVEN_CONTENT.eyebrow}
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold leading-[1.18] tracking-[-0.025em] text-deep-navy mb-4">
              {WHY_MAVEN_CONTENT.heading}
            </h2>
            <p className="prose-measure text-base text-slate leading-[1.65]">
              {WHY_MAVEN_CONTENT.intro}
            </p>
          </div>

          {/* Right Stacked Principles */}
          <div className="lg:col-span-7 space-y-4">
            {WHY_MAVEN_CONTENT.principles.map((principle) => (
              <article
                key={principle.number}
                className="rounded-surface border border-border-subtle bg-white p-6 sm:p-8"
              >
                <div className="flex items-start gap-5">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-control border border-border-subtle bg-light-surface text-xs font-medium tabular-nums text-tech-teal">
                    {principle.number}
                  </span>

                  <div>
                    <h3 className="text-lg font-semibold leading-[1.35] tracking-[-0.01em] text-deep-navy mb-2">
                      {principle.title}
                    </h3>
                    <p className="prose-measure text-base text-slate leading-[1.625]">
                      {principle.description}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
