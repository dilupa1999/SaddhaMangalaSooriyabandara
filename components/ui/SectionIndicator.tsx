"use client";

import { useActiveSection, type SectionId } from "@/hooks/useActiveSection";

const DOTS: { id: SectionId; index: string; label: string }[] = [
  { id: "home", index: "01", label: "Hero" },
  { id: "about", index: "02", label: "About" },
  { id: "journey", index: "03", label: "Career Timeline" },
  { id: "works", index: "04", label: "Works" },
  { id: "awards", index: "05", label: "Awards" },
  { id: "contact", index: "06", label: "Contact" },
];

/**
 * Vertical right-edge section indicator synced to scroll position.
 */
export function SectionIndicator() {
  const active = useActiveSection();
  const activeDot = DOTS.find((d) => d.id === active) ?? DOTS[0];

  const scrollToSection = (id: SectionId) => {
    const target = document.getElementById(id);
    if (!target) return;
    const lenis = (window as unknown as { __lenis?: { scrollTo: (el: HTMLElement) => void } })
      .__lenis;
    if (lenis) {
      lenis.scrollTo(target);
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <aside
      aria-label="Section navigation indicator"
      className="fixed top-1/2 right-4 z-40 hidden -translate-y-1/2 flex-col items-center gap-3 md:right-6 md:flex"
    >
      <span className="font-[family-name:var(--font-montserrat)] text-[10px] font-medium tracking-[0.22em] text-[#2E9BFF]">
        {activeDot.index}
      </span>
      <div className="flex flex-col items-center gap-2.5">
        {DOTS.map((dot) => {
          const isCurrent = dot.id === active;
          return (
            <button
              key={dot.id}
              type="button"
              onClick={() => scrollToSection(dot.id)}
              aria-label={`Scroll to ${dot.label}`}
              aria-current={isCurrent ? "location" : undefined}
              className="group flex h-4 w-4 items-center justify-center focus-visible:outline-2 focus-visible:outline-[#2E9BFF]"
            >
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isCurrent
                    ? "h-2 w-2 bg-[#2E9BFF] shadow-[0_0_10px_#2E9BFF]"
                    : "h-1 w-1 bg-white/30 group-hover:h-1.5 group-hover:w-1.5 group-hover:bg-[#5CB3FF]"
                }`}
              />
            </button>
          );
        })}
      </div>
    </aside>
  );
}
