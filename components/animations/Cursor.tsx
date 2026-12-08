"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

function subscribePointer() {
  return () => {};
}

function getDesktopPointerSnapshot() {
  return !(
    window.matchMedia("(pointer: coarse)").matches ||
    "ontouchstart" in window
  );
}

function getServerPointerSnapshot() {
  return false;
}

/**
 * Custom electric-blue dot + trailing ring cursor.
 * Automatically disabled on touch devices and when prefers-reduced-motion is active.
 */
export function Cursor() {
  const reducedMotion = useReducedMotion();
  const hasDesktopPointer = useSyncExternalStore(
    subscribePointer,
    getDesktopPointerSnapshot,
    getServerPointerSnapshot
  );
  const enabled = !reducedMotion && hasDesktopPointer;
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!enabled) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let rafId = 0;
    let isHovered = false;
    let isVisible = false;

    const handleMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      isVisible = true;
      if (dotRef.current) {
        dotRef.current.style.opacity = "1";
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.opacity = "1";
      }

      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest("a, button, [role='button'], input, [data-cursor='interactive']")
      );
      if (interactive !== isHovered) {
        isHovered = interactive;
        if (ringRef.current) {
          ringRef.current.dataset.hover = interactive ? "true" : "false";
        }
      }
    };

    const handleLeave = () => {
      isVisible = false;
      if (dotRef.current) dotRef.current.style.opacity = "0";
      if (ringRef.current) ringRef.current.style.opacity = "0";
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      if (ringRef.current && isVisible) {
        const scale = isHovered ? 1.65 : 1;
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${scale})`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[90] h-1.5 w-1.5 rounded-full bg-[#2E9BFF] opacity-0 shadow-[0_0_10px_#2E9BFF] transition-opacity duration-200"
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        data-hover="false"
        className="pointer-events-none fixed top-0 left-0 z-[89] h-7 w-7 rounded-full border border-[#2E9BFF]/55 opacity-0 transition-[opacity,border-color,background-color] duration-200 data-[hover=true]:border-[#5CB3FF] data-[hover=true]:bg-[#2E9BFF]/10"
      />
    </>
  );
}
