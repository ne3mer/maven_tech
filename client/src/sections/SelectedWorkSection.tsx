import { ArrowRight, Info } from "lucide-react";
import Link from "next/link";
import { SELECTED_WORK_CONTENT } from "@/data/home";

export function SelectedWorkSection() {
  return (
    <section className="bg-light-surface border-t border-border-subtle py-20 lg:py-24">
      <div className="container-site">
        {/* Header Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-8">
          <div className="lg:col-span-8">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-tech-teal mb-3">
              {SELECTED_WORK_CONTENT.eyebrow}
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold leading-[1.18] tracking-[-0.025em] text-deep-navy">
              {SELECTED_WORK_CONTENT.heading}
            </h2>
          </div>

          <div className="lg:col-span-4 lg:flex lg:justify-end">
            <Link
              href={SELECTED_WORK_CONTENT.allWorkLink.href}
              className="group inline-flex items-center gap-2 text-sm font-medium text-tech-teal hover:text-tech-teal-hover transition-colors duration-150"
            >
              <span>{SELECTED_WORK_CONTENT.allWorkLink.label}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        {/* Transparent Attribution Notice */}
        <div className="mb-10 rounded-control border border-border-subtle bg-white px-4 py-3.5 sm:px-5 flex items-start gap-3">
          <Info
            className="h-4 w-4 text-tech-teal shrink-0 mt-0.5"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <p className="prose-measure text-sm text-slate leading-[1.55]">
            {SELECTED_WORK_CONTENT.attributionNotice}
          </p>
        </div>

        {/* 2 Understated Editorial Specification Slots */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {SELECTED_WORK_CONTENT.items.map((item) => (
            <article
              key={item.id}
              className="rounded-panel border border-border-subtle bg-white p-6 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-border-subtle">
                  <span className="inline-flex items-center gap-2 rounded-control border border-border-subtle bg-light-surface px-2.5 py-1 text-xs font-medium text-deep-navy">
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-bright-teal"
                      aria-hidden="true"
                    />
                    {item.attribution}
                  </span>
                  <span className="text-xs font-medium text-slate">
                    {item.domain}
                  </span>
                </div>

                <h3 className="text-xl font-semibold leading-[1.3] tracking-[-0.015em] text-deep-navy mb-6">
                  {item.title}
                </h3>

                <dl className="divide-y divide-border-subtle text-sm">
                  <div className="py-3.5 first:pt-0 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4">
                    <dt className="sm:col-span-3 font-medium text-deep-navy">
                      Problem
                    </dt>
                    <dd className="sm:col-span-9 text-slate leading-[1.6]">
                      {item.problem}
                    </dd>
                  </div>

                  <div className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4">
                    <dt className="sm:col-span-3 font-medium text-deep-navy">
                      Stack
                    </dt>
                    <dd className="sm:col-span-9 font-medium text-deep-navy leading-[1.55]">
                      {item.stack}
                    </dd>
                  </div>

                  <div className="py-3.5 last:pb-0 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4">
                    <dt className="sm:col-span-3 font-medium text-deep-navy">
                      Role
                    </dt>
                    <dd className="sm:col-span-9 text-slate leading-[1.6]">
                      {item.role}
                    </dd>
                  </div>
                </dl>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
