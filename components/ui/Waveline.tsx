"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const WAVE_PATH =
  "M0 16 L84 16 L96 16 L104 10 L111 22 L119 3 L127 29 L135 6 L143 24 L151 12 L159 18 L168 16 L320 16";

/**
 * Live broadcast-signal / waveform line rendered beneath the Hero name.
 */
export function Waveline({ className = "" }: { className?: string }) {
  const reducedMotion = useReducedMotion();

  return (
    <div className={`relative w-full max-w-[360px] sm:max-w-[420px] ${className}`}>
      <svg
        viewBox="0 0 320 32"
        className="h-7 w-full overflow-visible"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <filter id="wave-glow" x="-15%" y="-60%" width="130%" height="220%">
            <feGaussianBlur stdDeviation="2.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <path
          d={WAVE_PATH}
          stroke="rgba(46, 155, 255, 0.22)"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        <motion.path
          d={WAVE_PATH}
          stroke="#2E9BFF"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#wave-glow)"
          initial={reducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.5, delay: 1.0, ease: [0.22, 1, 0.36, 1] }}
        />

        {!reducedMotion && (
          <motion.path
            d={WAVE_PATH}
            stroke="#8FD0FF"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="36 300"
            filter="url(#wave-glow)"
            animate={{ strokeDashoffset: [336, -36] }}
            transition={{
              duration: 2.6,
              repeat: Infinity,
              ease: "linear",
              repeatDelay: 0.35,
            }}
          />
        )}
      </svg>
    </div>
  );
}
