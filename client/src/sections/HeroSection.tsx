"use client";

import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { EASE_OUT_EXPO } from "@/components/motion/MotionPrimitives";
import { Button } from "@/components/ui/Button";
import { FluidRibbon } from "@/components/visuals/FluidRibbon";
import { HERO_CONTENT } from "@/data/home";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28">
      {/* Ultra-subtle architectural hairline dot texture on the crisp white canvas */}
      <div
        className="pointer-events-none absolute inset-0 bg-dot-grid opacity-45 [mask-image:radial-gradient(ellipse_65%_75%_at_28%_42%,black_30%,transparent_100%)]"
        aria-hidden="true"
      />

      {/* Sweeping Fluid Kinetic Ribbon bleeding cleanly to the right / upper-right edge */}
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-full sm:w-[75%] lg:w-[58%] xl:w-[54%] opacity-25 sm:opacity-45 lg:opacity-100 [mask-image:linear-gradient(to_right,transparent_0%,rgba(0,0,0,0.08)_18%,rgba(0,0,0,0.78)_48%,black_78%)]"
        aria-hidden="true"
      >
        <FluidRibbon className="h-full w-full block" />
      </div>

      <div className="container-site relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          {/* Left Editorial Typography (7 cols) */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0, ease: EASE_OUT_EXPO }}
              className="inline-flex items-center gap-2.5 rounded-control border border-border-subtle bg-white/95 px-3 py-1.5 shadow-card-subtle mb-7"
            >
              <span
                className="relative flex h-2 w-2 shrink-0"
                aria-hidden="true"
              >
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-bright-teal opacity-50" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-bright-teal" />
              </span>
              <span className="text-xs font-medium text-deep-navy">
                {HERO_CONTENT.eyebrow}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.44, delay: 0.08, ease: EASE_OUT_EXPO }}
              className="text-4xl sm:text-5xl lg:text-[56px] font-bold leading-[1.06] tracking-[-0.035em] text-deep-navy mb-6"
            >
              We Build Software{" "}
              <span className="bg-gradient-to-r from-deep-navy via-tech-teal to-bright-teal bg-clip-text text-transparent">
                That Moves Businesses Forward.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.44, delay: 0.16, ease: EASE_OUT_EXPO }}
              className="prose-measure text-lg text-[#475569] leading-[1.64] mb-9"
            >
              {HERO_CONTENT.supportingCopy}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.44, delay: 0.24, ease: EASE_OUT_EXPO }}
              className="flex flex-wrap items-center gap-4"
            >
              <Button
                href={HERO_CONTENT.primaryCta.href}
                variant="primary"
                size="lg"
                className="group hover:-translate-y-0.5 hover:shadow-card-hover"
              >
                <span>{HERO_CONTENT.primaryCta.label}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </Button>
              <Button
                href={HERO_CONTENT.secondaryCta.href}
                variant="secondary"
                size="lg"
                className="hover:-translate-y-0.5 bg-white/95"
              >
                {HERO_CONTENT.secondaryCta.label}
              </Button>
            </motion.div>
          </div>

          {/* Right Bottom-Anchored Translucent Delivery Coordinate Pill over the Ribbon */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.28, ease: EASE_OUT_EXPO }}
            className="hidden lg:flex lg:col-span-5 lg:justify-end"
          >
            <div className="rounded-surface border border-white/75 bg-white/86 backdrop-blur-md p-4 shadow-ambient max-w-[340px] w-full">
              <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-border-subtle/80">
                <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-deep-navy">
                  Structured Delivery
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-[6px] border border-tech-teal/20 bg-ice-teal px-2 py-0.5 text-[10px] font-medium tabular-nums text-tech-teal">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-bright-teal"
                    aria-hidden="true"
                  />
                  CET · Budapest
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5 text-xs font-medium text-deep-navy">
                {HERO_CONTENT.diagramLayers.map((layer, index) => (
                  <span
                    key={layer.step}
                    className="inline-flex items-center gap-1.5"
                  >
                    <span
                      className={
                        index === 2
                          ? "text-tech-teal font-semibold"
                          : "text-deep-navy"
                      }
                    >
                      {layer.label}
                    </span>
                    {index < HERO_CONTENT.diagramLayers.length - 1 && (
                      <span
                        className="text-border-strong"
                        aria-hidden="true"
                      >
                        &rarr;
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
