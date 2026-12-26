import { ArrowUpRight, Mail } from "lucide-react";
import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactForm } from "@/components/ContactForm";
import { FadeInUp } from "@/components/motion/MotionPrimitives";
import { PageHeader } from "@/components/PageHeader";
import { ArchitecturalGridRails } from "@/components/visuals/ArchitecturalGridRails";
import {
  COMPANY_CONTACT_FACTS,
  CONTACT_HEADER,
  CONTACT_PAGE_METADATA,
  NEXT_STEPS,
} from "@/data/contact";
import { SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  title: CONTACT_PAGE_METADATA.title,
  description: CONTACT_PAGE_METADATA.description,
  alternates: { canonical: "/contact" },
};

function ContactFormFallback() {
  return (
    <div className="rounded-panel border border-border-subtle/75 bg-white p-7 sm:p-9 shadow-ambient space-y-6">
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

      <section className="relative bg-light-surface py-20 lg:py-28 overflow-hidden">
        <ArchitecturalGridRails />

        <div className="container-site relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Expectations & Factual Company Details — Clean Editorial Typography */}
            <FadeInUp className="lg:col-span-5 space-y-12">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.12em] text-tech-teal mb-6">
                  What Happens Next
                </p>

                <ol className="divide-y divide-border-subtle border-t border-b border-border-subtle">
                  {NEXT_STEPS.map((step) => (
                    <li
                      key={step.number}
                      className="px-3 py-6 sm:px-4 grid grid-cols-12 gap-4 items-baseline"
                    >
                      <span className="col-span-2 text-xs font-medium tabular-nums text-tech-teal">
                        {step.number}
                      </span>
                      <div className="col-span-10">
                        <h2 className="text-sm font-semibold text-deep-navy leading-[1.4]">
                          {step.title}
                        </h2>
                        <p className="mt-2 text-sm text-[#475569] leading-[1.65]">
                          {step.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div>
                <p className="text-xs font-medium uppercase tracking-[0.12em] text-slate mb-5">
                  Company Details
                </p>

                <dl className="divide-y divide-border-subtle border-t border-b border-border-subtle text-sm">
                  <div className="px-3 py-4 sm:px-4 flex items-center justify-between gap-4">
                    <dt className="text-slate">Entity</dt>
                    <dd className="font-medium text-deep-navy text-right">
                      {COMPANY_CONTACT_FACTS.entity}
                    </dd>
                  </div>

                  <div className="px-3 py-4 sm:px-4 flex items-center justify-between gap-4">
                    <dt className="text-slate">Location</dt>
                    <dd className="font-medium text-deep-navy text-right">
                      {COMPANY_CONTACT_FACTS.location}
                    </dd>
                  </div>

                  <div className="px-3 py-4 sm:px-4 flex items-center justify-between gap-4">
                    <dt className="text-slate">Timezone</dt>
                    <dd className="font-medium text-deep-navy text-right">
                      {COMPANY_CONTACT_FACTS.timezone}
                    </dd>
                  </div>

                  <div className="px-3 py-4 sm:px-4 flex items-center justify-between gap-4">
                    <dt className="text-slate">Direct Email</dt>
                    <dd className="font-medium text-right">
                      <a
                        href={`mailto:${SITE_CONFIG.contactEmail}`}
                        className="text-tech-teal underline decoration-tech-teal/35 underline-offset-4 transition-colors duration-200 hover:text-tech-teal-hover hover:decoration-tech-teal"
                      >
                        {SITE_CONFIG.contactEmail}
                      </a>
                    </dd>
                  </div>

                  <div className="px-3 py-4 sm:px-4 flex items-center justify-between gap-4">
                    <dt className="text-slate">Phone</dt>
                    <dd className="font-medium tabular-nums text-right">
                      <a
                        href={SITE_CONFIG.phoneHref}
                        className="text-tech-teal underline decoration-tech-teal/35 underline-offset-4 transition-colors duration-200 hover:text-tech-teal-hover hover:decoration-tech-teal"
                      >
                        {SITE_CONFIG.phone}
                      </a>
                    </dd>
                  </div>

                  <div className="px-3 py-4 sm:px-4 flex items-center justify-between gap-4">
                    <dt className="text-slate">LinkedIn</dt>
                    <dd className="font-medium text-right">
                      <a
                        href={SITE_CONFIG.socialLinks.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-tech-teal underline decoration-tech-teal/35 underline-offset-4 transition-colors duration-200 hover:text-tech-teal-hover hover:decoration-tech-teal"
                      >
                        <span>linkedin.com/company/maven-tech-eu</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 shrink-0"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </a>
                    </dd>
                  </div>

                  <div className="px-3 py-4 sm:px-4 flex items-center justify-between gap-4">
                    <dt className="text-slate">Typical Response</dt>
                    <dd className="font-medium tabular-nums text-deep-navy text-right">
                      {COMPANY_CONTACT_FACTS.responseWindow}
                    </dd>
                  </div>
                </dl>
              </div>
            </FadeInUp>

            {/* Right Direct Email Bar & Contact Form */}
            <FadeInUp delay={0.1} className="lg:col-span-7 space-y-5">
              <div className="rounded-surface border border-border-subtle/80 bg-white px-6 py-4 sm:px-7 flex flex-wrap items-center justify-between gap-3 shadow-card-subtle">
                <div className="flex items-center gap-3 text-sm text-[#334155]">
                  <span
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-control bg-ice-teal text-tech-teal"
                    aria-hidden="true"
                  >
                    <Mail className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                  <span>Prefer email? Write directly to our team:</span>
                </div>
                <a
                  href={`mailto:${SITE_CONFIG.contactEmail}`}
                  className="text-sm font-semibold text-tech-teal underline decoration-tech-teal/35 underline-offset-4 transition-colors duration-200 hover:text-tech-teal-hover hover:decoration-tech-teal"
                >
                  {SITE_CONFIG.contactEmail}
                </a>
              </div>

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
