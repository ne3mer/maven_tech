import { Building2, Compass, FileCheck2, Users } from "lucide-react";
import {
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import { ArchitecturalGridRails } from "@/components/visuals/ArchitecturalGridRails";
import { TRUST_SIGNALS } from "@/data/home";

const SIGNAL_STYLES = [
  {
    Icon: Building2,
    badgeClass: "bg-ice-teal text-tech-teal",
  },
  {
    Icon: Users,
    badgeClass: "bg-sky-slate text-crisp-indigo",
  },
  {
    Icon: Compass,
    badgeClass: "bg-ice-teal text-tech-teal",
  },
  {
    Icon: FileCheck2,
    badgeClass: "bg-white text-deep-navy shadow-card-subtle",
  },
] as const;

export function TrustStrip() {
  return (
    <section
      aria-label="Company fundamentals"
      className="relative bg-light-surface border-y border-border-subtle overflow-hidden"
    >
      <ArchitecturalGridRails />
      <div className="container-site relative z-10">
        <StaggerGroup staggerDelay={0.06}>
          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-border-subtle">
            {TRUST_SIGNALS.map((signal, index) => {
              const { Icon, badgeClass } =
                SIGNAL_STYLES[index] ?? SIGNAL_STYLES[0];

              return (
                <StaggerItem
                  key={signal.title}
                  className={`py-6 sm:py-7 flex items-start gap-3.5 ${
                    index === 0
                      ? "lg:pr-6"
                      : index === TRUST_SIGNALS.length - 1
                        ? "lg:pl-6"
                        : "lg:px-6"
                  }`}
                >
                  <span
                    className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-control ${badgeClass}`}
                    aria-hidden="true"
                  >
                    <Icon className="h-4 w-4" strokeWidth={1.75} />
                  </span>

                  <div>
                    <dt className="text-sm font-semibold text-deep-navy leading-[1.35]">
                      {signal.title}
                    </dt>
                    <dd className="mt-1 text-sm text-slate leading-[1.5]">
                      {signal.detail}
                    </dd>
                  </div>
                </StaggerItem>
              );
            })}
          </dl>
        </StaggerGroup>
      </div>
    </section>
  );
}
