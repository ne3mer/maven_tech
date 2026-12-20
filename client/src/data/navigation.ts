import type { NavItem } from "@/types";

export const PRIMARY_NAV_LINKS: readonly NavItem[] = [
  { label: "Services", href: "/services" },
  { label: "Process", href: "/process" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/insights" },
] as const;

export const FOOTER_NAV_LINKS: readonly NavItem[] = [
  ...PRIMARY_NAV_LINKS,
  { label: "Contact", href: "/contact" },
] as const;

export const LEGAL_LINKS: readonly NavItem[] = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
] as const;
