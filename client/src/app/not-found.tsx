import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ArchitecturalGridRails } from "@/components/visuals/ArchitecturalGridRails";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-white py-28 sm:py-36 lg:py-44">
      <ArchitecturalGridRails />

      {/* Restrained Luminous Artwork Spectrum top-right ambient wash */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(48%_60%_at_80%_12%,rgba(34,211,238,0.16)_0%,rgba(6,182,212,0.07)_42%,transparent_76%),radial-gradient(40%_55%_at_20%_88%,rgba(37,99,235,0.08)_0%,transparent_72%)]"
        aria-hidden="true"
      />

      <div className="container-site relative z-10">
        <div className="mx-auto max-w-xl text-center">
          <p className="text-xs font-medium uppercase tabular-nums tracking-[0.14em] text-tech-teal mb-6">
            Error 404
          </p>

          <h1 className="text-4xl sm:text-5xl font-semibold leading-[1.08] tracking-[-0.032em] text-deep-navy mb-5">
            Page Not Found
          </h1>

          <p className="mx-auto max-w-[46ch] text-base sm:text-lg text-[#475569] leading-[1.68] mb-10">
            The page you requested does not exist or may have moved. Return to
            the homepage or explore our core engineering services below.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button
              href="/"
              variant="primary"
              size="md"
              className="group transition-colors duration-300"
            >
              <ArrowLeft
                className="h-4 w-4 transition-transform duration-300 ease-out group-hover:-translate-x-1"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <span>Back to Home</span>
            </Button>
            <Button
              href="/services"
              variant="secondary"
              size="md"
              className="group bg-white/95 transition-colors duration-300"
            >
              <span>Explore Services</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1"
                strokeWidth={1.6}
                aria-hidden="true"
              />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
