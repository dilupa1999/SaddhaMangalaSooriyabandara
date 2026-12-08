"use client";

import { PROFILE } from "@/data/profile";

/**
 * Infinite horizontal marquee strip anchored at the bottom of the Hero.
 * Pauses smoothly on hover.
 */
export function Marquee() {
  const items = [...PROFILE.marqueeItems, ...PROFILE.marqueeItems];

  return (
    <div
      aria-label="Signature Productions Marquee"
      className="marquee-wrap relative z-20 w-full overflow-hidden border-t border-b border-white/[0.06] bg-[#050B14]/70 py-3 backdrop-blur-sm"
    >
      <div className="marquee-track flex w-max items-center gap-8 whitespace-nowrap">
        {items.map((title, idx) => (
          <div key={`${title}-${idx}`} className="flex items-center gap-8">
            <span className="font-[family-name:var(--font-montserrat)] text-[10px] font-medium tracking-[0.35em] text-[#8FA3B8] uppercase transition-colors hover:text-[#5CB3FF]">
              {title}
            </span>
            <span className="text-[#2E9BFF]" aria-hidden="true">
              •
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
