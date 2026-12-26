import type { Metadata } from "next";
import { SITE_CONFIG, SITE_URL } from "@/lib/site";

export type ServiceLandingSlug =
  | "agency-partner"
  | "web-applications"
  | "api-integrations"
  | "mvp-modernization";

export interface ServiceHighlight {
  label: string;
  detail: string;
}

export interface ServiceCapabilityBlock {
  number: string;
  title: string;
  description: string;
  tags: readonly string[];
}

export interface ServiceWorkflowStep {
  number: string;
  title: string;
  description: string;
}

export interface ServiceFaqItem {
  question: string;
  answer: string;
}

export interface ServiceLandingPageData {
  slug: ServiceLandingSlug;
  path: `/services/${ServiceLandingSlug}`;
  number: string;
  shortTitle: string;
  shortSummary: string;
  anchorText: string;
  contactType: string;
  seo: {
    title: string;
    description: string;
    serviceName: string;
    serviceType: string;
  };
  header: {
    breadcrumbLabel: string;
    eyebrow: string;
    title: string;
    description: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
    secondaryCtaHref: string;
  };
  overview: {
    eyebrow: string;
    heading: string;
    body: string;
    highlights: readonly ServiceHighlight[];
  };
  capabilities: {
    eyebrow: string;
    heading: string;
    intro: string;
    items: readonly ServiceCapabilityBlock[];
  };
  deliverablesSection: {
    eyebrow: string;
    heading: string;
    deliverables: readonly string[];
    idealFor: readonly string[];
    stackNotes: readonly string[];
  };
  workflow: {
    eyebrow: string;
    heading: string;
    steps: readonly ServiceWorkflowStep[];
  };
  faqs: readonly ServiceFaqItem[];
  cta: {
    eyebrow: string;
    heading: string;
    supportingCopy: string;
    primaryCtaLabel: string;
  };
}

export const SERVICE_LANDING_PAGES: readonly ServiceLandingPageData[] = [
  {
    slug: "agency-partner",
    path: "/services/agency-partner",
    number: "01",
    shortTitle: "White-Label Agency Technical Partner",
    shortSummary:
      "Confidential Figma-to-Next.js implementation, backend delivery, and dedicated sprint capacity for European digital agencies.",
    anchorText: "Explore White-Label Agency Partnership",
    contactType: "white-label",
    seo: {
      title: "White-Label Web Development Partner for European Digital Agencies",
      description:
        "Budapest-based technical partner for European digital agencies. NDA-protected Figma-to-Next.js builds, Node.js backends, full code ownership, and CET/CEST sprint capacity.",
      serviceName: "White-Label Web Development & Technical Agency Partnership",
      serviceType: "White-Label Software Development",
    },
    header: {
      breadcrumbLabel: "Agency Technical Partner",
      eyebrow: "White-Label Delivery · Europe (CET / CEST)",
      title: "A Reliable Technical Partner Behind Your Agency Team",
      description:
        "We help European design studios and digital agencies turn approved Figma specs and client briefs into clean Next.js, React, and Node.js production code—under strict NDA, full code ownership, and predictable sprint communication.",
      primaryCtaLabel: "Discuss an Agency Partnership",
      secondaryCtaLabel: "Review Our Delivery Process",
      secondaryCtaHref: "/process",
    },
    overview: {
      eyebrow: "Built for Agency Reality",
      heading: "Expand Engineering Capacity Without Adding Full-Time Overhead",
      body: "Agency timelines tighten when design approvals shift, client scopes expand, or senior developers are booked across multiple retainers. Maven Tech plugs cleanly into your workflow—either completely behind the scenes or alongside your project managers—so you deliver consistent technical quality without risking client trust.",
      highlights: [
        {
          label: "Strict NDA & Confidentiality",
          detail:
            "Mutual NDA signed before repo or Figma access. We never contact your end clients or claim white-label builds in public portfolios.",
        },
        {
          label: "100% Client Code Ownership",
          detail:
            "Work is committed directly into your Git repositories with clean branch hygiene, pull requests, and zero proprietary lock-in.",
        },
        {
          label: "Direct Senior Communication",
          detail:
            "Your producers and technical leads speak directly with the engineers scoping and building the work—no telephone game.",
        },
        {
          label: "European Time Zone Overlap",
          detail:
            "Based in Budapest (CET / CEST), aligned with UK, DACH, Nordic, and Benelux working hours for daily standups and live reviews.",
        },
      ],
    },
    capabilities: {
      eyebrow: "Agency Delivery Scope",
      heading: "Where We Support Digital Agencies Day to Day",
      intro:
        "Structured around the exact handoff points where creative and strategy agencies most frequently need dependable engineering execution.",
      items: [
        {
          number: "01",
          title: "Figma-to-Next.js & React Implementation",
          description:
            "Faithful translation of your design system, spacing scale, typography, and motion cues into responsive, accessible Next.js (App Router) and TypeScript components.",
          tags: ["Next.js App Router", "TypeScript", "Tailwind CSS", "WCAG Basics"],
        },
        {
          number: "02",
          title: "Custom Backends & CMS Integrations",
          description:
            "Node.js APIs, headless CMS schemas, authentication flows, and custom forms wired cleanly so editorial teams and end clients can manage content safely.",
          tags: ["Node.js", "REST APIs", "Headless CMS", "Auth & Roles"],
        },
        {
          number: "03",
          title: "Dedicated Sprint & Weekly Capacity",
          description:
            "Reserve consistent weekly engineering capacity across active retainers or overflow launches with transparent hours, daily async summaries, and clear velocity.",
          tags: ["Weekly Capacity", "Sprint Planning", "PR Reviews", "Slack / Linear"],
        },
        {
          number: "04",
          title: "White-Label QA & Clean Handoff",
          description:
            "Cross-browser verification, responsive mobile checks, environment setup, and clear deployment runbooks handed straight to your team or client DevOps.",
          tags: ["Staging Previews", "QA Checklists", "Git Handoff", "Runbooks"],
        },
      ],
    },
    deliverablesSection: {
      eyebrow: "What Your Agency Receives",
      heading: "Predictable Handoffs Your Account Team Can Stand Behind",
      deliverables: [
        "Signed mutual NDA and written IP / white-label attribution terms",
        "Typed React, Next.js, and Node.js repositories committed directly to your Git org",
        "Preview deployment links per milestone for effortless client review",
        "Component documentation, environment variable templates, and launch checklist",
        "Structured bug-fix and post-launch stabilization window",
      ],
      idealFor: [
        "Brand and UI/UX studios needing senior Next.js engineering",
        "Full-service digital agencies managing seasonal overflow or complex web apps",
        "Product consultancies wanting a scoped pilot before locking a monthly retainer",
      ],
      stackNotes: [
        "Next.js (App Router)",
        "React & TypeScript",
        "Tailwind CSS",
        "Node.js & Express",
        "PostgreSQL / MongoDB",
        "Vercel & Docker",
      ],
    },
    workflow: {
      eyebrow: "Agency Collaboration Rhythm",
      heading: "How We Fit Into Your Delivery Pipeline",
      steps: [
        {
          number: "01",
          title: "NDA & Spec Review",
          description:
            "We sign your NDA, review Figma files and technical constraints, and flag edge cases or scope gaps before you quote your client.",
        },
        {
          number: "02",
          title: "Scoped Pilot or Fixed Estimate",
          description:
            "Choose a compact first build or milestone-based estimate with clear deliverables, timeline assumptions, and weekly checkpoints.",
        },
        {
          number: "03",
          title: "Async Updates & Staging Builds",
          description:
            "We push clean PRs to your repository, share staging previews twice weekly, and communicate directly inside your Slack, Teams, or Linear workspace.",
        },
        {
          number: "04",
          title: "White-Label QA & Handoff",
          description:
            "After acceptance checks and launch support, your team holds 100% of the code, documentation, and client relationship.",
        },
      ],
    },
    faqs: [
      {
        question: "Do you sign mutual NDAs and operate strictly white-label?",
        answer:
          "Yes. We sign your NDA or provide a straightforward mutual NDA before reviewing client files. Under white-label agreements, we never contact your end client independently, never add Maven Tech branding to deliverables, and never publish the work in our portfolio without explicit written permission.",
      },
      {
        question: "How do billing and commercial engagement models work for agencies?",
        answer:
          "Agencies typically work with us in one of three ways: a fixed-scope quote for well-defined Figma builds, reserved weekly or monthly engineering capacity for ongoing retainer overflow, or a compact scoped pilot on a first project to test communication and code quality before committing further.",
      },
      {
        question: "How does Git access, code ownership, and handoff work?",
        answer:
          "We prefer committing directly into your agency's or client's GitHub, GitLab, or Bitbucket repository using feature branches and pull requests. All intellectual property and source code belong to you or your client upon payment, accompanied by environment documentation and deployment instructions.",
      },
      {
        question: "What time zone do you operate in, and how do you handle communication?",
        answer:
          "Maven Tech Computers Kft. operates from Budapest, Hungary in Central European Time (CET / CEST). This provides full-day overlap with DACH, Nordic, Benelux, and Central European agencies, and a 7-hour overlap with UK teams. We work comfortably in Slack, Microsoft Teams, Linear, Jira, and Notion.",
      },
      {
        question: "Can we start with a small pilot build before committing to ongoing capacity?",
        answer:
          "Yes—and we actively recommend it. Starting with a single landing flow, a component library slice, or a self-contained backend module lets both teams validate code quality, design fidelity, and communication cadence with minimal risk.",
      },
    ],
    cta: {
      eyebrow: "Agency Partnership Inquiry",
      heading: "Need dependable engineering behind your next client launch?",
      supportingCopy:
        "Share your upcoming timeline, rough stack, or Figma scope. We respond within 1–2 business days with honest capacity and practical next steps.",
      primaryCtaLabel: "Discuss an Agency Partnership",
    },
  },
  {
    slug: "web-applications",
    path: "/services/web-applications",
    number: "02",
    shortTitle: "Custom Web Applications & B2B Portals",
    shortSummary:
      "Production Next.js, React, and Node.js web applications, role-based dashboards, and B2B client portals engineered in Budapest.",
    anchorText: "Explore Custom Web Application Development",
    contactType: "web-development",
    seo: {
      title: "Custom Web Application Development in Budapest — Next.js & React B2B Portals",
      description:
        "Custom B2B web applications, role-based dashboards, and client portals built with Next.js, React, TypeScript, and Node.js by Maven Tech Computers Kft. in Budapest.",
      serviceName: "Custom Web Application & B2B Portal Development",
      serviceType: "Custom Web Application Development",
    },
    header: {
      breadcrumbLabel: "Custom Web Applications",
      eyebrow: "Web & Portal Engineering · Budapest, HU",
      title: "Custom Web Applications & B2B Portals Built to Last",
      description:
        "We design and engineer production React and Next.js frontends paired with typed Node.js backends—giving B2B teams fast, maintainable client portals, operational dashboards, and internal software without fragile bloat.",
      primaryCtaLabel: "Discuss Your Web Application",
      secondaryCtaLabel: "Review Our Delivery Process",
      secondaryCtaHref: "/process",
    },
    overview: {
      eyebrow: "Right-Sized Engineering",
      heading: "Replace Fragile Spreadsheets and Disconnected Tools with Clean Software",
      body: "Growing B2B companies often outgrow off-the-shelf SaaS templates or patchwork spreadsheets long before they need a massive engineering department. We architect clear, modular web applications matched to your actual business workflows, permission models, and long-term maintenance budget.",
      highlights: [
        {
          label: "End-to-End Type Safety",
          detail:
            "Shared TypeScript contracts between your Next.js interface, REST APIs, and database schemas reduce regressions as features evolve.",
        },
        {
          label: "Role-Based Access & Data Hygiene",
          detail:
            "Explicit authentication, tenant isolation, and role permissions designed up front rather than patched on before launch.",
        },
        {
          label: "Fast, Accessible Interfaces",
          detail:
            "Clean layouts, semantic HTML, keyboard navigation, and disciplined Core Web Vitals so daily operational tools feel crisp.",
        },
        {
          label: "Maintainable Architecture",
          detail:
            "Readable code structure and straightforward deployment pipelines so your internal hires—or our team—can extend the product cleanly.",
        },
      ],
    },
    capabilities: {
      eyebrow: "Application Capabilities",
      heading: "Core Systems We Engineer for B2B Teams",
      intro:
        "Focused on practical, business-critical web software where reliability, clarity, and data integrity matter more than novelty.",
      items: [
        {
          number: "01",
          title: "Next.js & React Production Frontends",
          description:
            "Server- and client-rendered interfaces built with Next.js App Router, modular component libraries, responsive layouts, and clean state management.",
          tags: ["Next.js", "React", "TypeScript", "Design Systems"],
        },
        {
          number: "02",
          title: "Node.js & TypeScript Backends",
          description:
            "Structured API layers, relational or document database modeling, migrations, validation, and background job processing built for predictable scaling.",
          tags: ["Node.js", "PostgreSQL", "Schema Design", "Validation"],
        },
        {
          number: "03",
          title: "Role-Based Dashboards & B2B Client Portals",
          description:
            "Multi-role workspaces where customers, partners, and internal staff view statuses, upload documents, manage approvals, and export structured reports.",
          tags: ["RBAC", "Client Portals", "Audit Trails", "Reporting"],
        },
        {
          number: "04",
          title: "Performance, Security & Accessibility Standards",
          description:
            "Input sanitization, secure session handling, sensible caching boundaries, and keyboard/screen-reader accessibility baked into every sprint.",
          tags: ["Core Web Vitals", "Auth Security", "Accessibility", "QA"],
        },
      ],
    },
    deliverablesSection: {
      eyebrow: "Concrete Deliverables",
      heading: "What Ships at Every Milestone",
      deliverables: [
        "Technical architecture note covering data model, auth, and hosting topology",
        "Typed Next.js frontend and Node.js backend source code in your Git repository",
        "Database migration scripts, seed fixtures, and environment configuration templates",
        "Automated smoke/integration checks and structured QA acceptance checklist",
        "Production deployment setup and operational handover documentation",
      ],
      idealFor: [
        "SMEs replacing manual email and spreadsheet operations with an internal portal",
        "B2B service companies launching a branded self-service portal for their clients",
        "Product teams needing senior full-stack execution on a well-defined web roadmap",
      ],
      stackNotes: [
        "Next.js (App Router)",
        "React 19 & TypeScript",
        "Node.js & Express",
        "PostgreSQL / Prisma",
        "Tailwind CSS",
        "Vercel / EU Cloud Hosting",
      ],
    },
    workflow: {
      eyebrow: "Structured Delivery",
      heading: "How a Custom Web Application Moves From Brief to Production",
      steps: [
        {
          number: "01",
          title: "Workflow Discovery & Scope",
          description:
            "We map user roles, core screens, data relationships, and third-party dependencies to agree on a realistic first release.",
        },
        {
          number: "02",
          title: "Architecture & Milestone Plan",
          description:
            "You receive a concise technical assessment and milestone schedule—often starting with a vertical slice or scoped pilot.",
        },
        {
          number: "03",
          title: "Iterative Sprint Delivery",
          description:
            "Working features deploy to a staging environment on a steady cadence so stakeholders test real software early.",
        },
        {
          number: "04",
          title: "QA Acceptance & Handover",
          description:
            "We verify edge cases, permissions, and browser compatibility, deploy to production, and hand over full documentation.",
        },
      ],
    },
    faqs: [
      {
        question: "Why do you build primarily with Next.js, React, TypeScript, and Node.js?",
        answer:
          "Using TypeScript across both frontend and backend reduces context-switching, catches schema mismatches before runtime, and makes the codebase easy for future European developers to maintain. Next.js and Node.js have mature ecosystems, strong security support, and straightforward hosting options.",
      },
      {
        question: "Can the application scale if our user base or data volume grows?",
        answer:
          "Yes. We design clean relational schemas with indexed queries, stateless API services, and clear separation between UI rendering and business logic. We avoid premature microservice complexity early on while keeping boundaries clean so modules can scale independently when real load justifies it.",
      },
      {
        question: "Where is the web application hosted, and who owns the cloud accounts?",
        answer:
          "Your company owns all hosting, database, domain, and repository accounts directly. We routinely deploy to Vercel, Hetzner, AWS (Frankfurt / EU regions), or Dockerized EU cloud infrastructure depending on your GDPR residency and budget preferences.",
      },
      {
        question: "How do you handle post-launch maintenance and feature iterations?",
        answer:
          "Every build includes a documented handover so your internal team can take over at any time. If you prefer ongoing support, we offer flexible monthly maintenance or sprint capacity covering dependency updates, security patches, and incremental feature work.",
      },
      {
        question: "What if we already have wireframes or a partial backend?",
        answer:
          "We are comfortable starting from approved Figma designs, technical specs, or an existing repository. During technical assessment we audit what can be reused safely and highlight any hidden constraints before development begins.",
      },
    ],
    cta: {
      eyebrow: "Web Application Inquiry",
      heading: "Planning a B2B web application or client portal?",
      supportingCopy:
        "Tell us what workflow you want to simplify and your target timeline. We will reply with a grounded technical perspective and clear next steps.",
      primaryCtaLabel: "Discuss Your Web Application",
    },
  },
  {
    slug: "api-integrations",
    path: "/services/api-integrations",
    number: "03",
    shortTitle: "Custom API & System Integrations",
    shortSummary:
      "Reliable connections between CRMs, ERPs, payment gateways, invoicing tools, webhooks, and third-party SaaS platforms.",
    anchorText: "Explore Custom API & System Integrations",
    contactType: "api-integration",
    seo: {
      title: "Custom API Integration Services in Budapest — CRM, ERP & Webhook Automation",
      description:
        "Custom REST API development and system integration services from Budapest, Hungary. Connect CRMs, ERPs, payment gateways, invoicing tools, and webhooks reliably.",
      serviceName: "Custom API Development & Business System Integration",
      serviceType: "API and System Integration",
    },
    header: {
      breadcrumbLabel: "API & System Integrations",
      eyebrow: "Integrations & Middleware · Budapest, HU",
      title: "Reliable API & System Integrations Without Silent Failures",
      description:
        "We connect CRMs, ERPs, payment gateways, invoicing software, and custom web apps through clean middleware, idempotent webhooks, structured retries, and clear operational documentation.",
      primaryCtaLabel: "Discuss Your Integration",
      secondaryCtaLabel: "Review Our Delivery Process",
      secondaryCtaHref: "/process",
    },
    overview: {
      eyebrow: "Operational Reliability",
      heading: "Eliminate Manual Data Entry and Fragile Sync Scripts",
      body: "When customer records, invoices, order statuses, and internal databases drift out of sync, teams lose hours reconciling spreadsheets and chasing missing webhooks. We engineer disciplined integration services that validate payloads, survive third-party downtime, and make failures visible immediately.",
      highlights: [
        {
          label: "Idempotent Webhook Handling",
          detail:
            "Signature verification, deduplication keys, and safe replay logic so duplicate webhook events never double-charge or corrupt records.",
        },
        {
          label: "Retries & Dead-Letter Visibility",
          detail:
            "Exponential backoff for transient API rate limits or outages, paired with structured logs and alerts when manual review is genuinely needed.",
        },
        {
          label: "Explicit Data Mapping",
          detail:
            "Typed schema validation at every boundary so upstream field changes fail loudly and cleanly instead of silently writing bad data.",
        },
        {
          label: "Clear Operational Docs",
          detail:
            "OpenAPI / endpoint specifications, sequence diagrams, and troubleshooting runbooks so your team understands every sync path.",
        },
      ],
    },
    capabilities: {
      eyebrow: "Integration Patterns",
      heading: "Systems & Workflows We Connect Cleanly",
      intro:
        "Whether replacing brittle no-code zaps that hit rate limits or designing a custom REST API from scratch, we focus on durability and clarity.",
      items: [
        {
          number: "01",
          title: "CRM & ERP Synchronization",
          description:
            "Two-way or event-driven synchronization between HubSpot, Pipedrive, Salesforce, accounting/ERP systems, and internal PostgreSQL or custom portals.",
          tags: ["CRM Sync", "ERP Bridges", "Field Mapping", "Conflict Rules"],
        },
        {
          number: "02",
          title: "Payment Gateways & Invoicing Pipelines",
          description:
            "Stripe, Barion, SimplePay, and European invoicing integrations handling checkout callbacks, subscription state changes, refunds, and invoice generation.",
          tags: ["Stripe / Payments", "Invoicing APIs", "Webhooks", "Reconciliation"],
        },
        {
          number: "03",
          title: "Custom REST APIs & Middleware Services",
          description:
            "Purpose-built Node.js and TypeScript integration layers that normalize inconsistent third-party APIs behind one clean, versioned interface.",
          tags: ["REST APIs", "OpenAPI", "Rate Limiting", "Auth Proxies"],
        },
        {
          number: "04",
          title: "Scheduled Jobs, Queues & Observability",
          description:
            "Background sync workers, health endpoints, structured JSON logging, and automated integration tests against sandbox environments.",
          tags: ["Retry Queues", "Structured Logs", "Sandbox Tests", "Alerting"],
        },
      ],
    },
    deliverablesSection: {
      eyebrow: "Integration Deliverables",
      heading: "Built for Transparency and Low-Friction Maintenance",
      deliverables: [
        "Data mapping matrix documenting source fields, transformations, and error rules",
        "Validated Node.js / TypeScript API or webhook middleware with retry handling",
        "Automated test suite covering happy paths, duplicates, timeouts, and invalid payloads",
        "API specification and operational runbook for credential rotation and replay",
        "Monitoring hooks and clean staging-to-production rollout checklist",
      ],
      idealFor: [
        "B2B teams outgrowing fragile Zapier/Make workflows due to volume, cost, or reliability",
        "Agencies needing complex third-party CRM, ERP, or payment plumbing behind a client site",
        "Operations teams connecting modern web portals with older internal or vendor APIs",
      ],
      stackNotes: [
        "Node.js & TypeScript",
        "REST / JSON / XML",
        "Webhook Signatures",
        "Queue & Retry Workers",
        "OpenAPI Specs",
        "Automated API Tests",
      ],
    },
    workflow: {
      eyebrow: "Integration Process",
      heading: "De-Risking Third-Party Connections Before Writing Code",
      steps: [
        {
          number: "01",
          title: "API & Sandbox Audit",
          description:
            "We inspect vendor documentation, auth mechanisms, rate limits, and real sandbox responses to uncover quirks early.",
        },
        {
          number: "02",
          title: "Data Contract & Failure Plan",
          description:
            "Together we lock field mappings, source-of-truth rules, idempotency keys, and alerting behavior before implementation.",
        },
        {
          number: "03",
          title: "Middleware Build & Test Coverage",
          description:
            "We build the integration with strict payload validation, retry queues, and automated tests for partial failure scenarios.",
        },
        {
          number: "04",
          title: "Controlled Cutover & Runbook",
          description:
            "We run parallel verification or limited-batch rollout in production and deliver clear operational documentation.",
        },
      ],
    },
    faqs: [
      {
        question: "How do you keep API credentials, webhooks, and customer data secure?",
        answer:
          "All credentials live in your encrypted environment/secret manager—never hardcoded in repositories. Inbound webhooks verify cryptographic signatures (HMAC/provider SDKs), outbound calls use least-privilege scoped tokens over TLS, and logs redact personally identifiable or payment-sensitive fields.",
      },
      {
        question: "Can you integrate with legacy ERP endpoints, SOAP/XML APIs, or poorly documented vendors?",
        answer:
          "Yes. During our initial technical assessment we inspect actual endpoint behavior using sandbox or test credentials so hidden pagination limits, XML quirks, or authentication refresh rules are documented and isolated inside an adapter layer before full implementation.",
      },
      {
        question: "What happens if a third-party API goes down or changes its rate limits?",
        answer:
          "We design integrations assuming external services will occasionally time out or return 429/5xx errors. Requests use bounded exponential backoff, idempotency keys prevent duplicate writes on retry, and persistent failures are logged clearly with payload references for safe replay.",
      },
      {
        question: "How is the integration documented and maintained after handover?",
        answer:
          "Every integration ships with a concise runbook detailing environment variables, webhook URLs, field mappings, and step-by-step recovery actions. Your team owns the full codebase, and we remain available for periodic vendor API upgrades or new connector modules.",
      },
      {
        question: "Is an integration project a good fit for a scoped pilot?",
        answer:
          "Yes—connecting two core systems (such as a website intake form or payment gateway into your CRM/ERP) is one of the best ways to run a fast, low-risk pilot engagement with clear, testable acceptance criteria.",
      },
    ],
    cta: {
      eyebrow: "API & Integration Inquiry",
      heading: "Need two or more business systems talking reliably?",
      supportingCopy:
        "List the platforms involved and what currently breaks or takes manual effort. We will assess feasibility and outline a clean integration path.",
      primaryCtaLabel: "Discuss Your Integration",
    },
  },
  {
    slug: "mvp-modernization",
    path: "/services/mvp-modernization",
    number: "04",
    shortTitle: "MVP Development & Legacy Modernization",
    shortSummary:
      "Turn validated product specs into launch-ready MVPs or migrate aging web applications to Next.js and Node.js without downtime.",
    anchorText: "Explore MVP & Legacy Modernization",
    contactType: "pilot",
    seo: {
      title: "MVP Development & Legacy Web Application Modernization — Budapest",
      description:
        "Launch focused B2B MVPs or modernize legacy web apps to Next.js, React, and Node.js in phased, low-risk releases with Maven Tech Computers Kft. in Budapest.",
      serviceName: "MVP Development and Legacy Application Modernization",
      serviceType: "MVP Development and Software Modernization",
    },
    header: {
      breadcrumbLabel: "MVP & Legacy Modernization",
      eyebrow: "New Products & Phased Migrations · Budapest, HU",
      title: "Launch Focused MVPs and Modernize Aging Codebases Safely",
      description:
        "Whether you are turning a validated product spec into a clean first release or untangling a slow legacy application into Next.js and Node.js, we structure the work in phased, testable milestones.",
      primaryCtaLabel: "Scope an MVP or Audit",
      secondaryCtaLabel: "Review Our Delivery Process",
      secondaryCtaHref: "/process",
    },
    overview: {
      eyebrow: "Pragmatic Product Engineering",
      heading: "Ship What Matters First—Without Creating Tomorrow's Technical Debt",
      body: "Founders and product managers face two opposite traps: spending six months over-engineering an untested idea, or rushing out an unmaintainable prototype that has to be thrown away. Similarly, teams running aging PHP, jQuery, or monolithic apps cannot afford risky all-at-once rewrites. We apply disciplined scoping and incremental migration to move fast without breaking production.",
      highlights: [
        {
          label: "Spec-to-Launch Focus",
          detail:
            "We trim non-essential scope into a sharp v1 milestone so real users test core value early while keeping the architecture extensible.",
        },
        {
          label: "Phased Zero-Downtime Migrations",
          detail:
            "Incremental strangler-fig migrations move routes, APIs, and UI modules to Next.js/Node.js piece by piece while your existing system stays live.",
        },
        {
          label: "Targeted Code & Bottleneck Audits",
          detail:
            "Before recommending a rewrite, we inspect database queries, bundle sizes, and deployment friction to see what can be improved directly.",
        },
        {
          label: "Clean Team Handoff",
          detail:
            "Built so that when you raise funding or hire in-house engineers, they inherit a well-organized TypeScript codebase with zero tribal-knowledge traps.",
        },
      ],
    },
    capabilities: {
      eyebrow: "Product & Modernization Scope",
      heading: "Four Ways We Help Product Teams Move Forward",
      intro:
        "Structured engagements designed to reduce delivery risk for both early-stage launches and established software products.",
      items: [
        {
          number: "01",
          title: "Launch-Ready B2B MVP Builds",
          description:
            "Turn validated wireframes and product specs into a working production web app with authentication, core workflows, billing hooks, and clean analytics foundations.",
          tags: ["MVP Scoping", "Next.js & Node.js", "Core Workflows", "Fast Iteration"],
        },
        {
          number: "02",
          title: "Legacy Frontend & Stack Migrations",
          description:
            "Migrate aging server-rendered templates, legacy React setups, or monolithic frontends onto modern Next.js (App Router) and TypeScript without halting the business.",
          tags: ["Strangler Pattern", "Next.js Migration", "TypeScript", "Zero Downtime"],
        },
        {
          number: "03",
          title: "Performance & Architecture Refactoring",
          description:
            "Resolve slow page loads, tangled state logic, fragile API layers, and N+1 database bottlenecks through measured, well-tested refactors.",
          tags: ["Query Tuning", "Code Cleanup", "Test Safety Net", "Observability"],
        },
        {
          number: "04",
          title: "Technical Due Diligence & Audit Pilots",
          description:
            "A compact 1–2 week codebase assessment producing a clear, prioritized remediation roadmap before committing to a full rebuild or migration.",
          tags: ["Code Audit", "Risk Matrix", "Migration Plan", "Pilot First"],
        },
      ],
    },
    deliverablesSection: {
      eyebrow: "Tangible Outcomes",
      heading: "Clarity Before Commitment, Clean Code at Handover",
      deliverables: [
        "Scoped v1 feature boundary or phased modernization roadmap with risk notes",
        "Clean, modular Next.js and Node.js TypeScript codebase in your repository",
        "Migration scripts, compatibility adapters, and rollback checklists where applicable",
        "Baseline test coverage on critical user journeys and release QA notes",
        "Architecture overview written for your future internal engineering hires",
      ],
      idealFor: [
        "B2B founders with a validated concept ready to ship a disciplined first release",
        "SMEs running business-critical software whose original developer is no longer available",
        "Product leads needing to modernize UI, performance, and developer velocity incrementally",
      ],
      stackNotes: [
        "Next.js (App Router)",
        "React & TypeScript",
        "Node.js & Express",
        "PostgreSQL",
        "Incremental Migrations",
        "CI/CD & Staging",
      ],
    },
    workflow: {
      eyebrow: "De-Risked Execution",
      heading: "How We Scope MVPs and Legacy Migrations",
      steps: [
        {
          number: "01",
          title: "Product Spec or Codebase Audit",
          description:
            "We review your wireframes or existing repository, identify core user flows, and separate must-have v1 items from phase-two nice-to-haves.",
        },
        {
          number: "02",
          title: "Phased Architecture & Pilot Slice",
          description:
            "We propose a clear milestone plan—often beginning with an audit or single vertical slice so you see real progress before larger spend.",
        },
        {
          number: "03",
          title: "Weekly Working Releases",
          description:
            "Each milestone lands on staging with clear release notes, enabling continuous stakeholder feedback and incremental migration validation.",
        },
        {
          number: "04",
          title: "Production Launch & Transition",
          description:
            "We execute a calm cutover plan, verify post-launch stability, and support either ongoing iteration or handoff to your internal team.",
        },
      ],
    },
    faqs: [
      {
        question: "How long does a typical B2B MVP take to reach a usable first release?",
        answer:
          "Timelines depend strictly on scope, third-party integrations, and design readiness. A tightly scoped B2B MVP with well-defined core workflows typically spans 4–10 weeks across 2-week milestones. During technical assessment we give an honest range and help trim scope if you have a fixed launch window.",
      },
      {
        question: "Can we modernize our legacy application without taking it offline or doing a risky big-bang rewrite?",
        answer:
          "Yes. In most cases we recommend a phased migration: routing new or high-priority screens through a modern Next.js frontend and typed API gateway while gradually retiring legacy modules behind the scenes. Each phase is testable in production with a clear rollback path.",
      },
      {
        question: "Do you offer a standalone codebase audit before we commit to development?",
        answer:
          "Yes. A compact technical audit pilot lets us inspect your repository, dependencies, database schema, and hosting setup first. You receive a plain-English report detailing whether targeted refactoring or phased migration makes better commercial sense—with no obligation to continue.",
      },
      {
        question: "Will our future in-house engineers be able to take over the codebase cleanly?",
        answer:
          "That is a core design goal. We avoid obscure abstractions, keep dependencies lean and mainstream (Next.js, React, TypeScript, Node.js, standard SQL), document setup and environment variables clearly, and commit clean history directly to your repository.",
      },
      {
        question: "What do you need from us before starting an MVP or modernization project?",
        answer:
          "For an MVP, a clear summary of the target user, core workflows, and any rough wireframes or reference products is enough to begin discovery. For legacy modernization, read-only access to the current repository (under NDA) and a short list of your biggest pain points lets us assess accurately.",
      },
    ],
    cta: {
      eyebrow: "MVP & Modernization Inquiry",
      heading: "Ready to scope an MVP or untangle a legacy codebase?",
      supportingCopy:
        "Share where the product stands today and what you want to achieve in the next 1–3 months. We will respond with practical scoping options.",
      primaryCtaLabel: "Scope Your Project",
    },
  },
] as const;

export function getServiceLandingPage(
  slug: ServiceLandingSlug
): ServiceLandingPageData {
  const match = SERVICE_LANDING_PAGES.find((page) => page.slug === slug);
  if (!match) {
    throw new Error(`Unknown service landing page slug: ${slug}`);
  }
  return match;
}

export function buildServicePageMetadata(slug: ServiceLandingSlug): Metadata {
  const page = getServiceLandingPage(slug);
  const fullUrl = `${SITE_URL}${page.path}`;

  return {
    title: page.seo.title,
    description: page.seo.description,
    alternates: {
      canonical: page.path,
    },
    openGraph: {
      title: `${page.seo.title} | ${SITE_CONFIG.name}`,
      description: page.seo.description,
      type: "website",
      siteName: SITE_CONFIG.name,
      url: fullUrl,
    },
    twitter: {
      card: "summary_large_image",
      title: `${page.seo.title} | ${SITE_CONFIG.name}`,
      description: page.seo.description,
    },
  };
}
