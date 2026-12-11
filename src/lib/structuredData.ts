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

/**
 * Verified Person + WebSite JSON-LD graph for the homepage.
 * Intentionally excludes private phone/email details from global structured data
 * and references only verified public profile information.
 */
export function buildHomeJsonLd(): Record<string, unknown> {
  const origin = getSiteOrigin();
  const sameAs = profileConfig.socials.map((item) => item.url);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${origin}/#website`,
        name: siteConfig.title,
        url: origin,
        description: siteConfig.description,
        inLanguage: "en-US",
      },
      {
        "@type": "Person",
        "@id": `${origin}/#person`,
        name: profileConfig.name,
        url: origin,
        image: `${origin}${profileConfig.media.portrait.src}`,
        description: profileConfig.aboutIntro,
        affiliation: {
          "@type": "CollegeOrUniversity",
          name: profileConfig.education.institution,
        },
        knowsAbout: [
          ...profileConfig.interests,
          ...profileConfig.technologies.map((tech) => tech.name),
        ],
        ...(sameAs.length > 0 ? { sameAs } : {}),
      },
    ],
  };
}

/**
 * Verified CreativeWork / SoftwareApplication JSON-LD for individual project case studies.
 */
export function buildProjectJsonLd(
  project: ProjectCaseStudy,
): Record<string, unknown> {
  const origin = getSiteOrigin();
  const projectUrl = `${origin}/projects/${project.slug}`;

  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: project.name,
    description: project.introduction,
    applicationCategory: project.category,
    url: projectUrl,
    author: {
      "@type": "Person",
      name: profileConfig.name,
      url: origin,
    },
    keywords: project.technologies.map((tech) => tech.name).join(", "),
    ...(project.repositoryUrl ? { codeRepository: project.repositoryUrl } : {}),
    ...(project.liveUrl ? { sameAs: project.liveUrl } : {}),
  };
}
