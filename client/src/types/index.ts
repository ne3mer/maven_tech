export type SurfaceTone = "white" | "light" | "navy";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "ghost"
  | "light"
  | "outline-light";

export type ButtonSize = "sm" | "md" | "lg";

export interface NavItem {
  label: string;
  href: string;
}
