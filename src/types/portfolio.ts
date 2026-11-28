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

export interface LanguageItem {
  language: string;
  proficiency: string | null;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string | null;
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
  phone: string | null;
  email: string | null;
  resumeUrl: string | null;
  copyrightYear: number;
  languages: LanguageItem[];
  strengths: string[];
  socials: SocialLink[];
}

export interface SkillEntry {
  name: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  accent: "primary" | "secondary";
  items: SkillEntry[];
  status: "verified" | "placeholder";
}

export type ProjectCategory = "All" | "Full-Stack" | "Data & AI" | "CMS & Web";

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  summary: string;
  highlights: string[];
  tags: string[];
  architectureStyle: "microservices" | "fullstack" | "commerce" | "analytics" | "cms";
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
