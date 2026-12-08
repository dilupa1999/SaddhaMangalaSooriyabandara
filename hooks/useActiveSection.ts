"use client";

import { useEffect, useState } from "react";

export type SectionId =
  | "home"
  | "about"
  | "journey"
  | "works"
  | "awards"
  | "contact";

const SECTION_IDS: SectionId[] = [
  "home",
  "about",
  "journey",
  "works",
  "awards",
  "contact",
];

/**
 * Observes primary portfolio sections to highlight active navbar and dot indicators.
 */
export function useActiveSection(): SectionId {
  const [active, setActive] = useState<SectionId>("home");

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActive(visible[0].target.id as SectionId);
        }
      },
      {
        rootMargin: "-22% 0px -38% 0px",
        threshold: [0.1, 0.3, 0.55],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return active;
}
