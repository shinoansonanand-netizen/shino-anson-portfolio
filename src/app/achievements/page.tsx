import type { Metadata } from "next";
import { PageTransition } from "@/components/animations/PageTransition";
import { AchievementsShowcaseSection } from "@/components/sections/achievements/AchievementsShowcaseSection";
import { profileConfig } from "@/data/profile";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Achievements & Milestones",
  description: `Verified milestones of ${profileConfig.name}: B.Tech AI & Data Science studies, Toastmasters Charter Member leadership, campus roles, and early industry work.`,
  path: "/achievements",
});

export default function AchievementsPage() {
  return (
    <PageTransition>
      <AchievementsShowcaseSection />
    </PageTransition>
  );
}
