import type { SkillGroup } from "@/types/portfolio";

export const SKILLS_DATA: SkillGroup[] = [
  {
    id: "backend-apis",
    title: "Backend & APIs",
    description:
      "Server-side application architecture, RESTful service endpoints, asynchronous task queues, and multi-framework backend workflows.",
    accent: "primary",
    status: "verified",
    items: [
      { name: "Python" },
      { name: "Django" },
      { name: "Django REST Framework" },
      { name: "Node.js" },
      { name: "PHP" },
      { name: "Laravel" },
      { name: "REST APIs" },
      { name: "JSON" },
      { name: "Redis" },
      { name: "Celery" },
    ],
  },
  {
    id: "frontend-ui",
    title: "Frontend & UI/UX",
    description:
      "Modular React user interfaces, responsive cross-device layout architecture, and interactive UI design systems.",
    accent: "secondary",
    status: "verified",
    items: [
      { name: "React.js" },
      { name: "JavaScript" },
      { name: "HTML5" },
      { name: "CSS3" },
      { name: "Tailwind CSS" },
      { name: "Bootstrap" },
      { name: "Figma" },
      { name: "Responsive Web Design" },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    description:
      "Relational database schema design, SQL querying, and backend data-management workflows.",
    accent: "primary",
    status: "verified",
    items: [
      { name: "PostgreSQL" },
      { name: "MySQL" },
      { name: "SQLite" },
      { name: "SQL" },
    ],
  },
  {
    id: "devops-cms",
    title: "Containers, Dev Tools & CMS",
    description:
      "Containerized full-stack environments, API verification, version control workflows, and enterprise CMS delivery.",
    accent: "secondary",
    status: "verified",
    items: [
      { name: "Docker" },
      { name: "Git" },
      { name: "GitHub" },
      { name: "Vite" },
      { name: "npm" },
      { name: "Postman" },
      { name: "VS Code" },
      { name: "WordPress" },
      { name: "Drupal" },
      { name: "XAMPP" },
    ],
  },
  {
    id: "data-cv",
    title: "Data & Computer Vision",
    description:
      "Structured dataset processing, retail analytics views, and real-time computer vision landmark detection.",
    accent: "primary",
    status: "verified",
    items: [
      { name: "Pandas" },
      { name: "NumPy" },
      { name: "OpenCV" },
      { name: "MediaPipe" },
      { name: "AI & ML Fundamentals" },
    ],
  },
];
