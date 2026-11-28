import type { SkillGroup } from "@/types/portfolio";

/**
 * Populated with verified skills once supplied.
 */
export const VERIFIED_SKILLS: SkillGroup[] = [];

/**
 * Phase 1 structural placeholders defining the responsive layout slots
 * without asserting unverified personal technical proficiencies.
 */
export const SKILL_PLACEHOLDER_SLOTS: SkillGroup[] = [
  {
    id: "skills-slot-frontend",
    title: "Frontend & UI Architecture",
    description:
      "Placeholder slot reserved for verified interface frameworks, styling systems, and component tooling.",
    items: [
      { name: "Verified Framework Slot" },
      { name: "Verified Styling Slot" },
      { name: "Verified Accessibility Slot" },
    ],
    status: "placeholder",
  },
  {
    id: "skills-slot-interactive",
    title: "3D & Interactive Graphics",
    description:
      "Placeholder slot reserved for verified WebGL, spatial graphics, and motion capabilities.",
    items: [
      { name: "Verified 3D Tooling Slot" },
      { name: "Verified Motion Slot" },
      { name: "Verified Shader / Canvas Slot" },
    ],
    status: "placeholder",
  },
  {
    id: "skills-slot-engineering",
    title: "Backend & Engineering Workflow",
    description:
      "Placeholder slot reserved for verified APIs, databases, testing, and deployment workflows.",
    items: [
      { name: "Verified Language Slot" },
      { name: "Verified Platform Slot" },
      { name: "Verified Tooling Slot" },
    ],
    status: "placeholder",
  },
];

export const SKILLS_DATA: SkillGroup[] =
  VERIFIED_SKILLS.length > 0 ? VERIFIED_SKILLS : SKILL_PLACEHOLDER_SLOTS;
