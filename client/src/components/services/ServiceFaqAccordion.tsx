"use client";

import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useId, useState } from "react";
import { EASE_OUT_EXPO } from "@/components/motion/MotionPrimitives";
import type { ServiceFaqItem } from "@/data/servicePages";
import { cn } from "@/lib/cn";

export function ServiceFaqAccordion({
  items,
}: {
  items: readonly ServiceFaqItem[];
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const prefersReducedMotion = useReducedMotion();
  const baseId = useId();

  function toggleItem(index: number) {
    setOpenIndex((prev) => (prev === index ? null : index));
  }

  return (
    <div className="rounded-panel border border-border-subtle/85 bg-white divide-y divide-border-subtle/85 shadow-card-subtle">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const buttonId = `${baseId}-faq-btn-${index}`;
        const panelId = `${baseId}-faq-panel-${index}`;

        return (
          <div key={item.question}>
            <h3 className="m-0">
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(index)}
                className="group flex w-full items-start justify-between gap-6 px-6 py-6 sm:px-8 sm:py-7 text-left transition-colors duration-200 hover:bg-light-surface/50 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-tech-teal"
              >
                <span className="flex items-baseline gap-3.5">
                  <span className="text-[11px] font-medium tabular-nums text-tech-teal shrink-0">
                    0{index + 1}
                  </span>
                  <span className="text-base sm:text-[17px] font-semibold leading-[1.4] tracking-[-0.015em] text-deep-navy group-hover:text-tech-teal transition-colors duration-200">
                    {item.question}
                  </span>
                </span>

                <span
                  className={cn(
                    "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-light-surface text-deep-navy transition-all duration-300 group-hover:bg-ice-teal group-hover:text-tech-teal",
                    isOpen && "bg-ice-teal text-tech-teal rotate-180"
                  )}
                  aria-hidden="true"
                >
                  <ChevronDown className="h-4 w-4" strokeWidth={1.75} />
                </span>
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { height: 0, opacity: 0 }
                  }
                  animate={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { height: "auto", opacity: 1 }
                  }
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { height: 0, opacity: 0 }
                  }
                  transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-7 pt-1 sm:px-8 sm:pb-8 sm:pl-[4.25rem]">
                    <p className="prose-measure text-sm sm:text-[15px] text-[#334155] leading-[1.74]">
                      {item.answer}
                    </p>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
