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
          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-border-subtle/75">
            {TRUST_SIGNALS.map((signal, index) => (
              <StaggerItem
                key={signal.title}
                className={`py-8 sm:py-9 ${
                  index === 0
                    ? "lg:pr-8"
                    : index === TRUST_SIGNALS.length - 1
                      ? "lg:pl-8"
                      : "lg:px-8"
                }`}
              >
                <span className="block text-[11px] font-medium tabular-nums text-tech-teal/80 mb-2">
                  0{index + 1}
                </span>
                <dt className="text-sm font-semibold text-deep-navy leading-[1.4]">
                  {signal.title}
                </dt>
                <dd className="mt-1.5 text-sm text-[#475569] leading-[1.58]">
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
