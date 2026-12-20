import Image from "next/image";
import { cn } from "@/lib/cn";

export interface MavenLogoProps {
  /**
   * "dark" renders the Deep Navy + Bright Teal mark for White / Light surfaces.
   * "light" renders the White + Bright Teal mark for Deep Navy backgrounds.
   */
  variant?: "dark" | "light";
  size?: "sm" | "md" | "lg";
  markOnly?: boolean;
  className?: string;
}

const SIZE_CLASSES = {
  sm: {
    mark: "h-6 w-6",
    wordmark: "text-[15px]",
    gap: "gap-2",
  },
  md: {
    mark: "h-7 w-7",
    wordmark: "text-[17px]",
    gap: "gap-2.5",
  },
  lg: {
    mark: "h-9 w-9",
    wordmark: "text-[19px]",
    gap: "gap-3",
  },
} as const;

/**
 * Maven Tech interlocking ribbon M mark from `public/maven-tech-master-pack/`
 * paired with the self-hosted Inter wordmark.
 */
export function MavenLogo({
  variant = "dark",
  size = "md",
  markOnly = false,
  className,
}: MavenLogoProps) {
  const isLight = variant === "light";
  const styles = SIZE_CLASSES[size];

  const src = isLight
    ? "/maven-tech-master-pack/maven-tech-logo-transparent-dark.png"
    : "/maven-tech-master-pack/maven-tech-logo-transparent-light.png";

  return (
    <span
      className={cn(
        "inline-flex items-center select-none leading-none",
        styles.gap,
        className
      )}
    >
      <Image
        src={src}
        alt={markOnly ? "Maven Tech" : ""}
        aria-hidden={markOnly ? undefined : true}
        width={64}
        height={64}
        priority={!markOnly}
        className={cn(styles.mark, "shrink-0 object-contain")}
      />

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
