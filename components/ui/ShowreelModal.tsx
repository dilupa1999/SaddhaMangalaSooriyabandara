"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Film, Volume2, X } from "lucide-react";

interface ShowreelModalProps {
  open: boolean;
  onClose: () => void;
}

/**
 * Modal video placeholder for Saddha Mangala Sooriyabandara's career showreel.
 */
export function ShowreelModal({ open, onClose }: ShowreelModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Saddha Mangala Sooriyabandara Career Showreel"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[85] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md sm:p-8"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-xl border border-[#2E9BFF]/35 bg-[#08111D] shadow-[0_25px_90px_rgba(0,0,0,0.9),0_0_55px_rgba(46,155,255,0.2)]"
          >
            <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-3.5">
              <div className="flex items-center gap-3">
                <Film className="h-4 w-4 text-[#2E9BFF]" aria-hidden="true" />
                <span className="font-[family-name:var(--font-montserrat)] text-[11px] font-medium tracking-[0.3em] text-white uppercase">
                  SHOWREEL // 1994 – PRESENT
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close showreel modal"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-[#8FA3B8] transition hover:border-[#2E9BFF]/60 hover:text-white focus-visible:outline-2 focus-visible:outline-[#2E9BFF]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative aspect-video w-full overflow-hidden bg-[#050B14]">
              <div
                className="absolute inset-0 bg-cover bg-center opacity-55"
                style={{ backgroundImage: "url('/images/studio-lights.webp')" }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050B14] via-[#050B14]/45 to-[#050B14]/70" />

              <div className="relative z-10 flex h-full flex-col justify-between p-6 sm:p-10">
                <div className="flex items-center justify-between text-[10px] tracking-[0.3em] text-[#8FA3B8] uppercase">
                  <span>ARCHIVE REEL // COLOMBO · KANDY</span>
                  <span className="flex items-center gap-2 text-[#5CB3FF]">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#2E9BFF]" />
                    SHOWREEL PLACEHOLDER
                  </span>
                </div>

                <div className="mx-auto max-w-xl text-center">
                  <p className="font-[family-name:var(--font-montserrat)] text-[10px] tracking-[0.38em] text-[#2E9BFF] uppercase">
                    BROADCAST · TELEDRAMA · CINEMA
                  </p>
                  <h3 className="mt-3 font-[family-name:var(--font-montserrat)] text-xl font-light tracking-[0.26em] text-white uppercase sm:text-3xl">
                    THREE DECADES OF STORYTELLING
                  </h3>
                  <p className="mt-3 text-sm font-light leading-relaxed text-[#8FA3B8]">
                    From TNL&apos;s pioneering 1994 newsdesk and Rupavahini&apos;s
                    &ldquo;Angili Salakuna&rdquo; to &ldquo;Haara Kotiya&rdquo; and
                    &ldquo;Nadagamkarayo&rdquo;. Ready for a YouTube or Vimeo embed URL.
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-white/10 pt-4 text-xs text-[#8FA3B8]">
                  <span className="flex items-center gap-2">
                    <Volume2 className="h-4 w-4 text-[#2E9BFF]" aria-hidden="true" />
                    Video Embed Placeholder (HD)
                  </span>
                  <span className="font-[family-name:var(--font-montserrat)] text-[10px] tracking-[0.25em] uppercase text-[#5CB3FF]">
                    MAATHRA · IMPAS
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
