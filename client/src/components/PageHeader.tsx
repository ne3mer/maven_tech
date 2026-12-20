"use client";

import { ChevronRight } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { EASE_OUT_EXPO } from "@/components/motion/MotionPrimitives";

export interface PageHeaderProps {
  breadcrumbLabel: string;
  eyebrow: string;
  title: string;
  description: string;
}

export function PageHeader({
  breadcrumbLabel,
  eyebrow,
  title,
  description,
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-white border-b border-border-subtle py-14 sm:py-16 lg:py-20">
      {/* Subtle masked architectural dot-grid backdrop */}
      <div
        className="pointer-events-none absolute inset-0 bg-dot-grid opacity-60 [mask-image:radial-gradient(ellipse_75%_80%_at_50%_20%,black_35%,transparent_100%)]"
        aria-hidden="true"
      />

      {/* Faint Teal / Luminous Cyan ambient corner accent */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(42%_68%_at_90%_8%,rgba(124,235,224,0.18)_0%,rgba(0,179,164,0.08)_38%,transparent_74%),radial-gradient(30%_50%_at_74%_90%,rgba(0,109,119,0.05)_0%,transparent_70%)]"
        aria-hidden="true"
      />

      <div className="container-site relative">
        {/* Breadcrumb */}
        <motion.nav
          aria-label="Breadcrumb"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0, ease: EASE_OUT_EXPO }}
          className="mb-6"
        >
          <ol className="flex items-center gap-1.5 text-xs font-medium text-slate">
            <li>
              <Link
                href="/"
                className="transition-colors duration-150 hover:text-tech-teal"
              >
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5 text-border-strong" />
            </li>
            <li aria-current="page" className="text-deep-navy">
              {breadcrumbLabel}
            </li>
          </ol>
        </motion.nav>

        {/* Tinted Eyebrow Badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.38, delay: 0.06, ease: EASE_OUT_EXPO }}
          className="inline-flex items-center gap-2 rounded-control border border-tech-teal/20 bg-ice-teal px-3 py-1 text-xs font-medium text-tech-teal mb-5"
        >
          <span
            className="h-1.5 w-1.5 rounded-full bg-bright-teal shrink-0"
            aria-hidden="true"
          />
          <span>{eyebrow}</span>
        </motion.div>

        {/* H1 */}
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, delay: 0.12, ease: EASE_OUT_EXPO }}
          className="max-w-3xl text-3xl sm:text-4xl lg:text-[44px] font-bold leading-[1.12] tracking-[-0.03em] text-deep-navy mb-5"
        >
          {title}
        </motion.h1>

        {/* Constrained Supporting Copy */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, delay: 0.18, ease: EASE_OUT_EXPO }}
          className="prose-measure text-base sm:text-lg text-[#475569] leading-[1.64]"
        >
          {description}
        </motion.p>
      </div>
    </section>
  );
}
