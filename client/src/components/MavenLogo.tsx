import { cn } from "@/lib/cn";

export interface MavenLogoProps {
  /**
   * "dark" renders Deep Navy mark & wordmark for White / Light surfaces.
   * "light" renders White mark & wordmark for Deep Navy backgrounds.
   */
  variant?: "dark" | "light";
  size?: "sm" | "md" | "lg";
  markOnly?: boolean;
  className?: string;
}

const SIZE_CLASSES = {
  sm: {
    mark: "h-6 w-auto",
    wordmark: "text-[15px]",
    gap: "gap-2.5",
  },
  md: {
    mark: "h-7 w-auto",
    wordmark: "text-[17px]",
    gap: "gap-2.5",
  },
  lg: {
    mark: "h-8 w-auto",
    wordmark: "text-[19px]",
    gap: "gap-3",
  },
} as const;

/**
 * Geometric negative-space M mark sourced from the Maven Tech brand kit
 * (`public/negative-space-arrow/`), paired with the Inter wordmark.
 */
export function MavenLogo({
  variant = "dark",
  size = "md",
  markOnly = false,
  className,
}: MavenLogoProps) {
  const isLight = variant === "light";
  const styles = SIZE_CLASSES[size];

  const primaryFill = isLight ? "#FFFFFF" : "#0B1F33";
  const innerFacetFill = isLight ? "#DCE4EA" : "#CBD5DF";

  return (
    <span
      className={cn(
        "inline-flex items-center select-none leading-none",
        styles.gap,
        className
      )}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="22 24 56 52"
        className={cn(styles.mark, "shrink-0")}
        aria-hidden={markOnly ? undefined : true}
        role={markOnly ? "img" : undefined}
        aria-label={markOnly ? "Maven Tech" : undefined}
      >
        <polygon
          points="22.64,24.80 33.44,24.80 50.00,41.36 43.52,47.84 32.72,37.04 32.72,62.96 44.24,51.44 44.24,62.96 32.00,75.20 22.64,75.20"
          fill={primaryFill}
        />
        <polygon
          points="77.36,24.80 66.56,24.80 50.00,41.36 56.48,47.84 67.28,37.04 67.28,62.96 55.76,51.44 55.76,62.96 68.00,75.20 77.36,75.20"
          fill={primaryFill}
        />
        <polygon
          points="32.72,37.04 43.52,47.84 32.72,58.64"
          fill={innerFacetFill}
        />
        <polygon
          points="67.28,37.04 67.28,58.64 61.88,53.24"
          fill="#00B3A4"
        />
        <polygon
          points="67.28,37.04 56.48,47.84 61.88,53.24 67.28,47.84"
          fill="#006D77"
        />
      </svg>

      {!markOnly && (
        <span
          className={cn(
            "inline-flex items-baseline gap-1.5 uppercase leading-none",
            styles.wordmark
          )}
        >
          <span
            className={cn(
              "font-bold tracking-[0.04em]",
              isLight ? "text-white" : "text-deep-navy"
            )}
          >
            Maven
          </span>
          <span
            className={cn(
              "font-normal tracking-[0.1em]",
              isLight ? "text-bright-teal" : "text-tech-teal"
            )}
          >
            Tech
          </span>
        </span>
      )}
    </span>
  );
}
