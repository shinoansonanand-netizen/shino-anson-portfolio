"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, Mail } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow, Text } from "@/components/ui/Typography";
import { profileConfig } from "@/data/profile";
import { HeroCharacterStage } from "./HeroCharacterStage";

const EASE_CINEMATIC = [0.22, 1, 0.36, 1] as const;

export function HeroSection() {
  return (
    <section className="relative flex min-h-[calc(100svh-var(--header-height))] items-center overflow-x-clip py-12 sm:py-16 lg:py-20">
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column — Editorial Intro, Display Headline, CTAs & Domains */}
          <div className="space-y-7 lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_CINEMATIC }}
            >
              <Eyebrow>HELLO, I&apos;M SHINO ANSON</Eyebrow>
            </motion.div>

            <motion.h1
              id="hero-heading"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.62, delay: 0.08, ease: EASE_CINEMATIC }}
              className="font-display text-[length:clamp(1.875rem,1.3rem+3.1vw,4.35rem)] leading-[1.04] font-bold tracking-[-0.03em] text-foreground"
            >
              I BUILD IDEAS INTO
              <span className="mt-1 block">
                <span className="text-gradient-violet">DIGITAL</span>{" "}
                EXPERIENCES.
              </span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.58, delay: 0.16, ease: EASE_CINEMATIC }}
            >
              <Text variant="lead" className="max-w-[56ch]">
                I&apos;m an AI &amp; Data Science student, developer and
                technology enthusiast exploring the intersection of software,
                creativity and innovation.
              </Text>
            </motion.div>

            {/* Primary & Secondary Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.54, delay: 0.24, ease: EASE_CINEMATIC }}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              <ButtonLink
                href="/projects"
                variant="primary"
                size="lg"
                rightIcon={<ArrowRight className="size-4" aria-hidden="true" />}
              >
                Explore My Work
              </ButtonLink>
              <ButtonLink
                href="/contact"
                variant="secondary"
                size="lg"
                leftIcon={<Mail className="size-4" aria-hidden="true" />}
              >
                Get In Touch
              </ButtonLink>
            </motion.div>

            {/* Technology Domain Labels */}
            <motion.ul
              aria-label="Core focus areas"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.54, delay: 0.32, ease: EASE_CINEMATIC }}
              className="flex flex-wrap gap-2.5 pt-2"
            >
              {profileConfig.heroHighlights.map((label, index) => (
                <li key={label}>
                  <Badge variant={index % 2 === 0 ? "violet" : "cyan"}>
                    {label}
                  </Badge>
                </li>
              ))}
            </motion.ul>
          </div>

          {/* Right Column — Interactive Character Workspace Stage */}
          <div className="lg:col-span-5">
            <HeroCharacterStage />
          </div>
        </div>

        {/* Subtle Desktop Scroll Cue */}
        <div className="mt-12 hidden items-center justify-between border-t border-border-subtle/70 pt-6 lg:flex">
          <p className="font-mono text-xs tracking-[0.08em] text-foreground-muted">
            {profileConfig.education.field} &middot;{" "}
            {profileConfig.education.institution}
          </p>
          <a
            href="#featured-projects"
            className="group inline-flex min-h-9 items-center gap-2 font-mono text-xs tracking-[0.12em] uppercase text-foreground-secondary transition-colors hover:text-foreground"
          >
            <span>Scroll to Featured Work</span>
            <ArrowDown
              className="size-3.5 text-accent-primary-hover transition-transform duration-200 group-hover:translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </Container>
    </section>
  );
}
