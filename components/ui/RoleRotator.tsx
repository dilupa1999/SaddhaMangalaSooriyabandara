"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PROFILE } from "@/data/profile";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * Cycles smoothly through Saddha Mangala Sooriyabandara's creative disciplines
 * with a blinking electric-blue broadcast cursor.
 */
export function RoleRotator() {
  const reducedMotion = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % PROFILE.roles.length);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  const currentRole = PROFILE.roles[index];

  return (
    <div className="flex items-center gap-2.5 text-sm sm:text-base">
      <span className="font-[family-name:var(--font-montserrat)] text-[10px] tracking-[0.28em] text-[#4A6580] uppercase">
        ROLE //
      </span>
      <div className="relative h-6 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.span
            key={currentRole}
            initial={reducedMotion ? { opacity: 1 } : { y: 14, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={reducedMotion ? { opacity: 1 } : { y: -14, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center font-[family-name:var(--font-montserrat)] text-xs font-medium tracking-[0.26em] text-[#5CB3FF] uppercase sm:text-sm"
          >
            {currentRole}
            <span
              aria-hidden="true"
              className="ml-1.5 inline-block h-4 w-[2px] animate-pulse bg-[#2E9BFF] shadow-[0_0_8px_#2E9BFF]"
            />
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  );
}
