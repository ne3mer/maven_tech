import { TRUST_SIGNALS } from "@/data/home";

export function TrustStrip() {
  return (
    <section
      aria-label="Company fundamentals"
      className="bg-light-surface border-y border-border-subtle"
    >
      <div className="container-site">
        <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-border-subtle">
          {TRUST_SIGNALS.map((signal, index) => (
            <div
              key={signal.title}
              className={`py-6 sm:py-7 ${
                index === 0 ? "lg:pr-6" : index === TRUST_SIGNALS.length - 1 ? "lg:pl-6" : "lg:px-6"
              }`}
            >
              <dt className="flex items-center gap-2 text-sm font-semibold text-deep-navy">
                <span
                  className="h-1.5 w-1.5 rounded-[1px] bg-tech-teal shrink-0"
                  aria-hidden="true"
                />
                {signal.title}
              </dt>
              <dd className="mt-1.5 pl-3.5 text-sm text-slate leading-[1.5]">
                {signal.detail}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
