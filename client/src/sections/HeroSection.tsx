"use client";

import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { type PointerEvent, useRef } from "react";
import { EASE_OUT_EXPO } from "@/components/motion/MotionPrimitives";
import { Button } from "@/components/ui/Button";
import { ArchitecturalGridRails } from "@/components/visuals/ArchitecturalGridRails";
import {
  FluidRibbon,
  type FluidRibbonPointer,
} from "@/components/visuals/FluidRibbon";
import { HERO_CONTENT } from "@/data/home";

export function HeroSection() {
  const pointerRef = useRef<FluidRibbonPointer>({
    x: 0.68,
    y: 0.44,
    active: false,
  });

  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    pointerRef.current.x = Math.min(
      1,
      Math.max(0, (event.clientX - rect.left) / rect.width)
    );
    pointerRef.current.y = Math.min(
      1,
      Math.max(0, (event.clientY - rect.top) / rect.height)
    );
    pointerRef.current.active = true;
  }

  function handlePointerLeave() {
    pointerRef.current.active = false;
  }

  return (
    <section
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative overflow-hidden bg-white py-24 sm:py-32 lg:py-40"
    >
      <ArchitecturalGridRails />

      {/* Meditative, slow-breathing oceanic silk ribbon commanding the right negative space */}
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-full sm:w-[74%] lg:w-[58%] xl:w-[55%] opacity-25 sm:opacity-45 lg:opacity-100 [mask-image:linear-gradient(to_right,transparent_0%,rgba(0,0,0,0.06)_18%,rgba(0,0,0,0.75)_48%,black_80%)]"
        aria-hidden="true"
      >
        <FluidRibbon className="h-full w-full block" pointerRef={pointerRef} />
      </div>

      <div className="container-site relative z-10">
        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.05, ease: EASE_OUT_EXPO }}
            className="text-xs font-medium uppercase tracking-[0.12em] text-tech-teal mb-7"
          >
            {HERO_CONTENT.eyebrow}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.14, ease: EASE_OUT_EXPO }}
            className="text-4xl sm:text-5xl lg:text-[60px] font-semibold leading-[1.06] tracking-[-0.035em] text-deep-navy mb-7"
          >
            {HERO_CONTENT.headline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.24, ease: EASE_OUT_EXPO }}
            className="prose-measure text-lg sm:text-[19px] text-[#475569] leading-[1.68] mb-10"
          >
            {HERO_CONTENT.supportingCopy}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.34, ease: EASE_OUT_EXPO }}
            className="flex flex-wrap items-center gap-4"
          >
            <Button
              href={HERO_CONTENT.primaryCta.href}
              variant="primary"
              size="lg"
              className="group transition-colors duration-300"
            >
              <span>{HERO_CONTENT.primaryCta.label}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1"
                strokeWidth={1.6}
                aria-hidden="true"
              />
            </Button>
            <Button
              href={HERO_CONTENT.secondaryCta.href}
              variant="secondary"
              size="lg"
              className="bg-white/95 transition-colors duration-300"
            >
              {HERO_CONTENT.secondaryCta.label}
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
