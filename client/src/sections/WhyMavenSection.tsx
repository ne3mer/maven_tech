import {
  ClipboardCheck,
  MessageSquare,
  SlidersHorizontal,
} from "lucide-react";
import {
  FadeInUp,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import { WHY_MAVEN_CONTENT } from "@/data/home";

const PRINCIPLE_ACCENTS = [
  {
    Icon: MessageSquare,
    badgeClass: "bg-ice-teal border-tech-teal/20 text-tech-teal",
    barClass: "bg-tech-teal/30 group-hover:bg-tech-teal",
  },
  {
    Icon: SlidersHorizontal,
    badgeClass: "bg-sky-slate border-crisp-indigo/20 text-crisp-indigo",
    barClass: "bg-crisp-indigo/25 group-hover:bg-crisp-indigo",
  },
  {
    Icon: ClipboardCheck,
    badgeClass: "bg-ice-teal border-bright-teal/30 text-tech-teal",
    barClass: "bg-bright-teal/35 group-hover:bg-bright-teal",
  },
] as const;

export function WhyMavenSection() {
  return (
    <section className="relative bg-light-surface border-y border-border-subtle py-20 lg:py-24 overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 bg-dot-grid opacity-45"
        aria-hidden="true"
      />

      <div className="container-site relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Intro Column (Sticky on Desktop) */}
          <FadeInUp className="lg:col-span-5 lg:sticky lg:top-28">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-tech-teal mb-3">
              {WHY_MAVEN_CONTENT.eyebrow}
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold leading-[1.18] tracking-[-0.025em] text-deep-navy mb-4">
              {WHY_MAVEN_CONTENT.heading}
            </h2>
            <p className="prose-measure text-base text-slate leading-[1.65]">
              {WHY_MAVEN_CONTENT.intro}
            </p>
          </FadeInUp>

          {/* Right Stacked Elevated Principles */}
          <StaggerGroup className="lg:col-span-7 space-y-4">
            {WHY_MAVEN_CONTENT.principles.map((principle, index) => {
              const { Icon, badgeClass, barClass } =
                PRINCIPLE_ACCENTS[index] ?? PRINCIPLE_ACCENTS[0];

              return (
                <StaggerItem key={principle.number}>
                  <article className="group relative overflow-hidden rounded-surface border border-border-subtle bg-white p-6 sm:p-8 shadow-card-subtle transition-all duration-200 hover:-translate-y-0.5 hover:border-tech-teal/45 hover:shadow-card-hover">
                    {/* Thin Left Accent Bar (Subtle at rest, crisp on hover) */}
                    <span
                      className={`absolute inset-y-0 left-0 w-[3px] transition-colors duration-150 ${barClass}`}
                      aria-hidden="true"
                    />

                    <div className="flex items-start gap-4 sm:gap-5">
                      <span
                        className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-control border transition-transform duration-200 group-hover:scale-[1.04] ${badgeClass}`}
                        aria-hidden="true"
                      >
                        <Icon className="h-4.5 w-4.5" strokeWidth={1.75} />
                      </span>

                      <div>
                        <div className="flex items-center gap-2.5 mb-2">
                          <span className="text-xs font-medium tabular-nums text-tech-teal">
                            {principle.number}
                          </span>
                          <h3 className="text-lg font-semibold leading-[1.35] tracking-[-0.01em] text-deep-navy">
                            {principle.title}
                          </h3>
                        </div>
                        <p className="prose-measure text-base text-slate leading-[1.625]">
                          {principle.description}
                        </p>
                      </div>
                    </div>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}
