"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

export interface FadeInUpProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  y?: number;
  className?: string;
}

/**
 * Restrained scroll-triggered vertical reveal respecting reduced-motion settings.
 */
export function FadeInUp({
  children,
  delay = 0,
  duration = 0.45,
  y = 16,
  className,
}: FadeInUpProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration, delay, ease: EASE_OUT_EXPO }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export interface StaggerGroupProps {
  children: ReactNode;
  staggerDelay?: number;
  delayChildren?: number;
  className?: string;
}

const createStaggerVariants = (
  staggerDelay: number,
  delayChildren: number
): Variants => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren: staggerDelay,
      delayChildren,
    },
  },
});

const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: EASE_OUT_EXPO,
    },
  },
};

export function StaggerGroup({
  children,
  staggerDelay = 0.07,
  delayChildren = 0.04,
  className,
}: StaggerGroupProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={createStaggerVariants(staggerDelay, delayChildren)}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div variants={staggerItemVariants} className={className}>
      {children}
    </motion.div>
  );
}

export interface AnimatedBeamProps {
  /** Position of the subtle hairline light beam along a container edge */
  edge?: "top" | "bottom";
  /** Duration in seconds for one calm pass */
  duration?: number;
  delay?: number;
  className?: string;
}

/**
 * Restrained Stripe-inspired traveling light accent along a 1px hairline border.
 * Uses low-opacity Tech Teal / Bright Teal only; pauses automatically under reduced motion.
 */
export function AnimatedBeam({
  edge = "top",
  duration = 4.8,
  delay = 0.6,
  className,
}: AnimatedBeamProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <span
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-x-0 h-px overflow-hidden",
        edge === "top" ? "top-0" : "bottom-0",
        className
      )}
    >
      <motion.span
        className="block h-full w-1/3 bg-gradient-to-r from-transparent via-bright-teal/75 to-transparent"
        initial={{ x: "-110%" }}
        animate={{ x: "320%" }}
        transition={{
          duration,
          delay,
          repeat: Infinity,
          repeatDelay: 2.2,
          ease: "easeInOut",
        }}
      />
    </span>
  );
}
