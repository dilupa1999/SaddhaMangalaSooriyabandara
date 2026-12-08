"use client";

import {
  InstagramIcon,
  XTwitterIcon,
  YoutubeIcon,
} from "@/components/ui/SocialIcons";

const FOOTER_LINKS = [
  { label: "HOME", id: "home" },
  { label: "ABOUT", id: "about" },
  { label: "JOURNEY", id: "journey" },
  { label: "WORKS", id: "works" },
  { label: "AWARDS", id: "awards" },
  { label: "CONTACT", id: "contact" },
];

/**
 * Minimal editorial footer with section links, social placeholders, and public-source attribution.
 */
export function Footer() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const lenis = (window as unknown as { __lenis?: { scrollTo: (el: HTMLElement) => void } })
      .__lenis;
    if (lenis) lenis.scrollTo(el);
    else el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="border-t border-white/[0.06] bg-[#050B14] py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center sm:px-10 lg:px-14">
        <div className="flex items-center gap-4">
          <div className="flex h-7 w-7 items-center justify-center border border-white/75">
            <span className="font-[family-name:var(--font-montserrat)] text-xs font-medium text-white">
              S
            </span>
          </div>
          <p className="text-xs font-light text-[#4A6580]">
            Fan/portfolio site. Content compiled from public sources.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-4">
            {FOOTER_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => scrollTo(link.id)}
                className="font-[family-name:var(--font-montserrat)] text-[9px] tracking-[0.26em] text-[#8FA3B8] uppercase transition hover:text-white"
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-4 border-l border-white/10 pl-5 text-[#8FA3B8]">
            <a
              href="#"
              aria-label="Instagram"
              className="transition hover:text-[#2E9BFF]"
            >
              <InstagramIcon className="h-3.5 w-3.5" />
            </a>
            <a
              href="#"
              aria-label="X (Twitter)"
              className="transition hover:text-[#2E9BFF]"
            >
              <XTwitterIcon className="h-3.5 w-3.5" />
            </a>
            <a
              href="#"
              aria-label="YouTube"
              className="transition hover:text-[#2E9BFF]"
            >
              <YoutubeIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
