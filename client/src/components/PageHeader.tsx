import { ChevronRight } from "lucide-react";
import Link from "next/link";

export interface PageHeaderProps {
  breadcrumbLabel: string;
  eyebrow: string;
  title: string;
  description: string;
}

export function PageHeader({
  breadcrumbLabel,
  eyebrow,
  title,
  description,
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-white border-b border-border-subtle py-14 sm:py-16 lg:py-20">
      {/* Subtle architectural dot-grid fading cleanly at edges */}
      <div
        className="pointer-events-none absolute inset-0 bg-dot-grid opacity-65 [mask-image:radial-gradient(ellipse_75%_80%_at_50%_20%,black_35%,transparent_100%)]"
        aria-hidden="true"
      />

      {/* Crisp low-opacity localized Teal accent in top-right corner */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(38%_60%_at_88%_10%,rgba(0,179,164,0.08)_0%,rgba(0,109,119,0.04)_45%,transparent_75%)]"
        aria-hidden="true"
      />

      <div className="container-site relative">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex items-center gap-1.5 text-xs font-medium text-slate">
            <li>
              <Link
                href="/"
                className="transition-colors duration-150 hover:text-tech-teal"
              >
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5 text-border-strong" />
            </li>
            <li aria-current="page" className="text-deep-navy">
              {breadcrumbLabel}
            </li>
          </ol>
        </nav>

        {/* Tinted Eyebrow Badge */}
        <div className="inline-flex items-center gap-2 rounded-control border border-tech-teal/20 bg-ice-teal px-3 py-1 text-xs font-medium text-tech-teal mb-5">
          <span
            className="h-1.5 w-1.5 rounded-full bg-bright-teal shrink-0"
            aria-hidden="true"
          />
          <span>{eyebrow}</span>
        </div>

        {/* H1 & Constrained Supporting Copy */}
        <h1 className="max-w-3xl text-3xl sm:text-4xl lg:text-[44px] font-bold leading-[1.12] tracking-[-0.03em] text-deep-navy mb-5">
          {title}
        </h1>
        <p className="prose-measure text-base sm:text-lg text-slate leading-[1.62]">
          {description}
        </p>
      </div>
    </section>
  );
}
