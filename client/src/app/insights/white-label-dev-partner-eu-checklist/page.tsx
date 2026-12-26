import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { FadeInUp } from "@/components/motion/MotionPrimitives";
import { ArticleJsonLd, FaqPageJsonLd } from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/Button";
import { ArchitecturalGridRails } from "@/components/visuals/ArchitecturalGridRails";
import { SITE_CONFIG, SITE_URL } from "@/lib/site";
import { CtaSection } from "@/sections/CtaSection";

const ARTICLE_PATH = "/insights/white-label-dev-partner-eu-checklist";
const ARTICLE_TITLE =
  "Choosing a White-Label Dev Partner in the EU: NDA, Code Ownership & Handoff Checklist";
const ARTICLE_DESCRIPTION =
  "A practical checklist for European digital agencies evaluating a white-label web development partner—covering mutual NDAs, GDPR boundaries, day-one Git ownership, Figma handoff, and QA gates.";
const PUBLISHED_DATE = "2026-12-26";
const PUBLISHED_DISPLAY = "December 26, 2026";
const AUTHOR_NAME = "Maven Tech Engineering Team";

export const metadata: Metadata = {
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  alternates: {
    canonical: ARTICLE_PATH,
  },
  openGraph: {
    title: `${ARTICLE_TITLE} | ${SITE_CONFIG.name}`,
    description: ARTICLE_DESCRIPTION,
    type: "article",
    publishedTime: `${PUBLISHED_DATE}T00:00:00.000Z`,
    modifiedTime: `${PUBLISHED_DATE}T00:00:00.000Z`,
    authors: [AUTHOR_NAME],
    section: "Delivery & Process",
    siteName: SITE_CONFIG.name,
    url: `${SITE_URL}${ARTICLE_PATH}`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${ARTICLE_TITLE} | ${SITE_CONFIG.name}`,
    description: ARTICLE_DESCRIPTION,
  },
};

const TABLE_OF_CONTENTS = [
  { id: "risk-over-rates", label: "Why Risk Beats Hourly Rates" },
  { id: "legal-confidentiality", label: "Legal & Confidentiality" },
  { id: "code-ownership", label: "Code Ownership & Git Handoff" },
  { id: "workflow-qa", label: "Design-to-Code & QA Workflow" },
  { id: "pre-kickoff-checklist", label: "Pre-Kickoff Checklist" },
  { id: "common-questions", label: "Common Questions" },
] as const;

const PRE_KICKOFF_CHECKLIST = [
  {
    group: "01 · Legal, Confidentiality & EU Compliance",
    items: [
      {
        check: "Mutual NDA signed before sharing Figma files or repository access",
        verify: "Covers client assets, staging credentials, and technical specs.",
      },
      {
        check: "Explicit white-label & non-solicitation clause in writing",
        verify: "Confirms zero direct client outreach and no unapproved portfolio claims.",
      },
      {
        check: "GDPR Data Processing Addendum (DPA) & EU hosting boundaries",
        verify: "Clarifies whether production personal data touches staging or stays anonymized.",
      },
      {
        check: "Clear IP assignment triggered upon milestone payment",
        verify: "Full commercial rights transfer cleanly from contractor to agency to end client.",
      },
    ],
  },
  {
    group: "02 · Code Ownership & Repository Hygiene",
    items: [
      {
        check: "Repository created inside the agency's or client's Git organization",
        verify: "Never built in an external vendor account waiting for a final ZIP transfer.",
      },
      {
        check: "Feature branches and pull requests reviewed weekly",
        verify: "Clean commit history instead of one giant unreviewable commit before launch.",
      },
      {
        check: "Documented .env.example and separated secret management",
        verify: "Zero hardcoded API keys; all credentials live in the client's hosting environment.",
      },
      {
        check: "Standard, mainstream stack without proprietary wrapper lock-in",
        verify: "Any senior Next.js / TypeScript engineer can clone, install, and run locally in minutes.",
      },
    ],
  },
  {
    group: "03 · Delivery, Design Handoff & QA Gates",
    items: [
      {
        check: "Direct scoping and communication with the senior engineers building the project",
        verify: "No sales-only relay between your project manager and the developer writing code.",
      },
      {
        check: "Agreed CET / CEST overlap window and async update cadence",
        verify: "Predictable Slack, Teams, or Linear updates with staging links at each milestone.",
      },
      {
        check: "Written definition of done covering responsive breakpoints and states",
        verify: "Includes loading, empty, validation error, and cross-browser mobile Safari checks.",
      },
      {
        check: "Scoped pilot option available before multi-month commitments",
        verify: "Tests real code quality and communication speed on a bounded 1–2 week deliverable.",
      },
    ],
  },
] as const;

const ARTICLE_FAQS = [
  {
    question:
      "Should our agency give a white-label partner direct access to the end client's Slack?",
    answer:
      "Both models work—it depends on how your agency positions technical delivery. Many agencies keep the partner completely behind the scenes inside internal Slack or Linear channels while account managers own client calls. Others introduce the partner's senior engineer directly as an extended specialist under an agency email alias. Decide which model you prefer before kickoff and write it into the engagement brief.",
  },
  {
    question:
      "How do we test a new development partner safely before trusting them with a flagship client?",
    answer:
      "Start with a bounded pilot slice: a standalone marketing flow, a modular component library from approved Figma screens, or an isolated backend webhook integration. A 1–2 week scoped pilot reveals far more about code cleanliness, Git discipline, and responsiveness than any sales deck.",
  },
  {
    question:
      "What is the biggest warning sign during technical scoping?",
    answer:
      "Unconditional agreement with zero clarifying questions. Experienced engineers immediately inspect Figma states, mobile edge cases, API rate limits, authentication requirements, and CMS schemas—and flag gaps before quoting. A partner who quotes blindly usually recovers the margin later through change requests or cut corners.",
  },
] as const;

export default function WhiteLabelChecklistArticlePage() {
  return (
    <>
      <ArticleJsonLd
        headline={ARTICLE_TITLE}
        description={ARTICLE_DESCRIPTION}
        path={ARTICLE_PATH}
        datePublished={PUBLISHED_DATE}
        section="Delivery & Process"
        authorName={SITE_CONFIG.legalName}
      />
      <FaqPageJsonLd items={ARTICLE_FAQS} />

      {/* Editorial Article Header */}
      <header className="relative overflow-hidden bg-white border-b border-border-subtle/80 py-18 sm:py-22 lg:py-26">
        <ArchitecturalGridRails />

        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(46%_74%_at_92%_10%,rgba(34,211,238,0.16)_0%,rgba(6,182,212,0.07)_38%,transparent_74%),radial-gradient(38%_62%_at_76%_88%,rgba(37,99,235,0.06)_0%,transparent_75%)]"
          aria-hidden="true"
        />

        <div className="container-site relative z-10">
          <FadeInUp>
            <nav aria-label="Breadcrumb" className="mb-8">
              <ol className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate">
                <li>
                  <Link
                    href="/"
                    className="transition-colors duration-200 hover:text-tech-teal"
                  >
                    Home
                  </Link>
                </li>
                <li aria-hidden="true" className="text-border-strong">
                  /
                </li>
                <li>
                  <Link
                    href="/insights"
                    className="transition-colors duration-200 hover:text-tech-teal"
                  >
                    Insights
                  </Link>
                </li>
                <li aria-hidden="true" className="text-border-strong">
                  /
                </li>
                <li aria-current="page" className="text-deep-navy">
                  Delivery &amp; Process
                </li>
              </ol>
            </nav>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-6 text-xs">
              <span className="rounded-[6px] bg-tonal-pill px-2.5 py-1 font-medium text-tech-teal">
                Delivery &amp; Process
              </span>
              <time
                dateTime={PUBLISHED_DATE}
                className="font-medium tabular-nums text-slate"
              >
                {PUBLISHED_DISPLAY}
              </time>
              <span className="text-border-strong" aria-hidden="true">
                ·
              </span>
              <span className="font-medium tabular-nums text-slate">
                7 min read
              </span>
              <span className="text-border-strong" aria-hidden="true">
                ·
              </span>
              <span className="font-medium text-deep-navy">{AUTHOR_NAME}</span>
            </div>

            <h1 className="max-w-4xl text-3xl sm:text-4xl lg:text-[46px] font-semibold leading-[1.1] tracking-[-0.032em] text-deep-navy mb-6">
              {ARTICLE_TITLE}
            </h1>

            <p className="prose-measure text-base sm:text-lg text-[#334155] leading-[1.7]">
              When a European digital agency brings in an external engineering
              team, the real cost is rarely the hourly rate on the proposal. It
              is the risk of missed launch windows, messy repositories, or
              unclear legal boundaries reaching your end client. Use this
              practical checklist before granting access to Figma files or Git.
            </p>
          </FadeInUp>
        </div>
      </header>

      {/* Main Long-Form Reading Canvas */}
      <article className="relative bg-white py-18 lg:py-24 overflow-hidden">
        <ArchitecturalGridRails />

        <div className="container-site relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Left Sticky Table of Contents & Subtle Partner Link */}
            <aside className="lg:col-span-3 lg:sticky lg:top-28 space-y-8">
              <div className="border-l border-border-subtle pl-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-tech-teal mb-4">
                  On This Page
                </p>
                <nav aria-label="Table of contents">
                  <ul className="space-y-3">
                    {TABLE_OF_CONTENTS.map((item) => (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          className="block text-sm text-[#334155] leading-[1.45] transition-colors duration-200 hover:text-tech-teal"
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>

              <div className="rounded-surface border border-border-subtle/85 bg-light-surface p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.1em] text-tech-teal mb-2">
                  White-Label Capacity
                </p>
                <p className="text-sm text-[#334155] leading-[1.6] mb-4">
                  Evaluating an EU engineering partner for upcoming Next.js or
                  backend client builds?
                </p>
                <Link
                  href="/services/agency-partner"
                  className="group inline-flex items-center gap-1.5 text-sm font-medium text-tech-teal hover:text-tech-teal-hover transition-colors duration-200"
                >
                  <span>Agency partner details</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </aside>

            {/* Primary Editorial Column */}
            <div className="lg:col-span-8 lg:col-start-5 max-w-[68ch] space-y-16">
              {/* Section 1 */}
              <section id="risk-over-rates" className="scroll-mt-28 space-y-5">
                <h2 className="text-2xl sm:text-[28px] font-semibold leading-[1.2] tracking-[-0.025em] text-deep-navy">
                  1. Why Agencies Evaluate Partners on Risk, Not Just Hourly
                  Rates
                </h2>
                <p className="text-base text-[#334155] leading-[1.76]">
                  On paper, comparing two development quotes by day rate looks
                  rational. In agency operations, however, a cheaper vendor who
                  needs three rounds of visual rework, misunderstands responsive
                  breakpoints, or vanishes for four days before a client demo
                  quietly consumes your internal project manager&apos;s entire
                  week.
                </p>
                <p className="text-base text-[#334155] leading-[1.76]">
                  Your client does not separate your studio&apos;s brand from
                  your subcontractor&apos;s code. If a launch slips or a form
                  breaks on iPhone Safari, the reputational cost lands on your
                  agency. That is why experienced agency directors vet a{" "}
                  <Link
                    href="/services/agency-partner"
                    className="font-medium text-tech-teal underline decoration-tech-teal/35 underline-offset-4 transition-colors hover:text-tech-teal-hover hover:decoration-tech-teal"
                  >
                    white-label technical partner
                  </Link>{" "}
                  primarily on operational predictability: clear legal terms,
                  day-one code ownership, disciplined Git workflow, and honest
                  scoping before a single line of code is written.
                </p>
              </section>

              {/* Section 2 */}
              <section
                id="legal-confidentiality"
                className="scroll-mt-28 space-y-5 pt-10 border-t border-border-subtle/80"
              >
                <h2 className="text-2xl sm:text-[28px] font-semibold leading-[1.2] tracking-[-0.025em] text-deep-navy">
                  2. Legal &amp; Confidentiality Essentials
                </h2>
                <p className="text-base text-[#334155] leading-[1.76]">
                  Before sharing client Figma files, internal staging URLs, or
                  API credentials, lock down four straightforward legal basics
                  in writing. None of these should require weeks of negotiation
                  with a partner that routinely serves European agencies.
                </p>

                <div className="space-y-5 pt-2">
                  <div className="rounded-surface border border-border-subtle/85 bg-light-surface/70 p-6 sm:p-7">
                    <h3 className="text-base font-semibold text-deep-navy mb-2">
                      Mutual NDA Before Technical Discovery
                    </h3>
                    <p className="text-sm sm:text-[15px] text-[#334155] leading-[1.7]">
                      Sign a mutual non-disclosure agreement before sharing
                      unreleased brand designs, pricing briefs, or existing
                      client repositories. Confirm the NDA explicitly covers
                      both the agency and its underlying clients.
                    </p>
                  </div>

                  <div className="rounded-surface border border-border-subtle/85 bg-light-surface/70 p-6 sm:p-7">
                    <h3 className="text-base font-semibold text-deep-navy mb-2">
                      Non-Solicitation &amp; Attribution Boundaries
                    </h3>
                    <p className="text-sm sm:text-[15px] text-[#334155] leading-[1.7]">
                      Your Master Services Agreement should state plainly that
                      the partner cannot approach your end client directly,
                      cannot embed vendor signatures or links in the codebase,
                      and cannot publish the finished project in their own case
                      studies without written approval.
                    </p>
                  </div>

                  <div className="rounded-surface border border-border-subtle/85 bg-light-surface/70 p-6 sm:p-7">
                    <h3 className="text-base font-semibold text-deep-navy mb-2">
                      GDPR &amp; EU Data Handling
                    </h3>
                    <p className="text-sm sm:text-[15px] text-[#334155] leading-[1.7]">
                      Working with an EU-registered engineering company
                      simplifies cross-border invoicing and GDPR alignment, but
                      you still need practical boundaries: use anonymized or
                      synthetic seed data in development and staging
                      environments, restrict production database access to named
                      engineers only, and execute a standard Data Processing
                      Addendum (DPA) whenever real user records are involved.
                    </p>
                  </div>
                </div>
              </section>

              {/* Section 3 */}
              <section
                id="code-ownership"
                className="scroll-mt-28 space-y-5 pt-10 border-t border-border-subtle/80"
              >
                <h2 className="text-2xl sm:text-[28px] font-semibold leading-[1.2] tracking-[-0.025em] text-deep-navy">
                  3. Code Ownership &amp; Repository Handoff
                </h2>
                <p className="text-base text-[#334155] leading-[1.76]">
                  The cleanest handoff is one where your agency already owns the
                  infrastructure on day one. Avoid any arrangement where an
                  external vendor builds inside their private GitHub account and
                  promises to export the repository after the final invoice.
                </p>
                <ul className="space-y-3.5 pt-1">
                  <li className="flex items-start gap-3.5 text-base text-[#334155] leading-[1.72]">
                    <span
                      className="mt-2.5 h-1.5 w-1.5 rounded-full bg-tech-teal shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="font-semibold text-deep-navy">
                        Agency-owned Git from commit one:
                      </strong>{" "}
                      Create the repository in your agency&apos;s or
                      client&apos;s GitHub, GitLab, or Bitbucket organization
                      and grant scoped collaborator permissions. Every pull
                      request stays visible in real time.
                    </span>
                  </li>
                  <li className="flex items-start gap-3.5 text-base text-[#334155] leading-[1.72]">
                    <span
                      className="mt-2.5 h-1.5 w-1.5 rounded-full bg-tech-teal shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="font-semibold text-deep-navy">
                        Clean commits and readable TypeScript:
                      </strong>{" "}
                      Require small, descriptive pull requests rather than
                      end-of-month code dumps. Whether you are delivering{" "}
                      <Link
                        href="/services/web-applications"
                        className="font-medium text-tech-teal underline decoration-tech-teal/35 underline-offset-4 transition-colors hover:text-tech-teal-hover hover:decoration-tech-teal"
                      >
                        custom Next.js web applications
                      </Link>{" "}
                      or marketing sites, an in-house developer should be able
                      to understand the folder structure within ten minutes.
                    </span>
                  </li>
                  <li className="flex items-start gap-3.5 text-base text-[#334155] leading-[1.72]">
                    <span
                      className="mt-2.5 h-1.5 w-1.5 rounded-full bg-tech-teal shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="font-semibold text-deep-navy">
                        Documented environments and zero lock-in:
                      </strong>{" "}
                      Every project should ship with an up-to-date{" "}
                      <code className="rounded bg-tonal-pill px-1.5 py-0.5 text-[13px] text-deep-navy">
                        .env.example
                      </code>
                      , a brief setup README, and standard open-source
                      dependencies—never hidden proprietary starter packages
                      that break if you switch teams later.
                    </span>
                  </li>
                </ul>
              </section>

              {/* Section 4 */}
              <section
                id="workflow-qa"
                className="scroll-mt-28 space-y-5 pt-10 border-t border-border-subtle/80"
              >
                <h2 className="text-2xl sm:text-[28px] font-semibold leading-[1.2] tracking-[-0.025em] text-deep-navy">
                  4. Design-to-Code &amp; Communication Workflow
                </h2>
                <p className="text-base text-[#334155] leading-[1.76]">
                  Even strong developers lose days when expectations between
                  design and engineering are left implicit. Before sprint one
                  begins, agree on four lightweight habits that prevent
                  last-minute surprises.
                </p>
                <p className="text-base text-[#334155] leading-[1.76]">
                  <strong className="font-semibold text-deep-navy">
                    Figma readiness checks:
                  </strong>{" "}
                  Have the assigned senior engineer walk through Figma before
                  estimating—confirming hover states, mobile navigation
                  behavior, form validation errors, and CMS field limits. When a
                  build also connects to external CRMs, payment gateways, or
                  ERPs, review sandbox API docs upfront as part of your{" "}
                  <Link
                    href="/services/api-integrations"
                    className="font-medium text-tech-teal underline decoration-tech-teal/35 underline-offset-4 transition-colors hover:text-tech-teal-hover hover:decoration-tech-teal"
                  >
                    API and system integration
                  </Link>{" "}
                  assessment rather than discovering rate limits two days before
                  launch.
                </p>
                <p className="text-base text-[#334155] leading-[1.76]">
                  <strong className="font-semibold text-deep-navy">
                    CET / CEST overlap and staging previews:
                  </strong>{" "}
                  Working in Central European Time keeps reviews fast for UK,
                  DACH, Nordic, and Benelux teams—no waiting 24 hours for a
                  one-line clarification. Pair that with live preview URLs (for
                  example on Vercel or a client staging server) shared at least
                  twice a week so designers review real rendered typography,
                  spacing, and animations early.
                </p>
                <p className="text-base text-[#334155] leading-[1.76]">
                  <strong className="font-semibold text-deep-navy">
                    Explicit QA gates before client demos:
                  </strong>{" "}
                  Never send an unverified staging link straight to an end
                  client. Require your partner to run a quick pre-demo check
                  covering desktop Chrome/Safari, real iOS Safari viewport
                  rendering, form submission errors, metadata/canonical tags,
                  and production build compilation (
                  <code className="rounded bg-tonal-pill px-1.5 py-0.5 text-[13px] text-deep-navy">
                    tsc
                  </code>
                  ,{" "}
                  <code className="rounded bg-tonal-pill px-1.5 py-0.5 text-[13px] text-deep-navy">
                    eslint
                  </code>
                  ,{" "}
                  <code className="rounded bg-tonal-pill px-1.5 py-0.5 text-[13px] text-deep-navy">
                    next build
                  </code>
                  ).
                </p>
              </section>

              {/* Section 5 — Scannable Pre-Kickoff Checklist */}
              <section
                id="pre-kickoff-checklist"
                className="scroll-mt-28 space-y-6 pt-10 border-t border-border-subtle/80"
              >
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.12em] text-tech-teal mb-2.5">
                    Reusable Agency Template
                  </p>
                  <h2 className="text-2xl sm:text-[28px] font-semibold leading-[1.2] tracking-[-0.025em] text-deep-navy mb-3">
                    5. Pre-Kickoff Partner Checklist
                  </h2>
                  <p className="text-base text-[#334155] leading-[1.72]">
                    Copy these twelve checks into your agency&apos;s onboarding
                    doc and verify each item before kicking off sprint one.
                  </p>
                </div>

                <div className="space-y-6">
                  {PRE_KICKOFF_CHECKLIST.map((section) => (
                    <div
                      key={section.group}
                      className="rounded-panel border border-border-subtle/85 bg-white shadow-card-subtle overflow-hidden"
                    >
                      <div className="bg-light-surface px-6 py-4 sm:px-7 border-b border-border-subtle/80">
                        <h3 className="text-xs font-semibold uppercase tracking-[0.1em] text-deep-navy">
                          {section.group}
                        </h3>
                      </div>

                      <ul className="divide-y divide-border-subtle/80">
                        {section.items.map((row) => (
                          <li
                            key={row.check}
                            className="flex items-start gap-4 px-6 py-5 sm:px-7"
                          >
                            <span
                              className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-ice-teal text-tech-teal"
                              aria-hidden="true"
                            >
                              <Check className="h-3.5 w-3.5" strokeWidth={2.2} />
                            </span>
                            <div>
                              <p className="text-sm sm:text-[15px] font-semibold text-deep-navy leading-[1.45] mb-1">
                                {row.check}
                              </p>
                              <p className="text-sm text-[#334155] leading-[1.6]">
                                {row.verify}
                              </p>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              {/* Section 6 — Common Questions */}
              <section
                id="common-questions"
                className="scroll-mt-28 space-y-6 pt-10 border-t border-border-subtle/80"
              >
                <h2 className="text-2xl sm:text-[28px] font-semibold leading-[1.2] tracking-[-0.025em] text-deep-navy">
                  6. Common Questions From Agency Leads
                </h2>

                <div className="rounded-panel border border-border-subtle/85 bg-white divide-y divide-border-subtle/80">
                  {ARTICLE_FAQS.map((faq, idx) => (
                    <div key={faq.question} className="p-6 sm:p-8">
                      <h3 className="flex items-baseline gap-3 text-base sm:text-[17px] font-semibold text-deep-navy leading-[1.4] mb-3">
                        <span className="text-[11px] font-medium tabular-nums text-tech-teal shrink-0">
                          0{idx + 1}
                        </span>
                        <span>{faq.question}</span>
                      </h3>
                      <p className="pl-7 text-sm sm:text-[15px] text-[#334155] leading-[1.72]">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Section 7 — Closing Action Card inside Article */}
              <section className="pt-10 border-t border-border-subtle/80">
                <div className="rounded-panel border border-border-subtle/85 bg-light-surface p-7 sm:p-9">
                  <p className="text-xs font-medium uppercase tracking-[0.12em] text-tech-teal mb-2.5">
                    Put This Checklist to Work
                  </p>
                  <h2 className="text-xl sm:text-2xl font-semibold leading-[1.25] tracking-[-0.02em] text-deep-navy mb-3">
                    Looking for a Straightforward EU White-Label Partner?
                  </h2>
                  <p className="prose-measure text-sm sm:text-base text-[#334155] leading-[1.7] mb-7">
                    Maven Tech Computers Kft. works with European digital
                    agencies from Budapest (CET / CEST) under mutual NDA, direct
                    Git repository ownership, and scoped pilot options before
                    larger commitments.
                  </p>
                  <div className="flex flex-wrap items-center gap-4">
                    <Button
                      href="/services/agency-partner"
                      variant="primary"
                      size="md"
                      className="group transition-colors duration-300"
                    >
                      <span>Explore Agency Partnership</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                    </Button>
                    <Button
                      href="/contact?type=white-label"
                      variant="secondary"
                      size="md"
                      className="bg-white"
                    >
                      Discuss an Upcoming Project
                    </Button>
                  </div>
                </div>

                <div className="mt-10">
                  <Link
                    href="/insights"
                    className="group inline-flex items-center gap-2 text-sm font-medium text-slate hover:text-tech-teal transition-colors duration-200"
                  >
                    <ArrowLeft
                      className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    <span>Back to all Insights</span>
                  </Link>
                </div>
              </section>
            </div>
          </div>
        </div>
      </article>

      <CtaSection
        eyebrow="Agency Technical Partnership"
        heading="Need reliable engineering behind your next client build?"
        supportingCopy="Share your Figma scope, stack, or target timeline. We respond within 1–2 business days with honest capacity and a practical pilot option."
        primaryCta={{
          label: "Discuss an Agency Partnership",
          href: "/contact?type=white-label",
        }}
        secondaryCta={{
          label: "Explore Agency Services",
          href: "/services/agency-partner",
        }}
      />
    </>
  );
}
