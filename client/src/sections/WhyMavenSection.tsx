import {
  FadeInUp,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import { ArchitecturalGridRails } from "@/components/visuals/ArchitecturalGridRails";
import { WHY_MAVEN_CONTENT } from "@/data/home";

export function WhyMavenSection() {
  return (
    <section className="relative bg-light-surface border-y border-border-subtle/80 py-24 lg:py-32 overflow-hidden">
      <ArchitecturalGridRails />

      <div className="container-site relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Quiet Sticky Editorial Statement */}
          <FadeInUp className="lg:col-span-5 lg:sticky lg:top-28">
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-tech-teal mb-4">
              {WHY_MAVEN_CONTENT.eyebrow}
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold leading-[1.16] tracking-[-0.025em] text-deep-navy mb-5">
              {WHY_MAVEN_CONTENT.heading}
            </h2>
            <p className="prose-measure text-base text-[#475569] leading-[1.7]">
              {WHY_MAVEN_CONTENT.intro}
            </p>
          </FadeInUp>

          {/* Right Spacious Hairline-Separated Editorial Rows (Zero Box Clutter) */}
          <StaggerGroup className="lg:col-span-7 border-t border-border-subtle divide-y divide-border-subtle">
            {WHY_MAVEN_CONTENT.principles.map((principle) => (
              <StaggerItem key={principle.number}>
                <article className="group px-1 sm:px-2 py-9 sm:py-10 transition-colors duration-500">
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline">
                    <span className="sm:col-span-2 text-xs font-medium tabular-nums text-tech-teal transition-colors duration-500 group-hover:text-bright-teal">
                      {principle.number}
                    </span>

                    <div className="sm:col-span-10 space-y-3">
                      <h3 className="text-xl sm:text-[22px] font-semibold leading-[1.28] tracking-[-0.015em] text-deep-navy">
                        {principle.title}
                      </h3>
                      <p className="prose-measure text-base text-[#475569] leading-[1.72]">
                        {principle.description}
                      </p>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}
