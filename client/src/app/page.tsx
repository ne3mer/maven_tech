import { ArrowRight, Check, Layers, ShieldCheck } from "lucide-react";

const COLOR_SWATCHES = [
  {
    name: "Deep Navy",
    token: "deep-navy",
    hex: "#0B1F33",
    role: "Primary brand, headings, footer, dark sections",
    swatchClass: "bg-deep-navy",
    bordered: false,
  },
  {
    name: "Tech Teal",
    token: "tech-teal",
    hex: "#006D77",
    role: "Primary CTA, links, focus rings, interactive elements",
    swatchClass: "bg-tech-teal",
    bordered: false,
  },
  {
    name: "Bright Teal",
    token: "bright-teal",
    hex: "#00B3A4",
    role: "Limited accents & restrained graphic details only",
    swatchClass: "bg-bright-teal",
    bordered: false,
  },
  {
    name: "Light Surface",
    token: "light-surface",
    hex: "#F4F7F9",
    role: "Alternating light section backgrounds",
    swatchClass: "bg-light-surface",
    bordered: true,
  },
  {
    name: "White",
    token: "white",
    hex: "#FFFFFF",
    role: "Cards, forms, elevated content surfaces",
    swatchClass: "bg-white",
    bordered: true,
  },
  {
    name: "Slate",
    token: "slate",
    hex: "#64748B",
    role: "Secondary body text, muted labels, helper copy",
    swatchClass: "bg-slate",
    bordered: false,
  },
] as const;

const SYSTEM_SPECS = [
  { label: "Max Container Width", value: "1240px" },
  { label: "Desktop Grid", value: "12 columns" },
  { label: "Spacing Base Unit", value: "8px" },
  { label: "Radius Range", value: "8px – 14px" },
  { label: "Prose Line Measure", value: "65ch max" },
] as const;

export default function DesignSystemPreviewPage() {
  return (
    <div className="flex-1 bg-white text-deep-navy">
      {/* Top Foundation Banner */}
      <header className="border-b border-border-subtle bg-white">
        <div className="container-site py-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span
              className="h-2.5 w-2.5 rounded-[2px] bg-bright-teal shrink-0"
              aria-hidden="true"
            />
            <span className="text-sm font-semibold tracking-tight text-deep-navy">
              Maven Tech Computers Kft
            </span>
            <span className="text-border-strong" aria-hidden="true">
              /
            </span>
            <span className="text-sm font-normal text-slate">
              Design System Preview (Temporary)
            </span>
          </div>
          <span className="inline-flex items-center rounded-control border border-border-subtle bg-light-surface px-3 py-1 text-xs font-medium text-deep-navy">
            Step 1 · Structured Intelligence
          </span>
        </div>
      </header>

      <main>
        {/* Intro & Specification Strip */}
        <section className="py-16 lg:py-20 border-b border-border-subtle">
          <div className="container-site">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-7">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-tech-teal mb-4">
                  Visual Foundation
                </p>
                <h1 className="text-4xl sm:text-[44px] font-bold leading-[1.12] tracking-[-0.03em] text-deep-navy mb-6">
                  Structured Intelligence for Corporate Engineering
                </h1>
                <p className="prose-measure text-lg text-slate leading-[1.6]">
                  This preview validates the Maven Tech typography scale, color
                  tokens, hairline surfaces, interactive button states, and form
                  controls before building navigation and full pages.
                </p>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-surface border border-border-subtle bg-light-surface p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-slate mb-4">
                    Layout &amp; Token Discipline
                  </p>
                  <dl className="divide-y divide-border-subtle">
                    {SYSTEM_SPECS.map((spec) => (
                      <div
                        key={spec.label}
                        className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-4 text-sm"
                      >
                        <dt className="text-slate">{spec.label}</dt>
                        <dd className="font-medium tabular-nums text-deep-navy">
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 1. Color Palette */}
        <section className="py-16 lg:py-20 bg-light-surface border-b border-border-subtle">
          <div className="container-site">
            <div className="mb-10">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-tech-teal mb-2">
                01 · Color Tokens
              </p>
              <h2 className="text-3xl font-semibold leading-[1.2] tracking-[-0.025em] text-deep-navy mb-3">
                Core Palette
              </h2>
              <p className="prose-measure text-base text-slate">
                Restrained navy and slate neutrals paired with Tech Teal for
                primary actions and Bright Teal strictly for focused accents.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {COLOR_SWATCHES.map((swatch) => (
                <div
                  key={swatch.token}
                  className="rounded-surface border border-border-subtle bg-white p-4"
                >
                  <div
                    className={`h-24 w-full rounded-control mb-4 ${swatch.swatchClass} ${
                      swatch.bordered ? "border border-border-subtle" : ""
                    }`}
                  />
                  <div className="flex items-baseline justify-between gap-2 mb-1">
                    <h3 className="text-base font-semibold text-deep-navy">
                      {swatch.name}
                    </h3>
                    <span className="text-sm font-medium tabular-nums text-slate">
                      {swatch.hex}
                    </span>
                  </div>
                  <p className="text-xs font-medium text-tech-teal mb-2">
                    --color-{swatch.token}
                  </p>
                  <p className="text-sm text-slate leading-[1.5]">
                    {swatch.role}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 2. Typography Scale */}
        <section className="py-16 lg:py-20 bg-white border-b border-border-subtle">
          <div className="container-site">
            <div className="mb-10">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-tech-teal mb-2">
                02 · Typography
              </p>
              <h2 className="text-3xl font-semibold leading-[1.2] tracking-[-0.025em] text-deep-navy mb-3">
                Inter Type Scale &amp; Weight Discipline
              </h2>
              <p className="prose-measure text-base text-slate">
                Inter is loaded exclusively in weights 400, 500, 600, and 700.
                Headings use SemiBold/Bold, body uses Regular constrained to
                65ch, and numbers use Medium with tabular numerals.
              </p>
            </div>

            <div className="rounded-panel border border-border-subtle divide-y divide-border-subtle">
              <div className="p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-4 items-baseline">
                <div className="lg:col-span-3 text-xs font-medium tabular-nums text-slate">
                  H1 · 48px / 700 Bold
                </div>
                <div className="lg:col-span-9">
                  <p className="text-4xl sm:text-5xl font-bold leading-[1.1] tracking-[-0.03em] text-deep-navy">
                    Reliable Software Delivery
                  </p>
                </div>
              </div>

              <div className="p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-4 items-baseline">
                <div className="lg:col-span-3 text-xs font-medium tabular-nums text-slate">
                  H2 · 32px / 600 SemiBold
                </div>
                <div className="lg:col-span-9">
                  <p className="text-3xl font-semibold leading-[1.2] tracking-[-0.025em] text-deep-navy">
                    Built for Digital Agencies and SMEs
                  </p>
                </div>
              </div>

              <div className="p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-4 items-baseline">
                <div className="lg:col-span-3 text-xs font-medium tabular-nums text-slate">
                  H3 · 22px / 600 SemiBold
                </div>
                <div className="lg:col-span-9">
                  <p className="text-[22px] font-semibold leading-[1.3] tracking-[-0.015em] text-deep-navy">
                    Dedicated Engineering Teams &amp; Architecture
                  </p>
                </div>
              </div>

              <div className="p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-4 items-baseline">
                <div className="lg:col-span-3 text-xs font-medium tabular-nums text-slate">
                  Body · 16px / 400 Regular · max 65ch
                </div>
                <div className="lg:col-span-9">
                  <p className="prose-measure text-base font-normal text-deep-navy leading-[1.65]">
                    Clear technical communication, maintainable TypeScript
                    architecture, and predictable sprint cadence form the
                    foundation of long-term B2B engineering partnerships across
                    Europe.
                  </p>
                </div>
              </div>

              <div className="p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-4 items-baseline">
                <div className="lg:col-span-3 text-xs font-medium tabular-nums text-slate">
                  Numbers · 28px / 500 Medium · Tabular
                </div>
                <div className="lg:col-span-9 flex flex-wrap gap-8">
                  <div>
                    <p className="text-[28px] font-medium tabular-nums leading-none text-deep-navy">
                      1240px
                    </p>
                    <p className="text-xs text-slate mt-2">Max container</p>
                  </div>
                  <div>
                    <p className="text-[28px] font-medium tabular-nums leading-none text-deep-navy">
                      08 / 12 / 14
                    </p>
                    <p className="text-xs text-slate mt-2">Radius scale (px)</p>
                  </div>
                  <div>
                    <p className="text-[28px] font-medium tabular-nums leading-none text-deep-navy">
                      CET (UTC+1)
                    </p>
                    <p className="text-xs text-slate mt-2">
                      Hungary headquarters
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Buttons & Dark Navy Surface Contrast */}
        <section className="py-16 lg:py-20 bg-light-surface border-b border-border-subtle">
          <div className="container-site">
            <div className="mb-10">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-tech-teal mb-2">
                03 · Interactive Controls &amp; Surfaces
              </p>
              <h2 className="text-3xl font-semibold leading-[1.2] tracking-[-0.025em] text-deep-navy mb-3">
                Button States &amp; Hairline Surfaces
              </h2>
              <p className="prose-measure text-base text-slate">
                Restrained 8px button radius, subtle 1px hairline borders
                instead of heavy drop shadows, and crisp keyboard focus rings.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Light Surface Controls */}
              <div className="lg:col-span-7 rounded-panel border border-border-subtle bg-white p-6 lg:p-8 flex flex-col justify-between gap-8">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-slate mb-6">
                    On Light Surface (#FFFFFF)
                  </p>
                  <div className="flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      className="inline-flex items-center justify-center gap-2 rounded-control bg-tech-teal px-5 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-tech-teal-hover cursor-pointer"
                    >
                      Primary Action
                      <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                    </button>

                    <button
                      type="button"
                      className="inline-flex items-center justify-center gap-2 rounded-control border border-border-strong bg-white px-5 py-3 text-sm font-medium text-deep-navy transition-colors duration-150 hover:bg-light-surface hover:border-deep-navy/40 cursor-pointer"
                    >
                      Secondary Action
                    </button>

                    <button
                      type="button"
                      disabled
                      className="inline-flex items-center justify-center rounded-control border border-border-subtle bg-light-surface px-5 py-3 text-sm font-medium text-slate/60 cursor-not-allowed"
                    >
                      Disabled State
                    </button>
                  </div>
                </div>

                <div className="pt-6 border-t border-border-subtle flex flex-wrap items-center justify-between gap-4">
                  <a
                    href="#form-preview"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-tech-teal hover:text-tech-teal-hover transition-colors"
                  >
                    Inspect form inputs below
                    <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                  </a>
                  <span className="text-xs text-slate">
                    Press Tab to verify 2px Tech Teal focus-visible rings
                  </span>
                </div>
              </div>

              {/* Deep Navy Dark Section Preview */}
              <div className="lg:col-span-5 rounded-panel border border-deep-navy bg-deep-navy p-6 lg:p-8 text-white flex flex-col justify-between gap-8">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-bright-teal mb-4">
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-bright-teal"
                      aria-hidden="true"
                    />
                    Dark Section Surface (#0B1F33)
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">
                    High-Contrast Structural Band
                  </h3>
                  <p className="text-sm text-on-dark-muted leading-[1.6]">
                    Reserved for architectural anchors, high-priority CTAs, and
                    the corporate footer. Bright Teal is applied sparingly for
                    small indicators and icons.
                  </p>
                </div>

                <div className="pt-6 border-t border-border-dark flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    className="inline-flex items-center justify-center gap-2 rounded-control bg-tech-teal px-4 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-tech-teal-hover cursor-pointer"
                  >
                    Start Discussion
                    <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                  </button>
                  <button
                    type="button"
                    className="inline-flex items-center justify-center rounded-control border border-white/25 bg-transparent px-4 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-white/10 cursor-pointer"
                  >
                    Secondary Dark
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Subtle Bordered Surfaces & Form Input Styling */}
        <section id="form-preview" className="py-16 lg:py-20 bg-white">
          <div className="container-site">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* Subtle Bordered Surface Principles */}
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-tech-teal mb-2">
                    04 · Surfaces &amp; Forms
                  </p>
                  <h2 className="text-3xl font-semibold leading-[1.2] tracking-[-0.025em] text-deep-navy mb-3">
                    Surface &amp; Input Styling
                  </h2>
                  <p className="prose-measure text-base text-slate">
                    Forms and content containers use crisp 1px borders, clear
                    labels, and generous padding without drop-shadow clutter.
                  </p>
                </div>

                <div className="rounded-surface border border-border-subtle bg-light-surface p-6 space-y-4">
                  <div className="flex items-start gap-3">
                    <Layers
                      className="h-5 w-5 text-tech-teal shrink-0 mt-0.5"
                      strokeWidth={1.75}
                    />
                    <div>
                      <h3 className="text-sm font-semibold text-deep-navy">
                        Hairline Structural Separation
                      </h3>
                      <p className="text-sm text-slate mt-1">
                        1px borders (#DCE4EC) paired with White and Light
                        Surface contrast establish hierarchy cleanly.
                      </p>
                    </div>
                  </div>
                  <div className="border-t border-border-subtle pt-4 flex items-start gap-3">
                    <ShieldCheck
                      className="h-5 w-5 text-tech-teal shrink-0 mt-0.5"
                      strokeWidth={1.75}
                    />
                    <div>
                      <h3 className="text-sm font-semibold text-deep-navy">
                        Accessible Controls
                      </h3>
                      <p className="text-sm text-slate mt-1">
                        Minimum 44px input height, explicit labels, and visible
                        focus indicators meet WCAG 2.1 AA standards.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Form Preview */}
              <div className="lg:col-span-7">
                <form
                  action="#"
                  className="rounded-panel border border-border-subtle bg-white p-6 sm:p-8 space-y-6"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="preview-name"
                        className="block text-sm font-medium text-deep-navy mb-2"
                      >
                        Full Name
                      </label>
                      <input
                        id="preview-name"
                        name="name"
                        type="text"
                        placeholder="Alex Kovács"
                        className="w-full min-h-11 rounded-control border border-border-strong bg-white px-3.5 py-2.5 text-sm text-deep-navy placeholder:text-slate/70 transition-colors duration-150 hover:border-deep-navy/40 focus:border-tech-teal focus:outline-none focus:ring-2 focus:ring-tech-teal/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="preview-email"
                        className="block text-sm font-medium text-deep-navy mb-2"
                      >
                        Work Email
                      </label>
                      <input
                        id="preview-email"
                        name="email"
                        type="email"
                        placeholder="name@agency.eu"
                        className="w-full min-h-11 rounded-control border border-border-strong bg-white px-3.5 py-2.5 text-sm text-deep-navy placeholder:text-slate/70 transition-colors duration-150 hover:border-deep-navy/40 focus:border-tech-teal focus:outline-none focus:ring-2 focus:ring-tech-teal/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="preview-engagement"
                      className="block text-sm font-medium text-deep-navy mb-2"
                    >
                      Engagement Type
                    </label>
                    <select
                      id="preview-engagement"
                      name="engagement"
                      defaultValue="agency-partner"
                      className="w-full min-h-11 rounded-control border border-border-strong bg-white px-3.5 py-2.5 text-sm text-deep-navy transition-colors duration-150 hover:border-deep-navy/40 focus:border-tech-teal focus:outline-none focus:ring-2 focus:ring-tech-teal/20"
                    >
                      <option value="agency-partner">
                        White-label Agency Engineering Partner
                      </option>
                      <option value="custom-software">
                        Custom B2B Web Application
                      </option>
                      <option value="dedicated-team">
                        Dedicated Engineering Capacity
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="preview-brief"
                      className="block text-sm font-medium text-deep-navy mb-2"
                    >
                      Project Context
                    </label>
                    <textarea
                      id="preview-brief"
                      name="brief"
                      rows={4}
                      placeholder="Outline your technical scope, target timeline, and integration requirements..."
                      className="w-full rounded-control border border-border-strong bg-white px-3.5 py-2.5 text-sm text-deep-navy placeholder:text-slate/70 transition-colors duration-150 hover:border-deep-navy/40 focus:border-tech-teal focus:outline-none focus:ring-2 focus:ring-tech-teal/20 resize-y"
                    />
                    <p className="mt-2 text-xs text-slate">
                      Preview control only — form submission is wired in a later
                      step.
                    </p>
                  </div>

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-2 text-xs font-medium text-slate">
                      <Check
                        className="h-4 w-4 text-bright-teal"
                        strokeWidth={2}
                      />
                      Standard 8px input radius &amp; WCAG AA contrast
                    </span>
                    <button
                      type="button"
                      className="inline-flex items-center justify-center gap-2 rounded-control bg-tech-teal px-5 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-tech-teal-hover cursor-pointer"
                    >
                      Preview Submit
                      <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
