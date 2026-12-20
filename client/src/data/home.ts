export interface TrustSignal {
  title: string;
  detail: string;
}

export interface CoreService {
  number: string;
  slug: string;
  title: string;
  description: string;
  deliverables: readonly string[];
}

export interface WorkingPrinciple {
  number: string;
  title: string;
  description: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  outcome: string;
  whatHappens: string;
  milestoneFocus: string;
}

export interface SelectedWorkItem {
  id: string;
  attribution: "Reference Demo" | "Team Experience";
  domain: string;
  title: string;
  problem: string;
  stack: string;
  role: string;
}

export const HOME_METADATA = {
  title: "Maven Tech — Software Development Partner for Agencies & SMEs",
  description:
    "Maven Tech Computers Kft. helps digital agencies and growing businesses deliver reliable web, backend, and API integration software through practical engineering and structured delivery.",
} as const;

export const HERO_CONTENT = {
  eyebrow: "Hungary-based Engineering Partner · Web & Backend",
  headline: "We Build Software That Moves Businesses Forward.",
  supportingCopy:
    "Maven Tech helps digital agencies and growing businesses deliver reliable web and backend solutions through practical engineering, clear communication and a structured delivery process.",
  primaryCta: {
    label: "Discuss Your Project",
    href: "/contact",
  },
  secondaryCta: {
    label: "Explore Our Services",
    href: "/services",
  },
  diagramLayers: [
    { step: "01", label: "Discovery", note: "Scope & constraints" },
    { step: "02", label: "Architecture", note: "Data & API design" },
    { step: "03", label: "Build", note: "Typed web & backend" },
    { step: "04", label: "QA", note: "Verification & review" },
    { step: "05", label: "Handover", note: "Docs & deployment" },
  ],
} as const;

export const TRUST_SIGNALS: readonly TrustSignal[] = [
  {
    title: "Registered in Hungary",
    detail: "Maven Tech Computers Kft.",
  },
  {
    title: "Agency & SME Focus",
    detail: "Direct contracts or white-label delivery",
  },
  {
    title: "Pilot-First Option",
    detail: "Start with a scoped, low-risk engagement",
  },
  {
    title: "Transparent Attribution",
    detail: "Clear distinction between company and team work",
  },
] as const;

export const SERVICES_CONTENT = {
  eyebrow: "Core Services",
  heading: "Focused Engineering for Web, Backend, and Integrations",
  intro:
    "Our primary work centers on production web applications, dependable backend systems, and clean integrations between the tools your business already runs.",
  allServicesLink: {
    label: "Explore All Services",
    href: "/services",
  },
  coreServices: [
    {
      number: "01",
      slug: "web-development",
      title: "Web & Software Development",
      description:
        "Custom websites, web applications, and internal portals built for reliability and maintainability.",
      deliverables: [
        "Next.js & React frontends",
        "Client & internal portals",
        "Maintainable TypeScript codebases",
      ],
    },
    {
      number: "02",
      slug: "backend-engineering",
      title: "Backend Engineering",
      description:
        "Server-side logic, database architecture, authentication, and scalable service foundations.",
      deliverables: [
        "Node.js & TypeScript services",
        "Relational & document schemas",
        "Role-based access & auth",
      ],
    },
    {
      number: "03",
      slug: "api-integration",
      title: "API & System Integration",
      description:
        "Designing clean REST APIs and connecting third-party tools, CRMs, and business workflows.",
      deliverables: [
        "REST API design & documentation",
        "CRM, ERP & payment connectors",
        "Webhook & background sync jobs",
      ],
    },
  ] satisfies readonly CoreService[],
  additionalNoteLabel: "Additional Project-Dependent Capabilities",
  additionalNoteDescription:
    "Available as part of broader engagements when project scope requires them:",
  additionalCapabilities: [
    "Mobile Development",
    "UI/UX Design",
    "AI & Automation",
    "Testing / QA",
  ] as const,
} as const;

export const WHY_MAVEN_CONTENT = {
  eyebrow: "Why Maven Tech",
  heading: "A Structured Partner Built Around Predictable Execution",
  intro:
    "Agencies and business leaders do not need extra management overhead. They need an engineering partner that communicates plainly, scopes realistically, and delivers clean code on schedule.",
  principles: [
    {
      number: "01",
      title: "Clear Communication",
      description:
        "Direct updates, honest timelines, and no technical jargon when talking business.",
    },
    {
      number: "02",
      title: "Practical Engineering",
      description:
        "Right-sized architecture matched to your actual goals and budget—never over-engineered.",
    },
    {
      number: "03",
      title: "Milestone-Based Delivery",
      description:
        "Structured sprints, documented acceptance criteria, and clean handover.",
    },
  ] satisfies readonly WorkingPrinciple[],
} as const;

export const PROCESS_CONTENT = {
  eyebrow: "Delivery Process",
  heading: "Six Steps from Initial Brief to Clean Handover",
  intro:
    "Every engagement follows a visible sequence so stakeholders know what is being decided, built, and verified at each stage.",
  steps: [
    {
      number: "01",
      title: "Discovery",
      outcome:
        "Aligned goals, constraints, user flows, and non-negotiable business requirements.",
      whatHappens:
        "We run a focused working session with your stakeholders to map core workflows, integration dependencies, and deadline constraints.",
      milestoneFocus: "Written requirements brief & priority scope boundaries",
    },
    {
      number: "02",
      title: "Technical Assessment",
      outcome:
        "Architecture review, integration risks identified, and realistic effort boundaries.",
      whatHappens:
        "A Technical Lead evaluates existing repositories, third-party APIs, security expectations, and data schemas before estimates are locked.",
      milestoneFocus: "Architecture outline & surfaced technical risks",
    },
    {
      number: "03",
      title: "Proposal",
      outcome:
        "Written scope, milestone schedule, pricing structure, and clear assumptions.",
      whatHappens:
        "Findings are translated into a plain-language commercial scope with explicit inclusions, exclusions, and pilot or milestone options.",
      milestoneFocus: "Signed scope, fixed or monthly terms & delivery calendar",
    },
    {
      number: "04",
      title: "Development",
      outcome:
        "Iterative, reviewable builds delivered in agreed milestones with regular check-ins.",
      whatHappens:
        "Engineers ship typed frontend, backend, and integration increments to staging with clear status notes and direct feedback loops.",
      milestoneFocus: "Working staging builds & documented PR milestones",
    },
    {
      number: "05",
      title: "QA & Acceptance",
      outcome:
        "Structured verification against agreed acceptance criteria before release.",
      whatHappens:
        "Every workflow, edge case, and API contract is verified against the agreed acceptance checklist alongside your review team.",
      milestoneFocus: "Resolved defect log & signed release readiness check",
    },
    {
      number: "06",
      title: "Handover",
      outcome:
        "Clean repository transfer, deployment runbooks, and optional ongoing support.",
      whatHappens:
        "We transfer full repository control, environment variables documentation, and deployment guides so your team owns the system cleanly.",
      milestoneFocus: "Production release, runbooks & optional retainer terms",
    },
  ] satisfies readonly ProcessStep[],
} as const;

export const SELECTED_WORK_CONTENT = {
  eyebrow: "Selected Experience & Technical Demos",
  heading: "Representative Architecture & Engineering Work",
  attributionNotice:
    "Attribution note: Maven Tech Computers Kft. distinguishes clearly between company engagements, prior individual team experience, and internal technical reference demos. Entries below are labeled accordingly.",
  allWorkLink: {
    label: "Explore Work & Technical Demos",
    href: "/work",
  },
  items: [
    {
      id: "reference-b2b-api-foundation",
      attribution: "Reference Demo",
      domain: "Backend & Integration Architecture",
      title: "B2B Lead Intake & CRM Sync Service",
      problem:
        "Demonstrates a resilient backend pattern for validating inbound agency inquiries, persisting structured records, and syncing safely with downstream CRM webhooks without duplicate entries.",
      stack: "TypeScript, Node.js, Express, PostgreSQL, REST API",
      role: "Internal Maven Tech technical reference demo — architecture, validation layer, and idempotent webhook worker.",
    },
    {
      id: "team-experience-client-portal",
      attribution: "Team Experience",
      domain: "Web Application & Portal",
      title: "Multi-Client Reporting & Delivery Portal",
      problem:
        "Prior team project replacing fragmented spreadsheet status tracking with a role-scoped web portal where agency account leads and clients review deliverables and approve milestones.",
      stack: "Next.js, React, TypeScript, Tailwind CSS, Node.js",
      role: "Individual team member engineering contribution prior to Maven Tech — frontend architecture, authentication flows, and API integration.",
    },
  ] satisfies readonly SelectedWorkItem[],
} as const;

export const CTA_CONTENT = {
  heading: "Planning a web or backend project?",
  supportingCopy:
    "Share a brief overview of your goals and timeline. We respond with practical next steps and an honest assessment of fit.",
  primaryCta: {
    label: "Discuss Your Project",
    href: "/contact",
  },
  secondaryCta: {
    label: "Review Our Process",
    href: "/process",
  },
} as const;
