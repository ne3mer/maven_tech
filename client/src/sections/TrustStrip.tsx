import {
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import { ArchitecturalGridRails } from "@/components/visuals/ArchitecturalGridRails";
import { TRUST_SIGNALS } from "@/data/home";

export function TrustStrip() {
  return (
    <section
      aria-label="Company fundamentals"
      className="relative bg-light-surface border-y border-border-subtle/80 overflow-hidden"
    >
      <ArchitecturalGridRails />

      <div className="container-site relative z-10">
        <StaggerGroup staggerDelay={0.1}>
          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 sm:gap-x-8 lg:gap-x-0 divide-y sm:divide-y-0 lg:divide-x divide-border-subtle/75">
            {TRUST_SIGNALS.map((signal, index) => (
              <StaggerItem
                key={signal.title}
                className={`py-7 sm:py-8 lg:py-9 px-1 sm:px-2 ${
                  index === 0
                    ? "lg:pl-0 lg:pr-7"
                    : index === TRUST_SIGNALS.length - 1
                      ? "lg:pl-7 lg:pr-0"
                      : "lg:px-7"
                }`}
              >
                <span className="block text-[11px] font-medium tabular-nums text-tech-teal/80 mb-2.5">
                  0{index + 1}
                </span>
                <dt className="text-sm font-semibold text-deep-navy leading-[1.4]">
                  {signal.title}
                </dt>
                <dd className="mt-1.5 text-sm text-[#475569] leading-[1.6]">
                  {signal.detail}
                </dd>
              </StaggerItem>
            ))}
          </dl>
        </StaggerGroup>
      </div>
    </section>
  );
}
