import type { Metadata } from "next";
import { PageTransition } from "@/components/animations/PageTransition";
import { AchievementsShowcaseSection } from "@/components/sections/achievements/AchievementsShowcaseSection";
import { profileConfig } from "@/data/profile";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Achievements",
  description: `Verified milestones, Toastmasters charter leadership, academic progress, and industry experience of ${profileConfig.name}.`,
  path: "/achievements",
});

export default function AchievementsPage() {
  return (
    <PageTransition>
      <AchievementsShowcaseSection />
    </PageTransition>
  );
}
