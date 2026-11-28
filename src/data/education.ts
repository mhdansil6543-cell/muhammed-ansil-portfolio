import type { CertificationItem, EducationItem } from "@/types/portfolio";

export const EDUCATION_DATA: EducationItem[] = [
  {
    id: "bca-fyugp",
    degree:
      "Bachelor of Computer Applications (BCA) — Four-Year Undergraduate Programme (FYUGP)",
    institution: "MES Kalladi College, Mannarkkad",
    period: "2024 – 2028 (Expected)",
    field: "Computer Applications",
    summary:
      "Undergraduate degree focused on software engineering, relational databases, web development, data structures, and applied computing.",
    status: "verified",
  },
  {
    id: "higher-secondary",
    degree: "Higher Secondary – Computer Commerce",
    institution: "PMSAHSS Elankur",
    period: "2022 – 2024",
    field: "Computer Commerce",
    summary:
      "Higher secondary concentration combining computer science foundations with commerce principles.",
    status: "verified",
  },
];

export const CERTIFICATIONS_DATA: CertificationItem[] = [
  {
    id: "cert-adca",
    title: "Advanced Diploma in Computer Applications (ADCA)",
    issuer: "Sree Sankaracharya Institution, Manjeri",
  },
  {
    id: "cert-skilluno",
    title: "Full Stack Development",
    issuer: "SkillUno Academy",
  },
  {
    id: "cert-cloud",
    title: "Introduction to Cloud",
    issuer: "Online Course",
  },
  {
    id: "cert-python-101",
    title: "Python 101 for Data Science",
    issuer: "Cognitive Class AI",
  },
  {
    id: "cert-data-analysis",
    title: "Data Analysis in Python",
    issuer: null,
  },
  {
    id: "cert-cpp",
    title: "C++ Programming",
    issuer: "Saylor.org",
  },
];
