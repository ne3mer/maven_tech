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
