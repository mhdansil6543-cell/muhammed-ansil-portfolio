import type { ProjectItem } from "@/types/portfolio";

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "tes-platform",
    title: "TES Platform (Training & Management Web Application)",
    category: "Full-Stack",
    summary:
      "Multi-service training and management platform built with Dockerized environments, PostgreSQL, Redis, Celery background tasks, DRF APIs, and responsive React.js views.",
    highlights: [
      "Contributed to full-stack feature development in a multi-service training and management platform utilizing Dockerized environments, PostgreSQL, Redis, and Celery background tasks.",
      "Implemented role-based access control concepts, RESTful API endpoints with Django REST Framework, and responsive React.js frontend views.",
    ],
    tags: [
      "Python",
      "Django",
      "DRF",
      "React.js",
      "PostgreSQL",
      "Redis",
      "Celery",
      "Docker",
    ],
    architectureStyle: "microservices",
    repositoryUrl: null,
    liveUrl: null,
    status: "verified",
  },
  {
    id: "johnson-ventures",
    title: "Johnson Ventures Full-Stack Web Application",
    category: "Full-Stack",
    summary:
      "Full-stack web platform connecting a component-driven React.js frontend with a Django backend and relational database layer.",
    highlights: [
      "Built a full-stack web platform connecting a component-driven React.js frontend with a Django backend and relational database layer.",
    ],
    tags: ["React.js", "Django", "REST APIs"],
    architectureStyle: "fullstack",
    repositoryUrl: null,
    liveUrl: null,
    status: "verified",
  },
  {
    id: "ecommerce-system",
    title: "E-Commerce Frontend & Backend System",
    category: "Full-Stack",
    summary:
      "Product catalog interfaces, structured page layouts, and backend data-management logic for order and inventory workflows.",
    highlights: [
      "Developed product catalog interfaces, structured page layouts, and backend data-management logic for order and inventory workflows.",
    ],
    tags: ["JavaScript", "HTML5/CSS3", "Backend", "SQL Database"],
    architectureStyle: "commerce",
    repositoryUrl: null,
    liveUrl: null,
    status: "verified",
  },
  {
    id: "retail-sales-analytics",
    title: "Retail Sales Analytics Dashboard",
    category: "Data & AI",
    summary:
      "Data processing and analysis pipeline transforming retail sales datasets into structured analytical views.",
    highlights: [
      "Processed and analyzed retail sales datasets using Python, Pandas, and NumPy to generate structured analytical views.",
    ],
    tags: ["Python", "Pandas", "NumPy"],
    architectureStyle: "analytics",
    repositoryUrl: null,
    liveUrl: null,
    status: "verified",
  },
  {
    id: "enterprise-cms-revamps",
    title: "Enterprise & CMS Web Revamps (CIPL Services, Drupal & Portfolio Sites)",
    category: "CMS & Web",
    summary:
      "Responsive website redesigns and production delivery for CIPL Services and personal/CMS platforms using WordPress and Drupal.",
    highlights: [
      "Redesigned and delivered responsive websites for CIPL Services and personal/CMS platforms using WordPress and Drupal.",
    ],
    tags: ["WordPress", "Drupal", "Responsive Design"],
    architectureStyle: "cms",
    repositoryUrl: null,
    liveUrl: null,
    status: "verified",
  },
];
