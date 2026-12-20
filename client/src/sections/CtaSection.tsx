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

export function CtaSection() {
  const pointerRef = useRef<RadialBurstPointer>({
    x: 0.5,
    y: 0.5,
    active: false,
    velocity: 0,
  });

  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const nextX = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    const nextY = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));

    const dx = nextX - pointerRef.current.x;
    const dy = nextY - pointerRef.current.y;
    const speed = Math.min(1.5, Math.hypot(dx, dy) * 18);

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
      className="relative overflow-hidden bg-deep-navy text-white py-24 lg:py-28"
    >
      {/* Subtle top hairline Teal highlight + traveling light beam */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-bright-teal/55 to-transparent"
        aria-hidden="true"
      />
      <AnimatedBeam edge="top" duration={6} delay={0.4} />

      {/* Mouse-Interactive Canvas 2D Radial Luminous Data-Ray Burst */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <RadialBurst className="h-full w-full block" pointerRef={pointerRef} />
      </div>

      {/* Soft top-edge readability scrim preserving luminous horizon below */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(65%_58%_at_50%_38%,rgba(11,31,51,0.52)_0%,rgba(11,31,51,0.18)_65%,transparent_100%)]"
        aria-hidden="true"
      />

      <div className="container-site relative z-10">
        <FadeInUp className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-control border border-white/15 bg-white/5 backdrop-blur-sm px-3 py-1 text-xs font-medium text-[#7CEBE0] mb-6">
            <span
              className="h-1.5 w-1.5 rounded-full bg-bright-teal"
              aria-hidden="true"
            />
            <span>Start a Scoped Conversation</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold leading-[1.14] tracking-[-0.028em] text-white mb-5">
            {CTA_CONTENT.heading}
          </h2>

          <p className="mx-auto max-w-[54ch] text-base sm:text-lg text-on-dark-muted leading-[1.64] mb-9">
            {CTA_CONTENT.supportingCopy}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button
              href={CTA_CONTENT.primaryCta.href}
              variant="light"
              size="lg"
              className="group hover:-translate-y-0.5 shadow-ambient"
            >
              <span>{CTA_CONTENT.primaryCta.label}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </Button>
            <Button
              href={CTA_CONTENT.secondaryCta.href}
              variant="outline-light"
              size="lg"
              className="hover:-translate-y-0.5 bg-deep-navy/45 backdrop-blur-sm"
            >
              {CTA_CONTENT.secondaryCta.label}
            </Button>
          </div>
        </FadeInUp>
      </div>
    </section>
  );
}
