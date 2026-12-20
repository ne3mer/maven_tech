import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { CTA_CONTENT } from "@/data/home";

export function CtaSection() {
  return (
    <section className="bg-deep-navy text-white py-20 lg:py-24">
      <div className="container-site">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <h2 className="text-3xl sm:text-4xl font-semibold leading-[1.18] tracking-[-0.025em] text-white mb-4">
              {CTA_CONTENT.heading}
            </h2>
            <p className="prose-measure text-base sm:text-lg text-on-dark-muted leading-[1.6]">
              {CTA_CONTENT.supportingCopy}
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-wrap lg:justify-end items-center gap-4">
            <Button
              href={CTA_CONTENT.primaryCta.href}
              variant="light"
              size="lg"
            >
              {CTA_CONTENT.primaryCta.label}
              <ArrowRight
                className="h-4 w-4"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </Button>
            <Button
              href={CTA_CONTENT.secondaryCta.href}
              variant="outline-light"
              size="lg"
            >
              {CTA_CONTENT.secondaryCta.label}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
