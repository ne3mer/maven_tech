/**
 * Lightweight class name combiner for conditional Tailwind utilities.
 */
export function cn(
  ...classes: Array<string | false | null | undefined>
): string {
  return classes.filter(Boolean).join(" ");
}
