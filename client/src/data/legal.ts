export interface LegalSection {
  number: string;
  heading: string;
  paragraphs: readonly string[];
  bullets?: readonly string[];
}

export const LEGAL_DRAFT_NOTICE =
  "Draft template — to be reviewed and finalized with Hungarian legal counsel before public launch, including official company registration details and GDPR contact email.";

export const PRIVACY_PAGE_METADATA = {
  title: "Privacy Policy (Draft) — Maven Tech Computers Kft.",
  description:
    "Draft privacy notice explaining what inquiry data Maven Tech Computers Kft. collects via this website, why it is processed, and how GDPR rights apply.",
} as const;

export const PRIVACY_HEADER = {
  breadcrumbLabel: "Privacy Policy",
  eyebrow: "Legal Notice · Draft",
  title: "Privacy Policy",
  description:
    "How Maven Tech Computers Kft. handles personal data submitted through this website in accordance with applicable European data protection principles.",
} as const;

export const PRIVACY_SECTIONS: readonly LegalSection[] = [
  {
    number: "01",
    heading: "Data Controller",
    paragraphs: [
      "This website is operated by Maven Tech Computers Kft. (Budapest, Hungary). Official company registration details, tax identifiers, and the dedicated GDPR privacy contact email will be inserted here following final review with Hungarian legal counsel prior to public launch.",
    ],
  },
  {
    number: "02",
    heading: "Information Collected via the Contact Form",
    paragraphs: [
      "When you submit an inquiry through our Contact page, we collect only the fields you voluntarily provide:",
    ],
    bullets: [
      "Full Name (required)",
      "Work Email address (required)",
      "Company or organization name (optional)",
      "Selected Project Type (required)",
      "Brief Project Overview describing your inquiry (required)",
    ],
  },
  {
    number: "03",
    heading: "Purpose & Legal Basis of Processing",
    paragraphs: [
      "We process inquiry data solely to review your request, evaluate project fit, respond to your message, and—where requested—prepare a discovery call or commercial proposal (steps taken at your request prior to entering into a contract under GDPR Article 6(1)(b), or legitimate business communication under Article 6(1)(f)).",
      "We do not sell personal data, share inquiry details with unrelated third-party marketers, or add visitors to automated marketing newsletters without explicit opt-in consent.",
    ],
  },
  {
    number: "04",
    heading: "Cookies & Tracking Minimalism",
    paragraphs: [
      "This website is built without unnecessary third-party advertising trackers or behavioral profiling cookies. Fonts are self-hosted through Next.js to avoid external font-tracking requests. If privacy-respecting analytics or additional subprocessors are introduced later, this notice will be updated prior to activation.",
    ],
  },
  {
    number: "05",
    heading: "Data Retention",
    paragraphs: [
      "Contact inquiry records are retained only for as long as reasonably needed to manage your inquiry, follow up on potential collaboration, or meet applicable Hungarian statutory accounting and contractual record-keeping obligations. Inquiries that do not progress to an engagement are reviewed periodically for deletion.",
    ],
  },
  {
    number: "06",
    heading: "Your Rights Under GDPR",
    paragraphs: [
      "Subject to applicable law under the EU General Data Protection Regulation (GDPR), you have the right to request:",
    ],
    bullets: [
      "Access to the personal data we hold about you",
      "Rectification of inaccurate or incomplete personal data",
      "Erasure of your personal data where no lawful retention basis applies",
      "Restriction of processing or objection to processing based on legitimate interests",
      "Data portability where processing is based on consent or contract",
      "Lodging a complaint with the competent supervisory authority in Hungary (NAIH) or your EU member state",
    ],
  },
  {
    number: "07",
    heading: "Privacy Requests",
    paragraphs: [
      "Until the dedicated GDPR contact address is published upon legal finalization, privacy questions regarding an inquiry you submitted may be raised via our Contact page.",
    ],
  },
] as const;

export const TERMS_PAGE_METADATA = {
  title: "Terms of Service (Draft) — Maven Tech Computers Kft.",
  description:
    "Draft website terms of service governing general use of the Maven Tech Computers Kft. corporate website.",
} as const;

export const TERMS_HEADER = {
  breadcrumbLabel: "Terms of Service",
  eyebrow: "Legal Notice · Draft",
  title: "Terms of Service",
  description:
    "General terms governing access to and use of the Maven Tech Computers Kft. corporate website and informational materials.",
} as const;

export const TERMS_SECTIONS: readonly LegalSection[] = [
  {
    number: "01",
    heading: "Scope & Acceptance",
    paragraphs: [
      "These Terms of Service govern general access to the corporate website operated by Maven Tech Computers Kft. (Budapest, Hungary). By accessing or browsing this website, you agree to use it lawfully and in accordance with these terms.",
    ],
  },
  {
    number: "02",
    heading: "Informational Content & No Binding Offer",
    paragraphs: [
      "All service descriptions, delivery process outlines, technical reference demos, and examples published on this website are provided for general informational purposes only.",
      "Submitting an inquiry through our Contact form or reviewing materials on this site does not constitute a binding offer, acceptance, or client-vendor contract. Software development, consulting, pilot, or white-label engagements are governed exclusively by separate written agreements signed by authorized representatives of both parties.",
    ],
  },
  {
    number: "03",
    heading: "Intellectual Property",
    paragraphs: [
      "Unless explicitly noted otherwise, the Maven Tech name, geometric brand mark, website layout, copy, diagrams, and custom source code published on this website are the intellectual property of Maven Tech Computers Kft. and are protected under applicable copyright and trademark laws.",
      "You may view and print pages for internal commercial evaluation of our services, but you may not copy, redistribute, or misrepresent Maven Tech materials as your own without prior written consent.",
    ],
  },
  {
    number: "04",
    heading: "Acceptable Website Use",
    paragraphs: [
      "When using this website or its contact form, you agree not to:",
    ],
    bullets: [
      "Submit automated spam, malicious payloads, or misleading inquiries",
      "Attempt to disrupt, probe, or bypass website infrastructure or security controls",
      "Misrepresent affiliation with Maven Tech Computers Kft.",
    ],
  },
  {
    number: "05",
    heading: "Attribution & External References",
    paragraphs: [
      "Where this website displays technical reference demos or accurately labeled prior individual team experience, such entries are presented transparently for technical illustration only and do not imply endorsement by third-party organizations.",
    ],
  },
  {
    number: "06",
    heading: "Limitation of Liability & Governing Law",
    paragraphs: [
      "We strive to keep website information accurate and current, but the site is provided on an 'as is' basis without warranties regarding uninterrupted availability. Liability limitations, confidentiality clauses, and governing law / jurisdiction provisions (expected to follow Hungarian law) will be finalized with legal counsel prior to public launch.",
    ],
  },
  {
    number: "07",
    heading: "Formal Agreements & Inquiries",
    paragraphs: [
      "For project discussions, NDA requests, or formal service agreement terms, please reach out via our Contact page.",
    ],
  },
] as const;
