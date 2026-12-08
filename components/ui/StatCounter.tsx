"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface StatCounterProps {
  value: number;
  suffix?: string;
  label: string;
  sublabel?: string;
}

/**
 * Scroll-triggered count-up stat display.
 */
export function StatCounter({
  value,
  suffix = "",
  label,
  sublabel,
}: StatCounterProps) {
  const reducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const [hasStarted, setHasStarted] = useState(false);
  const [current, setCurrent] = useState(0);

  const displayValue = reducedMotion ? value : current;

  useEffect(() => {
    if (reducedMotion) return;
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHasStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [reducedMotion]);

  useEffect(() => {
    if (!hasStarted || reducedMotion) return;

    const duration = 1400;
    const startTime = performance.now();
    let rafId = 0;

    const step = (now: number) => {
      const elapsed = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      setCurrent(Math.round(value * eased));
      if (elapsed < 1) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [hasStarted, reducedMotion, value]);

  return (
    <div
      ref={containerRef}
      className="clinical-card flex flex-col justify-between p-6 text-left"
    >
      <div className="font-[family-name:var(--font-montserrat)] text-3xl font-light tracking-[0.06em] text-[#2E9BFF] drop-shadow-[0_0_20px_rgba(46,155,255,0.28)] sm:text-4xl">
        {displayValue}
        <span className="text-[#5CB3FF]">{suffix}</span>
      </div>
      <div className="mt-3">
        <div className="font-[family-name:var(--font-montserrat)] text-[10px] font-medium tracking-[0.28em] text-white uppercase">
          {label}
        </div>
        {sublabel && (
          <div className="mt-1 text-xs font-light text-[#8FA3B8]">
            {sublabel}
          </div>
        )}
      </div>
    </div>
  );
}
