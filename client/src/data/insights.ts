export type InsightCategory =
  | "Architecture & Modernization"
  | "Delivery & Process"
  | "Engineering"
  | "Backend & APIs";

export interface PublishedInsight {
  slug: string;
  path: `/insights/${string}`;
  category: InsightCategory;
  title: string;
  excerpt: string;
  publishedAt: string;
  publishedDisplay: string;
  readingTime: string;
  author: string;
  ctaLabel: string;
}

export interface PlannedTopicTrack {
  number: string;
  category: InsightCategory;
  title: string;
  summary: string;
  keyAreas: readonly string[];
}

export const INSIGHTS_PAGE_METADATA = {
  title: "Insights",
  description:
    "Practical engineering guides and checklists from Maven Tech Computers Kft. on EU white-label partnerships, Next.js web architecture, API integrations, and structured delivery.",
} as const;

export const INSIGHTS_HEADER = {
  breadcrumbLabel: "Insights",
  eyebrow: "Technical Notes & Guides",
  title: "Practical Notes on Engineering and Delivery",
  description:
    "Grounded articles and reusable checklists written for agency leads and technical decision-makers—focused on scoping trade-offs, backend architecture, and clean handover rather than industry hype.",
} as const;

export const INSIGHT_CATEGORIES: readonly InsightCategory[] = [
  "Architecture & Modernization",
  "Delivery & Process",
  "Engineering",
  "Backend & APIs",
] as const;

export const PUBLISHED_INSIGHTS: readonly PublishedInsight[] = [
  {
    slug: "legacy-app-migration-nextjs-guide",
    path: "/insights/legacy-app-migration-nextjs-guide",
    category: "Architecture & Modernization",
    title:
      "Migrating a Legacy Web App to Next.js Without Losing SEO or Uptime",
    excerpt:
      "How EU engineering and product teams move aging PHP, monolith, or client-side React applications to Next.js incrementally using the strangler fig pattern—preserving rankings, sessions, and rollback safety.",
    publishedAt: "2026-12-26",
    publishedDisplay: "December 26, 2026",
    readingTime: "8 min read",
    author: "Maven Tech Engineering Team",
    ctaLabel: "Read Guide",
  },
  {
    slug: "white-label-dev-partner-eu-checklist",
    path: "/insights/white-label-dev-partner-eu-checklist",
    category: "Delivery & Process",
    title:
      "Choosing a White-Label Dev Partner in the EU: NDA, Code Ownership & Handoff Checklist",
    excerpt:
      "A practical evaluation guide for European digital agencies covering mutual NDAs, GDPR boundaries, day-one Git ownership, Figma-to-code expectations, and a reusable pre-kickoff checklist.",
    publishedAt: "2026-12-26",
    publishedDisplay: "December 26, 2026",
    readingTime: "7 min read",
    author: "Maven Tech Engineering Team",
    ctaLabel: "Read Checklist",
  },
] as const;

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
