"use client";

import { ArrowRight } from "lucide-react";
import { type PointerEvent, useRef } from "react";
import {
  AnimatedBeam,
  FadeInUp,
} from "@/components/motion/MotionPrimitives";
import { Button } from "@/components/ui/Button";
import {
  RadialBurst,
  type RadialBurstPointer,
} from "@/components/visuals/RadialBurst";
import { CTA_CONTENT } from "@/data/home";

export interface CtaSectionProps {
  eyebrow?: string;
  heading?: string;
  supportingCopy?: string;
  primaryCta?: {
    label: string;
    href: string;
  };
  secondaryCta?: {
    label: string;
    href: string;
  };
}

export function CtaSection({
  eyebrow = "Start a Scoped Conversation",
  heading = CTA_CONTENT.heading,
  supportingCopy = CTA_CONTENT.supportingCopy,
  primaryCta = CTA_CONTENT.primaryCta,
  secondaryCta = CTA_CONTENT.secondaryCta,
}: CtaSectionProps = {}) {
  const pointerRef = useRef<RadialBurstPointer>({
    x: 0.5,
    y: 0.5,
    active: false,
    velocity: 0,
  });

  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const nextX = Math.min(
      1,
      Math.max(0, (event.clientX - rect.left) / rect.width)
    );
    const nextY = Math.min(
      1,
      Math.max(0, (event.clientY - rect.top) / rect.height)
    );

    const dx = nextX - pointerRef.current.x;
    const dy = nextY - pointerRef.current.y;
    const speed = Math.min(1.2, Math.hypot(dx, dy) * 14);

    pointerRef.current.x = nextX;
    pointerRef.current.y = nextY;
    pointerRef.current.active = true;
    pointerRef.current.velocity = Math.max(pointerRef.current.velocity, speed);
  }

  function handlePointerLeave() {
    pointerRef.current.active = false;
  }

  return (
    <section
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative overflow-hidden bg-deep-navy text-white py-28 lg:py-36"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-bright-teal/40 to-transparent"
        aria-hidden="true"
      />
      <AnimatedBeam edge="top" duration={9.5} delay={0.6} />

      {/* Liquid, meditative mouse-reactive luminous horizon */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <RadialBurst className="h-full w-full block" pointerRef={pointerRef} />
      </div>

      {/* Soft readability vignette preserving the luminous horizon */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(65%_58%_at_50%_38%,rgba(11,31,51,0.54)_0%,rgba(11,31,51,0.18)_65%,transparent_100%)]"
        aria-hidden="true"
      />

      <div className="container-site relative z-10">
        <FadeInUp className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#7CEBE0] mb-6">
            {eyebrow}
          </p>

          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-semibold leading-[1.12] tracking-[-0.03em] text-white mb-6">
            {heading}
          </h2>

          <p className="mx-auto max-w-[52ch] text-base sm:text-lg text-on-dark-muted leading-[1.68] mb-10">
            {supportingCopy}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button
              href={primaryCta.href}
              variant="light"
              size="lg"
              className="group transition-colors duration-300"
            >
              <span>{primaryCta.label}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1"
                strokeWidth={1.6}
                aria-hidden="true"
              />
            </Button>
            <Button
              href={secondaryCta.href}
              variant="outline-light"
              size="lg"
              className="bg-deep-navy/40 backdrop-blur-sm transition-colors duration-300"
            >
              {secondaryCta.label}
            </Button>
          </div>
        </FadeInUp>
      </div>
    </section>
  );
}
