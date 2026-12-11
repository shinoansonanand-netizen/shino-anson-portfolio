import type { Metadata } from "next";
import { PageTransition } from "@/components/animations/PageTransition";
import {
  SectionNav,
  type SectionNavItem,
} from "@/components/navigation/SectionNav";
import { ContactChannelsSection } from "@/components/sections/contact/ContactChannelsSection";
import { ContactFormSection } from "@/components/sections/contact/ContactFormSection";
import { ContactHeroSection } from "@/components/sections/contact/ContactHeroSection";
import { profileConfig } from "@/data/profile";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Contact & Inquiries",
  description: `Contact ${profileConfig.name} via email, phone, LinkedIn, or the inquiry form to discuss full-stack development, Python, AI & Data Science, and projects.`,
  path: "/contact",
});

const CONTACT_SECTIONS: readonly SectionNavItem[] = [
  { id: "contact-overview", label: "Overview" },
  { id: "contact-channels", label: "Direct Channels" },
  { id: "contact-form", label: "Send a Message" },
];

export default function ContactPage() {
  return (
    <PageTransition>
      <SectionNav items={CONTACT_SECTIONS} label="Contact page sections" />
      <ContactHeroSection />
      <ContactChannelsSection />
      <ContactFormSection />
    </PageTransition>
  );
}
