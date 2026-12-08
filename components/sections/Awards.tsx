"use client";

import { Award, Trophy } from "lucide-react";
import { AWARDS } from "@/data/awards";
import { TRANSLATIONS } from "@/data/profile";
import { useLanguage } from "@/hooks/useLanguage";
import { SectionReveal } from "@/components/animations/SectionReveal";

/**
 * Awards & Nominations showcase:
 * Won items feature gold-blue highlight + shimmer; Nominated items appear muted.
 */
export function Awards() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];

  return (
    <section
      id="awards"
      className="relative overflow-hidden border-t border-white/[0.04] bg-[#050B14] py-24 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 right-[12%] h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(46,155,255,0.12)_0%,transparent_70%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <SectionReveal>
          <div className="mb-12">
            <span className="font-[family-name:var(--font-montserrat)] text-[10px] tracking-[0.35em] text-[#2E9BFF] uppercase">
              RECOGNITION
            </span>
            <h2
              className={`mt-2 font-[family-name:var(--font-montserrat)] text-xl font-light tracking-[0.28em] text-white uppercase sm:text-2xl ${
                lang === "si" ? "font-[family-name:var(--font-sinhala)] tracking-normal" : ""
              }`}
            >
              {t.awardsTitle}{" "}
              <span className="text-[#2E9BFF]">{t.awardsHighlight}</span>
            </h2>
            <div className="mt-3.5 h-[1.5px] w-10 bg-[#2E9BFF]" />
          </div>
        </SectionReveal>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {AWARDS.map((item, idx) => {
            const won = item.status === "WON";
            return (
              <SectionReveal key={item.id} delay={idx * 0.04}>
                <article
                  className={`relative overflow-hidden rounded-xl border p-5 transition-all duration-300 ${
                    won
                      ? "award-shimmer border-[#2E9BFF]/40 bg-gradient-to-br from-[#0E1E34]/90 via-[#08111D]/95 to-[#050B14] shadow-[0_12px_36px_-14px_rgba(46,155,255,0.28)] hover:border-[#F6C96B]/55"
                      : "border-white/[0.06] bg-[#08111D]/50 opacity-85 hover:opacity-100"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3.5">
                      <div
                        className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
                          won
                            ? "border-[#F6C96B]/45 bg-[#F6C96B]/10 text-[#F6C96B]"
                            : "border-white/10 bg-white/[0.03] text-[#4A6580]"
                        }`}
                      >
                        {won ? (
                          <Trophy className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Award className="h-4 w-4" aria-hidden="true" />
                        )}
                      </div>

                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="font-[family-name:var(--font-montserrat)] text-xs font-medium tracking-[0.2em] text-[#5CB3FF]">
                            {item.year}
                          </span>
                          <span className="text-white/25">·</span>
                          <h3 className="font-[family-name:var(--font-montserrat)] text-xs font-medium tracking-[0.14em] text-white uppercase sm:text-sm">
                            {item.work}
                          </h3>
                        </div>
                        <p className="mt-1.5 text-xs font-light text-[#8FA3B8]">
                          {item.category}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`shrink-0 rounded-md border px-2.5 py-1 font-[family-name:var(--font-montserrat)] text-[9px] font-medium tracking-[0.26em] uppercase ${
                        won
                          ? "border-[#F6C96B]/50 bg-gradient-to-r from-[#F6C96B]/15 to-[#2E9BFF]/15 text-[#F6C96B]"
                          : "border-white/10 bg-white/[0.03] text-[#8FA3B8]"
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                </article>
              </SectionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
