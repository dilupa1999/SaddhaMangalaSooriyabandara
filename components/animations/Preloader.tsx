"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * Brief editorial preloader featuring the boxed S monogram and broadcast signal waveform
 * before revealing the Hero. Respects prefers-reduced-motion.
 */
export function Preloader() {
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const duration = reducedMotion ? 160 : 1200;
    const timer = window.setTimeout(() => setVisible(false), duration);
    return () => window.clearTimeout(timer);
  }, [reducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="saddha-preloader"
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050B14]"
        >
          <div className="pointer-events-none absolute h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(46,155,255,0.18)_0%,transparent_70%)] blur-2xl" />

          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center gap-6"
          >
            <div className="flex h-16 w-16 items-center justify-center border-2 border-white/90 shadow-[0_0_28px_rgba(46,155,255,0.24)]">
              <span className="font-[family-name:var(--font-montserrat)] text-3xl font-medium tracking-normal text-white">
                S
              </span>
            </div>

            <svg
              viewBox="0 0 220 34"
              className="h-7 w-48 overflow-visible"
              fill="none"
            >
              <motion.path
                d="M0 17 L52 17 L64 17 L72 9 L80 26 L88 4 L96 30 L104 8 L112 24 L120 17 L220 17"
                stroke="#2E9BFF"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0.5 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{
                  duration: reducedMotion ? 0.1 : 0.9,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
            </svg>

            <span className="font-[family-name:var(--font-montserrat)] text-[10px] font-light tracking-[0.42em] text-[#8FA3B8] uppercase">
              ON AIR SINCE 1994
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
