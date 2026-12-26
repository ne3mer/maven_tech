import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { FadeInUp } from "@/components/motion/MotionPrimitives";
import { ArticleJsonLd, FaqPageJsonLd } from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/Button";
import { ArchitecturalGridRails } from "@/components/visuals/ArchitecturalGridRails";
import { SITE_CONFIG, SITE_URL } from "@/lib/site";
import { CtaSection } from "@/sections/CtaSection";

const ARTICLE_PATH = "/insights/legacy-app-migration-nextjs-guide";
const ARTICLE_TITLE =
  "Migrating a Legacy Web App to Next.js Without Losing SEO or Uptime";
const ARTICLE_DESCRIPTION =
  "A senior engineering guide to incremental legacy web app migration to Next.js using the strangler fig pattern—covering reverse-proxy routing, SEO redirect preservation, API decoupling, and rollback safety.";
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
    section: "Architecture & Modernization",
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
  { id: "when-to-migrate", label: "When to Migrate vs. Keep" },
  { id: "big-bang-vs-strangler", label: "Big-Bang vs. Strangler Fig" },
  { id: "routing-coexistence", label: "Routing & Coexistence" },
  { id: "seo-preservation", label: "SEO Preservation Checklist" },
  { id: "database-api-decoupling", label: "Database & API Decoupling" },
  { id: "common-mistakes", label: "Common Migration Mistakes" },
  { id: "faq", label: "Technical FAQs" },
] as const;

const APPROACH_COMPARISON = [
  {
    approach: "Big-Bang Rewrite",
    bestFor:
      "Small marketing sites or broken prototypes with low organic traffic and minimal active users.",
    risk: "High — all URLs, auth flows, and infrastructure switch at once; rollback is painful.",
    speed: "Slow to first production win (months of dark development before cutover).",
  },
  {
    approach: "Strangler Fig (Incremental Next.js Migration)",
    bestFor:
      "Revenue-generating B2B web apps, SaaS portals, and high-SEO sites that cannot afford downtime.",
    risk: "Low — traffic shifts route by route behind a reverse proxy with fast per-route rollback.",
    speed: "High — first modernized routes ship to real users in weeks, validating architecture early.",
  },
  {
    approach: "Targeted In-Place Refactor",
    bestFor:
      "Stable legacy apps with low feature velocity where one bottleneck (e.g., slow SQL or caching) causes the pain.",
    risk: "Very low — existing deployment and URL surface remain untouched.",
    speed: "Immediate — fixes performance or security debt without changing frameworks.",
  },
] as const;

const SEO_CHECKLIST = [
  {
    title: "Build and test a complete 301 redirect map before cutover",
    detail:
      "Export every indexed URL from Search Console, server access logs, and your existing sitemap. Map any unavoidable slug change 1:1 with permanent 301 (or 308) redirects—never dump old pages onto the homepage.",
  },
  {
    title: "Enforce exact URL, casing, and trailing-slash parity",
    detail:
      "Match your legacy convention explicitly in next.config.ts (trailingSlash) and keep query-parameter handling consistent so search engines do not see duplicate URL variants.",
  },
  {
    title: "Verify self-referencing canonicals and metadata per route",
    detail:
      "Confirm every migrated page outputs a clean canonical URL, unique title, and meta description in the initial HTML payload rather than injecting them client-side after hydration.",
  },
  {
    title: "Inspect raw SSR / ISR HTML for revenue-critical pages",
    detail:
      "Curl or inspect View Source on staging to verify headings, body copy, internal links, and JSON-LD structured data render server-side without requiring client JavaScript execution.",
  },
  {
    title: "Diff old vs. new XML sitemaps and robots.txt rules",
    detail:
      "Compare URL counts and paths between the legacy sitemap and Next.js sitemap.ts before DNS or proxy switches, and verify staging disallow rules never leak into production.",
  },
  {
    title: "Monitor Search Console & 404 logs daily during weeks 1–4",
    detail:
      "Track server 404/5xx spikes, crawl stats, and Google Search Console indexing reports immediately after each route group goes live so missed redirects are patched within hours.",
  },
] as const;

const MIGRATION_FAQS = [
  {
    question:
      "How do authentication sessions stay active when users move between legacy routes and new Next.js routes?",
    answer:
      "Host both applications under the same apex domain (for example via Cloudflare Workers, Nginx, or Next.js rewrites) and use an HttpOnly session cookie scoped to the shared domain. The Next.js backend or BFF layer validates that existing session token against your legacy auth service or shared session store, so users never notice which app served the page.",
  },
  {
    question:
      "Should we migrate our highest-traffic SEO pages first or last?",
    answer:
      "Start with one medium-importance, self-contained route group—such as a product detail template, a documentation section, or an authenticated dashboard view—to prove routing, caching, logging, and rollback in production. Once the infrastructure is battle-tested, migrate high-value SEO landing pages with strict URL and content parity.",
  },
  {
    question:
      "Can an incremental Next.js migration run without changing our existing database?",
    answer:
      "Yes, and in most cases it should. Keep your existing database schema stable during the frontend migration and place a typed API or adapter layer between Next.js and legacy endpoints. Separating UI modernization from database refactoring cuts deployment risk dramatically.",
  },
] as const;

export default function LegacyAppMigrationGuidePage() {
  return (
    <>
      <ArticleJsonLd
        headline={ARTICLE_TITLE}
        description={ARTICLE_DESCRIPTION}
        path={ARTICLE_PATH}
        datePublished={PUBLISHED_DATE}
        section="Architecture & Modernization"
        authorName={SITE_CONFIG.legalName}
      />
      <FaqPageJsonLd items={MIGRATION_FAQS} />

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
                  Architecture &amp; Modernization
                </li>
              </ol>
            </nav>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-6 text-xs">
              <span className="rounded-[6px] bg-tonal-pill px-2.5 py-1 font-medium text-tech-teal">
                Architecture &amp; Modernization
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
                8 min read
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
              Modernizing a live PHP monolith, aging jQuery portal, or slow
              client-side React SPA does not require freezing features for six
              months or gambling with organic search traffic. Here is how to run
              an incremental Next.js migration route by route while keeping
              uptime and rankings intact.
            </p>
          </FadeInUp>
        </div>
      </header>

      {/* Main Long-Form Reading Canvas */}
      <article className="relative bg-white py-18 lg:py-24 overflow-hidden">
        <ArchitecturalGridRails />

        <div className="container-site relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Left Sticky Table of Contents & Related Service Nudge */}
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
                  Phased Modernization
                </p>
                <p className="text-sm text-[#334155] leading-[1.6] mb-4">
                  Planning a codebase audit or incremental move to Next.js and
                  Node.js?
                </p>
                <Link
                  href="/services/mvp-modernization"
                  className="group inline-flex items-center gap-1.5 text-sm font-medium text-tech-teal hover:text-tech-teal-hover transition-colors duration-200"
                >
                  <span>Modernization services</span>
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
              <section id="when-to-migrate" className="scroll-mt-28 space-y-5">
                <h2 className="text-2xl sm:text-[28px] font-semibold leading-[1.2] tracking-[-0.025em] text-deep-navy">
                  1. When to Migrate vs. When to Keep the Legacy App
                </h2>
                <p className="text-base font-medium text-deep-navy leading-[1.72]">
                  Migrate when your current stack actively blocks revenue,
                  security patches, or release speed—not simply because the
                  framework feels old. If a legacy application changes twice a
                  year and runs reliably, targeted database indexing or CDN
                  caching will usually beat a migration on ROI.
                </p>
                <p className="text-base text-[#334155] leading-[1.76]">
                  In practice, a{" "}
                  <strong className="font-semibold text-deep-navy">
                    legacy web app migration to Next.js
                  </strong>{" "}
                  makes clear commercial sense when two or more of these
                  operational triggers show up at once:
                </p>
                <ul className="space-y-3 pt-1">
                  <li className="flex items-start gap-3.5 text-base text-[#334155] leading-[1.72]">
                    <span
                      className="mt-2.5 h-1.5 w-1.5 rounded-full bg-tech-teal shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="font-semibold text-deep-navy">
                        Core Web Vitals and crawl friction:
                      </strong>{" "}
                      A heavy client-side React SPA or uncached server monolith
                      delivers slow Largest Contentful Paint (LCP), poor mobile
                      responsiveness, or inconsistent search indexing on key
                      commercial pages.
                    </span>
                  </li>
                  <li className="flex items-start gap-3.5 text-base text-[#334155] leading-[1.72]">
                    <span
                      className="mt-2.5 h-1.5 w-1.5 rounded-full bg-tech-teal shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="font-semibold text-deep-navy">
                        Release drag and brittle deployments:
                      </strong>{" "}
                      Simple UI edits take days because template logic, inline
                      scripts, and business rules are tightly tangled with no
                      type safety or automated test boundary.
                    </span>
                  </li>
                  <li className="flex items-start gap-3.5 text-base text-[#334155] leading-[1.72]">
                    <span
                      className="mt-2.5 h-1.5 w-1.5 rounded-full bg-tech-teal shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="font-semibold text-deep-navy">
                        Security debt and hiring friction:
                      </strong>{" "}
                      Core packages have reached end-of-life, or European
                      engineers turn down roles because maintaining an obsolete
                      stack slows their career growth.
                    </span>
                  </li>
                </ul>
                <p className="text-base text-[#334155] leading-[1.76]">
                  If you are unsure which side of the line your repository sits
                  on, start with a bounded 1–2 week codebase audit under our{" "}
                  <Link
                    href="/services/mvp-modernization"
                    className="font-medium text-tech-teal underline decoration-tech-teal/35 underline-offset-4 transition-colors hover:text-tech-teal-hover hover:decoration-tech-teal"
                  >
                    MVP and legacy modernization
                  </Link>{" "}
                  workflow before funding a multi-month rebuild.
                </p>
              </section>

              {/* Section 2 */}
              <section
                id="big-bang-vs-strangler"
                className="scroll-mt-28 space-y-6 pt-10 border-t border-border-subtle/80"
              >
                <h2 className="text-2xl sm:text-[28px] font-semibold leading-[1.2] tracking-[-0.025em] text-deep-navy">
                  2. Big-Bang Rewrite vs. Strangler Fig (Incremental) Migration
                </h2>
                <p className="text-base font-medium text-deep-navy leading-[1.72]">
                  For any live B2B application with organic traffic or daily
                  active users, the strangler fig pattern web app strategy
                  almost always outperforms a big-bang rewrite. You replace the
                  legacy surface one route group at a time rather than gambling
                  everything on a single launch night.
                </p>
                <p className="text-base text-[#334155] leading-[1.76]">
                  Big-bang rewrites fail in predictable ways: while engineering
                  spends four months rebuilding legacy edge cases in secret, the
                  business keeps shipping hotfixes to the old app, pushing the
                  finish line further away. An{" "}
                  <strong className="font-semibold text-deep-navy">
                    incremental Next.js migration
                  </strong>{" "}
                  forces real production integration in month one—exposing auth,
                  cookie, and caching quirks while the blast radius is tiny.
                </p>

                {/* Crisp Comparison Table */}
                <div className="rounded-panel border border-border-subtle/85 bg-white shadow-card-subtle overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[580px] border-collapse text-left">
                      <thead>
                        <tr className="bg-light-surface border-b border-border-subtle">
                          <th
                            scope="col"
                            className="px-5 py-4 text-[11px] font-semibold uppercase tracking-[0.1em] text-deep-navy"
                          >
                            Approach
                          </th>
                          <th
                            scope="col"
                            className="px-5 py-4 text-[11px] font-semibold uppercase tracking-[0.1em] text-deep-navy"
                          >
                            Best For
                          </th>
                          <th
                            scope="col"
                            className="px-5 py-4 text-[11px] font-semibold uppercase tracking-[0.1em] text-deep-navy"
                          >
                            SEO &amp; Uptime Risk
                          </th>
                          <th
                            scope="col"
                            className="px-5 py-4 text-[11px] font-semibold uppercase tracking-[0.1em] text-deep-navy"
                          >
                            Release Speed
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border-subtle/80 text-sm">
                        {APPROACH_COMPARISON.map((row) => (
                          <tr key={row.approach} className="align-top">
                            <th
                              scope="row"
                              className="px-5 py-5 font-semibold text-deep-navy whitespace-normal w-[22%]"
                            >
                              {row.approach}
                            </th>
                            <td className="px-5 py-5 text-[#334155] leading-[1.6] w-[28%]">
                              {row.bestFor}
                            </td>
                            <td className="px-5 py-5 text-[#334155] leading-[1.6] w-[26%]">
                              {row.risk}
                            </td>
                            <td className="px-5 py-5 text-[#334155] leading-[1.6] w-[24%]">
                              {row.speed}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </section>

              {/* Section 3 */}
              <section
                id="routing-coexistence"
                className="scroll-mt-28 space-y-5 pt-10 border-t border-border-subtle/80"
              >
                <h2 className="text-2xl sm:text-[28px] font-semibold leading-[1.2] tracking-[-0.025em] text-deep-navy">
                  3. Routing &amp; Coexistence Architecture
                </h2>
                <p className="text-base font-medium text-deep-navy leading-[1.72]">
                  Run your legacy application and the new Next.js App Router
                  side by side behind one domain using a reverse proxy or
                  Next.js fallback rewrites. Users see a single product while
                  traffic shifts cleanly from old routes to new ones.
                </p>
                <p className="text-base text-[#334155] leading-[1.76]">
                  There are two battle-tested ways to wire coexistence in
                  production:
                </p>

                <div className="space-y-5 pt-1">
                  <div className="rounded-surface border border-border-subtle/85 bg-light-surface/70 p-6 sm:p-7">
                    <h3 className="text-base font-semibold text-deep-navy mb-2">
                      Option A — Edge Reverse Proxy (Cloudflare, Nginx, or ALB)
                    </h3>
                    <p className="text-sm sm:text-[15px] text-[#334155] leading-[1.7]">
                      Keep the legacy origin as the default upstream and forward
                      explicit path prefixes (for example{" "}
                      <code className="rounded bg-white px-1.5 py-0.5 text-[13px] text-deep-navy border border-border-subtle/70">
                        /pricing
                      </code>
                      ,{" "}
                      <code className="rounded bg-white px-1.5 py-0.5 text-[13px] text-deep-navy border border-border-subtle/70">
                        /portal/*
                      </code>
                      , and{" "}
                      <code className="rounded bg-white px-1.5 py-0.5 text-[13px] text-deep-navy border border-border-subtle/70">
                        /_next/*
                      </code>
                      ) to the Next.js deployment. Rolling back a buggy route
                      takes seconds: remove the path rule and traffic returns to
                      the legacy server immediately.
                    </p>
                  </div>

                  <div className="rounded-surface border border-border-subtle/85 bg-light-surface/70 p-6 sm:p-7">
                    <h3 className="text-base font-semibold text-deep-navy mb-2">
                      Option B — Next.js as the Front Door With Fallback Rewrites
                    </h3>
                    <p className="text-sm sm:text-[15px] text-[#334155] leading-[1.7]">
                      Point primary DNS at Next.js and configure{" "}
                      <code className="rounded bg-white px-1.5 py-0.5 text-[13px] text-deep-navy border border-border-subtle/70">
                        fallback
                      </code>{" "}
                      rewrites in{" "}
                      <code className="rounded bg-white px-1.5 py-0.5 text-[13px] text-deep-navy border border-border-subtle/70">
                        next.config.ts
                      </code>{" "}
                      to proxy any unmigrated path to the legacy origin. Whenever
                      you ship a new App Router page, Next.js serves it
                      automatically without touching infrastructure rules.
                    </p>
                  </div>
                </div>

                <p className="text-base text-[#334155] leading-[1.76]">
                  <strong className="font-semibold text-deep-navy">
                    Shared authentication and cookies:
                  </strong>{" "}
                  Keep both origins behind the same root domain so{" "}
                  <code className="rounded bg-tonal-pill px-1.5 py-0.5 text-[13px] text-deep-navy">
                    HttpOnly
                  </code>{" "}
                  session cookies travel seamlessly across legacy and Next.js
                  pages. Avoid splitting the new app onto a temporary subdomain
                  like{" "}
                  <code className="rounded bg-tonal-pill px-1.5 py-0.5 text-[13px] text-deep-navy">
                    new.yourdomain.com
                  </code>{" "}
                  for public pages—subdomains dilute existing SEO authority and
                  complicate cross-origin auth cookies.
                </p>
              </section>

              {/* Section 4 */}
              <section
                id="seo-preservation"
                className="scroll-mt-28 space-y-6 pt-10 border-t border-border-subtle/80"
              >
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.12em] text-tech-teal mb-2.5">
                    Zero-Drop Organic Traffic Protocol
                  </p>
                  <h2 className="text-2xl sm:text-[28px] font-semibold leading-[1.2] tracking-[-0.025em] text-deep-navy mb-4">
                    4. SEO Preservation Checklist
                  </h2>
                  <p className="text-base font-medium text-deep-navy leading-[1.72]">
                    Organic rankings rarely drop because of Next.js itself—they
                    drop because of silent URL changes, broken redirects, or
                    missing server-rendered HTML. Run these six verification
                    checks before switching any public route.
                  </p>
                </div>

                <div className="rounded-panel border border-border-subtle/85 bg-white shadow-card-subtle overflow-hidden">
                  <ul className="divide-y divide-border-subtle/80">
                    {SEO_CHECKLIST.map((item) => (
                      <li
                        key={item.title}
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
                            {item.title}
                          </p>
                          <p className="text-sm text-[#334155] leading-[1.64]">
                            {item.detail}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* Section 5 */}
              <section
                id="database-api-decoupling"
                className="scroll-mt-28 space-y-5 pt-10 border-t border-border-subtle/80"
              >
                <h2 className="text-2xl sm:text-[28px] font-semibold leading-[1.2] tracking-[-0.025em] text-deep-navy">
                  5. Database &amp; API Decoupling
                </h2>
                <p className="text-base font-medium text-deep-navy leading-[1.72]">
                  Never rewrite your UI framework and refactor your production
                  database schema in the same release. Isolate legacy endpoints
                  behind a typed Backend-for-Frontend (BFF) or adapter layer so
                  both worlds evolve independently.
                </p>
                <p className="text-base text-[#334155] leading-[1.76]">
                  Legacy backends often return inconsistent field names, mixed
                  XML/JSON structures, or session-bound responses that make
                  frontend components messy if consumed directly. Placing a thin
                  TypeScript service layer between Next.js Server Components and
                  your legacy API lets you validate payloads at the boundary,
                  normalize error codes, and swap out legacy tables later
                  without rewriting a single React component.
                </p>
                <p className="text-base text-[#334155] leading-[1.76]">
                  This is the same architectural boundary we enforce when
                  building{" "}
                  <Link
                    href="/services/web-applications"
                    className="font-medium text-tech-teal underline decoration-tech-teal/35 underline-offset-4 transition-colors hover:text-tech-teal-hover hover:decoration-tech-teal"
                  >
                    custom Next.js and Node.js B2B web applications
                  </Link>
                  : explicit TypeScript contracts at the API layer, predictable
                  caching boundaries, and clean separation between presentation
                  and data storage.
                </p>
              </section>

              {/* Section 6 */}
              <section
                id="common-mistakes"
                className="scroll-mt-28 space-y-5 pt-10 border-t border-border-subtle/80"
              >
                <h2 className="text-2xl sm:text-[28px] font-semibold leading-[1.2] tracking-[-0.025em] text-deep-navy">
                  6. Common Migration Mistakes That Break Traffic or Uptime
                </h2>
                <p className="text-base font-medium text-deep-navy leading-[1.72]">
                  Most failed migrations trace back to changing too many
                  variables at once and skipping pre-cutover verification.
                  Control the blast radius by separating technical platform
                  moves from major content overhauls.
                </p>

                <ul className="space-y-4 pt-1">
                  <li className="flex items-start gap-3.5 text-base text-[#334155] leading-[1.72]">
                    <span
                      className="mt-2.5 h-1.5 w-1.5 rounded-full bg-tech-teal shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="font-semibold text-deep-navy">
                        Changing URLs, copy, and visual layout simultaneously:
                      </strong>{" "}
                      When organic traffic dips after a triple change, nobody
                      can tell whether a redirect broke, a heading lost keyword
                      intent, or Googlebot hit a rendering bug. Keep URLs and
                      core copy stable during the technical switch; iterate on
                      copy once metrics stabilize.
                    </span>
                  </li>
                  <li className="flex items-start gap-3.5 text-base text-[#334155] leading-[1.72]">
                    <span
                      className="mt-2.5 h-1.5 w-1.5 rounded-full bg-tech-teal shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="font-semibold text-deep-navy">
                        Skipping automated staging crawl and redirect checks:
                      </strong>{" "}
                      Run a link crawler across your staging build before
                      release to catch broken internal links, redirect chains
                      (301 → 301 → 200), accidental{" "}
                      <code className="rounded bg-tonal-pill px-1.5 py-0.5 text-[13px] text-deep-navy">
                        noindex
                      </code>{" "}
                      headers, and slow API endpoints under realistic load.
                    </span>
                  </li>
                  <li className="flex items-start gap-3.5 text-base text-[#334155] leading-[1.72]">
                    <span
                      className="mt-2.5 h-1.5 w-1.5 rounded-full bg-tech-teal shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="font-semibold text-deep-navy">
                        Cutting over without a tested rollback switch:
                      </strong>{" "}
                      Treat rollback as a tested deliverable, not a theory.
                      Verify you can revert proxy rules cleanly within five
                      minutes without losing newly written database records. If
                      you are bringing in external capacity to execute the
                      migration alongside an agency team, align on Git access
                      and QA gates upfront using our{" "}
                      <Link
                        href="/insights/white-label-dev-partner-eu-checklist"
                        className="font-medium text-tech-teal underline decoration-tech-teal/35 underline-offset-4 transition-colors hover:text-tech-teal-hover hover:decoration-tech-teal"
                      >
                        EU white-label partner handoff checklist
                      </Link>
                      .
                    </span>
                  </li>
                </ul>
              </section>

              {/* Section 7 — Technical FAQs */}
              <section
                id="faq"
                className="scroll-mt-28 space-y-6 pt-10 border-t border-border-subtle/80"
              >
                <h2 className="text-2xl sm:text-[28px] font-semibold leading-[1.2] tracking-[-0.025em] text-deep-navy">
                  7. Frequently Asked Technical Questions
                </h2>

                <div className="rounded-panel border border-border-subtle/85 bg-white divide-y divide-border-subtle/80">
                  {MIGRATION_FAQS.map((faq, idx) => (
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

              {/* Closing Understated CTA Box */}
              <section className="pt-10 border-t border-border-subtle/80">
                <div className="rounded-panel border border-border-subtle/85 bg-light-surface p-7 sm:p-9">
                  <p className="text-xs font-medium uppercase tracking-[0.12em] text-tech-teal mb-2.5">
                    Low-Risk Modernization Audit
                  </p>
                  <h2 className="text-xl sm:text-2xl font-semibold leading-[1.25] tracking-[-0.02em] text-deep-navy mb-3">
                    Planning an Incremental Move to Next.js?
                  </h2>
                  <p className="prose-measure text-sm sm:text-base text-[#334155] leading-[1.7] mb-7">
                    Maven Tech Computers Kft. helps European product teams and
                    agencies audit legacy repositories, design strangler-fig
                    routing plans, and ship phased Next.js &amp; Node.js
                    migrations without downtime.
                  </p>
                  <div className="flex flex-wrap items-center gap-4">
                    <Button
                      href="/services/mvp-modernization"
                      variant="primary"
                      size="md"
                      className="group transition-colors duration-300"
                    >
                      <span>Explore Modernization Services</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                    </Button>
                    <Button
                      href="/contact?type=pilot"
                      variant="secondary"
                      size="md"
                      className="bg-white"
                    >
                      Scope a Codebase Audit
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
        eyebrow="MVP & Legacy Modernization"
        heading="Ready to modernize without risking SEO or uptime?"
        supportingCopy="Share your current stack, hosting setup, and top bottlenecks. We respond within 1–2 business days with practical phased migration options."
        primaryCta={{
          label: "Discuss Your Migration",
          href: "/contact?type=pilot",
        }}
        secondaryCta={{
          label: "Explore Modernization Services",
          href: "/services/mvp-modernization",
        }}
      />
    </>
  );
}
