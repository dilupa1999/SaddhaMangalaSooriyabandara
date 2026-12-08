"use client";

import { Music2 } from "lucide-react";
import { SONGS } from "@/data/songs";
import { TRANSLATIONS } from "@/data/profile";
import { useLanguage } from "@/hooks/useLanguage";
import { SectionReveal } from "@/components/animations/SectionReveal";

/**
 * "Now Playing" lyricist catalog featuring animated visual equalizer bars on hover.
 * Visual-only presentation (no audio files).
 */
export function Songs() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];

  return (
    <section
      aria-label="Lyrics and Theme Songs"
      className="relative overflow-hidden border-t border-white/[0.04] bg-[#08111D]/55 py-24"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <SectionReveal>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-[family-name:var(--font-montserrat)] text-[10px] tracking-[0.35em] text-[#2E9BFF] uppercase">
                LYRICIST DISCOGRAPHY
              </span>
              <h2
                className={`mt-2 font-[family-name:var(--font-montserrat)] text-xl font-light tracking-[0.28em] text-white uppercase sm:text-2xl ${
                  lang === "si" ? "font-[family-name:var(--font-sinhala)] tracking-normal" : ""
                }`}
              >
                {t.songsTitle}{" "}
                <span className="text-[#2E9BFF]">{t.songsHighlight}</span>
              </h2>
              <div className="mt-3.5 h-[1.5px] w-10 bg-[#2E9BFF]" />
            </div>

            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#050B14]/70 px-3.5 py-1.5 font-[family-name:var(--font-montserrat)] text-[9px] tracking-[0.28em] text-[#8FA3B8] uppercase">
              <Music2 className="h-3.5 w-3.5 text-[#2E9BFF]" aria-hidden="true" />
              HOVER TRACK TO VISUALIZE
            </span>
          </div>
        </SectionReveal>

        <SectionReveal delay={0.1}>
          <div className="clinical-card divide-y divide-white/[0.06] overflow-hidden">
            {SONGS.map((song) => (
              <div
                key={song.id}
                className="group flex flex-col justify-between gap-3 px-5 py-4 transition-colors hover:bg-[#2E9BFF]/[0.06] sm:flex-row sm:items-center sm:px-7"
                data-cursor="interactive"
              >
                <div className="flex items-center gap-4">
                  <span className="w-6 font-mono text-xs text-[#4A6580] transition-colors group-hover:text-[#5CB3FF]">
                    {song.trackNumber}
                  </span>

                  {/* Visual equalizer bars (animate on row hover) */}
                  <div
                    aria-hidden="true"
                    className="flex h-4 w-5 items-end gap-[3px]"
                  >
                    <span className="h-1.5 w-[3px] rounded-full bg-[#2E9BFF]/45 transition-all duration-300 group-hover:h-4 group-hover:animate-pulse group-hover:bg-[#5CB3FF]" />
                    <span className="h-3 w-[3px] rounded-full bg-[#2E9BFF]/60 transition-all duration-200 group-hover:h-2 group-hover:bg-[#2E9BFF]" />
                    <span className="h-2 w-[3px] rounded-full bg-[#2E9BFF]/45 transition-all duration-300 group-hover:h-3.5 group-hover:animate-pulse group-hover:bg-[#5CB3FF]" />
                  </div>

                  <div>
                    <h3 className="font-[family-name:var(--font-montserrat)] text-xs font-medium tracking-[0.16em] text-white uppercase transition-colors group-hover:text-[#5CB3FF] sm:text-sm">
                      {song.title}
                    </h3>
                    <p className="mt-0.5 text-xs font-light text-[#8FA3B8]">
                      {song.sourceShow}
                    </p>
                  </div>
                </div>

                <div className="pl-10 font-[family-name:var(--font-montserrat)] text-[10px] tracking-[0.22em] text-[#8FA3B8] uppercase transition-colors group-hover:text-white sm:pl-0 sm:text-right">
                  {song.artist}
                </div>
              </div>
            ))}
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
