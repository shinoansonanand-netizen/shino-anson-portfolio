import type { NavigationItem } from "./types";

export const primaryNavigation: readonly NavigationItem[] = [
  {
    label: "Home",
    href: "/",
    description: "Portfolio overview and entry point",
  },
  {
    label: "About",
    href: "/about",
    description: "Background, education, and areas of interest",
  },
  {
    label: "Experience",
    href: "/experience",
    description: "Roles, technical work, and leadership timeline",
  },
  {
    label: "Projects",
    href: "/projects",
    description: "Selected engineering and creative technology work",
  },
  {
    label: "Skills",
    href: "/skills",
    description: "Technical domains, tooling, and disciplines",
  },
  {
    label: "Achievements",
    href: "/achievements",
    description: "Verified milestones, speaking, and recognitions",
  },
  {
    label: "Contact",
    href: "/contact",
    description: "Configurable channels for collaboration and inquiries",
  },
] as const;
