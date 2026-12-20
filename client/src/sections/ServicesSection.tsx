import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { SERVICES_CONTENT } from "@/data/home";

export function ServicesSection() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="container-site">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12 lg:mb-14">
          <div className="lg:col-span-8">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-tech-teal mb-3">
              {SERVICES_CONTENT.eyebrow}
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold leading-[1.18] tracking-[-0.025em] text-deep-navy mb-4">
              {SERVICES_CONTENT.heading}
            </h2>
            <p className="prose-measure text-base text-slate">
              {SERVICES_CONTENT.intro}
            </p>
          </div>

          <div className="lg:col-span-4 lg:flex lg:justify-end">
            <Link
              href={SERVICES_CONTENT.allServicesLink.href}
              className="group inline-flex items-center gap-2 text-sm font-medium text-tech-teal hover:text-tech-teal-hover transition-colors duration-150"
            >
              <span>{SERVICES_CONTENT.allServicesLink.label}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        {/* Structured Horizontal Editorial Rows */}
        <div className="border-t border-b border-border-subtle divide-y divide-border-subtle">
          {SERVICES_CONTENT.coreServices.map((service) => (
            <article
              key={service.slug}
              className="py-8 lg:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start"
            >
              {/* Left: Number + Service Title */}
              <div className="lg:col-span-5 flex items-baseline gap-4">
                <span className="text-sm font-medium tabular-nums text-tech-teal shrink-0">
                  {service.number}
                </span>
                <h3 className="text-xl sm:text-2xl font-semibold leading-[1.28] tracking-[-0.015em] text-deep-navy">
                  {service.title}
                </h3>
              </div>

              {/* Right: Description + Concrete Deliverables + Link */}
              <div className="lg:col-span-7 space-y-5">
                <p className="prose-measure text-base text-slate leading-[1.65]">
                  {service.description}
                </p>

                <ul className="flex flex-wrap gap-2">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="rounded-control border border-border-subtle bg-light-surface px-3 py-1.5 text-xs font-medium text-deep-navy"
                    >
                      {item}
                    </li>
                  ))}
                </ul>

                <div>
                  <Link
                    href={`/services#${service.slug}`}
                    className="group inline-flex items-center gap-1.5 text-sm font-medium text-tech-teal hover:text-tech-teal-hover transition-colors duration-150"
                  >
                    <span>View service details</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Compact Understated Additional Capabilities Bar */}
        <div className="mt-8 rounded-surface border border-border-subtle bg-light-surface p-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-deep-navy">
                {SERVICES_CONTENT.additionalNoteLabel}
              </p>
              <p className="text-sm text-slate mt-1">
                {SERVICES_CONTENT.additionalNoteDescription}
              </p>
            </div>

            <ul className="lg:col-span-7 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-deep-navy">
              {SERVICES_CONTENT.additionalCapabilities.map((capability) => (
                <li key={capability} className="inline-flex items-center gap-2">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-bright-teal shrink-0"
                    aria-hidden="true"
                  />
                  <span>{capability}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
