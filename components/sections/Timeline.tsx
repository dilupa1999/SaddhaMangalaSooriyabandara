"use client";

import { useEffect, useRef } from "react";
import { TIMELINE_MILESTONES } from "@/data/timeline";
import { TRANSLATIONS } from "@/data/profile";
import { useLanguage } from "@/hooks/useLanguage";
import { ensureGsapRegistered, gsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SectionReveal } from "@/components/animations/SectionReveal";

/**
 * Vertical career timeline (1994–Today) whose central line draws down via GSAP ScrollTrigger
 * while milestones reveal with glowing electric-blue nodes.
 */
export function Timeline() {
  const reducedMotion = useReducedMotion();
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion) return;
    ensureGsapRegistered();

    const container = containerRef.current;
    const line = lineRef.current;
    if (!container || !line) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top 75%",
            end: "bottom 80%",
            scrub: 0.4,
          },
        }
      );

      gsap.fromTo(
        ".timeline-node-item",
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: container,
            start: "top 78%",
            once: true,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="journey"
      className="relative overflow-hidden border-t border-white/[0.04] bg-[#08111D]/45 py-24 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 right-[8%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(46,155,255,0.12)_0%,transparent_72%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <SectionReveal>
          <div className="mb-14">
            <span className="font-[family-name:var(--font-montserrat)] text-[10px] tracking-[0.35em] text-[#2E9BFF] uppercase">
              1994 – PRESENT
            </span>
            <h2
              className={`mt-2 font-[family-name:var(--font-montserrat)] text-xl font-light tracking-[0.28em] text-white uppercase sm:text-2xl ${
                lang === "si" ? "font-[family-name:var(--font-sinhala)] tracking-normal" : ""
              }`}
            >
              {t.timelineTitle}{" "}
              <span className="text-[#2E9BFF]">{t.timelineHighlight}</span>
            </h2>
            <div className="mt-3.5 h-[1.5px] w-10 bg-[#2E9BFF]" />
          </div>
        </SectionReveal>

        <div ref={containerRef} className="relative pl-8 sm:pl-12">
          {/* Background dim track */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-3 w-px bg-white/[0.08] sm:left-4"
          />
          {/* Scroll-drawn electric-blue line */}
          <div
            ref={lineRef}
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-3 w-px origin-top bg-gradient-to-b from-[#2E9BFF] via-[#5CB3FF] to-[#2E9BFF] shadow-[0_0_12px_rgba(46,155,255,0.75)] sm:left-4"
          />

          <div className="space-y-6">
            {TIMELINE_MILESTONES.map((item) => (
              <article
                key={item.id}
                className="timeline-node-item relative"
              >
                {/* Glowing milestone node */}
                <span
                  aria-hidden="true"
                  className="absolute top-6 -left-[25px] flex h-3 w-3 items-center justify-center rounded-full border border-[#5CB3FF] bg-[#050B14] shadow-[0_0_12px_#2E9BFF] sm:-left-[37px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#2E9BFF]" />
                </span>

                <div className="clinical-card p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-[family-name:var(--font-montserrat)] text-xs font-medium tracking-[0.22em] text-[#5CB3FF] uppercase">
                      {item.period}
                    </span>
                    <span className="rounded-md border border-white/[0.08] bg-[#050B14]/70 px-2.5 py-0.5 font-[family-name:var(--font-montserrat)] text-[9px] tracking-[0.26em] text-[#8FA3B8] uppercase">
                      {item.category}
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm font-light leading-relaxed text-[#8FA3B8]">
                    {item.summary}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
