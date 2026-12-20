"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Long, silky exponential deceleration — settles calmly without mechanical snap.
 */
export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export interface FadeInUpProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  y?: number;
  className?: string;
}

/**
 * Unhurried scroll-triggered entrance with subtle vertical lift.
 */
export function FadeInUp({
  children,
  delay = 0,
  duration = 0.9,
  y = 14,
  className,
}: FadeInUpProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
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
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      ease: EASE_OUT_EXPO,
    },
  },
};

export function StaggerGroup({
  children,
  staggerDelay = 0.12,
  delayChildren = 0.06,
  className,
}: StaggerGroupProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.14 }}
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
  edge?: "top" | "bottom";
  duration?: number;
  delay?: number;
  className?: string;
}

/**
 * Whisper-quiet light drift along a 1px hairline border; disabled under reduced motion.
 */
export function AnimatedBeam({
  edge = "top",
  duration = 9.5,
  delay = 1.2,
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
        className="block h-full w-1/3 bg-gradient-to-r from-transparent via-bright-teal/45 to-transparent"
        initial={{ x: "-120%" }}
        animate={{ x: "340%" }}
        transition={{
          duration,
          delay,
          repeat: Infinity,
          repeatDelay: 4.5,
          ease: "easeInOut",
        }}
      />
    </span>
  );
}
