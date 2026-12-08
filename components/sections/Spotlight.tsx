"use client";

import Image from "next/image";
import { CheckCircle2, Tv } from "lucide-react";
import { SPOTLIGHTS } from "@/data/works";
import { TRANSLATIONS } from "@/data/profile";
import { useLanguage } from "@/hooks/useLanguage";
import { SectionReveal } from "@/components/animations/SectionReveal";
import { NOIR_BLUR_DATA_URL } from "@/lib/blur";

/**
 * Dual featured spotlights highlighting "Haara Kotiya" (2017) and "Nadagamkarayo" (2021).
 */
export function Spotlight() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];

  return (
    <section
      aria-label="Featured Spotlights"
      className="relative overflow-hidden border-t border-white/[0.04] bg-[#08111D]/65 py-24"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <SectionReveal>
          <div className="mb-12">
            <span className="font-[family-name:var(--font-montserrat)] text-[10px] tracking-[0.35em] text-[#2E9BFF] uppercase">
              SIGNATURE SERIALS
            </span>
            <h2
              className={`mt-2 font-[family-name:var(--font-montserrat)] text-xl font-light tracking-[0.28em] text-white uppercase sm:text-2xl ${
                lang === "si" ? "font-[family-name:var(--font-sinhala)] tracking-normal" : ""
              }`}
            >
              {t.spotlightsTitle}{" "}
              <span className="text-[#2E9BFF]">{t.spotlightsHighlight}</span>
            </h2>
            <div className="mt-3.5 h-[1.5px] w-10 bg-[#2E9BFF]" />
          </div>
        </SectionReveal>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {SPOTLIGHTS.map((item, idx) => (
            <SectionReveal key={item.id} delay={idx * 0.1}>
              <article className="clinical-card group flex h-full flex-col overflow-hidden">
                <div className="relative aspect-[16/8] w-full overflow-hidden border-b border-white/[0.06]">
                  <Image
                    src={item.image}
                    alt={`${item.title} spotlight visual`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    placeholder="blur"
                    blurDataURL={NOIR_BLUR_DATA_URL}
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050B14] via-[#050B14]/45 to-transparent" />
                  <div className="absolute bottom-4 left-6 right-6 flex items-end justify-between gap-4">
                    <div>
                      <span className="font-[family-name:var(--font-montserrat)] text-[10px] tracking-[0.32em] text-[#5CB3FF] uppercase">
                        {item.year} · {item.channel}
                      </span>
                      <h3 className="mt-1 font-[family-name:var(--font-montserrat)] text-xl font-medium tracking-[0.22em] text-white uppercase sm:text-2xl">
                        {item.title}
                      </h3>
                    </div>
                    <Tv className="h-5 w-5 text-[#2E9BFF]" aria-hidden="true" />
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between space-y-5 p-6">
                  <p className="text-sm font-light leading-relaxed text-[#8FA3B8]">
                    {item.summary}
                  </p>

                  <ul className="space-y-2">
                    {item.highlights.map((hl) => (
                      <li
                        key={hl}
                        className="flex items-start gap-2.5 text-xs text-white/90"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2E9BFF]"
                          aria-hidden="true"
                        />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="border-t border-white/[0.06] pt-3.5 text-xs font-light text-[#5CB3FF]">
                    {item.sequelNote}
                  </div>
                </div>
              </article>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
