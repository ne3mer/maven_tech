"use client";

import { cn } from "@/lib/cn";

/**
 * Stripe-inspired continuous vertical architectural guide rails positioned cleanly
 * OUTSIDE the `.container-site` text margin so headings, lists, and borders never
 * sit flush against a vertical rail.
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
    tone === "dark" ? "border-white/[0.04]" : "border-[#0B1F33]/[0.038]";

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className
      )}
    >
      {/* Wider than .container-site inner text box so outer rails frame content with ~24-32px clearance */}
      <div className="mx-auto h-full w-full max-w-[calc(var(--container-site)+1rem)] px-2 sm:px-3 lg:px-4">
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
