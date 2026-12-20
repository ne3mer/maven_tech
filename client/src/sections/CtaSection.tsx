import { ArrowRight } from "lucide-react";
import {
  AnimatedBeam,
  FadeInUp,
} from "@/components/motion/MotionPrimitives";
import { Button } from "@/components/ui/Button";
import { CTA_CONTENT } from "@/data/home";

export function CtaSection() {
  return (
    <section className="relative overflow-hidden bg-deep-navy text-white py-20 lg:py-24">
      {/* Crisp subtle top Teal hairline highlight + calm traveling light beam */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-bright-teal/55 to-transparent"
        aria-hidden="true"
      />
      <AnimatedBeam edge="top" duration={6} delay={0.4} />

      {/* Faint architectural dark grid */}
      <div
        className="pointer-events-none absolute inset-0 bg-dark-grid opacity-80"
        aria-hidden="true"
      />

      {/* Low-opacity Teal/Cyan corner radial depth accents */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_70%_at_92%_15%,rgba(0,179,164,0.16)_0%,rgba(0,109,119,0.08)_45%,transparent_75%),radial-gradient(45%_65%_at_8%_95%,rgba(0,109,119,0.18)_0%,transparent_70%)]"
        aria-hidden="true"
      />

      <div className="container-site relative">
        <FadeInUp className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-bright-teal mb-4">
              <span
                className="h-1.5 w-1.5 rounded-full bg-bright-teal"
                aria-hidden="true"
              />
              <span>Start a Scoped Conversation</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-semibold leading-[1.18] tracking-[-0.025em] text-white mb-4">
              {CTA_CONTENT.heading}
            </h2>
            <p className="prose-measure text-base sm:text-lg text-on-dark-muted leading-[1.6]">
              {CTA_CONTENT.supportingCopy}
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-wrap lg:justify-end items-center gap-4">
            <Button
              href={CTA_CONTENT.primaryCta.href}
              variant="light"
              size="lg"
              className="group"
            >
              {CTA_CONTENT.primaryCta.label}
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </Button>
            <Button
              href={CTA_CONTENT.secondaryCta.href}
              variant="outline-light"
              size="lg"
            >
              {CTA_CONTENT.secondaryCta.label}
            </Button>
          </div>
        </FadeInUp>
      </div>
    </section>
  );
}
