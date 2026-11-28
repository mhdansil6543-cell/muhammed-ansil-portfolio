import type { NavItem } from "@/types/portfolio";

export const NAV_ITEMS: NavItem[] = [
  { id: "about", label: "About", href: "#about" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "projects", label: "Work", href: "#projects" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export const FOOTER_SECTION_LINKS: NavItem[] = [
  { id: "home", label: "Home", href: "#home" },
  ...NAV_ITEMS.slice(0, 4),
  { id: "education", label: "Education", href: "#education" },
  { id: "contact", label: "Contact", href: "#contact" },
];
