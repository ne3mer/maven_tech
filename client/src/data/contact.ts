export interface ProjectTypeOption {
  value: string;
  label: string;
}

export const CONTACT_PAGE_METADATA = {
  title: "Contact — Maven Tech Computers Kft.",
  description:
    "Share your web, backend, or API integration goals with Maven Tech Computers Kft. Expect a clear, honest response within 1–2 business days.",
} as const;

export const CONTACT_HEADER = {
  breadcrumbLabel: "Contact",
  eyebrow: "Start a Conversation",
  title: "Discuss Your Project",
  description:
    "Send a brief overview of what you are planning, your rough timeline, and any technical context. We review every inquiry carefully and respond with practical next steps.",
} as const;

export const NEXT_STEPS = [
  {
    number: "01",
    title: "Review within 1–2 business days",
    description:
      "We read your brief carefully and check alignment with our engineering focus and availability.",
  },
  {
    number: "02",
    title: "Brief discovery call if aligned",
    description:
      "A focused 20–30 minute conversation to clarify scope, constraints, and technical expectations.",
  },
  {
    number: "03",
    title: "Clear proposal or honest recommendation",
    description:
      "You receive a structured scope/pilot option—or a direct note if another approach fits better.",
  },
] as const;

export const PROJECT_TYPE_OPTIONS: readonly ProjectTypeOption[] = [
  { value: "web-development", label: "Web Development" },
  { value: "backend-engineering", label: "Backend Engineering" },
  { value: "api-integration", label: "API & Integration" },
  { value: "pilot", label: "Pilot Project" },
  { value: "white-label", label: "White-Label Agency Partnership" },
  { value: "other", label: "Other" },
] as const;

export const COMPANY_CONTACT_FACTS = {
  entity: "Maven Tech Computers Kft.",
  location: "Budapest, Hungary",
  timezone: "Central European Time (CET / CEST)",
  responseWindow: "1–2 business days",
} as const;
