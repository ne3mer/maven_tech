export interface LegalSection {
  number: string;
  heading: string;
  paragraphs: readonly string[];
  bullets?: readonly string[];
}

export const LEGAL_DRAFT_NOTICE =
  "Draft template — to be reviewed and finalized with Hungarian legal counsel before public launch, including official company registration details and GDPR contact email.";

export const PRIVACY_PAGE_METADATA = {
  title: "Privacy Policy",
  description:
    "EU and GDPR privacy notice explaining how MavenTech Computers Kft. collects, processes, retains, and safeguards business inquiry data submitted through this website.",
} as const;

export const PRIVACY_HEADER = {
  breadcrumbLabel: "Privacy Policy",
  eyebrow: "EU & GDPR Privacy Notice",
  title: "Privacy Policy",
  description:
    "How MavenTech Computers Kft. handles business contact data submitted through this website in accordance with the EU General Data Protection Regulation (GDPR) and applicable Hungarian data protection law.",
} as const;

export const PRIVACY_SECTIONS: readonly LegalSection[] = [
  {
    number: "01",
    heading: "Data Controller",
    paragraphs: [
      "This website is operated by MavenTech Computers Kft. (MavenTech Computers Korlátolt Felelősségű Társaság), a software engineering company registered in Budapest, Hungary. MavenTech Computers Kft. acts as the data controller for personal data submitted directly through this website.",
    ],
  },
  {
    number: "02",
    heading: "Information Collected via the Contact Form",
    paragraphs: [
      "When you submit an inquiry through our Contact page or contact us directly by email, we collect only the business contact details you voluntarily provide:",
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
      "We process inquiry data solely to review your request, evaluate technical fit, respond to your message, and—where requested—arrange a discovery call, NDA, or commercial proposal. Processing is carried out as pre-contractual steps taken at your request under GDPR Article 6(1)(b), or based on our legitimate interest in responding to B2B business communications under Article 6(1)(f).",
      "We do not sell personal data, share inquiry details with unrelated third-party marketers, or add visitors to automated marketing newsletters without explicit opt-in consent.",
    ],
  },
  {
    number: "04",
    heading: "Cookies, Hosting & Privacy-Friendly Analytics",
    paragraphs: [
      "This website is engineered without third-party advertising trackers, behavioral profiling pixels, or cross-site marketing cookies. Typography is self-hosted through Next.js to avoid external font-tracking requests.",
      "To understand overall site performance and page demand without compromising visitor privacy, we use Vercel Web Analytics. Vercel Web Analytics is cookieless, aggregates anonymous page-view metrics only, does not collect personal data, and does not track visitors across websites. Standard server access logs and email delivery infrastructure are used strictly for site reliability, abuse prevention, and delivering inquiries you submit.",
    ],
  },
  {
    number: "05",
    heading: "Data Retention & Security",
    paragraphs: [
      "Contact inquiry records are retained only for as long as reasonably necessary to respond to your request, manage an active commercial discussion, or fulfill applicable Hungarian statutory accounting and contractual record-keeping obligations. Inquiries that do not progress to an engagement are reviewed periodically for deletion.",
      "We apply appropriate technical and organizational safeguards—including TLS encryption in transit and restricted mailbox access—to protect business contact data against unauthorized access or disclosure.",
    ],
  },
  {
    number: "06",
    heading: "Your Rights Under GDPR",
    paragraphs: [
      "Under the EU General Data Protection Regulation (GDPR), you have the right to request:",
    ],
    bullets: [
      "Access to the personal data we hold about you",
      "Rectification of inaccurate or incomplete personal data",
      "Erasure of your personal data where no lawful retention basis applies",
      "Restriction of processing or objection to processing based on legitimate interests",
      "Data portability where processing is based on consent or contract",
      "Lodging a complaint with the Hungarian National Authority for Data Protection and Freedom of Information (NAIH) or your local EU supervisory authority",
    ],
  },
  {
    number: "07",
    heading: "Exercising Your Privacy Rights",
    paragraphs: [
      "To request access, correction, or deletion of your inquiry data, or to ask a question about how MavenTech Computers Kft. handles personal data, please contact us directly using the email address listed above or via our Contact page. We review and respond to privacy requests within statutory GDPR timeframes.",
    ],
  },
] as const;

export const TERMS_PAGE_METADATA = {
  title: "Terms of Service (Draft)",
  description:
    "Draft website terms of service governing general use of the MavenTech Computers Kft. corporate website.",
} as const;

export const TERMS_HEADER = {
  breadcrumbLabel: "Terms of Service",
  eyebrow: "Legal Notice · Draft",
  title: "Terms of Service",
  description:
    "General terms governing access to and use of the MavenTech Computers Kft. corporate website and informational materials.",
} as const;

export const TERMS_SECTIONS: readonly LegalSection[] = [
  {
    number: "01",
    heading: "Scope & Acceptance",
    paragraphs: [
      "These Terms of Service govern general access to the corporate website operated by MavenTech Computers Kft. (Budapest, Hungary). By accessing or browsing this website, you agree to use it lawfully and in accordance with these terms.",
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
      "Unless explicitly noted otherwise, the Maven Tech name, geometric brand mark, website layout, copy, diagrams, and custom source code published on this website are the intellectual property of MavenTech Computers Kft. and are protected under applicable copyright and trademark laws.",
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
      "Misrepresent affiliation with MavenTech Computers Kft.",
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
