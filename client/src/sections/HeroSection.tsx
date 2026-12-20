"use client";

import { ArrowRight, Check } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import {
  AnimatedBeam,
  EASE_OUT_EXPO,
} from "@/components/motion/MotionPrimitives";
import { Button } from "@/components/ui/Button";
import { HERO_CONTENT } from "@/data/home";

const QA_CHECKS = ["Typecheck", "QA Verified", "Runbook Ready"] as const;

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24">
      {/* Ultra-subtle architectural dot-grid backdrop fading gracefully at edges */}
      <div
        className="pointer-events-none absolute inset-0 bg-dot-grid opacity-70 [mask-image:radial-gradient(ellipse_80%_75%_at_50%_35%,black_40%,transparent_100%)]"
        aria-hidden="true"
      />

      <div className="container-site relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Copy Column (7 cols) — Crisp fast stagger under 0.7s */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0, ease: EASE_OUT_EXPO }}
              className="inline-flex items-center gap-2.5 rounded-control border border-border-subtle bg-white/95 px-3 py-1.5 shadow-card-subtle mb-6"
            >
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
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
              transition={{ duration: 0.42, delay: 0.08, ease: EASE_OUT_EXPO }}
              className="text-4xl sm:text-5xl lg:text-[52px] font-bold leading-[1.08] tracking-[-0.03em] text-deep-navy mb-6"
            >
              {HERO_CONTENT.headline}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.16, ease: EASE_OUT_EXPO }}
              className="prose-measure text-lg text-slate leading-[1.6] mb-8"
            >
              {HERO_CONTENT.supportingCopy}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.24, ease: EASE_OUT_EXPO }}
              className="flex flex-wrap items-center gap-4"
            >
              <Button
                href={HERO_CONTENT.primaryCta.href}
                variant="primary"
                size="lg"
                className="group"
              >
                {HERO_CONTENT.primaryCta.label}
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </Button>
              <Button
                href={HERO_CONTENT.secondaryCta.href}
                variant="secondary"
                size="lg"
              >
                {HERO_CONTENT.secondaryCta.label}
              </Button>
            </motion.div>
          </div>

          {/* Right Living Architecture Visual (5 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.14, ease: EASE_OUT_EXPO }}
            className="lg:col-span-5"
          >
            <div className="relative">
              {/* Localized low-opacity ambient Teal/Cyan/Navy glow strictly behind this module */}
              <div
                className="pointer-events-none absolute -inset-5 rounded-[22px] hero-module-glow"
                aria-hidden="true"
              />

              <div
                className="relative rounded-panel border border-border-subtle bg-white shadow-ambient overflow-hidden"
                aria-label="Structured software delivery pipeline showing API layer, milestone build progress, and QA handover verification"
              >
                {/* Restrained traveling hairline border accent */}
                <AnimatedBeam edge="top" duration={5.2} delay={0.8} />

                {/* Module Header */}
                <div className="flex items-center justify-between gap-3 border-b border-border-subtle bg-light-surface/80 px-5 py-3.5">
                  <div className="flex items-center gap-2.5">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 36 20"
                      className="h-4 w-auto shrink-0"
                      aria-hidden="true"
                    >
                      <polygon
                        points="0,2 9,2 16,10 12,14 7,9 7,18 0,18"
                        fill="#0B1F33"
                      />
                      <polygon
                        points="18,2 28,2 35,10 28,18 18,18 25,10"
                        fill="#006D77"
                      />
                      <polygon
                        points="28,2 35,10 28,18 25.5,15.5 30.5,10 25.5,4.5"
                        fill="#00B3A4"
                      />
                    </svg>
                    <span className="text-xs font-semibold tracking-tight text-deep-navy">
                      Delivery Architecture
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-1.5 rounded-control border border-tech-teal/15 bg-ice-teal px-2.5 py-0.5 text-[11px] font-medium text-tech-teal">
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-bright-teal"
                      aria-hidden="true"
                    />
                    Structured Flow
                  </span>
                </div>

                {/* Inner Architectural Grid Canvas */}
                <div className="bg-hairline-grid bg-light-surface/35 p-4 sm:p-5">
                  {/* Layer 1: API & Architecture Mini-Card */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: 0.22,
                      ease: EASE_OUT_EXPO,
                    }}
                    whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                    className="rounded-surface border border-border-subtle bg-white p-4 shadow-card-subtle transition-[border-color,box-shadow] duration-150 hover:border-tech-teal/40 hover:shadow-card-hover"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex h-5 items-center rounded-[4px] bg-indigo-soft px-1.5 text-[10px] font-semibold uppercase tracking-[0.04em] text-crisp-indigo">
                          POST
                        </span>
                        <span className="text-xs font-semibold tabular-nums text-deep-navy">
                          /api/v1/sync
                        </span>
                      </div>

                      <span className="inline-flex items-center gap-1.5 rounded-[6px] border border-tech-teal/15 bg-ice-teal px-2 py-0.5 text-[11px] font-medium tabular-nums text-tech-teal">
                        <span
                          className="relative flex h-1.5 w-1.5"
                          aria-hidden="true"
                        >
                          {!prefersReducedMotion && (
                            <motion.span
                              className="absolute inline-flex h-full w-full rounded-full bg-bright-teal"
                              animate={{
                                scale: [1, 2.2, 1],
                                opacity: [0.7, 0, 0.7],
                              }}
                              transition={{
                                duration: 2.4,
                                repeat: Infinity,
                                ease: "easeInOut",
                              }}
                            />
                          )}
                          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-bright-teal" />
                        </span>
                        200 OK · 42ms
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-medium text-slate">
                      <span className="inline-flex items-center gap-1.5 rounded-[6px] border border-border-subtle bg-light-surface px-2 py-1 text-deep-navy">
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-crisp-indigo"
                          aria-hidden="true"
                        />
                        Typed Schema
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-[6px] border border-border-subtle bg-light-surface px-2 py-1 text-deep-navy">
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-tech-teal"
                          aria-hidden="true"
                        />
                        Auth Middleware
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-[6px] border border-border-subtle bg-light-surface px-2 py-1 text-deep-navy">
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-bright-teal"
                          aria-hidden="true"
                        />
                        REST Contract
                      </span>
                    </div>
                  </motion.div>

                  {/* Orthogonal SVG Connector 1 with pathLength Draw & Traveling Teal Pulse */}
                  <div className="flex justify-center" aria-hidden="true">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 260 28"
                      className="h-7 w-full max-w-[260px]"
                    >
                      <motion.path
                        d="M 48 0 L 48 14 L 130 14 L 130 28"
                        fill="none"
                        stroke="#CBD5E1"
                        strokeWidth="1.25"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{
                          duration: 0.55,
                          delay: 0.3,
                          ease: EASE_OUT_EXPO,
                        }}
                      />
                      <motion.path
                        d="M 212 0 L 212 14 L 130 14"
                        fill="none"
                        stroke="#006D77"
                        strokeOpacity="0.45"
                        strokeWidth="1.25"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{
                          duration: 0.55,
                          delay: 0.35,
                          ease: EASE_OUT_EXPO,
                        }}
                      />
                      <circle cx="48" cy="3" r="2.75" fill="#3B5BDB" />
                      <circle cx="212" cy="3" r="2.75" fill="#00B3A4" />
                      <circle cx="130" cy="25" r="2.75" fill="#006D77" />

                      {/* Traveling Teal pulse gliding from right connector down to Build */}
                      {!prefersReducedMotion && (
                        <motion.circle
                          r="2.5"
                          fill="#00B3A4"
                          initial={{ cx: 212, cy: 2, opacity: 0 }}
                          animate={{
                            cx: [212, 212, 130, 130],
                            cy: [2, 14, 14, 26],
                            opacity: [0, 0.95, 0.95, 0],
                          }}
                          transition={{
                            duration: 2.2,
                            delay: 0.9,
                            repeat: Infinity,
                            repeatDelay: 2.4,
                            ease: "easeInOut",
                          }}
                        />
                      )}
                    </svg>
                  </div>

                  {/* Layer 2: Sprint & Milestone Progress Mini-Card */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: 0.32,
                      ease: EASE_OUT_EXPO,
                    }}
                    whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                    className="rounded-surface border border-border-subtle bg-white p-4 shadow-card-subtle transition-[border-color,box-shadow] duration-150 hover:border-tech-teal/40 hover:shadow-card-hover"
                  >
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <div>
                        <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-slate">
                          Build Milestone
                        </p>
                        <p className="text-xs font-semibold text-deep-navy mt-0.5">
                          Core Portal &amp; Service Integration
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 rounded-[6px] border border-warm-amber/20 bg-amber-soft px-2 py-0.5 text-[11px] font-medium text-warm-amber">
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-warm-amber"
                          aria-hidden="true"
                        />
                        Staging
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <div className="h-1.5 w-full rounded-full bg-light-surface overflow-hidden border border-border-subtle/70">
                        <motion.div
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{
                            duration: 0.75,
                            delay: 0.45,
                            ease: EASE_OUT_EXPO,
                          }}
                          style={{ originX: 0 }}
                          className="h-full w-4/5 rounded-full bg-gradient-to-r from-deep-navy via-tech-teal to-bright-teal"
                        />
                      </div>
                      <div className="flex items-center justify-between text-[11px] tabular-nums text-slate">
                        <span>Discovery · Architecture · Build</span>
                        <span className="font-medium text-deep-navy">
                          Sprint 03 / 04
                        </span>
                      </div>
                    </div>
                  </motion.div>

                  {/* Orthogonal SVG Connector 2 with pathLength Draw & Traveling Pulse */}
                  <div className="flex justify-center" aria-hidden="true">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 260 24"
                      className="h-6 w-full max-w-[260px]"
                    >
                      <motion.line
                        x1="130"
                        y1="0"
                        x2="130"
                        y2="24"
                        stroke="#006D77"
                        strokeOpacity="0.45"
                        strokeWidth="1.25"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{
                          duration: 0.45,
                          delay: 0.44,
                          ease: EASE_OUT_EXPO,
                        }}
                      />
                      <circle cx="130" cy="3" r="2.5" fill="#0B1F33" />
                      <circle cx="130" cy="21" r="2.75" fill="#00B3A4" />

                      {!prefersReducedMotion && (
                        <motion.circle
                          cx="130"
                          r="2.4"
                          fill="#006D77"
                          initial={{ cy: 2, opacity: 0 }}
                          animate={{
                            cy: [2, 22],
                            opacity: [0, 0.95, 0],
                          }}
                          transition={{
                            duration: 1.2,
                            delay: 2.3,
                            repeat: Infinity,
                            repeatDelay: 3.4,
                            ease: "easeInOut",
                          }}
                        />
                      )}
                    </svg>
                  </div>

                  {/* Layer 3: QA & Handover Verification Mini-Card */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: 0.42,
                      ease: EASE_OUT_EXPO,
                    }}
                    whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                    className="rounded-surface border border-tech-teal/25 bg-white p-4 shadow-card-subtle transition-[border-color,box-shadow] duration-150 hover:border-tech-teal/55 hover:shadow-card-hover"
                  >
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-xs font-semibold text-deep-navy">
                        QA &amp; Handover Checklist
                      </span>
                      <span className="inline-flex items-center rounded-[6px] bg-deep-navy px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.06em] text-white">
                        Ready
                      </span>
                    </div>

                    <ul className="grid grid-cols-3 gap-2">
                      {QA_CHECKS.map((check) => (
                        <li
                          key={check}
                          className="flex items-center gap-1.5 rounded-[6px] border border-border-subtle bg-light-surface/75 px-2 py-1.5 text-[11px] font-medium text-deep-navy"
                        >
                          <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-ice-teal text-tech-teal">
                            <Check
                              className="h-2.5 w-2.5"
                              strokeWidth={2.5}
                              aria-hidden="true"
                            />
                          </span>
                          <span className="truncate">{check}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </div>

                {/* Bottom Sequence Strip */}
                <div className="relative border-t border-border-subtle bg-white px-5 py-3 flex items-center justify-between gap-2 text-[11px] font-medium text-slate">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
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
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
