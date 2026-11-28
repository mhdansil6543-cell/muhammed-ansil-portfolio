import type { EducationItem } from "@/types/portfolio";

/**
 * Populated with verified academic credentials and institutions once supplied.
 */
export const VERIFIED_EDUCATION: EducationItem[] = [];

/**
 * Phase 1 placeholder structure without invented degrees, certificates,
 * institutions, or graduation dates.
 */
export const EDUCATION_PLACEHOLDER_SLOTS: EducationItem[] = [
  {
    id: "education-slot-01",
    degree: "Verified Degree / Program Pending",
    institution: "Institution Name Pending",
    period: "Dates Pending",
    field: null,
    summary:
      "Phase 1 academic card slot ready for verified degree details, institution name, study period, and confirmed coursework.",
    status: "placeholder",
  },
  {
    id: "education-slot-02",
    degree: "Verified Academic / Certification Slot Pending",
    institution: "Issuing Body Pending",
    period: "Dates Pending",
    field: null,
    summary:
      "Reserved slot for additional verified academic credentials or confirmed technical certifications.",
    status: "placeholder",
  },
];

export const EDUCATION_DATA: EducationItem[] =
  VERIFIED_EDUCATION.length > 0
    ? VERIFIED_EDUCATION
    : EDUCATION_PLACEHOLDER_SLOTS;
