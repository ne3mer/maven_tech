import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-white py-24 sm:py-28 lg:py-36">
      {/* Subtle architectural dot grid */}
      <div
        className="pointer-events-none absolute inset-0 bg-dot-grid opacity-60 [mask-image:radial-gradient(ellipse_65%_70%_at_50%_40%,black_30%,transparent_100%)]"
        aria-hidden="true"
      />

      {/* Restrained Teal ambient top accent */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(45%_55%_at_50%_0%,rgba(124,235,224,0.16)_0%,rgba(0,179,164,0.06)_45%,transparent_75%)]"
        aria-hidden="true"
      />

      <div className="container-site relative">
        <div className="mx-auto max-w-xl rounded-panel border border-border-subtle bg-white/95 p-8 sm:p-12 text-center shadow-ambient">
          <div className="inline-flex items-center gap-2 rounded-control border border-tech-teal/20 bg-ice-teal px-3 py-1 text-xs font-semibold tabular-nums text-tech-teal mb-6">
            <span
              className="h-1.5 w-1.5 rounded-full bg-bright-teal"
              aria-hidden="true"
            />
            <span>Error 404</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold leading-[1.15] tracking-[-0.03em] text-deep-navy mb-4">
            Page Not Found
          </h1>

          <p className="mx-auto max-w-[46ch] text-base text-slate leading-[1.65] mb-8">
            The page you requested does not exist or may have moved. Return to
            the homepage or review our core engineering services below.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5">
            <Button href="/" variant="primary" size="md" className="group">
              <ArrowLeft
                className="h-4 w-4 transition-transform duration-150 group-hover:-translate-x-0.5"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>Back to Home</span>
            </Button>
            <Button
              href="/services"
              variant="secondary"
              size="md"
              className="group"
            >
              <span>Explore Services</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
