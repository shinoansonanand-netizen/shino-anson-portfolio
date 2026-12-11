import { profileConfig } from "@/data/profile";
import type { ProjectCaseStudy } from "@/data/projects";
import { siteConfig } from "@/data/site";
import { getSiteOrigin } from "./metadata";

/**
 * Safely serializes structured data for an inline JSON-LD <script> tag,
 * escaping characters that could prematurely break out of the script element.
 */
export function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026");
}

function buildPortraitImageObject(origin: string): Record<string, unknown> {
  const { portrait } = profileConfig.media;

  return {
    "@type": "ImageObject",
    "@id": `${origin}/#portrait`,
    url: `${origin}${portrait.src}`,
    width: portrait.width,
    height: portrait.height,
    caption: portrait.alt,
  };
}

/**
 * Shared verified Person entity referencing Shino Anson's real portrait,
 * verified education, club memberships, skills, and LinkedIn profile.
 * Intentionally excludes private phone/email details from global structured data.
 */
function buildPersonEntity(origin: string): Record<string, unknown> {
  const sameAs = profileConfig.socials.map((item) => item.url);
  const memberOf = profileConfig.leadership.roles
    .filter((entry) => entry.period.toLowerCase().includes("present"))
    .map((entry) => ({
      "@type": "Organization",
      name: entry.organization,
    }));

  return {
    "@type": "Person",
    "@id": `${origin}/#person`,
    name: profileConfig.name,
    givenName: "Shino",
    familyName: "Anson",
    alternateName: profileConfig.wordmark,
    url: origin,
    mainEntityOfPage: origin,
    jobTitle: "AI & Data Science Student and Full-Stack Developer",
    image: buildPortraitImageObject(origin),
    description: profileConfig.aboutIntro,
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: profileConfig.education.institution,
      address: {
        "@type": "PostalAddress",
        addressLocality: profileConfig.education.location,
        addressRegion: "Tamil Nadu",
        addressCountry: "IN",
      },
    },
    ...(memberOf.length > 0 ? { memberOf } : {}),
    knowsAbout: [
      ...profileConfig.interests,
      ...profileConfig.technologies.map((tech) => tech.name),
    ],
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

/**
 * Verified Person + WebSite JSON-LD graph for the homepage.
 * Sets the preferred Google site name to "Shino Anson" without duplicate blocks.
 */
export function buildHomeJsonLd(): Record<string, unknown> {
  const origin = getSiteOrigin();

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${origin}/#website`,
        name: profileConfig.name,
        alternateName: [profileConfig.wordmark, `${profileConfig.name} Portfolio`],
        url: origin,
        description: siteConfig.description,
        inLanguage: "en-US",
        publisher: {
          "@id": `${origin}/#person`,
        },
        about: {
          "@id": `${origin}/#person`,
        },
      },
      {
        "@type": "WebPage",
        "@id": `${origin}/#webpage`,
        url: origin,
        name: siteConfig.title,
        description: siteConfig.description,
        inLanguage: "en-US",
        isPartOf: {
          "@id": `${origin}/#website`,
        },
        about: {
          "@id": `${origin}/#person`,
        },
        mainEntity: {
          "@id": `${origin}/#person`,
        },
      },
      buildPersonEntity(origin),
    ],
  };
}

/**
 * Verified ProfilePage JSON-LD for the /about page.
 */
export function buildAboutProfilePageJsonLd(
  description: string,
): Record<string, unknown> {
  const origin = getSiteOrigin();
  const aboutUrl = `${origin}/about`;

  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${aboutUrl}#profilepage`,
    url: aboutUrl,
    name: `About ${profileConfig.name}`,
    description,
    inLanguage: "en-US",
    isPartOf: {
      "@id": `${origin}/#website`,
    },
    primaryImageOfPage: {
      "@id": `${origin}/#portrait`,
    },
    mainEntity: buildPersonEntity(origin),
  };
}

/**
 * Verified SoftwareApplication + BreadcrumbList JSON-LD graph for individual project case studies.
 */
export function buildProjectJsonLd(
  project: ProjectCaseStudy,
): Record<string, unknown> {
  const origin = getSiteOrigin();
  const projectUrl = `${origin}/projects/${project.slug}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": `${projectUrl}#software`,
        name: project.name,
        description: project.introduction,
        applicationCategory: project.category,
        url: projectUrl,
        isPartOf: {
          "@id": `${origin}/#website`,
        },
        author: {
          "@type": "Person",
          "@id": `${origin}/#person`,
          name: profileConfig.name,
          url: origin,
        },
        keywords: project.technologies.map((tech) => tech.name).join(", "),
        ...(project.repositoryUrl
          ? { codeRepository: project.repositoryUrl }
          : {}),
        ...(project.liveUrl ? { sameAs: project.liveUrl } : {}),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${projectUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: origin,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Projects",
            item: `${origin}/projects`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: project.name,
            item: projectUrl,
          },
        ],
      },
    ],
  };
}
