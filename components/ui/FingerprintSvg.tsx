"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const RIDGE_PATHS = [
  "M140 245 C140 165 200 108 260 108 C320 108 380 165 380 250 C380 315 340 368 272 396",
  "M164 252 C164 180 212 132 260 132 C310 132 356 180 356 254 C356 306 322 352 260 374",
  "M188 258 C188 196 224 156 260 156 C298 156 332 196 332 258 C332 296 304 334 258 350",
  "M212 262 C212 212 236 180 260 180 C286 180 308 212 308 262 C308 292 288 318 258 328",
  "M236 266 C236 232 248 206 260 206 C272 206 284 232 284 266 C284 282 272 296 258 302",
  "M116 255 C116 146 182 82 260 82 C338 82 404 146 404 252 C404 332 356 392 288 420",
  "M94 266 C94 128 168 58 260 58 C352 58 426 128 426 254 C426 350 374 416 304 446",
  "M132 316 C158 368 204 404 260 412",
  "M154 294 C174 342 212 374 256 382",
  "M176 276 C192 316 220 344 252 354",
];

/**
 * Biometric SVG fingerprint nod to "Angili Salakuna".
 * Ridges draw themselves via stroke-dashoffset and breathe softly in electric blue.
 */
export function FingerprintSvg({ className = "" }: { className?: string }) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.svg
      viewBox="0 0 520 520"
      fill="none"
      aria-hidden="true"
      animate={
        reducedMotion
          ? undefined
          : { opacity: [0.32, 0.54, 0.32], scale: [1, 1.025, 1] }
      }
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      className={`pointer-events-none select-none ${className}`}
    >
      <defs>
        <filter id="fp-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {RIDGE_PATHS.map((d, idx) => (
        <motion.path
          key={d}
          d={d}
          stroke={idx % 2 === 0 ? "#2E9BFF" : "#5CB3FF"}
          strokeWidth={idx < 5 ? "1.6" : "1.25"}
          strokeLinecap="round"
          strokeDasharray="480"
          filter="url(#fp-glow)"
          initial={reducedMotion ? { strokeDashoffset: 0 } : { strokeDashoffset: 480 }}
          animate={{ strokeDashoffset: 0 }}
          transition={{
            duration: 1.9,
            delay: 0.4 + idx * 0.08,
            ease: [0.22, 1, 0.36, 1],
          }}
        />
      ))}
    </motion.svg>
  );
}
