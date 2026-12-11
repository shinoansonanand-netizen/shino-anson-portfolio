import { projectsData } from "./projects";
import { skillCategoriesData } from "./skills";
import type { ProfileConfig } from "./types";

/**
 * Centralized editable personal profile configuration for Shino Anson.
 *
 * Only verified personal details, project summaries, and technologies are
 * populated here. Unverified contact details, dates, certifications,
 * experience titles, repository URLs, live demo URLs, and statistics remain
 * null or empty until explicitly verified.
 */
export const profileConfig: ProfileConfig = {
  name: "Shino Anson",
  wordmark: "SHINO.",
  education: {
    field: "Artificial Intelligence and Data Science",
    department: "Department of Artificial Intelligence and Data Science",
    course: "B.Tech, Artificial Intelligence and Data Science",
    institution: "St. Joseph's College of Engineering",
    location: "Chennai",
    period: "August 2025 to May 2029",
    degree: "B.Tech, Artificial Intelligence and Data Science",
  },
  aboutIntro:
    "I'm Shino Anson, an Artificial Intelligence and Data Science student with a passion for technology, software development and building meaningful digital experiences.",
  journey: [
    {
      id: "kuwait",
      step: "01",
      location: "Kuwait",
      title: "Childhood Roots",
      summary:
        "Growing up in Kuwait shaped an early curiosity for technology, design, and diverse perspectives.",
      accent: "cyan",
    },
    {
      id: "nagercoil",
      step: "02",
      location: "Nagercoil, Tamil Nadu",
      title: "Native Connection",
      summary:
        "Grounded in native roots from Nagercoil, Tamil Nadu — carrying a strong sense of family, community, and purpose.",
      accent: "violet",
    },
    {
      id: "chennai",
      step: "03",
      location: "Chennai, Tamil Nadu",
      title: "Educational Journey",
      summary:
        "Pursuing Artificial Intelligence and Data Science at St. Joseph's College of Engineering, Chennai.",
      accent: "cyan",
    },
    {
      id: "technology",
      step: "04",
      location: "Software & Creative Tech",
      title: "Building Digital Experiences",
      summary:
        "Channeling curiosity into software engineering, full-stack systems, AI exploration, and interactive user experiences.",
      accent: "violet",
    },
  ],
  philosophy: [
    {
      id: "clarity",
      title: "Clarity First",
      description:
        "Good software removes friction. Whether designing a UI flow or structuring data, clarity always beats unnecessary complexity.",
    },
    {
      id: "craft",
      title: "Craft & Interaction",
      description:
        "Combining solid engineering fundamentals with thoughtful typography, subtle motion, and responsive design that feels alive.",
    },
    {
      id: "curiosity",
      title: "Continuous Learning",
      description:
        "Exploring across Artificial Intelligence, Data Science, full-stack web tools, and desktop media applications by building real projects.",
    },
  ],
  leadership: {
    clubName: "St Josephs Chennai Toastmasters Club",
    summary:
      "Active engagement in Toastmasters has strengthened how I communicate technical ideas, mentor peers, contribute to club newsletters, and grow through structured public speaking.",
    roles: [
      {
        id: "toastmasters-charter-member",
        organization: "St Josephs Chennai Toastmasters Club",
        role: "Charter Member",
        period: "October 2025 to Present",
        location: null,
        summary: null,
      },
      {
        id: "data-analytics-club-ads",
        organization: "Data Analytics Club ADS",
        role: "Script Writer",
        period: "July 2026 to Present",
        location: null,
        summary: null,
      },
      {
        id: "acmegrade-campus-ambassador",
        organization: "Acmegrade",
        role: "Campus Ambassador",
        period: "December 2025 to March 2026",
        location: null,
        summary: null,
      },
    ],
    highlights: [
      {
        id: "mentoring-newsletter",
        title: "Mentoring & Newsletter",
        description:
          "Supporting fellow speakers through mentoring and contributing to club newsletter responsibilities.",
      },
      {
        id: "public-speaking",
        title: "Public Speaking",
        description:
          "Building confidence on stage and connecting clearly with diverse audiences.",
      },
      {
        id: "speech-development",
        title: "Speech Development",
        description:
          "Iterating on narrative structure, clarity, vocal delivery, and thoughtful storytelling.",
      },
      {
        id: "leadership-growth",
        title: "Communication & Leadership Growth",
        description:
          "Developing collaborative leadership skills that carry directly into engineering teams.",
      },
    ],
  },
  interests: [
    "Full-stack development",
    "Artificial Intelligence",
    "Data Science",
    "Software engineering",
    "Creative technology",
  ],
  heroHighlights: [
    "Full-Stack Development",
    "Artificial Intelligence",
    "Data Science",
    "Creative Technology",
  ],
  technologies: [
    { name: "React", category: "Frontend", accent: "cyan" },
    { name: "Next.js", category: "Frontend", accent: "violet" },
    { name: "TypeScript", category: "Frontend", accent: "cyan" },
    { name: "Python", category: "Backend", accent: "violet" },
    { name: "Flask", category: "Backend", accent: "cyan" },
    { name: "MySQL", category: "Database", accent: "violet" },
    { name: "Tailwind CSS", category: "Styling", accent: "cyan" },
    { name: "Git", category: "Tooling", accent: "violet" },
  ],
  skillCategories: skillCategoriesData,
  projects: projectsData,
  media: {
    portrait: {
      src: "/images/shino-profile.jpg",
      width: 912,
      height: 900,
      alt: "Portrait of Shino Anson wearing a navy suit and black-framed glasses",
      role: "portrait",
      caption: "Professional portrait",
    },
    speaking: {
      src: "/images/shino-speaking.jpg",
      width: 767,
      height: 1024,
      alt: "Shino Anson speaking on stage with a handheld microphone",
      role: "speaking",
      caption: "Public speaking",
    },
    animeHero: {
      src: "/images/shino-anime-hero.png",
      width: 1024,
      height: 1024,
      alt: "Anime-style illustration of Shino Anson coding at dual monitors in a dark neon-lit developer workspace wearing black glasses, dark hoodie, and headphones",
      role: "anime-hero",
      caption: "Shino Anson — Anime Developer Workspace",
      isGeneratedIllustration: true,
    },
    miniChibiSrc: "/images/shino-mini-chibi.png",
  },
  experience: [
    {
      id: "nptc-intern",
      category: "internship",
      organization: "NPTC",
      role: "Intern",
      period: "December 2026 to Present",
      location: "Kuwait",
      summary: null,
      highlights: [],
      tags: [],
    },
    {
      id: "dj-inspection-middle-east",
      category: "internship",
      organization: "DJ Inspection Middle East",
      role: "Data Analyst Intern",
      period: "June 2026 to July 2026",
      location: "Kuwait",
      summary: null,
      highlights: [],
      tags: [],
    },
    {
      id: "cognifyz-technologies",
      category: "professional",
      organization: "Cognifyz Technologies",
      role: "Data Analyst",
      period: "January 2026 to March 2026",
      location: null,
      summary: null,
      highlights: [],
      tags: [],
    },
    {
      id: "skill-mentor",
      category: "professional",
      organization: "SKILL MENTOR",
      role: "Data Analyst",
      period: "January 2026",
      location: null,
      summary: null,
      highlights: [],
      tags: [],
    },
    {
      id: "tamizhan-skills",
      category: "internship",
      organization: "Tamizhan Skills",
      role: "Data Analyst Intern",
      period: "December 2025 to January 2026",
      location: null,
      summary: null,
      highlights: [],
      tags: [],
    },
  ],
  achievements: [
    {
      id: "toastmasters-charter-milestone",
      category: "leadership",
      badgeLabel: "Toastmasters Leadership",
      title: "Charter Member — St Josephs Chennai Toastmasters Club",
      organization: "St Josephs Chennai Toastmasters Club",
      period: "October 2025 to Present",
      summary:
        "Contributing as a Charter Member through public speaking, speech development, peer mentoring, and club newsletter responsibilities.",
      sourceNote: "Verified LinkedIn & Leadership Profile",
      linkedRoute: "/experience",
    },
    {
      id: "btech-aids-milestone",
      category: "academic",
      badgeLabel: "Academic Milestone",
      title: "B.Tech, Artificial Intelligence and Data Science",
      organization: "St. Joseph's College of Engineering, Chennai",
      period: "August 2025 to May 2029",
      summary:
        "Pursuing undergraduate engineering studies focused on Artificial Intelligence, Data Science, and software systems.",
      sourceNote: "Verified LinkedIn Education",
      linkedRoute: "/about",
    },
    {
      id: "industry-analytics-milestones",
      category: "industry",
      badgeLabel: "Industry Experience",
      title: "Internships & Data Analyst Roles Across Organizations",
      organization:
        "NPTC · DJ Inspection Middle East · Cognifyz Technologies · SKILL MENTOR · Tamizhan Skills",
      period: "December 2025 to Present",
      summary:
        "Gained practical industry exposure through internship and Data Analyst roles across five organizations, including Kuwait-based internships at NPTC and DJ Inspection Middle East.",
      sourceNote: "Verified LinkedIn Experience",
      linkedRoute: "/experience",
    },
    {
      id: "campus-club-contributions",
      category: "leadership",
      badgeLabel: "Campus Involvement",
      title: "Script Writer & Campus Ambassador",
      organization: "Data Analytics Club ADS · Acmegrade",
      period: "December 2025 to Present",
      summary:
        "Active student community contributions as Script Writer at Data Analytics Club ADS (July 2026 to Present) and Campus Ambassador at Acmegrade (December 2025 to March 2026).",
      sourceNote: "Verified LinkedIn Leadership & Activities",
      linkedRoute: "/experience",
    },
  ],
  certifications: [],
  contact: {
    email: "shinoansonanand@gmail.com",
    phone: {
      display: "+91 81227 95064",
      href: "tel:+918122795064",
    },
    location: null,
    availability: null,
    resumePath: null,
  },
  socials: [
    {
      platform: "LinkedIn",
      label: "linkedin.com/in/shino-anson",
      url: "https://www.linkedin.com/in/shino-anson/",
    },
  ],
};
