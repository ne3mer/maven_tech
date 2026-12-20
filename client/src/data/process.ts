export interface DeliveryStage {
  number: string;
  title: string;
  phase: string;
  whatHappens: string;
  deliverable: string;
}

export const PROCESS_PAGE_METADATA = {
  title: "Delivery Process — Maven Tech Computers Kft.",
  description:
    "How Maven Tech takes software projects from initial qualification and technical assessment through milestone delivery, QA, and clean handover.",
} as const;

export const PROCESS_HEADER = {
  breadcrumbLabel: "Process",
  eyebrow: "Standard Delivery Workflow",
  title: "Eight Clear Stages from First Inquiry to Handover",
  description:
    "Every engagement follows a written, repeatable workflow so technical risks are surfaced early, milestones stay visible, and handover leaves your team in full control.",
} as const;

export const DELIVERY_STAGES: readonly DeliveryStage[] = [
  {
    number: "01",
    title: "Lead Qualification",
    phase: "Alignment",
    whatHappens:
      "We review your initial inquiry, timeline, and core goals to confirm whether the project fits our engineering focus and capacity.",
    deliverable:
      "Direct written response within 1–2 business days with fit assessment or honest referral.",
  },
  {
    number: "02",
    title: "Discovery",
    phase: "Alignment",
    whatHappens:
      "A focused working call to clarify business workflows, user roles, existing systems, integration constraints, and must-have priorities.",
    deliverable:
      "Written discovery summary capturing core requirements, constraints, and open questions.",
  },
  {
    number: "03",
    title: "Technical Assessment",
    phase: "Architecture",
    whatHappens:
      "A qualified Technical Lead evaluates architecture options, third-party API limits, security boundaries, and realistic effort ranges.",
    deliverable:
      "Technical feasibility notes, proposed stack/architecture outline, and identified risks.",
  },
  {
    number: "04",
    title: "Proposal",
    phase: "Architecture",
    whatHappens:
      "We translate technical findings into a plain-language commercial proposal covering scope, exclusions, timeline, and engagement model.",
    deliverable:
      "Structured proposal with milestone breakdown, pricing model, and explicit assumptions.",
  },
  {
    number: "05",
    title: "Contract & Kickoff",
    phase: "Setup",
    whatHappens:
      "Agreement signing, repository and environment setup, communication channels, and confirmation of sprint cadence and review points.",
    deliverable:
      "Signed service agreement, initialized project workspace, and confirmed milestone calendar.",
  },
  {
    number: "06",
    title: "Development",
    phase: "Execution",
    whatHappens:
      "Iterative engineering in structured milestones with staging previews, typed code reviews, and concise progress updates.",
    deliverable:
      "Working incremental builds deployed to staging with clear change notes.",
  },
  {
    number: "07",
    title: "QA & Acceptance",
    phase: "Verification",
    whatHappens:
      "End-to-end verification against agreed acceptance criteria, edge-case testing, and client review before production release.",
    deliverable:
      "Signed-off QA checklist, resolved defect log, and release-ready build.",
  },
  {
    number: "08",
    title: "Handover & Retention",
    phase: "Closure",
    whatHappens:
      "Clean repository transfer, environment documentation, and optional ongoing maintenance or follow-on milestone planning.",
    deliverable:
      "Full codebase access, deployment runbook, and optional post-launch support terms.",
  },
] as const;

export const PILOT_CALLOUT = {
  eyebrow: "Low-Risk Starting Point",
  title: "Start with a Scoped Pilot Before Larger Commitments",
  description:
    "If we have not worked together before, you do not need to commit to a multi-month build on day one. We regularly start with a bounded 1–3 week pilot—such as a technical assessment, a single API integration, or a vertical feature slice—so both teams verify communication and code quality in practice.",
  ctaLabel: "Ask About a Pilot Engagement",
  ctaHref: "/contact?type=pilot",
} as const;
