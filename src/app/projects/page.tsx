import type { Metadata } from "next";
import { PageTransition } from "@/components/animations/PageTransition";
import { ProjectsGallerySection } from "@/components/sections/projects/ProjectsGallerySection";
import { profileConfig } from "@/data/profile";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Software & Systems Projects",
  description: `Technical case studies by ${profileConfig.name} featuring Cognova (React & Flask), LaptopCast (Electron), and Event Media Control System.`,
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <PageTransition>
      <ProjectsGallerySection />
    </PageTransition>
  );
}
