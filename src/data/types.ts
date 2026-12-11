export type RoutePath =
  | "/"
  | "/about"
  | "/experience"
  | "/projects"
  | "/skills"
  | "/achievements"
  | "/contact";

export interface NavigationItem {
  readonly label: string;
  readonly href: RoutePath;
  readonly description: string;
}

export interface ProfileAsset {
  readonly src: string;
  readonly width: number;
  readonly height: number;
  readonly alt: string;
  readonly role: "portrait" | "speaking" | "anime-hero" | "mini-chibi";
  readonly caption: string;
  /** True when a generated anime illustration replaces the temporary photo fallback */
  readonly isGeneratedIllustration?: boolean;
}

export interface EducationEntry {
  readonly field: string;
  readonly department: string;
  readonly course: string;
  readonly institution: string;
  readonly location: string;
  /** Configurable — keep null until verified dates are added */
  readonly period: string | null;
  /** Configurable — e.g. degree title once confirmed */
  readonly degree: string | null;
}

export interface JourneyMilestone {
  readonly id: string;
  readonly step: string;
  readonly location: string;
  readonly title: string;
  readonly summary: string;
  readonly accent: "violet" | "cyan";
}

export interface PhilosophyPrinciple {
  readonly id: string;
  readonly title: string;
  readonly description: string;
}

export interface ExperienceEntry {
  readonly id: string;
  readonly category: "internship" | "professional";
  readonly organization: string;
  readonly role: string;
  readonly period: string;
  /** Optional — only populated when explicitly verified */
  readonly location: string | null;
  /** Configurable — keep null unless verified description is supplied */
  readonly summary: string | null;
  /** Configurable — add verified responsibilities/outcomes when ready */
  readonly highlights: readonly string[];
  /** Configurable — add verified technologies when explicitly confirmed */
  readonly tags: readonly string[];
  readonly linkedRoute?: RoutePath;
}

export interface LeadershipRoleEntry {
  readonly id: string;
  readonly organization: string;
  readonly role: string;
  readonly period: string;
  readonly location: string | null;
  /** Configurable — keep null unless verified description is supplied */
  readonly summary: string | null;
}

export interface LeadershipHighlight {
  readonly id: string;
  readonly title: string;
  readonly description: string;
}

export interface LeadershipProfile {
  readonly clubName: string;
  readonly summary: string;
  readonly roles: readonly LeadershipRoleEntry[];
  readonly highlights: readonly LeadershipHighlight[];
}

export type ProjectVisualKey =
  | "cognova"
  | "laptopcast"
  | "event-media";

export interface ProjectEntry {
  readonly slug: string;
  readonly name: string;
  readonly visualKey: ProjectVisualKey;
  readonly category: string;
  /** Verified short summary or configurable null */
  readonly summary: string | null;
  readonly role: string | null;
  readonly period: string | null;
  readonly tags: readonly string[];
  readonly repositoryUrl: string | null;
  readonly liveUrl: string | null;
  readonly mediaPath: string | null;
}

export interface TechnologyEntry {
  readonly name: string;
  readonly category: "Frontend" | "Backend" | "Database" | "Styling" | "Tooling";
  readonly accent: "violet" | "cyan";
}

export type SkillCategoryId =
  | "programming-languages"
  | "frontend-development"
  | "backend-development"
  | "databases"
  | "ai-data-science"
  | "desktop-development"
  | "developer-tools"
  | "communication-leadership";

export interface SkillItem {
  readonly id: string;
  readonly name: string;
  readonly context: string;
  readonly source: string;
  readonly linkedRoute?: RoutePath | `/projects/${string}`;
}

export interface SkillCategory {
  readonly id: SkillCategoryId;
  readonly title: string;
  readonly shortLabel: string;
  readonly description: string;
  readonly accent: "violet" | "cyan";
  readonly skills: readonly SkillItem[];
}

export type AchievementCategory =
  | "leadership"
  | "engineering"
  | "academic"
  | "industry";

export interface AchievementEntry {
  readonly id: string;
  readonly category: AchievementCategory;
  readonly badgeLabel: string;
  readonly title: string;
  readonly organization: string;
  /** Only populated when explicitly verified in source data */
  readonly period: string | null;
  readonly summary: string;
  readonly sourceNote: string;
  readonly linkedRoute?: RoutePath | `/projects/${string}`;
}

export interface CertificationEntry {
  readonly id: string;
  readonly name: string;
  readonly issuer: string;
  readonly date: string | null;
  readonly credentialUrl: string | null;
}

export interface SocialLink {
  readonly platform: string;
  readonly label: string;
  readonly url: string;
}

export interface PhoneContact {
  readonly display: string;
  readonly href: `tel:${string}`;
}

export interface ContactConfig {
  readonly email: string | null;
  readonly phone: PhoneContact | null;
  readonly location: string | null;
  readonly availability: string | null;
  /** Set to e.g. "/resume/shino-anson-resume.pdf" once an actual resume file exists */
  readonly resumePath: string | null;
}

export interface ProfileConfig {
  readonly name: string;
  readonly wordmark: string;
  readonly education: EducationEntry;
  readonly aboutIntro: string;
  readonly journey: readonly JourneyMilestone[];
  readonly philosophy: readonly PhilosophyPrinciple[];
  readonly leadership: LeadershipProfile;
  readonly interests: readonly string[];
  readonly heroHighlights: readonly string[];
  readonly technologies: readonly TechnologyEntry[];
  readonly skillCategories: readonly SkillCategory[];
  readonly projects: readonly ProjectEntry[];
  readonly media: {
    readonly portrait: ProfileAsset;
    readonly speaking: ProfileAsset;
    readonly animeHero: ProfileAsset;
    /** Optional raster chibi path once generated; falls back to custom inline SVG chibi */
    readonly miniChibiSrc: string | null;
  };
  /** Unverified sections kept empty/configurable until supplied */
  readonly experience: readonly ExperienceEntry[];
  readonly achievements: readonly AchievementEntry[];
  readonly certifications: readonly CertificationEntry[];
  readonly contact: ContactConfig;
  readonly socials: readonly SocialLink[];
}

export interface SiteConfig {
  readonly title: string;
  readonly wordmark: string;
  readonly description: string;
  readonly socialDescription: string;
  readonly locale: string;
  readonly themeColor: string;
}
