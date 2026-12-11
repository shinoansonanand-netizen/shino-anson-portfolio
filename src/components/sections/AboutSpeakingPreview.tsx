"use client";

import { motion } from "framer-motion";
import { ArrowRight, GraduationCap, Mic } from "lucide-react";
import Image from "next/image";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow, Heading, Text } from "@/components/ui/Typography";
import { profileConfig } from "@/data/profile";

const EASE_CINEMATIC = [0.22, 1, 0.36, 1] as const;

export function AboutSpeakingPreview() {
  const { portrait, speaking } = profileConfig.media;

  return (
    <section className="border-t border-border-subtle/70 py-[var(--section-space)]">
      <Container>
        <div className="mb-10 space-y-3">
          <Eyebrow accent="cyan">Behind the Code</Eyebrow>
          <Heading as="h2" size="h1">
            ENGINEER, BUILDER &amp; COMMUNICATOR.
          </Heading>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-7">
          {/* About Preview Card with saved professional portrait */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: EASE_CINEMATIC }}
            className="lg:col-span-7"
          >
            <article className="flex h-full flex-col justify-between gap-6 rounded-2xl border border-border-subtle bg-surface p-6 shadow-[var(--shadow-surface)] sm:p-8">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
                {/* Small framed real portrait */}
                <div className="relative size-24 shrink-0 overflow-hidden rounded-2xl border border-[var(--border-accent)] bg-background-secondary sm:size-28">
                  <Image
                    src={portrait.src}
                    alt={portrait.alt}
                    width={portrait.width}
                    height={portrait.height}
                    loading="lazy"
                    quality={90}
                    sizes="112px"
                    className="h-full w-full object-cover object-center"
                  />
                </div>

                <div className="space-y-3">
                  <span className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.1em] uppercase text-accent-primary-hover">
                    <GraduationCap className="size-3.5" aria-hidden="true" />
                    <span>About Preview</span>
                  </span>
                  <Heading as="h3" size="h2">
                    Hi, I&apos;m {profileConfig.name}.
                  </Heading>
                  <Text variant="secondary">
                    I&apos;m pursuing{" "}
                    <span className="font-medium text-foreground">
                      {profileConfig.education.field}
                    </span>{" "}
                    at {profileConfig.education.institution},{" "}
                    {profileConfig.education.location}. Across this portfolio, I
                    share my work as an AI and full-stack developer&mdash;bridging
                    strong software engineering fundamentals with expressive,
                    human-centered interfaces.
                  </Text>
                </div>
              </div>

              <div className="space-y-5 border-t border-border-subtle pt-6">
                <ul
                  aria-label="Interests"
                  className="flex flex-wrap gap-2"
                >
                  {profileConfig.interests.map((interest) => (
                    <li key={interest}>
                      <Badge variant="neutral">{interest}</Badge>
                    </li>
                  ))}
                </ul>

                <div>
                  <ButtonLink
                    href="/about"
                    variant="secondary"
                    rightIcon={
                      <ArrowRight className="size-4" aria-hidden="true" />
                    }
                  >
                    More About Me
                  </ButtonLink>
                </div>
              </div>
            </article>
          </motion.div>

          {/* Leadership & Public Speaking Preview Card with saved stage photograph */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1, ease: EASE_CINEMATIC }}
            className="lg:col-span-5"
          >
            <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border-subtle bg-surface shadow-[var(--shadow-surface)] transition-[border-color] duration-300 hover:border-[var(--border-accent-cyan)]">
              <div className="relative aspect-[4/3.3] w-full overflow-hidden border-b border-border-subtle bg-background-secondary">
                <Image
                  src={speaking.src}
                  alt={speaking.alt}
                  width={speaking.width}
                  height={speaking.height}
                  loading="lazy"
                  quality={90}
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="h-full w-full object-cover object-[50%_72%] transition-transform duration-700 ease-[var(--ease-cinematic)] group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/85 via-background/15 to-transparent"
                />
                <span className="absolute bottom-3.5 left-4 inline-flex items-center gap-1.5 rounded-full border border-[var(--border-accent-cyan)] bg-background/80 px-3 py-1 font-mono text-xs text-accent-secondary backdrop-blur-md">
                  <Mic className="size-3" aria-hidden="true" />
                  <span>Leadership &amp; Speaking</span>
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between gap-5 p-6">
                <div className="space-y-2">
                  <Heading as="h3" size="h3">
                    Sharing Ideas on Stage
                  </Heading>
                  <Text variant="secondary">
                    Beyond writing code, I value clear communication,
                    presenting technical ideas, and collaborating with teams and
                    student communities.
                  </Text>
                </div>

                <div>
                  <ButtonLink
                    href="/achievements"
                    variant="ghost"
                    className="px-0 hover:bg-transparent hover:text-accent-secondary"
                    rightIcon={
                      <ArrowRight className="size-4" aria-hidden="true" />
                    }
                  >
                    Explore Achievements
                  </ButtonLink>
                </div>
              </div>
            </article>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
