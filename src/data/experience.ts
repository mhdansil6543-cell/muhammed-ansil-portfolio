import type { ExperienceItem } from "@/types/portfolio";

/**
 * Populated with verified work history, roles, and dates once supplied.
 */
export const VERIFIED_EXPERIENCE: ExperienceItem[] = [];

/**
 * Phase 1 timeline placeholder structure without invented organizations,
 * employment dates, or unverified achievements.
 */
export const EXPERIENCE_PLACEHOLDER_SLOTS: ExperienceItem[] = [
  {
    id: "experience-slot-01",
    role: "Verified Role Entry Pending",
    organization: "Organization Name Pending",
    period: "Dates Pending",
    location: null,
    summary:
      "Phase 1 timeline slot prepared for verified role responsibilities, technical scope, and confirmed employment dates.",
    highlights: [
      "Structured slot for verified engineering deliverables",
      "Structured slot for measurable or confirmed project context",
    ],
    status: "placeholder",
  },
  {
    id: "experience-slot-02",
    role: "Additional Experience Slot Pending",
    organization: "Organization Name Pending",
    period: "Dates Pending",
    location: null,
    summary:
      "Reserved timeline entry to preserve chronological layout spacing until verified history is provided.",
    highlights: [
      "Structured slot for verified collaboration and stack details",
    ],
    status: "placeholder",
  },
];

export const EXPERIENCE_DATA: ExperienceItem[] =
  VERIFIED_EXPERIENCE.length > 0
    ? VERIFIED_EXPERIENCE
    : EXPERIENCE_PLACEHOLDER_SLOTS;
