"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useActiveSection, type SectionId } from "@/hooks/useActiveSection";
import { useLanguage } from "@/hooks/useLanguage";
import {
  InstagramIcon,
  XTwitterIcon,
  YoutubeIcon,
} from "@/components/ui/SocialIcons";

const NAV_ITEMS: { label: string; target: SectionId }[] = [
  { label: "HOME", target: "home" },
  { label: "ABOUT", target: "about" },
  { label: "JOURNEY", target: "journey" },
  { label: "WORKS", target: "works" },
  { label: "AWARDS", target: "awards" },
  { label: "CONTACT", target: "contact" },
];

/**
 * Fixed top navigation bar: transparent at top -> blurred dark glass on scroll.
 * Features boxed S monogram, active-underlined links, EN / සිං toggle, and mobile fullscreen drawer.
 */
export function Navbar() {
  const activeSection = useActiveSection();
  const { lang, toggleLang } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (target: SectionId) => {
    setMobileOpen(false);
    const el = document.getElementById(target);
    if (!el) return;
    const lenis = (window as unknown as { __lenis?: { scrollTo: (el: HTMLElement) => void } })
      .__lenis;
    if (lenis) {
      lenis.scrollTo(el);
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-white/[0.06] bg-[#050B14]/80 py-3.5 backdrop-blur-md"
            : "bg-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 sm:px-10 lg:px-14">
          {/* Left: Square-outlined S monogram */}
          <button
            type="button"
            onClick={() => scrollTo("home")}
            aria-label="Saddha Mangala Sooriyabandara Home"
            className="group flex h-8 w-8 items-center justify-center border border-white/85 transition-all duration-300 hover:border-[#2E9BFF] hover:shadow-[0_0_16px_rgba(46,155,255,0.45)] focus-visible:outline-2 focus-visible:outline-[#2E9BFF]"
          >
            <span className="font-[family-name:var(--font-montserrat)] text-sm font-medium text-white transition-colors group-hover:text-[#5CB3FF]">
              S
            </span>
          </button>

          {/* Center: Desktop nav links */}
          <nav aria-label="Primary Navigation" className="hidden items-center gap-7 lg:flex xl:gap-9">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.target;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => scrollTo(item.target)}
                  className={`relative py-1 font-[family-name:var(--font-montserrat)] text-[10px] font-medium tracking-[0.26em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-[#2E9BFF] ${
                    isActive ? "text-white" : "text-[#8FA3B8] hover:text-white"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="portfolio-nav-underline"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute right-0 -bottom-0.5 left-0 h-[1.5px] bg-[#2E9BFF] shadow-[0_0_8px_#2E9BFF]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right: Language toggle + social placeholders + mobile button */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={toggleLang}
              aria-label="Toggle language between English and Sinhala"
              className="rounded-md border border-white/15 bg-[#08111D]/70 px-2.5 py-1 font-[family-name:var(--font-montserrat)] text-[10px] tracking-[0.18em] text-[#8FA3B8] transition hover:border-[#2E9BFF]/60 hover:text-white focus-visible:outline-2 focus-visible:outline-[#2E9BFF]"
            >
              <span className={lang === "en" ? "text-[#5CB3FF]" : ""}>EN</span>
              <span className="mx-1 text-white/30">/</span>
              <span className={`font-[family-name:var(--font-sinhala)] ${lang === "si" ? "text-[#5CB3FF]" : ""}`}>
                සිං
              </span>
            </button>

            <div className="hidden items-center gap-3.5 sm:flex">
              <a
                href="#contact"
                aria-label="Instagram"
                className="text-white/70 transition hover:text-[#2E9BFF]"
              >
                <InstagramIcon className="h-3.5 w-3.5" />
              </a>
              <a
                href="#contact"
                aria-label="X (Twitter)"
                className="text-white/70 transition hover:text-[#2E9BFF]"
              >
                <XTwitterIcon className="h-3.5 w-3.5" />
              </a>
              <a
                href="#contact"
                aria-label="YouTube"
                className="text-white/70 transition hover:text-[#2E9BFF]"
              >
                <YoutubeIcon className="h-4 w-4" />
              </a>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="flex h-9 w-9 items-center justify-center rounded-md border border-white/10 text-white transition hover:border-[#2E9BFF]/60 lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Mobile Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 z-[65] flex flex-col justify-between bg-[#050B14]/96 px-8 py-8 backdrop-blur-xl lg:hidden"
          >
            <div className="flex items-center justify-between">
              <div className="flex h-8 w-8 items-center justify-center border border-white/85">
                <span className="font-[family-name:var(--font-montserrat)] text-sm font-medium text-white">
                  S
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="flex h-9 w-9 items-center justify-center rounded-md border border-white/15 text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <nav aria-label="Mobile Navigation" className="flex flex-col gap-5">
              {NAV_ITEMS.map((item, idx) => (
                <motion.button
                  key={item.label}
                  type="button"
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * idx, duration: 0.3 }}
                  onClick={() => scrollTo(item.target)}
                  className="text-left font-[family-name:var(--font-montserrat)] text-2xl font-light tracking-[0.28em] text-white uppercase transition hover:text-[#2E9BFF]"
                >
                  {item.label}
                </motion.button>
              ))}
            </nav>

            <div className="flex items-center justify-between border-t border-white/10 pt-5">
              <span className="font-[family-name:var(--font-sinhala)] text-xs text-[#5CB3FF]">
                සද්ධා මංගල සුරියබණ්ඩාර
              </span>
              <span className="font-[family-name:var(--font-montserrat)] text-[9px] tracking-[0.28em] text-[#4A6580] uppercase">
                SINCE 1994
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
