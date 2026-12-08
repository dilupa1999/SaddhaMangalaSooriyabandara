"use client";

import Image from "next/image";
import { Clapperboard, Radio } from "lucide-react";
import { FILMS, TV_PROGRAMS } from "@/data/works";
import { TRANSLATIONS } from "@/data/profile";
import { useLanguage } from "@/hooks/useLanguage";
import { SectionReveal } from "@/components/animations/SectionReveal";
import { NOIR_BLUR_DATA_URL } from "@/lib/blur";

/**
 * Showcases Saddha Mangala Sooriyabandara's Television Presenter/Producer era
 * alongside his feature film scriptwriting and acting credits.
 */
export function ProgramsAndFilms() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];

  return (
    <section
      aria-label="Television Programs and Films"
      className="relative overflow-hidden border-t border-white/[0.04] bg-[#050B14] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <SectionReveal>
          <div className="mb-12">
            <span className="font-[family-name:var(--font-montserrat)] text-[10px] tracking-[0.35em] text-[#2E9BFF] uppercase">
              BROADCAST & CINEMA
            </span>
            <h2
              className={`mt-2 font-[family-name:var(--font-montserrat)] text-xl font-light tracking-[0.28em] text-white uppercase sm:text-2xl ${
                lang === "si" ? "font-[family-name:var(--font-sinhala)] tracking-normal" : ""
              }`}
            >
              {t.programsTitle}{" "}
              <span className="text-[#2E9BFF]">{t.programsHighlight}</span>
            </h2>
            <div className="mt-3.5 h-[1.5px] w-10 bg-[#2E9BFF]" />
          </div>
        </SectionReveal>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Television Programs Era */}
          <SectionReveal className="lg:col-span-7" delay={0.05}>
            <div className="clinical-card h-full overflow-hidden">
              <div className="relative h-44 w-full overflow-hidden border-b border-white/[0.06]">
                <Image
                  src="/images/vintage-microphone.webp"
                  alt="Broadcast studio microphone under cool spotlight"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  placeholder="blur"
                  blurDataURL={NOIR_BLUR_DATA_URL}
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050B14] via-[#050B14]/40 to-transparent" />
                <div className="absolute bottom-4 left-6 flex items-center gap-2.5">
                  <Radio className="h-4 w-4 text-[#2E9BFF]" aria-hidden="true" />
                  <h3 className="font-[family-name:var(--font-montserrat)] text-xs font-medium tracking-[0.28em] text-white uppercase">
                    TELEVISION PROGRAMS (PRESENTER / PRODUCER ERA)
                  </h3>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 p-6 sm:grid-cols-2">
                {TV_PROGRAMS.map((prog) => (
                  <div
                    key={prog.id}
                    className="rounded-lg border border-white/[0.06] bg-[#050B14]/70 p-3.5 transition hover:border-[#2E9BFF]/45"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-[family-name:var(--font-montserrat)] text-xs font-medium tracking-[0.14em] text-white uppercase">
                        {prog.title}
                      </span>
                      {prog.network && (
                        <span className="text-[9px] tracking-[0.2em] text-[#2E9BFF] uppercase">
                          {prog.network}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-xs font-light text-[#8FA3B8]">
                      {prog.genre}
                      {prog.schedule ? ` · ${prog.schedule}` : ""}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </SectionReveal>

          {/* Films */}
          <SectionReveal className="lg:col-span-5" delay={0.14}>
            <div className="clinical-card h-full overflow-hidden">
              <div className="relative h-44 w-full overflow-hidden border-b border-white/[0.06]">
                <Image
                  src="/images/clapperboard.webp"
                  alt="Film production slate illuminated in blue light"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  placeholder="blur"
                  blurDataURL={NOIR_BLUR_DATA_URL}
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050B14] via-[#050B14]/40 to-transparent" />
                <div className="absolute bottom-4 left-6 flex items-center gap-2.5">
                  <Clapperboard className="h-4 w-4 text-[#2E9BFF]" aria-hidden="true" />
                  <h3 className="font-[family-name:var(--font-montserrat)] text-xs font-medium tracking-[0.28em] text-white uppercase">
                    FEATURE FILMS
                  </h3>
                </div>
              </div>

              <div className="space-y-3 p-6">
                {FILMS.map((film) => (
                  <div
                    key={film.id}
                    className="rounded-lg border border-white/[0.06] bg-[#050B14]/70 p-4 transition hover:border-[#2E9BFF]/45"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-[family-name:var(--font-montserrat)] text-sm font-medium tracking-[0.18em] text-white uppercase">
                        {film.title}
                      </h4>
                      <span className="rounded border border-[#2E9BFF]/35 bg-[#2E9BFF]/10 px-2 py-0.5 font-[family-name:var(--font-montserrat)] text-[9px] tracking-[0.22em] text-[#5CB3FF] uppercase">
                        {film.role}
                      </span>
                    </div>
                    {(film.year || film.director) && (
                      <p className="mt-1.5 text-xs font-light text-[#8FA3B8]">
                        {[film.year, film.director].filter(Boolean).join(" · ")}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
