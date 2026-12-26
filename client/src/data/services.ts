export type ServiceSlug =
  | "web-development"
  | "backend-engineering"
  | "api-integration";

export interface DetailedService {
  number: string;
  slug: ServiceSlug;
  title: string;
  summary: string;
  problemSolved: string;
  deliverables: readonly string[];
  engagementFit: readonly string[];
  ctaLabel: string;
  detailPageHref: string;
  detailPageLabel: string;
}

export interface AdditionalCapability {
  title: string;
  description: string;
  availability: string;
}

export interface EngagementModel {
  id: string;
  title: string;
  bestFor: string;
  description: string;
  contactType: string;
}

export const SERVICES_PAGE_METADATA = {
  title: "Software Development Services",
  description:
    "Core web development, backend engineering, API & system integration, white-label agency partnerships, and MVP modernization from Budapest, Hungary.",
} as const;

export const SERVICES_HEADER = {
  breadcrumbLabel: "Services",
  eyebrow: "Core Engineering Services",
  title: "Practical Web, Backend, and Integration Delivery",
  description:
    "Our core work focuses on production web applications, reliable server-side foundations, and clean system integrations—structured so agencies and SMEs can ship without unnecessary overhead.",
} as const;

export const CORE_SERVICES_DETAIL: readonly DetailedService[] = [
  {
    number: "01",
    slug: "web-development",
    title: "Web & Software Development",
    summary:
      "Custom websites, B2B web applications, and internal portals engineered for clarity, speed, and long-term maintainability.",
    problemSolved:
      "Many agency handoffs and growing SMEs end up with brittle frontends, tangled templates, or slow internal spreadsheets that block day-to-day operations. We build clean, typed React and Next.js codebases that your team or ours can safely extend over time.",
    deliverables: [
      "Next.js (App Router) & React TypeScript applications",
      "Client-facing dashboards and internal operations portals",
      "Responsive corporate B2B websites with clean design systems",
      "Structured component libraries, accessibility basics, and documentation",
    ],
    engagementFit: [
      "Fixed-Scope Build",
      "White-Label for Agencies",
      "Scoped Pilot",
    ],
    ctaLabel: "Discuss Web Development",
    detailPageHref: "/services/web-applications",
    detailPageLabel: "Explore Custom Web Applications",
  },
  {
    number: "02",
    slug: "backend-engineering",
    title: "Backend Engineering",
    summary:
      "Server-side architecture, relational and document database design, authentication, and dependable API foundations.",
    problemSolved:
      "Frontends stall when business rules, permissions, and data models are bolted on as an afterthought. We design straightforward backend services with explicit schemas, role-based access control, and predictable deployment paths.",
    deliverables: [
      "Node.js, Express, and TypeScript backend services",
      "Database schema design, migrations, and query tuning",
      "Authentication, session management, and role-based access control",
      "Background workers, structured logging, and deployment runbooks",
    ],
    engagementFit: [
      "Fixed-Scope Build",
      "Monthly Capacity",
      "Scoped Pilot",
    ],
    ctaLabel: "Discuss Backend Engineering",
    detailPageHref: "/services/mvp-modernization",
    detailPageLabel: "Explore MVP & Legacy Modernization",
  },
  {
    number: "03",
    slug: "api-integration",
    title: "API & System Integration",
    summary:
      "Clean REST API design and reliable connections between CRMs, ERPs, payment providers, and internal business workflows.",
    problemSolved:
      "Manual copy-pasting between sales tools, billing systems, and internal databases creates silent errors and slows teams down. We build validated, retry-safe integrations with clear error handling and observability.",
    deliverables: [
      "REST API specification, validation, and versioning",
      "CRM, billing, and third-party SaaS connectors",
      "Idempotent webhook receivers and scheduled sync jobs",
      "Integration test suites and operational handoff notes",
    ],
    engagementFit: [
      "Scoped Pilot",
      "Fixed-Scope Build",
      "White-Label for Agencies",
    ],
    ctaLabel: "Discuss API & Integration",
    detailPageHref: "/services/api-integrations",
    detailPageLabel: "Explore Custom API & System Integrations",
  },
] as const;

export const ADDITIONAL_CAPABILITIES: readonly AdditionalCapability[] = [
  {
    title: "Mobile Development",
    description:
      "Cross-platform mobile clients when an existing web or backend product requires iOS and Android access.",
    availability: "Project-dependent",
  },
  {
    title: "UI/UX Design",
    description:
      "Clean interface structure, wireframes, and component systems for internal tools and B2B products.",
    availability: "Project-dependent",
  },
  {
    title: "AI & Automation",
    description:
      "Practical workflow automation and LLM API integrations scoped to clear operational tasks—never hype.",
    availability: "Project-dependent",
  },
  {
    title: "Testing / QA",
    description:
      "Structured acceptance testing, regression checklists, and automated test coverage for release stability.",
    availability: "Project-dependent",
  },
] as const;

export const ENGAGEMENT_MODELS: readonly EngagementModel[] = [
  {
    id: "fixed-price",
    title: "Fixed-Scope Build",
    bestFor: "Clearly defined specifications",
    description:
      "Agreed milestones, documented deliverables, and fixed budget boundaries once technical assessment is complete.",
    contactType: "web-development",
  },
  {
    id: "monthly-capacity",
    title: "Time-Based / Monthly Capacity",
    bestFor: "Evolving roadmaps & ongoing product work",
    description:
      "Dedicated weekly engineering hours with transparent reporting, sprint priorities, and flexible scope adjustments.",
    contactType: "backend-engineering",
  },
  {
    id: "pilot",
    title: "Scoped Pilot Engagement",
    bestFor: "First-time collaboration with low risk",
    description:
      "Start with a compact, well-defined module—such as an API integration, technical audit, or prototype slice—before committing larger budgets.",
    contactType: "pilot",
  },
  {
    id: "white-label",
    title: "Agency White-Label",
    bestFor: "Digital agencies expanding technical capacity",
    description:
      "We operate cleanly behind your account team or alongside your project managers under clear NDA and attribution terms.",
    contactType: "white-label",
  },
] as const;
