import type { Metadata } from "next";
import { PageTransition } from "@/components/animations/PageTransition";
import { ProjectsGallerySection } from "@/components/sections/projects/ProjectsGallerySection";
import { profileConfig } from "@/data/profile";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Projects",
  description: `Project showcase and technical case studies by ${profileConfig.name}: Cognova, LaptopCast, and Event Media Control System.`,
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <PageTransition>
      <ProjectsGallerySection />
    </PageTransition>
  );
}
