import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { HERO_CONTENT } from "@/data/home";

export function HeroSection() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="container-site">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Copy Column (7 cols) */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-tech-teal mb-6">
              <span
                className="h-2 w-2 rounded-[2px] bg-bright-teal shrink-0"
                aria-hidden="true"
              />
              <span>{HERO_CONTENT.eyebrow}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-bold leading-[1.08] tracking-[-0.03em] text-deep-navy mb-6">
              {HERO_CONTENT.headline}
            </h1>

            <p className="prose-measure text-lg text-slate leading-[1.6] mb-8">
              {HERO_CONTENT.supportingCopy}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Button
                href={HERO_CONTENT.primaryCta.href}
                variant="primary"
                size="lg"
              >
                {HERO_CONTENT.primaryCta.label}
                <ArrowRight
                  className="h-4 w-4"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </Button>
              <Button
                href={HERO_CONTENT.secondaryCta.href}
                variant="secondary"
                size="lg"
              >
                {HERO_CONTENT.secondaryCta.label}
              </Button>
            </div>
          </div>

          {/* Right Restrained Architectural Visual (5 cols) */}
          <div className="lg:col-span-5">
            <div
              className="rounded-panel border border-border-subtle bg-light-surface p-6 sm:p-7"
              aria-label="Structured software delivery layers: Discovery, Architecture, Build, QA, and Handover"
            >
              {/* Header Strip with Flat Geometric M-Plane SVG */}
              <div className="flex items-center justify-between gap-4 pb-5 mb-5 border-b border-border-subtle">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-slate">
                    Delivery Architecture
                  </p>
                  <p className="text-sm font-semibold text-deep-navy mt-0.5">
                    Structured Engineering Sequence
                  </p>
                </div>

                {/* Flat geometric negative-space chevron motif inspired by Maven M mark */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 112 44"
                  className="h-9 w-auto shrink-0"
                  aria-hidden="true"
                >
                  {/* Structural hairline grid */}
                  <line
                    x1="0"
                    y1="22"
                    x2="112"
                    y2="22"
                    stroke="#DCE4EC"
                    strokeWidth="1"
                  />
                  <line
                    x1="56"
                    y1="0"
                    x2="56"
                    y2="44"
                    stroke="#DCE4EC"
                    strokeWidth="1"
                  />
                  {/* Left angled plane (Deep Navy) */}
                  <polygon points="8,8 28,8 44,24 36,32 24,20 24,36 8,36" fill="#0B1F33" />
                  {/* Inner structural facet */}
                  <polygon points="24,20 34,30 24,36" fill="#CBD5E1" />
                  {/* Right directional arrow plane (Tech Teal + Bright Teal) */}
                  <polygon points="56,8 84,8 100,22 84,36 56,36 72,22" fill="#006D77" />
                  <polygon points="84,8 100,22 84,36 78,30 88,22 78,14" fill="#00B3A4" />
                </svg>
              </div>

              {/* 5 Structured Delivery Layers Connected by Flat Geometric Spine */}
              <div className="relative">
                {/* Vertical architectural connector line */}
                <div
                  className="absolute left-[19px] top-4 bottom-4 w-px bg-border-strong"
                  aria-hidden="true"
                />

                <ol className="space-y-2.5">
                  {HERO_CONTENT.diagramLayers.map((layer, index) => {
                    const isAccentLayer = index === 2;
                    const isFinalLayer =
                      index === HERO_CONTENT.diagramLayers.length - 1;

                    return (
                      <li
                        key={layer.step}
                        className="relative flex items-center gap-3.5"
                      >
                        {/* Geometric node marker */}
                        <span
                          className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-control border text-xs font-medium tabular-nums ${
                            isAccentLayer
                              ? "border-tech-teal bg-tech-teal text-white"
                              : isFinalLayer
                                ? "border-deep-navy bg-deep-navy text-white"
                                : "border-border-subtle bg-white text-deep-navy"
                          }`}
                        >
                          {layer.step}
                        </span>

                        {/* Flat horizontal architectural plane */}
                        <div
                          className={`flex-1 flex items-center justify-between gap-3 rounded-control border px-4 py-2.5 ${
                            isAccentLayer
                              ? "border-tech-teal/40 bg-white"
                              : "border-border-subtle bg-white"
                          }`}
                        >
                          <span className="text-sm font-semibold text-deep-navy">
                            {layer.label}
                          </span>
                          <span className="text-xs text-slate text-right">
                            {layer.note}
                          </span>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>

              {/* Bottom SVG Geometric Flow Rule */}
              <div className="mt-5 pt-4 border-t border-border-subtle flex items-center justify-between gap-4">
                <span className="text-xs text-slate">
                  Documented checkpoints at every stage
                </span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 64 12"
                  className="h-3 w-16 shrink-0"
                  aria-hidden="true"
                >
                  <line
                    x1="0"
                    y1="6"
                    x2="52"
                    y2="6"
                    stroke="#0B1F33"
                    strokeWidth="1.25"
                  />
                  <polygon points="50,2 60,6 50,10" fill="#006D77" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
