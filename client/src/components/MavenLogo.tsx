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
    mark: "h-8 w-8",
    wordmark: "text-[15px]",
    gap: "gap-2",
  },
  md: {
    mark: "h-9 w-9",
    wordmark: "text-[17px]",
    gap: "gap-2",
  },
  lg: {
    mark: "h-11 w-11",
    wordmark: "text-[19px]",
    gap: "gap-2.5",
  },
} as const;

/**
 * Refined symmetrical 45° geometric negative-space M mark sourced from the
 * Maven Tech brand kit (`public/negative-space-arrow-refined/negative-space-arrow/`),
 * paired with the Inter wordmark.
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
  const innerFacetFill = isLight ? "#DCE4EA" : "#CBD5E1";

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
        viewBox="0 0 100 100"
        className={cn(styles.mark, "shrink-0")}
        aria-hidden={markOnly ? undefined : true}
        role={markOnly ? "img" : undefined}
        aria-label={markOnly ? "Maven Tech" : undefined}
      >
        <polygon
          points="18.00,22.00 29.00,22.00 50.00,43.00 71.00,22.00 82.00,22.00 82.00,78.00 69.50,78.00 56.50,65.00 56.50,50.50 71.50,65.50 71.50,32.50 50.00,54.00 28.50,32.50 28.50,65.50 43.50,50.50 43.50,65.00 30.50,78.00 18.00,78.00"
          fill={primaryFill}
        />
        <polygon
          points="28.50,32.50 43.00,47.00 28.50,61.50"
          fill={innerFacetFill}
        />
        <polygon
          points="71.50,32.50 57.00,47.00 64.25,54.25 71.50,47.00"
          fill="#006D77"
        />
        <polygon
          points="71.50,47.00 64.25,54.25 71.50,61.50"
          fill="#00B3A4"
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
              "font-bold tracking-[0.025em]",
              isLight ? "text-white" : "text-deep-navy"
            )}
          >
            Maven
          </span>
          <span
            className={cn(
              "font-medium tracking-[0.065em]",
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
