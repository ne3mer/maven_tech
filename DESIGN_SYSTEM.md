# Maven Tech — Design System (`DESIGN_SYSTEM.md`)

> **Mandatory Reference:** Every component, section, and page built for **Maven Tech Computers Kft** must strictly adhere to this specification. Deviations require explicit approval.

---

## 1. Design Concept: "Structured Intelligence"

Maven Tech is a Hungary-based B2B software development partner for digital agencies and SMEs. The visual language communicates **engineering rigor, commercial clarity, and long-term reliability**—never hype.

- **Commercial clarity** inspired by Stripe: clear information hierarchy, calm whitespace, unmistakable calls to action.
- **Typographic & spatial discipline** inspired by Linear: crisp alignment, intentional scale steps, disciplined 8px spacing rhythm.
- **Geometric simplicity** inspired by Vercel: clean structural grids, hairline borders, sharp monochrome/navy surfaces with restrained accent color.
- **Original identity:** Never copy brand elements, illustrations, or signature aesthetics from those references. Every page must feel unmistakably like Maven Tech.

---

## 2. Color Palette & Semantic Tokens

All colors are configured as CSS custom properties and Tailwind v4 theme tokens in `client/src/app/globals.css`. Do not introduce ad-hoc hex values outside this palette.

| Token Name | Hex | Tailwind Utility Examples | Approved Usage |
| :--- | :--- | :--- | :--- |
| **Deep Navy** | `#0B1F33` | `bg-deep-navy`, `text-deep-navy`, `border-deep-navy` | Primary brand color, headings, primary text, dark sections, footer |
| **Tech Teal** | `#006D77` | `bg-tech-teal`, `text-tech-teal`, `border-tech-teal` | Primary CTA buttons, inline links, active interactive controls, focus rings |
| **Bright Teal** | `#00B3A4` | `bg-bright-teal`, `text-bright-teal`, `border-bright-teal` | **Limited accents only**: small status indicators, subtle geometric lines, icon highlights on dark navy surfaces |
| **Light Surface** | `#F4F7F9` | `bg-light-surface` | Alternating light section backgrounds, subtle structural strips, secondary button hover |
| **White** | `#FFFFFF` | `bg-white`, `text-white` | Primary page canvas, cards, form containers, elevated content surfaces |
| **Slate** | `#64748B` | `text-slate`, `border-slate` | Secondary body copy, muted captions, form labels/helper text, subtle iconography |

### Luminous Artwork Spectrum (Focal Graphic Modules Only)
While all UI chrome (`MavenLogo`, buttons, headings, body copy, Navbar, Footer, forms, and borders) stays strictly within Maven Tech's calm core palette (`#0B1F33`, `#006D77`, `#00B3A4`, `#F4F7F9`, `#FFFFFF`, `#64748B`), our four signature generative visual centerpieces (`FluidRibbon`, Bento art studies, `ParticleGlobe`, and `RadialBurst`) may draw from a disciplined **Luminous Artwork Spectrum** for rich optical depth:
- **Electric Cyan / Aqua (`#06B6D4` / `#22D3EE`):** Luminous highlights, ribbon crests, and orbital arc accents.
- **Vivid Cobalt / Indigo (`#2563EB` / `#4F46E5`):** Deep chromatic folds, cool radial washes, and integration route nodes.
- **Warm Amber / Coral (`#F59E0B` / `#FB7185` — 5–10% accent only):** Restrained warm-vs-cool contrast on a single outer ribbon strand, corner glow, horizon core, or pulse dot—never used on UI controls, headings, or full surfaces.

### Supporting Micro-Accent Tints (Controlled Visual Depth Only)
To keep interfaces crisp and tactile without introducing loud gradients or off-brand color washes, the following restrained supporting tints are permitted **strictly for small icon badges, diagram nodes, progress connectors, and tiny status indicators**:
- **Ice Teal (`#E6F7F5` / `bg-ice-teal`):** Soft tinted badge fills paired with Tech Teal (`#006D77`) icons or pills.
- **Sky Slate (`#EFF6FF` / `bg-sky-slate`):** Soft cool tint for secondary icon badges and architectural nodes.
- **Crisp Indigo (`#3B5BDB` / `text-crisp-indigo`, soft `#EEF2FF`):** Tiny accent dots, secondary diagram icons, and technical node markers only (never primary buttons or section fills).
- **Warm Amber (`#D97706` / `text-warm-amber`, soft `#FFFBEB`):** Tiny status indicators only (e.g., staging/review state dots).

### Derived Utility Tints (For Borders & Interactive States Only)
- **Tech Teal Hover (`--color-tech-teal-hover`):** `#005860` — darkened Tech Teal for primary CTA `:hover` / `:active` states.
- **Hairline Border Light (`--color-border-subtle`):** `#DCE4EC` — default 1px structural divider on White and Light Surface backgrounds.
- **Hairline Border Strong (`--color-border-strong`):** `#CBD5E1` — hover/active border for inputs and secondary buttons.
- **Hairline Border Dark (`--color-border-dark`):** `rgba(255, 255, 255, 0.14)` — structural hairline borders inside Deep Navy (`#0B1F33`) sections.
- **Muted On Dark (`--color-on-dark-muted`):** `#CBD5E1` — readable secondary body copy on Deep Navy (`#0B1F33`) backgrounds.

### Contrast & Usage Rules
1. **Default Light Canvas:** White (`#FFFFFF`) alternating with Light Surface (`#F4F7F9`) across sections, punctuated sparingly by Deep Navy (`#0B1F33`) bands (e.g., high-emphasis engineering callouts, footer).
2. **Bright Teal Restraint:** Never use Bright Teal (`#00B3A4`) as a large background fill or for body text on light backgrounds (insufficient contrast). Reserve it for micro-accents (2px–4px rules, small indicator dots, icons on Deep Navy).
3. **Accessibility:** All body text and interactive labels must meet **WCAG 2.1 AA** contrast (at least 4.5:1 for normal text, 3:1 for large headings and UI boundaries).
   - `#0B1F33` on `#FFFFFF` / `#F4F7F9` — passes AAA.
   - `#FFFFFF` on `#006D77` — passes AA (~5.9:1).
   - `#64748B` on `#FFFFFF` — passes AA (~4.76:1) for secondary copy; use `#0B1F33` for primary body copy and labels requiring maximum legibility.

---

## 3. Typography System

- **Typeface:** `Inter` exclusively, self-hosted via `next/font/google` in `client/src/app/layout.tsx` (`weights: 400, 500, 600, 700`, CSS variable `--font-inter`).
- **No decorative or secondary display fonts.** Monospace should only be used if displaying literal code snippets or token identifiers in developer-facing blocks.

### Weight Discipline
| Role | Weight | Tailwind Class | Notes |
| :--- | :--- | :--- | :--- |
| **Headings (H1–H4)** | SemiBold (600) or Bold (700) | `font-semibold` / `font-bold` | Tight tracking (`-0.025em` to `-0.015em`), Deep Navy (`#0B1F33`) on light surfaces |
| **Body Copy** | Regular (400) | `font-normal` | Generous leading (`1.6`–`1.65`), constrained width |
| **Numbers, Metrics, Tabular Data** | Medium (500) | `font-medium tabular-nums` | Always enable `tabular-nums` for aligned columns, timelines, and numeric labels |
| **UI Labels, Buttons, Nav** | Medium (500) or SemiBold (600) | `font-medium` / `font-semibold` | Crisp legibility without heavy visual weight |

### Type Scale
| Level | Size / Line-Height | Tracking | Weight |
| :--- | :--- | :--- | :--- |
| **Display / Hero H1** | `44px–52px` (`2.75rem–3.25rem`) / `1.1` | `-0.03em` | Bold (`700`) |
| **Section H2** | `32px–36px` (`2rem–2.25rem`) / `1.18` | `-0.025em` | SemiBold (`600`) |
| **Subsection H3** | `22px–24px` (`1.375rem–1.5rem`) / `1.28` | `-0.015em` | SemiBold (`600`) |
| **Card / Group H4** | `18px` (`1.125rem`) / `1.35` | `-0.01em` | SemiBold (`600`) |
| **Lead Paragraph** | `18px` (`1.125rem`) / `1.6` | `0` | Regular (`400`) |
| **Body Default** | `16px` (`1rem`) / `1.625` | `0` | Regular (`400`) |
| **Small / Meta** | `14px` (`0.875rem`) / `1.5` | `0` | Regular (`400`) or Medium (`500`) |
| **Eyebrow / Overline** | `12px` (`0.75rem`) / `1.4` | `+0.08em` | SemiBold (`600`), uppercase |

### Readability Constraint
- Constrain all narrative paragraphs to a maximum line length of **`65ch`** (`.prose-measure` / `max-w-[65ch]`). Never let prose span the full 1240px container width.

---

## 4. Layout, Grid & Spacing

- **Container Max Width:** `1240px` (strictly within the `1200px–1280px` band), centered with responsive horizontal padding (`16px` mobile, `24px` tablet, `32px` desktop) via `.container-site`.
- **Desktop Grid:** 12-column grid (`grid-cols-12`) with `24px` (`gap-6`) or `32px` (`gap-8`) gutters. Vary section layouts deliberately (e.g., asymmetric 5/7 splits, structured specification rows, two-column editorial + architecture block) rather than repeating identical grids.
- **8px Spacing Scale:** All padding, margin, and gap values must adhere to multiples of `8px` (`8, 16, 24, 32, 40, 48, 64, 80, 96, 120` — `4px` permitted only for micro-adjustments inside compact controls and badges).
  - Standard section vertical padding: `64px` (`py-16`) on mobile, `96px` (`py-24`) on desktop.
  - Major hero / anchor band padding: up to `120px`.
  - Card internal padding: `24px` (`p-6`) or `32px` (`p-8`).

---

## 5. Shapes, Borders & Elevation

- **Border Radius Scale (Restrained `8px–14px`):**
  - `8px` (`rounded-control` / `rounded-[8px]`): Buttons, inputs, selects, small badges.
  - `12px` (`rounded-surface` / `rounded-[12px]`): Content cards, callout panels, feature surfaces.
  - `14px` (`rounded-panel` / `rounded-[14px]`): Major structural frames, form containers, embedded diagrams.
  - Never use pill-shaped (`9999px`) primary buttons or oversized `24px+` bubbly radii.
- **Hairline Borders, Architectural Grids & Soft Ambient Depth:**
  - Define surface hierarchy primarily with crisp `1px solid` hairline borders (`border-border-subtle` on light, `border-border-dark` on Deep Navy) and background contrast (`#FFFFFF` on `#F4F7F9`).
  - Use subtle architectural textures (`.bg-dot-grid`, `.bg-hairline-grid`, `.bg-dark-grid`) at low opacity to give technical sections and diagram frames structured depth.
  - Avoid heavy muddy drop shadows (`shadow-lg`, `shadow-xl`, neon glows). Soft, multi-layered ambient elevation (`.shadow-ambient` on focal architectural modules, `.shadow-card-subtle` / `.shadow-card-hover` on interactive panels) is encouraged for refined tactile depth.
  - Localized low-opacity Teal/Navy ambient glows (6–12%, e.g., `.hero-module-glow` or faint dark-band corner radial accents) may frame focal modules only—never wash over an entire page.

---

## 6. Component & Interaction Patterns

### Buttons
- **Primary Button:** Background Tech Teal (`#006D77`), White text, `8px` radius, `font-medium`, hover `#005860`. Reserved for the single primary action per viewport/section.
- **Secondary Button:** Background White (`#FFFFFF`), Deep Navy (`#0B1F33`) text, `1px` border (`#CBD5E1`), `8px` radius, hover Light Surface (`#F4F7F9`) with Deep Navy border tint.
- **Subtle / Text Link Action:** Tech Teal (`#006D77`) text, `font-medium`, optional trailing 16px Lucide arrow with subtle 2px horizontal nudge on hover.
- **On Dark Navy (`#0B1F33`) Surfaces:** Primary button uses Tech Teal (`#006D77`) with White text (or Bright Teal border highlight); Secondary button uses transparent fill with `border-white/25` and White text.

### Form Controls
- White background (`#FFFFFF`), `1px` border (`#CBD5E1`), `8px` radius, `44px` minimum touch/click height, Deep Navy text, Slate placeholder.
- **Focus State:** Crisp `2px` Tech Teal (`#006D77`) focus ring with `2px` offset (`focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tech-teal`) across all interactive elements for keyboard accessibility.

### Iconography
- Use `lucide-react` minimally and purposefully (navigation cues, form states, structured capability markers).
- Keep stroke weight consistent (`strokeWidth={1.75}`), default size `16px–20px`. Never use oversized decorative icon blobs or colorful gradient icon badges.

### Motion
- Subtle, functional transitions only (`150ms–200ms ease-out` for hover, focus, border, and color states).
- Respect `@media (prefers-reduced-motion: reduce)`.

---

## 7. STRICT ANTI-PATTERNS (Never Do These)

Every build and review must explicitly verify **zero** occurrences of the following:

1. **No purple/blue hero gradients or generic SaaS floating cards.** No mesh gradients, glassmorphism blur cards, neon glows, or floating tilted UI mockups.
2. **No AI clichés.** Never use robots, digital brains, glowing circuit boards, futuristic holograms, or generic stock photography of handshakes and staged corporate meetings.
3. **No repetitive identical card grids across every section.** Do not stack section after section of identical 3-column icon-title-paragraph cards. Vary structural rhythm (editorial columns, specification lists, process timelines, split diagrams).
4. **No excessive animations, scroll-jacking, or heavy decorative effects.** No parallax gimmicks, bouncing elements, typewriter effects, or scroll-hijacking libraries.
5. **No fake stats, fake client logos, fake testimonials, or unverified case studies.** Never fabricate metrics ("99.9% satisfaction", "500+ projects"), placeholder partner logos, invented quotes, or fictional portfolio items. Every claim must be truthful and verifiable.

---

## 8. Project Architecture (Monorepo Structure)

Two-folder separation between the Next.js frontend and the Express TypeScript backend:

```text
client/
├── public/          # Static public assets
└── src/
    ├── app/         # Next.js App Router routes, root layout, global CSS tokens
    ├── components/  # Reusable, domain-agnostic UI primitives (Button, Input, Container, etc.)
    ├── sections/    # Page-level composed bands (Hero, Capabilities, EngagementModels, Footer)
    ├── lib/         # Pure utilities and helpers (e.g., cn.ts, API client, formatters)
    ├── hooks/       # Custom React hooks
    ├── styles/      # Additional modular stylesheets if needed
    ├── types/       # Shared frontend TypeScript types
    └── data/        # Typed static content, navigation config, structured copy

server/
└── src/
    ├── config/      # Environment and runtime configuration
    ├── controllers/ # HTTP request/response handlers
    ├── middleware/  # Express middleware (auth, validation, error handling)
    ├── models/      # Data models / schemas
    ├── routes/      # Express API route definitions
    ├── services/    # Business logic and third-party integrations
    ├── utils/       # Shared backend helpers
    ├── validators/  # Request payload validation schemas
    └── index.ts     # Express server entrypoint (includes GET /api/health)
```
