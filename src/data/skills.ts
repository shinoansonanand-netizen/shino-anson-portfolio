import type { SkillCategory } from "./types";

/**
 * Centralized, evidence-backed skills inventory for Shino Anson.
 *
 * Every entry is strictly grounded in verified project case studies,
 * profile configuration, education, or LinkedIn experience/leadership roles.
 * No proficiency percentages, star ratings, or unverified libraries are added.
 */
export const skillCategoriesData: readonly SkillCategory[] = [
  {
    id: "programming-languages",
    title: "Programming Languages",
    shortLabel: "Languages",
    description:
      "Core languages used across frontend applications, backend APIs, and data work.",
    accent: "violet",
    skills: [
      {
        id: "typescript",
        name: "TypeScript",
        context: "Typed frontend application architecture and component systems.",
        source: "Portfolio Architecture & Profile Stack",
        linkedRoute: "/projects",
      },
      {
        id: "python",
        name: "Python",
        context: "Backend API development with Flask and SQLAlchemy modeling.",
        source: "Cognova & Profile Stack",
        linkedRoute: "/projects/cognova",
      },
    ],
  },
  {
    id: "frontend-development",
    title: "Frontend Development",
    shortLabel: "Frontend",
    description:
      "Modern React interfaces, client/server routing, and responsive utility-first styling.",
    accent: "cyan",
    skills: [
      {
        id: "react",
        name: "React (React 18+)",
        context: "Component-driven interfaces for CMS, learning views, and web apps.",
        source: "Cognova & Portfolio",
        linkedRoute: "/projects/cognova",
      },
      {
        id: "nextjs",
        name: "Next.js",
        context: "App Router architecture, static generation, and SEO metadata.",
        source: "Profile Stack & Portfolio",
        linkedRoute: "/",
      },
      {
        id: "react-router",
        name: "React Router",
        context: "Client-side routing and protected administrative views.",
        source: "Cognova",
        linkedRoute: "/projects/cognova",
      },
      {
        id: "tailwind-css",
        name: "Tailwind CSS",
        context: "Responsive design systems, tokens, and dark editorial interfaces.",
        source: "Profile Stack & Portfolio",
        linkedRoute: "/",
      },
    ],
  },
  {
    id: "backend-development",
    title: "Backend Development",
    shortLabel: "Backend",
    description:
      "REST APIs, ORM modeling, authentication, and realtime command contracts.",
    accent: "violet",
    skills: [
      {
        id: "flask",
        name: "Flask",
        context: "Lightweight Python web framework powering course and CMS endpoints.",
        source: "Cognova & Profile Stack",
        linkedRoute: "/projects/cognova",
      },
      {
        id: "flask-sqlalchemy",
        name: "Flask-SQLAlchemy",
        context: "Structured relational ORM models bridging MySQL and SQLite.",
        source: "Cognova",
        linkedRoute: "/projects/cognova",
      },
      {
        id: "jwt-authentication",
        name: "JWT Authentication",
        context: "Token-based authentication protecting administrative CMS routes.",
        source: "Cognova",
        linkedRoute: "/projects/cognova",
      },
      {
        id: "realtime-protocol-api-contract",
        name: "API Contracts & Realtime Command Protocols",
        context:
          "Structured command boundaries coordinating Operator Console and Display Nodes.",
        source: "Event Media Control System",
        linkedRoute: "/projects/event-media-control-system",
      },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    shortLabel: "Databases",
    description:
      "Relational database systems used for structured platforms and local development parity.",
    accent: "cyan",
    skills: [
      {
        id: "mysql",
        name: "MySQL",
        context: "Primary relational storage for structured courses and CMS records.",
        source: "Cognova & Profile Stack",
        linkedRoute: "/projects/cognova",
      },
      {
        id: "sqlite",
        name: "SQLite",
        context: "Lightweight relational compatibility for local development workflows.",
        source: "Cognova",
        linkedRoute: "/projects/cognova",
      },
    ],
  },
  {
    id: "ai-data-science",
    title: "AI & Data Science",
    shortLabel: "AI & Data",
    description:
      "Academic foundation in Artificial Intelligence and Data Science paired with analytics roles.",
    accent: "violet",
    skills: [
      {
        id: "ai-data-science-study",
        name: "Artificial Intelligence & Data Science",
        context:
          "B.Tech academic specialization at St. Joseph's College of Engineering, Chennai.",
        source: "B.Tech Program (2025–2029)",
        linkedRoute: "/about",
      },
      {
        id: "data-analytics",
        name: "Data Analytics",
        context:
          "Applied through Data Analyst and Data Analyst Intern positions across organizations.",
        source: "DJ Inspection Middle East, Cognifyz, SKILL MENTOR, Tamizhan Skills",
        linkedRoute: "/experience",
      },
    ],
  },
  {
    id: "desktop-development",
    title: "Desktop Application Development",
    shortLabel: "Desktop",
    description:
      "Windows desktop shells, embedded playback surfaces, and multi-screen control concepts.",
    accent: "cyan",
    skills: [
      {
        id: "electron-main-process",
        name: "Electron (Main Process)",
        context:
          "Windows desktop lifecycle orchestration and native fullscreen window control.",
        source: "LaptopCast",
        linkedRoute: "/projects/laptopcast",
      },
      {
        id: "dial-browser-playback",
        name: "DIAL Endpoints & Browser Playback Engine",
        context:
          "Sender-receiver cast signaling and embedded YouTubeView playback surfaces.",
        source: "LaptopCast",
        linkedRoute: "/projects/laptopcast",
      },
      {
        id: "multi-screen-media",
        name: "Multi-Screen Event Media Systems",
        context:
          "Operator Console, Display Node separation, and Screen Cards workflow design.",
        source: "Event Media Control System",
        linkedRoute: "/projects/event-media-control-system",
      },
    ],
  },
  {
    id: "developer-tools",
    title: "Developer Tools & Technologies",
    shortLabel: "Tools",
    description:
      "Version control, frontend build tooling, and cloud media storage integrations.",
    accent: "violet",
    skills: [
      {
        id: "git",
        name: "Git",
        context: "Version control and collaborative source management.",
        source: "Profile Stack",
        linkedRoute: "/projects",
      },
      {
        id: "vite",
        name: "Vite",
        context: "Fast frontend dev server and build bundling for React applications.",
        source: "Cognova",
        linkedRoute: "/projects/cognova",
      },
      {
        id: "google-cloud-storage",
        name: "Google Cloud Storage",
        context: "Cloud object storage for decoupled educational media assets.",
        source: "Cognova",
        linkedRoute: "/projects/cognova",
      },
    ],
  },
  {
    id: "communication-leadership",
    title: "Communication & Leadership",
    shortLabel: "Leadership",
    description:
      "Public speaking, peer mentoring, writing, and campus community involvement.",
    accent: "cyan",
    skills: [
      {
        id: "public-speaking-toastmasters",
        name: "Public Speaking & Speech Development",
        context:
          "Structured stage delivery, narrative clarity, and audience engagement.",
        source: "St Josephs Chennai Toastmasters Club",
        linkedRoute: "/experience",
      },
      {
        id: "mentoring-newsletter",
        name: "Mentoring & Club Newsletter",
        context:
          "Supporting fellow club speakers and contributing to club newsletter workflows.",
        source: "St Josephs Chennai Toastmasters Club",
        linkedRoute: "/experience",
      },
      {
        id: "script-writing",
        name: "Script Writing",
        context: "Script Writer role at Data Analytics Club ADS (July 2026 to Present).",
        source: "Data Analytics Club ADS",
        linkedRoute: "/experience",
      },
      {
        id: "campus-ambassador",
        name: "Campus Ambassador",
        context: "Campus Ambassador role at Acmegrade (December 2025 to March 2026).",
        source: "Acmegrade",
        linkedRoute: "/experience",
      },
    ],
  },
];
