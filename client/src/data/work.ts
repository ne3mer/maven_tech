export interface WorkEntry {
  id: string;
  attribution: "Reference Demo" | "Team Experience";
  domain: string;
  title: string;
  problem: string;
  roleAttribution: string;
  approach: string;
  stack: readonly string[];
  previewVariant: "api-pipeline" | "client-portal" | "webhook-sync";
}

export const WORK_PAGE_METADATA = {
  title: "Selected Experience & Technical Demos — Maven Tech Computers Kft.",
  description:
    "Transparently attributed engineering experience and internal technical reference demos illustrating Maven Tech's web, backend, and API integration approach.",
} as const;

export const WORK_HEADER = {
  breadcrumbLabel: "Work",
  eyebrow: "Selected Experience & Technical Demos",
  title: "Practical Architecture Shown with Clear Attribution",
  description:
    "We believe trust starts with accuracy. Below are internal technical reference demos and prior individual team engineering projects—clearly labeled and separated from contracted Maven Tech client work.",
} as const;

export const WORK_ATTRIBUTION_BANNER = {
  title: "Our Attribution Policy",
  body: "Maven Tech Computers Kft. never presents prior individual team projects or internal reference implementations as completed Maven Tech contracts. Each entry below states its exact origin, role, and technical scope. As contracted client work becomes eligible for public disclosure, it will be added in a dedicated section with client consent.",
} as const;

export const WORK_ENTRIES: readonly WorkEntry[] = [
  {
    id: "reference-b2b-api-foundation",
    attribution: "Reference Demo",
    domain: "Backend & API Integration",
    title: "B2B Lead Intake & CRM Sync Service",
    problem:
      "Agency and B2B contact forms frequently lose leads or create duplicate CRM records when downstream webhooks time out or users retry submissions.",
    roleAttribution:
      "Internal Maven Tech technical reference demo — architecture, validation layer, and retry-safe sync design.",
    approach:
      "Designed a strictly typed Express + TypeScript intake endpoint that validates payloads, stores submissions with idempotency keys, and dispatches CRM sync jobs asynchronously with structured error logging.",
    stack: ["TypeScript", "Node.js", "Express", "PostgreSQL", "REST API"],
    previewVariant: "api-pipeline",
  },
  {
    id: "team-experience-client-portal",
    attribution: "Team Experience",
    domain: "Web Application & Portal",
    title: "Multi-Client Reporting & Delivery Portal",
    problem:
      "An agency operations team relied on scattered spreadsheets and email threads to share sprint milestones, causing status ambiguity across concurrent client accounts.",
    roleAttribution:
      "Prior individual team member engineering contribution (completed prior to Maven Tech Computers Kft.) — frontend architecture, role-based UI views, and API integration.",
    approach:
      "Built a clean Next.js App Router portal separating agency-admin and client-viewer permissions, with structured milestone tables, status filters, and documented deliverable sign-off states.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js"],
    previewVariant: "client-portal",
  },
  {
    id: "reference-webhook-bridge",
    attribution: "Reference Demo",
    domain: "System Integration",
    title: "Payment & Invoicing Webhook Bridge",
    problem:
      "Growing SMEs often need billing events from payment gateways reflected accurately in internal order and reporting databases without manual reconciliation.",
    roleAttribution:
      "Internal Maven Tech technical reference demo — signature verification, event normalization, and audit trail schema.",
    approach:
      "Implemented a lightweight webhook receiver that verifies request signatures, normalizes provider payloads into an internal domain schema, and records immutable processing logs for troubleshooting.",
    stack: ["TypeScript", "Node.js", "REST Webhooks", "SQL Schema", "QA Suite"],
    previewVariant: "webhook-sync",
  },
] as const;
