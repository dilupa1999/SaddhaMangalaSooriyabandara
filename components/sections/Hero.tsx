"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDownRight, Play } from "lucide-react";
import { PROFILE, TRANSLATIONS } from "@/data/profile";
import { useLanguage } from "@/hooks/useLanguage";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ensureGsapRegistered, gsap } from "@/lib/gsap";
import { NOIR_BLUR_DATA_URL } from "@/lib/blur";
import { ParticleField } from "@/components/animations/ParticleField";
import { FingerprintSvg } from "@/components/ui/FingerprintSvg";
import { Waveline } from "@/components/ui/Waveline";
import { RoleRotator } from "@/components/ui/RoleRotator";
import { Marquee } from "@/components/ui/Marquee";

interface HeroProps {
  onWatchShowreel: () => void;
}

/**
 * Full-viewport cinematic Hero with letter-staggered reveal, biometric fingerprint SVG,
 * live broadcast waveline, mouse-tracking radial spotlight, 3-layer parallax portrait,
 * ON AIR badge, role rotator, magnetic CTA, and bottom marquee strip.
 */
export function Hero({ onWatchShowreel }: HeroProps) {
  const reducedMotion = useReducedMotion();
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];

  const sectionRef = useRef<HTMLElement>(null);
  const textLayerRef = useRef<HTMLDivElement>(null);
  const portraitLayerRef = useRef<HTMLDivElement>(null);
  const ghostSRef = useRef<HTMLDivElement>(null);
  const glowLayerRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const [magnetic, setMagnetic] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (reducedMotion) return;
    ensureGsapRegistered();

    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      if (textLayerRef.current) {
        gsap.to(textLayerRef.current, {
          y: -65,
          opacity: 0.12,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: 0.55,
          },
        });
      }

      if (portraitLayerRef.current) {
        gsap.to(portraitLayerRef.current, {
          y: 48,
          scale: 1.05,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });
      }

      if (ghostSRef.current) {
        gsap.to(ghostSRef.current, {
          y: -85,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });
      }
    }, sectionRef);

    const onPointerMove = (e: globalThis.MouseEvent) => {
      if (spotlightRef.current) {
        spotlightRef.current.style.background = `radial-gradient(460px circle at ${e.clientX}px ${e.clientY}px, rgba(46, 155, 255, 0.13), transparent 72%)`;
      }
      if (window.innerWidth < 1024) return;
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;

      if (portraitLayerRef.current) {
        gsap.to(portraitLayerRef.current, {
          x: nx * -18,
          yPercent: ny * -1.6,
          duration: 0.9,
          ease: "power2.out",
          overwrite: "auto",
        });
      }
      if (ghostSRef.current) {
        gsap.to(ghostSRef.current, {
          x: nx * 28,
          duration: 1.1,
          ease: "power2.out",
          overwrite: "auto",
        });
      }
      if (glowLayerRef.current) {
        gsap.to(glowLayerRef.current, {
          x: nx * -28,
          y: ny * -20,
          duration: 1.1,
          ease: "power2.out",
          overwrite: "auto",
        });
      }
    };

    window.addEventListener("mousemove", onPointerMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onPointerMove);
      ctx.revert();
    };
  }, [reducedMotion]);

  const handleMagneticMove = (e: MouseEvent<HTMLButtonElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
    setMagnetic({ x: dx, y: dy });
  };

  const scrollToWorks = () => {
    const el = document.getElementById("works");
    if (!el) return;
    const lenis = (window as unknown as { __lenis?: { scrollTo: (el: HTMLElement) => void } })
      .__lenis;
    if (lenis) lenis.scrollTo(el);
    else el.scrollIntoView({ behavior: "smooth" });
  };

  const line1Rest = PROFILE.firstParts.slice(1).split("");
  const line2Chars = PROFILE.lastPart.split("");

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#050B14] pt-24 lg:pt-20"
    >
      {/* Interactive cursor radial spotlight */}
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[5] transition-opacity duration-300"
      />

      {/* Base ambient blue radial glows */}
      <div
        ref={glowLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      >
        <div className="absolute top-[10%] right-[14%] h-[540px] w-[540px] rounded-full bg-[radial-gradient(circle,rgba(46,155,255,0.18)_0%,rgba(46,155,255,0.04)_48%,transparent_72%)] blur-2xl" />
        <div className="absolute bottom-[16%] left-[8%] h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(46,155,255,0.1)_0%,transparent_70%)] blur-3xl" />
      </div>

      {/* Subtle floating blue particles */}
      <ParticleField />

      {/* Low-opacity drifting film-strip silhouette */}
      {!reducedMotion && (
        <motion.div
          aria-hidden="true"
          animate={{ x: ["-4%", "4%", "-4%"], y: ["-2%", "2%", "-2%"] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute right-[20%] bottom-[16%] z-[2] h-48 w-96 opacity-[0.07]"
        >
          <Image
            src="/images/film-strip.webp"
            alt=""
            fill
            sizes="384px"
            className="object-cover mix-blend-screen"
          />
        </motion.div>
      )}

      {/* Giant Ghost "S" watermark (Depth layer 1) */}
      <div
        ref={ghostSRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-[10%] right-[4%] z-[3] select-none font-[family-name:var(--font-montserrat)] text-[260px] leading-none font-semibold text-[#2E9BFF]/[0.08] sm:text-[350px] lg:top-[6%] lg:right-[6%] lg:text-[430px]"
      >
        S
      </div>

      {/* Animated SVG Fingerprint ("Angili Salakuna" nod) behind portrait */}
      <div className="pointer-events-none absolute top-[14%] right-[4%] z-[4] h-[340px] w-[340px] opacity-65 sm:h-[440px] sm:w-[440px] lg:right-[10%] lg:h-[520px] lg:w-[520px]">
        <FingerprintSvg className="h-full w-full" />
      </div>

      {/* Preserved Hero Portrait (Depth layer 2) */}
      <motion.div
        ref={portraitLayerRef}
        initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 1.05 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.25, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-0 z-[6] lg:left-[28%]"
      >
        <div className="relative h-full w-full">
          <Image
            src={PROFILE.heroPortraitImage}
            alt="Saddha Mangala Sooriyabandara portrait in studio lighting"
            fill
            preload
            fetchPriority="high"
            sizes="(max-width: 1024px) 100vw, 72vw"
            placeholder="blur"
            blurDataURL={NOIR_BLUR_DATA_URL}
            className="object-cover object-[56%_22%] opacity-38 sm:opacity-50 lg:object-[54%_18%] lg:opacity-92"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#050B14] via-[#050B14]/78 to-transparent lg:via-[#050B14]/42" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050B14] via-transparent to-[#050B14]/75" />
          <div className="absolute inset-0 bg-gradient-to-l from-[#050B14]/82 via-transparent to-transparent" />
        </div>
      </motion.div>

      {/* Main Hero Text Content */}
      <div
        ref={textLayerRef}
        className="relative z-20 mx-auto flex w-full max-w-7xl flex-1 items-center px-6 py-10 sm:px-10 lg:px-14"
      >
        <div className="max-w-2xl">
          {/* Top badge row: ON AIR live badge + category label */}
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="flex flex-wrap items-center gap-4"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#08111D]/80 px-3 py-1 font-[family-name:var(--font-montserrat)] text-[9px] font-medium tracking-[0.28em] text-white uppercase backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#2E9BFF] ring-1 ring-red-400" />
              </span>
              ON AIR
            </span>
            <p className="font-[family-name:var(--font-montserrat)] text-[10px] font-light tracking-[0.34em] text-[#8FA3B8] uppercase sm:text-[11px]">
              {PROFILE.heroLabel}
            </p>
          </motion.div>

          {/* Giant Name Lockup with boxed S */}
          <h1 className="mt-6 space-y-2">
            <span className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <motion.span
                initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.55, delay: 0.65 }}
                className="inline-flex h-12 w-12 items-center justify-center border-[2.5px] border-white/95 shadow-[0_0_24px_rgba(46,155,255,0.2)] sm:h-16 sm:w-16"
              >
                <span className="font-[family-name:var(--font-montserrat)] text-2xl font-medium text-white sm:text-4xl">
                  S
                </span>
              </motion.span>

              <span className="flex flex-wrap overflow-hidden font-[family-name:var(--font-montserrat)] text-2xl leading-none font-light tracking-[0.24em] text-white uppercase sm:text-4xl lg:text-5xl">
                {line1Rest.map((char, idx) => (
                  <motion.span
                    key={`l1-${idx}`}
                    initial={reducedMotion ? { y: 0, opacity: 1 } : { y: "110%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.72 + idx * 0.025,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="inline-block"
                  >
                    {char === " " ? "\u00A0" : char}
                  </motion.span>
                ))}
              </span>
            </span>

            <span className="flex flex-wrap overflow-hidden pt-1 font-[family-name:var(--font-montserrat)] text-xl leading-none font-medium tracking-[0.26em] text-white/90 uppercase sm:text-3xl lg:text-[34px]">
              {line2Chars.map((char, idx) => (
                <motion.span
                  key={`l2-${idx}`}
                  initial={reducedMotion ? { y: 0, opacity: 1 } : { y: "110%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 0.55,
                    delay: 0.9 + idx * 0.022,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="inline-block"
                >
                  {char}
                </motion.span>
              ))}
            </span>
          </h1>

          {/* Sinhala Name beneath */}
          <motion.p
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.05 }}
            className="mt-3 font-[family-name:var(--font-sinhala)] text-sm font-normal tracking-wide text-[#5CB3FF] sm:text-base"
          >
            {PROFILE.sinhalaName}
          </motion.p>

          {/* Broadcast Signal Waveline */}
          <div className="mt-2">
            <Waveline />
          </div>

          {/* Role Rotator */}
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.12 }}
            className="mt-4"
          >
            <RoleRotator />
          </motion.div>

          {/* Tagline */}
          <motion.p
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.2 }}
            className={`mt-4 max-w-md text-sm font-light leading-relaxed text-[#8FA3B8] sm:text-base ${
              lang === "si" ? "font-[family-name:var(--font-sinhala)]" : ""
            }`}
          >
            {t.tagline}
          </motion.p>

          {/* Two CTA Buttons */}
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.32 }}
            className="mt-7 flex flex-wrap items-center gap-6"
          >
            <button
              type="button"
              onClick={scrollToWorks}
              onMouseMove={handleMagneticMove}
              onMouseLeave={() => setMagnetic({ x: 0, y: 0 })}
              style={{
                transform: `translate3d(${magnetic.x}px, ${magnetic.y}px, 0)`,
              }}
              className="inline-flex items-center gap-2.5 rounded-lg bg-[#2E9BFF] px-5 py-3 font-[family-name:var(--font-montserrat)] text-[10px] font-medium tracking-[0.26em] text-white uppercase shadow-[0_0_26px_rgba(46,155,255,0.45)] transition-all duration-200 hover:bg-[#5CB3FF] hover:shadow-[0_0_36px_rgba(92,179,255,0.65)] focus-visible:outline-2 focus-visible:outline-white"
            >
              <span>VIEW MY WORKS</span>
              <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onWatchShowreel}
              className="group inline-flex items-center gap-3.5 focus-visible:outline-2 focus-visible:outline-[#2E9BFF]"
            >
              <span className="relative flex h-11 w-11 items-center justify-center rounded-full border border-[#2E9BFF]/75 text-white transition-all duration-300 group-hover:border-[#5CB3FF] group-hover:bg-[#2E9BFF] group-hover:shadow-[0_0_24px_rgba(46,155,255,0.6)]">
                {!reducedMotion && (
                  <span className="pointer-events-none absolute inset-0 rounded-full border border-[#2E9BFF]/60 opacity-0 group-hover:animate-ping" />
                )}
                <Play
                  className="ml-0.5 h-3.5 w-3.5 fill-current text-[#5CB3FF] transition-colors group-hover:text-white"
                  aria-hidden="true"
                />
              </span>
              <span className="font-[family-name:var(--font-montserrat)] text-[10px] font-medium tracking-[0.28em] text-[#2E9BFF] uppercase transition-colors group-hover:text-[#5CB3FF]">
                WATCH SHOWREEL
              </span>
            </button>
          </motion.div>

          {/* Count-in summary line fading in last */}
          <motion.p
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.55 }}
            className="mt-7 font-[family-name:var(--font-montserrat)] text-[10px] tracking-[0.3em] text-[#4A6580] uppercase"
          >
            30+ YEARS • 25+ TELEDRAMAS • 400+ EPISODES
          </motion.p>
        </div>
      </div>

      {/* Scroll-down mouse indicator + Bottom Marquee */}
      <div className="relative z-20 flex flex-col items-center gap-4">
        <div
          aria-hidden="true"
          className="hidden flex-col items-center gap-1.5 sm:flex"
        >
          <div className="flex h-7 w-4 justify-center rounded-full border border-white/25 pt-1.5">
            <motion.span
              animate={reducedMotion ? undefined : { y: [0, 8, 0], opacity: [1, 0.25, 1] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="h-1.5 w-1 rounded-full bg-[#2E9BFF]"
            />
          </div>
        </div>
        <Marquee />
      </div>
    </section>
  );
}
