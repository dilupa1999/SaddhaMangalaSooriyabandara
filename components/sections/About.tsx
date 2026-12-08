"use client";

import Image from "next/image";
import { GraduationCap, MapPin, Calendar } from "lucide-react";
import { PROFILE, TRANSLATIONS } from "@/data/profile";
import { useLanguage } from "@/hooks/useLanguage";
import { SectionReveal } from "@/components/animations/SectionReveal";
import { NOIR_BLUR_DATA_URL } from "@/lib/blur";

/**
 * Editorial biography section pairing the uncropped portrait on the left
 * with the four narrative paragraphs on the right, followed by a clean
 * key-facts & short-bio strip.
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
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left column: Uncropped portrait */}
          <SectionReveal className="lg:col-span-5" delay={0.05}>
            <div className="overflow-hidden">
              <Image
                src="/images/about-portrait.webp"
                alt="Saddha Mangala Sooriyabandara holding an award in studio lighting"
                width={896}
                height={1344}
                sizes="(max-width: 1024px) 100vw, 42vw"
                placeholder="blur"
                blurDataURL={NOIR_BLUR_DATA_URL}
                className="h-auto w-full object-contain"
              />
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

        {/* Relocated Short Bio + Born / Education / Years Active strip */}
        <SectionReveal delay={0.2}>
          <div className="clinical-card mt-12 grid grid-cols-1 gap-6 p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
            <p className="text-sm font-light leading-relaxed text-[#8FA3B8] lg:col-span-6">
              {PROFILE.shortBio}
            </p>

            <div className="space-y-4 border-t border-white/[0.06] pt-5 text-xs text-[#8FA3B8] lg:col-span-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-7">
              <div className="flex items-start gap-3 border-b border-white/[0.06] pb-3.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#2E9BFF]" aria-hidden="true" />
                <div>
                  <span className="block font-[family-name:var(--font-montserrat)] text-[10px] font-medium tracking-[0.26em] text-[#5CB3FF] uppercase">
                    Born
                  </span>
                  <p className="mt-1 text-sm font-light text-white/90">
                    {PROFILE.born}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 border-b border-white/[0.06] pb-3.5">
                <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-[#2E9BFF]" aria-hidden="true" />
                <div>
                  <span className="block font-[family-name:var(--font-montserrat)] text-[10px] font-medium tracking-[0.26em] text-[#5CB3FF] uppercase">
                    Education
                  </span>
                  <p className="mt-1 text-sm font-light text-white/90">
                    {PROFILE.education} · University of Colombo · University of Sri
                    Jayewardenepura
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#2E9BFF]" aria-hidden="true" />
                <div>
                  <span className="block font-[family-name:var(--font-montserrat)] text-[10px] font-medium tracking-[0.26em] text-[#5CB3FF] uppercase">
                    Years active
                  </span>
                  <p className="mt-1 text-sm font-light text-white/90">
                    {PROFILE.yearsActive}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
