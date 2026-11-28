"use client";

import { useEffect, useState } from "react";
import type { SectionId } from "@/types/portfolio";

/**
 * Tracks the currently visible section on the page using IntersectionObserver
 * to provide scrollspy state fallback alongside native CSS :target-current.
 */
export function useActiveSection(
  sectionIds: readonly SectionId[],
  initialSection: SectionId = "home",
): SectionId {
  const [activeSection, setActiveSection] = useState<SectionId>(initialSection);

  useEffect(() => {
    if (typeof window === "undefined" || sectionIds.length === 0) {
      return;
    }

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);

    if (elements.length === 0) {
      return;
    }

    const visibleSections = new Map<SectionId, IntersectionObserverEntry>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id as SectionId;
          if (entry.isIntersecting) {
            visibleSections.set(id, entry);
          } else {
            visibleSections.delete(id);
          }
        }

        if (visibleSections.size > 0) {
          const prioritized = Array.from(visibleSections.entries()).sort(
            ([, a], [, b]) => {
              const aTop = Math.abs(a.boundingClientRect.top);
              const bTop = Math.abs(b.boundingClientRect.top);
              return aTop - bTop;
            },
          );
          const nextActive = prioritized[0]?.[0];
          if (nextActive) {
            setActiveSection(nextActive);
          }
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0, 0.15, 0.4],
      },
    );

    for (const element of elements) {
      observer.observe(element);
    }

    const handleScrollBoundary = () => {
      if (window.scrollY < 48 && sectionIds[0]) {
        setActiveSection(sectionIds[0]);
        return;
      }

      const nearBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 24;
      const lastSection = sectionIds[sectionIds.length - 1];
      if (nearBottom && lastSection) {
        setActiveSection(lastSection);
      }
    };

    window.addEventListener("scroll", handleScrollBoundary, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScrollBoundary);
    };
  }, [sectionIds]);

  return activeSection;
}
