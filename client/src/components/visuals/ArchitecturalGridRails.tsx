"use client";

import { cn } from "@/lib/cn";

/**
 * Stripe-inspired continuous vertical architectural guide rails aligned strictly
 * to `.container-site` (solid outer rails + delicate dashed inner column guides).
 */
export function ArchitecturalGridRails({
  tone = "light",
  className,
}: {
  tone?: "light" | "dark";
  className?: string;
}) {
  const outerBorder =
    tone === "dark" ? "border-white/[0.06]" : "border-[#0B1F33]/[0.055]";
  const innerBorder =
    tone === "dark" ? "border-white/[0.045]" : "border-[#0B1F33]/[0.045]";

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className
      )}
    >
      <div className="container-site h-full">
        <div
          className={cn(
            "grid h-full grid-cols-2 lg:grid-cols-4 border-x",
            outerBorder
          )}
        >
          <div className={cn("border-r border-dashed", innerBorder)} />
          <div
            className={cn("hidden lg:block border-r border-dashed", innerBorder)}
          />
          <div
            className={cn("hidden lg:block border-r border-dashed", innerBorder)}
          />
          <div />
        </div>
      </div>
    </div>
  );
}
