import type { ProjectItem } from "@/types/portfolio";

/**
 * Populated with verified portfolio projects and confirmed links once supplied.
 */
export const VERIFIED_PROJECTS: ProjectItem[] = [];

/**
 * Phase 1 layout placeholder cards preserving responsive grid geometry
 * without fabricating project claims, repositories, or external links.
 */
export const PROJECT_PLACEHOLDER_SLOTS: ProjectItem[] = [
  {
    id: "project-slot-01",
    title: "Featured Project Slot 01",
    summary:
      "Phase 1 card layout reserved for a verified project case study, architectural highlights, and confirmed demo/source links.",
    tags: ["Case Study Slot", "Verified Stack Pending", "Demo Pending"],
    repositoryUrl: null,
    liveUrl: null,
    status: "placeholder",
  },
  {
    id: "project-slot-02",
    title: "Featured Project Slot 02",
    summary:
      "Phase 1 card layout reserved for a verified application build, technical challenge summary, and verified repository URL.",
    tags: ["Architecture Slot", "Verified Stack Pending", "Repo Pending"],
    repositoryUrl: null,
    liveUrl: null,
    status: "placeholder",
  },
  {
    id: "project-slot-03",
    title: "Featured Project Slot 03",
    summary:
      "Phase 1 card layout reserved for an interactive or engineering showcase once verified metadata is integrated.",
    tags: ["Interactive Slot", "Verified Stack Pending", "Media Pending"],
    repositoryUrl: null,
    liveUrl: null,
    status: "placeholder",
  },
];

export const PROJECTS_DATA: ProjectItem[] =
  VERIFIED_PROJECTS.length > 0 ? VERIFIED_PROJECTS : PROJECT_PLACEHOLDER_SLOTS;
