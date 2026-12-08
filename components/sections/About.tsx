"use client";

import Image from "next/image";
import { GraduationCap, MapPin, Calendar } from "lucide-react";
import { PROFILE, TRANSLATIONS } from "@/data/profile";
import { useLanguage } from "@/hooks/useLanguage";
import { SectionReveal } from "@/components/animations/SectionReveal";
import { NOIR_BLUR_DATA_URL } from "@/lib/blur";

/**
 * Editorial biography section pairing Kandy roots imagery with four refined narrative paragraphs.
 */
export function About() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];

  return (
    <section
      id="about"
      className="relative overflow-hidden border-t border-white/[0.04] bg-[#08111D]/60 py-24 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-[10%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(46,155,255,0.13)_0%,transparent_72%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Left column: Kandy Hills atmosphere + Biography key facts */}
          <SectionReveal className="lg:col-span-5" delay={0.05}>
            <div className="clinical-card overflow-hidden">
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.06]">
                <Image
                  src="/images/kandy-hills-night.webp"
                  alt="Misty Kandy hills and lake at night in cool moonlight"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  placeholder="blur"
                  blurDataURL={NOIR_BLUR_DATA_URL}
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050B14] via-[#050B14]/30 to-transparent" />
                <div className="absolute bottom-4 left-5 right-5">
                  <span className="font-[family-name:var(--font-montserrat)] text-[9px] tracking-[0.34em] text-[#5CB3FF] uppercase">
                    WATAPULUWA · KANDY, SRI LANKA
                  </span>
                </div>
              </div>

              <div className="space-y-4 p-6">
                <p className="text-xs font-light leading-relaxed text-[#8FA3B8]">
                  {PROFILE.shortBio}
                </p>

                <div className="space-y-2.5 border-t border-white/[0.06] pt-4 text-xs text-[#8FA3B8]">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2E9BFF]" aria-hidden="true" />
                    <span>
                      <strong className="font-medium text-white">Born:</strong>{" "}
                      {PROFILE.born}
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <GraduationCap className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2E9BFF]" aria-hidden="true" />
                    <span>
                      <strong className="font-medium text-white">Education:</strong>{" "}
                      {PROFILE.education} · University of Colombo · University of Sri
                      Jayewardenepura
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Calendar className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2E9BFF]" aria-hidden="true" />
                    <span>
                      <strong className="font-medium text-white">Years active:</strong>{" "}
                      {PROFILE.yearsActive}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </SectionReveal>

          {/* Right column: Narrative story */}
          <SectionReveal className="lg:col-span-7 lg:pl-4" delay={0.14}>
            <h2
              className={`font-[family-name:var(--font-montserrat)] text-xl font-light tracking-[0.28em] text-white uppercase sm:text-2xl ${
                lang === "si" ? "font-[family-name:var(--font-sinhala)] tracking-normal" : ""
              }`}
            >
              {t.aboutTitle}{" "}
              <span className="text-[#2E9BFF]">{t.aboutHighlight}</span>
            </h2>
            <div className="mt-3.5 h-[1.5px] w-10 bg-[#2E9BFF] shadow-[0_0_10px_rgba(46,155,255,0.6)]" />

            <div className="mt-7 space-y-5 text-sm font-light leading-7 text-[#8FA3B8] sm:text-[15px]">
              {PROFILE.aboutParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
