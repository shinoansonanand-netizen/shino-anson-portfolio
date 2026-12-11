import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageTransition } from "@/components/animations/PageTransition";
import { CaseStudyView } from "@/components/sections/projects/CaseStudyView";
import {
  getAdjacentProjects,
  getProjectBySlug,
  projectsData,
} from "@/data/projects";
import { createPageMetadata } from "@/lib/metadata";
import { buildProjectJsonLd, serializeJsonLd } from "@/lib/structuredData";

export function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return createPageMetadata({
      title: "Project Not Found",
      description: "The requested project case study could not be found.",
      path: "/projects",
      robots: {
        index: false,
        follow: true,
      },
    });
  }

  return createPageMetadata({
    title: `${project.name} — Case Study`,
    description: `${project.name}: ${project.introduction}`,
    path: `/projects/${project.slug}`,
  });
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const { previous, next } = getAdjacentProjects(project.slug);
  const jsonLd = buildProjectJsonLd(project);

  return (
    <PageTransition>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <CaseStudyView
        project={project}
        previousProject={previous}
        nextProject={next}
      />
    </PageTransition>
  );
}
