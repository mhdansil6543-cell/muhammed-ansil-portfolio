export type SectionId =
  | "home"
  | "about"
  | "skills"
  | "experience"
  | "projects"
  | "education"
  | "contact";

export interface NavItem {
  id: SectionId;
  label: string;
  href: `#${SectionId}`;
}

export type SocialPlatform = "github" | "linkedin" | "email" | "website";

export interface SocialLink {
  id: string;
  platform: SocialPlatform;
  label: string;
  href: string | null;
  handle: string | null;
  status: "verified" | "pending";
}

export interface PersonalInfo {
  fullName: string;
  shortName: string;
  brandName: string;
  monogram: string;
  portfolioTitle: string;
  roleEyebrow: string;
  roleHeadlinePrimary: string;
  roleHeadlineSecondary: string;
  phaseLabel: string;
  heroSummary: string;
  aboutSummary: string;
  location: string | null;
  availability: string | null;
  email: string | null;
  resumeUrl: string | null;
  copyrightYear: number;
  socials: SocialLink[];
}

export interface SkillEntry {
  name: string;
  note?: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  items: SkillEntry[];
  status: "verified" | "placeholder";
}

export interface ProjectItem {
  id: string;
  title: string;
  summary: string;
  tags: string[];
  repositoryUrl: string | null;
  liveUrl: string | null;
  status: "verified" | "placeholder";
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string | null;
  summary: string;
  highlights: string[];
  status: "verified" | "placeholder";
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  field: string | null;
  summary: string;
  status: "verified" | "placeholder";
}

export interface SiteMetadataConfig {
  siteName: string;
  title: string;
  description: string;
  locale: string;
  keywords: string[];
  author: string;
}
