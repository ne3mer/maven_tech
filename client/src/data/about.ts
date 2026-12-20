export interface TransparencyPrinciple {
  number: string;
  title: string;
  description: string;
}

export interface TeamMember {
  initials: string;
  name: string;
  role: string;
  focus: string;
  accent: "teal" | "indigo" | "navy" | "bright";
}

export const ABOUT_PAGE_METADATA = {
  title: "About — Maven Tech Computers Kft.",
  description:
    "About Maven Tech Computers Kft., a Hungary-based software development partner focused on practical web, backend, and API engineering for digital agencies and SMEs.",
} as const;

export const ABOUT_HEADER = {
  breadcrumbLabel: "About",
  eyebrow: "Company & Team",
  title: "A Straightforward Engineering Partner Registered in Hungary",
  description:
    "Maven Tech Computers Kft. was established in late 2024 to give digital agencies and growing businesses a dependable, transparent partner for web, backend, and system integration work.",
} as const;

export const COMPANY_OVERVIEW = {
  heading: "Built for Clarity, Not Agency Theater",
  paragraphs: [
    "Maven Tech Computers Kft. is a registered Hungarian company operating out of Budapest. We work with digital agencies that need reliable engineering capacity and SMEs that want clean, maintainable software without building a large in-house team immediately.",
    "Rather than over-promising across every emerging trend, we concentrate on practical foundations: modern web applications, well-structured backend services, and dependable integrations between business systems.",
  ],
  facts: [
    { label: "Legal Entity", value: "Maven Tech Computers Kft." },
    { label: "Registration", value: "Hungary (Late 2024)" },
    { label: "Location & Timezone", value: "Budapest · CET / CEST" },
    { label: "Primary Clients", value: "Digital Agencies & SMEs" },
  ],
} as const;

export const TRANSPARENCY_PRINCIPLES: readonly TransparencyPrinciple[] = [
  {
    number: "01",
    title: "Honest Scoping",
    description:
      "We highlight technical trade-offs, dependencies, and unknowns before you sign—never lowballing estimates only to expand scope mid-project.",
  },
  {
    number: "02",
    title: "Clear Attribution",
    description:
      "We distinguish plainly between contracted Maven Tech deliveries, prior team experience, and internal technical demos.",
  },
  {
    number: "03",
    title: "Right-Sized Engineering",
    description:
      "Architecture is chosen to match your actual traffic, budget, and team maintainability—avoiding unnecessary complexity.",
  },
] as const;

export const TEAM_MEMBERS: readonly TeamMember[] = [
  {
    initials: "NI",
    name: "Nima",
    role: "Business Development & Client Communication",
    focus:
      "Initial qualification, agency partnerships, project scoping conversations, and ongoing client alignment.",
    accent: "teal",
  },
  {
    initials: "MA",
    name: "Masoud",
    role: "Market Research & Lead Generation",
    focus:
      "European agency and SME research, partner outreach coordination, and commercial opportunity tracking.",
    accent: "indigo",
  },
  {
    initials: "ME",
    name: "Melika",
    role: "Client Coordination & Operations",
    focus:
      "Milestone scheduling, documentation tracking, communication cadence, and day-to-day delivery coordination.",
    accent: "bright",
  },
  {
    initials: "BA",
    name: "Barbod",
    role: "Registered Owner & Corporate / Financial Oversight",
    focus:
      "Company governance, Hungarian corporate compliance, contracts, and commercial oversight.",
    accent: "navy",
  },
] as const;

export const TECHNICAL_LEAD_NOTE = {
  title: "Technical Leadership & QA Oversight",
  body: "Technical feasibility assessments, system architecture reviews, code quality standards, and pre-release QA oversight are assigned to a qualified Technical Lead for every engagement.",
} as const;
