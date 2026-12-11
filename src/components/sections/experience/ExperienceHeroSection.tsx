"use client";

import { motion } from "framer-motion";
import { ArrowDown, BriefcaseBusiness, GraduationCap, Mic } from "lucide-react";
import Image from "next/image";
import { MiniShinoCompanion } from "@/components/navigation/MiniShinoCompanion";
import { Container } from "@/components/ui/Container";
import { Eyebrow, Text } from "@/components/ui/Typography";
import { profileConfig } from "@/data/profile";

const EASE_CINEMATIC = [0.22, 1, 0.36, 1] as const;

const FOCUS_PILLARS = [
  { icon: BriefcaseBusiness, label: "Internships & Data Analyst Roles" },
  { icon: Mic, label: "Leadership & Campus Activities" },
  { icon: GraduationCap, label: "B.Tech, AI & Data Science" },
] as const;

export function ExperienceHeroSection() {
  const { animeHero } = profileConfig.media;

  return (
    <section
      id="experience-overview"
      tabIndex={-1}
      className="scroll-mt-[var(--section-nav-offset,11.5rem)] overflow-x-clip py-12 sm:py-16 lg:py-20 focus:outline-none"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Introduction */}
          <div className="space-y-6 lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, ease: EASE_CINEMATIC }}
            >
              <Eyebrow>Professional Journey</Eyebrow>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.56, delay: 0.06, ease: EASE_CINEMATIC }}
              className="font-display text-[length:clamp(2.1rem,1.4rem+2.7vw,3.85rem)] leading-[1.06] font-bold tracking-[-0.03em] text-foreground"
            >
              EXPERIENCE, PRACTICE &amp;{" "}
              <span className="text-gradient-violet">GROWTH.</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.54, delay: 0.14, ease: EASE_CINEMATIC }}
            >
              <Text variant="lead" className="max-w-[60ch]">
                Hands-on learning across internships, building full-stack and
                desktop software systems, and growing as a communicator and
                mentor in Toastmasters.
              </Text>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22, ease: EASE_CINEMATIC }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <MiniShinoCompanion message="Always learning something new!" />
              <a
                href="#professional-timeline"
                className="group inline-flex min-h-11 items-center gap-2 rounded-xl border border-border-default bg-surface px-4 py-2 text-sm font-medium text-foreground transition-[border-color,background-color] duration-[var(--duration-fast)] hover:border-[var(--border-accent)] hover:bg-surface-elevated"
              >
                <span>Jump to Timeline</span>
                <ArrowDown
                  className="size-4 text-accent-primary-hover transition-transform duration-200 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </motion.div>
          </div>

          {/* Right Companion Visual Summary Card */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.14, ease: EASE_CINEMATIC }}
            className="lg:col-span-4"
          >
            <div className="rounded-2xl border border-border-default bg-surface p-5 shadow-[var(--shadow-surface)]">
              <div className="flex items-center gap-4 border-b border-border-subtle pb-4">
                <div className="relative size-16 shrink-0 overflow-hidden rounded-xl border border-[var(--border-accent)] bg-background">
                  <Image
                    src={animeHero.src}
                    alt="Anime developer portrait of Shino Anson"
                    width={animeHero.width}
                    height={animeHero.height}
                    quality={90}
                    sizes="64px"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <div>
                  <p className="font-mono text-[0.6875rem] tracking-[0.1em] uppercase text-accent-secondary">
                    Journey Pillars
                  </p>
                  <p className="font-display text-base font-semibold text-foreground">
                    {profileConfig.name}
                  </p>
                </div>
              </div>

              <ul className="mt-4 space-y-2.5">
                {FOCUS_PILLARS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li
                      key={item.label}
                      className="flex items-center gap-3 rounded-xl border border-border-subtle bg-background-secondary/75 px-3.5 py-2.5 text-sm text-foreground-secondary"
                    >
                      <Icon
                        className="size-4 shrink-0 text-accent-primary-hover"
                        aria-hidden="true"
                      />
                      <span>{item.label}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
