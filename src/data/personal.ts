import type { PersonalInfo } from "@/types/portfolio";

/**
 * Verified personal metadata for Muhammed Ansil M.
 * Unverified contact handles, locations, and external URLs remain null (`pending`)
 * until verified source details are supplied in a later phase.
 */
export const PERSONAL_INFO: PersonalInfo = {
  fullName: "Muhammed Ansil M",
  shortName: "Ansil",
  monogram: "MA",
  portfolioTitle: "3D Personal Portfolio",
  phaseLabel: "Phase 1 · Architecture & Design System",
  heroSummary:
    "Personal portfolio foundation for Muhammed Ansil M. Built with a modular Next.js App Router architecture and dark design system ready for verified content and interactive 3D scenes.",
  aboutSummary:
    "This section is structured to present Muhammed Ansil M's verified background, engineering focus, and technical journey once confirmed profile copy is provided.",
  location: null,
  availability: null,
  email: null,
  copyrightYear: 2026,
  socials: [
    {
      id: "github",
      platform: "github",
      label: "GitHub",
      href: null,
      handle: null,
      status: "pending",
    },
    {
      id: "linkedin",
      platform: "linkedin",
      label: "LinkedIn",
      href: null,
      handle: null,
      status: "pending",
    },
    {
      id: "email",
      platform: "email",
      label: "Email",
      href: null,
      handle: null,
      status: "pending",
    },
  ],
};
