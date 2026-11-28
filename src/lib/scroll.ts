import type { SectionId } from "@/types/portfolio";

/**
 * Smoothly scrolls to a portfolio section while respecting user reduced-motion preferences
 * and moving keyboard focus to the target landmark/section for assistive navigation.
 */
export function scrollToSection(sectionId: SectionId): void {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return;
  }

  const target = document.getElementById(sectionId);
  if (!target) {
    return;
  }

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  target.scrollIntoView({
    behavior: prefersReducedMotion ? "auto" : "smooth",
    block: "start",
  });

  if (window.location.hash !== `#${sectionId}`) {
    window.history.replaceState(null, "", `#${sectionId}`);
  }

  target.focus({ preventScroll: true });
}
