export type InsightCategory =
  | "Engineering"
  | "Backend & APIs"
  | "Delivery & Process";

export interface PlannedTopicTrack {
  number: string;
  category: InsightCategory;
  title: string;
  summary: string;
  keyAreas: readonly string[];
}

export const INSIGHTS_PAGE_METADATA = {
  title: "Insights — Maven Tech Computers Kft.",
  description:
    "Practical engineering notes and technical guides on web architecture, backend systems, API integrations, and structured B2B delivery—publishing soon.",
} as const;

export const INSIGHTS_HEADER = {
  breadcrumbLabel: "Insights",
  eyebrow: "Technical Notes & Guides",
  title: "Practical Notes on Engineering and Delivery",
  description:
    "Short, grounded articles written for agency leads and technical decision-makers—focused on real scoping trade-offs, backend architecture, and reliable handover rather than industry hype.",
} as const;

export const INSIGHT_CATEGORIES: readonly InsightCategory[] = [
  "Engineering",
  "Backend & APIs",
  "Delivery & Process",
] as const;

export const PUBLISHING_SOON_BANNER = {
  statusLabel: "Publishing Soon",
  title: "Technical Notes Are Currently in Preparation",
  description:
    "We prefer publishing concrete, tested engineering notes over filler blog posts. Below are the three topic tracks currently being drafted—if you would like to discuss any of these areas directly for an upcoming project, reach out or review our delivery workflow.",
} as const;

export const PLANNED_TOPIC_TRACKS: readonly PlannedTopicTrack[] = [
  {
    number: "01",
    category: "Delivery & Process",
    title: "Scoping Web & Backend Pilots for Digital Agencies",
    summary:
      "How to structure a bounded 1–3 week pilot engagement to validate technical fit, communication cadence, and code quality before committing to a full build.",
    keyAreas: [
      "Writing clear acceptance boundaries",
      "Separating discovery from implementation risk",
      "White-label collaboration & handoff norms",
    ],
  },
  {
    number: "02",
    category: "Backend & APIs",
    title: "Practical API Integration Patterns for Business Workflows",
    summary:
      "Designing retry-safe webhook receivers, idempotent CRM/ERP connectors, and typed validation layers that stay easy to debug in production.",
    keyAreas: [
      "Idempotency keys & duplicate prevention",
      "Schema validation & clean error contracts",
      "Operational logging without heavy tooling",
    ],
  },
  {
    number: "03",
    category: "Engineering",
    title: "Release Readiness, QA Verification & Clean Handover",
    summary:
      "A pragmatic pre-launch checklist covering repository structure, environment documentation, acceptance sign-off, and smooth transfer to internal teams.",
    keyAreas: [
      "Documented deployment runbooks",
      "Milestone acceptance & regression checks",
      "Long-term maintainability in TypeScript",
    ],
  },
] as const;
