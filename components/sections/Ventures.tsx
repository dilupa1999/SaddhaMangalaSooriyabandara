"use client";

import Image from "next/image";
import { Building2, Heart, ImageIcon } from "lucide-react";
import { PROFILE, TRANSLATIONS, VENTURES } from "@/data/profile";
import { GALLERY_SLOTS } from "@/data/works";
import { useLanguage } from "@/hooks/useLanguage";
import { SectionReveal } from "@/components/animations/SectionReveal";
import { NOIR_BLUR_DATA_URL } from "@/lib/blur";

/**
 * Showcases creative ventures (IMPAS, Fingerprint Media Solutions, Maathra Productions),
 * tasteful family/personal context, and archive photo placeholder slots.
 */
export function Ventures() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];

  return (
    <section
      aria-label="Ventures, Personal Note, and Archive Slots"
      className="relative overflow-hidden border-t border-white/[0.04] bg-[#08111D]/60 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <SectionReveal>
          <div className="mb-12">
            <span className="font-[family-name:var(--font-montserrat)] text-[10px] tracking-[0.35em] text-[#2E9BFF] uppercase">
              INSTITUTIONS & STUDIOS
            </span>
            <h2
              className={`mt-2 font-[family-name:var(--font-montserrat)] text-xl font-light tracking-[0.28em] text-white uppercase sm:text-2xl ${
                lang === "si" ? "font-[family-name:var(--font-sinhala)] tracking-normal" : ""
              }`}
            >
              {t.venturesTitle}{" "}
              <span className="text-[#2E9BFF]">{t.venturesHighlight}</span>
            </h2>
            <div className="mt-3.5 h-[1.5px] w-10 bg-[#2E9BFF]" />
          </div>
        </SectionReveal>

        {/* Three Venture Cards */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {VENTURES.map((v, idx) => (
            <SectionReveal key={v.id} delay={idx * 0.08}>
              <article className="clinical-card flex h-full flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-[family-name:var(--font-montserrat)] text-[9px] tracking-[0.26em] text-[#2E9BFF] uppercase">
                      {v.tag}
                    </span>
                    <Building2 className="h-4 w-4 text-[#4A6580]" aria-hidden="true" />
                  </div>
                  <h3 className="mt-3 font-[family-name:var(--font-montserrat)] text-sm font-medium tracking-[0.14em] text-white uppercase">
                    {v.name}
                  </h3>
                  <p className="mt-2 text-xs font-medium text-[#5CB3FF]">
                    {v.founded} · {v.role}
                  </p>
                  <p className="mt-3 text-xs font-light leading-relaxed text-[#8FA3B8]">
                    {v.description}
                  </p>
                </div>
              </article>
            </SectionReveal>
          ))}
        </div>

        {/* Brief Tasteful Personal Block */}
        <SectionReveal delay={0.18}>
          <div className="clinical-card mt-8 flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#2E9BFF]/35 bg-[#2E9BFF]/10 text-[#5CB3FF]">
              <Heart className="h-4 w-4" aria-hidden="true" />
            </div>
            <div>
              <span className="font-[family-name:var(--font-montserrat)] text-[9px] tracking-[0.3em] text-[#2E9BFF] uppercase">
                PERSONAL & CREATIVE FAMILY
              </span>
              <p className="mt-1.5 text-sm font-light leading-relaxed text-[#8FA3B8]">
                {PROFILE.personalNote}
              </p>
            </div>
          </div>
        </SectionReveal>

        {/* Archive Photo Placeholder Slots (saddha-gallery-1..6) */}
        <SectionReveal delay={0.22}>
          <div className="mt-14">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-[family-name:var(--font-montserrat)] text-xs font-medium tracking-[0.28em] text-white uppercase">
                ARCHIVE GALLERY SLOTS
              </h3>
              <span className="inline-flex items-center gap-1.5 text-[11px] text-[#4A6580]">
                <ImageIcon className="h-3.5 w-3.5 text-[#2E9BFF]" aria-hidden="true" />
                Ready for real photographs at /public/images/saddha-gallery-1..6.jpg
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {GALLERY_SLOTS.map((slot) => (
                <figure key={slot.id} className="clinical-card overflow-hidden">
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.06]">
                    <Image
                      src={slot.fallbackVisual}
                      alt={slot.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      placeholder="blur"
                      blurDataURL={NOIR_BLUR_DATA_URL}
                      className="object-cover opacity-80"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050B14] via-transparent to-transparent" />
                    <span className="absolute top-3 left-3 rounded border border-white/15 bg-[#050B14]/75 px-2 py-0.5 font-mono text-[9px] text-[#5CB3FF]">
                      {slot.slotFile}
                    </span>
                  </div>
                  <figcaption className="space-y-1 p-4">
                    <p className="font-[family-name:var(--font-montserrat)] text-[11px] font-medium tracking-[0.2em] text-white uppercase">
                      {slot.title}
                    </p>
                    <p className="text-xs font-light text-[#8FA3B8]">
                      {slot.caption}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
