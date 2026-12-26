"use client";

import { ChevronRight } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import type { ReactNode } from "react";
import { EASE_OUT_EXPO } from "@/components/motion/MotionPrimitives";
import { ArchitecturalGridRails } from "@/components/visuals/ArchitecturalGridRails";

export interface PageHeaderProps {
  breadcrumbLabel: string;
  parentBreadcrumb?: {
    label: string;
    href: string;
  };
  eyebrow: string;
  title: string;
  description: string;
  actions?: ReactNode;
}

export function PageHeader({
  breadcrumbLabel,
  parentBreadcrumb,
  eyebrow,
  title,
  description,
  actions,
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-white border-b border-border-subtle/80 py-18 sm:py-22 lg:py-26">
      <ArchitecturalGridRails />

      {/* Restrained Luminous Artwork Spectrum corner wash — crisp cyan/cobalt/whisper warm */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(46%_74%_at_92%_10%,rgba(34,211,238,0.18)_0%,rgba(6,182,212,0.08)_38%,transparent_74%),radial-gradient(38%_62%_at_76%_88%,rgba(37,99,235,0.07)_0%,rgba(79,70,229,0.04)_45%,transparent_75%),radial-gradient(24%_38%_at_96%_85%,rgba(245,158,11,0.07)_0%,transparent_70%)]"
        aria-hidden="true"
      />

      <div className="container-site relative z-10">
        <motion.nav
          aria-label="Breadcrumb"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0, ease: EASE_OUT_EXPO }}
          className="mb-7"
        >
          <ol className="flex items-center gap-1.5 text-xs font-medium text-slate">
            <li>
              <Link
                href="/"
                className="transition-colors duration-300 hover:text-tech-teal"
              >
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5 text-border-strong" />
            </li>
            {parentBreadcrumb ? (
              <>
                <li>
                  <Link
                    href={parentBreadcrumb.href}
                    className="transition-colors duration-300 hover:text-tech-teal"
                  >
                    {parentBreadcrumb.label}
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="h-3.5 w-3.5 text-border-strong" />
                </li>
              </>
            ) : null}
            <li aria-current="page" className="text-deep-navy">
              {breadcrumbLabel}
            </li>
          </ol>
        </motion.nav>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.08, ease: EASE_OUT_EXPO }}
          className="text-xs font-medium uppercase tracking-[0.12em] text-tech-teal mb-4"
        >
          {eyebrow}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.16, ease: EASE_OUT_EXPO }}
          className="max-w-3xl text-3xl sm:text-4xl lg:text-[48px] font-semibold leading-[1.08] tracking-[-0.032em] text-deep-navy mb-6"
        >
          {title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.24, ease: EASE_OUT_EXPO }}
          className="prose-measure text-base sm:text-lg text-[#334155] leading-[1.68]"
        >
          {description}
        </motion.p>

        {actions ? (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.32, ease: EASE_OUT_EXPO }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            {actions}
          </motion.div>
        ) : null}
      </div>
    </section>
  );
}
