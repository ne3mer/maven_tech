import { Building2, Clock, Globe } from "lucide-react";
import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactForm } from "@/components/ContactForm";
import { FadeInUp } from "@/components/motion/MotionPrimitives";
import { PageHeader } from "@/components/PageHeader";
import {
  COMPANY_CONTACT_FACTS,
  CONTACT_HEADER,
  CONTACT_PAGE_METADATA,
  NEXT_STEPS,
} from "@/data/contact";

export const metadata: Metadata = {
  title: CONTACT_PAGE_METADATA.title,
  description: CONTACT_PAGE_METADATA.description,
  alternates: { canonical: "/contact" },
};

function ContactFormFallback() {
  return (
    <div className="rounded-panel border border-border-subtle bg-white p-6 sm:p-8 shadow-ambient space-y-6">
      <div className="h-5 w-40 rounded bg-light-surface" />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="h-11 rounded-control bg-light-surface" />
        <div className="h-11 rounded-control bg-light-surface" />
      </div>
      <div className="h-32 rounded-control bg-light-surface" />
    </div>
  );
}

export default function ContactPage() {
  return (
    <>
      <PageHeader {...CONTACT_HEADER} />

      <section className="relative bg-light-surface py-16 lg:py-24 overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 bg-dot-grid opacity-45"
          aria-hidden="true"
        />

        <div className="container-site relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Expectations & Company Facts */}
            <FadeInUp className="lg:col-span-5 space-y-8">
              <div className="rounded-panel border border-border-subtle bg-white p-6 sm:p-7 shadow-card-subtle">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-tech-teal mb-4">
                  What Happens Next
                </p>

                <ol className="space-y-5">
                  {NEXT_STEPS.map((step) => (
                    <li key={step.number} className="flex items-start gap-3.5">
                      <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-control border border-tech-teal/20 bg-ice-teal text-xs font-semibold tabular-nums text-tech-teal mt-0.5">
                        {step.number}
                      </span>
                      <div>
                        <h2 className="text-sm font-semibold text-deep-navy">
                          {step.title}
                        </h2>
                        <p className="mt-1 text-sm text-slate leading-[1.55]">
                          {step.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="rounded-panel border border-border-subtle bg-white p-6 sm:p-7 shadow-card-subtle space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-slate">
                  Company Details
                </p>

                <dl className="space-y-3.5 text-sm">
                  <div className="flex items-start gap-3">
                    <Building2
                      className="h-4 w-4 text-tech-teal shrink-0 mt-0.5"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-medium text-deep-navy">
                        {COMPANY_CONTACT_FACTS.entity}
                      </dt>
                      <dd className="text-slate">
                        {COMPANY_CONTACT_FACTS.location}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 pt-3 border-t border-border-subtle">
                    <Globe
                      className="h-4 w-4 text-[#2563EB] shrink-0 mt-0.5"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-medium text-deep-navy">Timezone</dt>
                      <dd className="text-slate">
                        {COMPANY_CONTACT_FACTS.timezone}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 pt-3 border-t border-border-subtle">
                    <Clock
                      className="h-4 w-4 text-tech-teal shrink-0 mt-0.5"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-medium text-deep-navy">
                        Typical Response
                      </dt>
                      <dd className="text-slate">
                        {COMPANY_CONTACT_FACTS.responseWindow}
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>
            </FadeInUp>

            {/* Right Contact Form */}
            <FadeInUp delay={0.08} className="lg:col-span-7">
              <Suspense fallback={<ContactFormFallback />}>
                <ContactForm />
              </Suspense>
            </FadeInUp>
          </div>
        </div>
      </section>
    </>
  );
}
