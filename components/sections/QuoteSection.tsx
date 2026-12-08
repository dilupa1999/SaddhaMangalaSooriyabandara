"use client";

import { ArrowRight } from "lucide-react";
import { TRANSLATIONS } from "@/data/profile";
import { useLanguage } from "@/hooks/useLanguage";
import { SectionReveal } from "@/components/animations/SectionReveal";

/**
 * Site Motto banner ("Every story begins with a fingerprint.") clearly labeled as a site motto,
 * backed by an oversized ghost S watermark.
 */
export function QuoteSection() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];

  const scrollToContact = () => {
    const el = document.getElementById("contact");
    if (!el) return;
    const lenis = (window as unknown as { __lenis?: { scrollTo: (el: HTMLElement) => void } })
      .__lenis;
    if (lenis) lenis.scrollTo(el);
    else el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      aria-label="Site Motto"
      className="relative overflow-hidden border-t border-white/[0.04] bg-[#050B14] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[8%] bottom-0 h-[360px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(46,155,255,0.14)_0%,transparent_70%)] blur-3xl"
      />

      {/* Giant Ghost "S" watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-4 bottom-[-36px] select-none font-[family-name:var(--font-montserrat)] text-[220px] leading-none font-semibold text-[#2E9BFF]/[0.05] sm:right-10 sm:text-[310px]"
      >
        S
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <SectionReveal>
          <div className="flex flex-col justify-between gap-12 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="font-[family-name:var(--font-montserrat)] text-[10px] font-medium tracking-[0.36em] text-[#2E9BFF] uppercase">
                SITE MOTTO
              </span>
              <p
                className={`mt-4 text-2xl font-light tracking-wide text-white/95 sm:text-3xl ${
                  lang === "si" ? "font-[family-name:var(--font-sinhala)]" : ""
                }`}
              >
                {t.motto}
              </p>
            </div>

            <button
              type="button"
              onClick={scrollToContact}
              className="group inline-flex items-center gap-4 font-[family-name:var(--font-montserrat)] text-[10px] font-medium tracking-[0.34em] text-[#2E9BFF] uppercase transition-colors hover:text-[#5CB3FF] focus-visible:outline-2 focus-visible:outline-[#2E9BFF]"
            >
              <span>CONNECT NOW</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-2"
                aria-hidden="true"
              />
            </button>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
