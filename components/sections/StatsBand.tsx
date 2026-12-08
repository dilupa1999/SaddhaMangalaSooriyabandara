"use client";

import { STATS } from "@/data/profile";
import { StatCounter } from "@/components/ui/StatCounter";
import { SectionReveal } from "@/components/animations/SectionReveal";

/**
 * Four-column career statistics band with scroll-triggered count-ups.
 */
export function StatsBand() {
  return (
    <section
      aria-label="Career Highlights"
      className="relative border-t border-white/[0.04] bg-[#050B14] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <SectionReveal>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STATS.map((stat) => (
              <StatCounter
                key={stat.id}
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
                sublabel={stat.sublabel}
              />
            ))}
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
