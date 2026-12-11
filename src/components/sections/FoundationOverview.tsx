import { ArrowRight, FolderGit2, Layers3 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/animations/Reveal";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Surface } from "@/components/ui/Surface";
import { Eyebrow, Heading, Text } from "@/components/ui/Typography";
import { primaryNavigation } from "@/data/navigation";
import { profileConfig } from "@/data/profile";

/**
 * Minimal Phase 1 foundation shell for the root route (/).
 * Verifies global design tokens, typography, reusable UI components,
 * saved personal photography via next/image, and route architecture
 * without prematurely implementing the full Phase 2 homepage design.
 */
export function FoundationOverview() {
  const { portrait, speaking } = profileConfig.media;
  const subRoutes = primaryNavigation.filter((item) => item.href !== "/");

  return (
    <div className="py-[var(--section-space)]">
      <Container className="space-y-16">
        {/* Identity & Foundation Header */}
        <Reveal immediate>
          <section className="space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <Eyebrow>Phase 1 &middot; Foundation Ready</Eyebrow>
              <Badge variant="cyan">Next.js App Router</Badge>
            </div>

            <Heading as="h1" size="display" className="max-w-3xl">
              {profileConfig.name}
            </Heading>

            <Text variant="lead">
              {profileConfig.education.field} at{" "}
              {profileConfig.education.institution},{" "}
              {profileConfig.education.location}.
            </Text>

            <div className="flex flex-wrap gap-2 pt-1">
              {profileConfig.interests.map((interest) => (
                <Badge key={interest} variant="neutral">
                  {interest}
                </Badge>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <ButtonLink
                href="/projects"
                variant="primary"
                rightIcon={<ArrowRight className="size-4" aria-hidden="true" />}
              >
                Explore Projects
              </ButtonLink>
              <ButtonLink href="/about" variant="secondary">
                About
              </ButtonLink>
              <ButtonLink href="/contact" variant="ghost">
                Contact
              </ButtonLink>
            </div>
          </section>
        </Reveal>

        {/* Verified Personal Media Preview */}
        <Reveal delayMs={80}>
          <section className="space-y-6">
            <div className="space-y-2">
              <Eyebrow accent="cyan">Verified Media Assets</Eyebrow>
              <Heading as="h2" size="h2">
                Personal Photography
              </Heading>
              <Text variant="secondary">
                Saved directly into{" "}
                <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-xs text-foreground">
                  public/images/
                </code>{" "}
                and rendered through Next.js Image optimization.
              </Text>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <Surface className="overflow-hidden p-4 sm:p-5">
                <figure className="space-y-4">
                  <div className="relative aspect-[4/5] max-h-[26rem] w-full overflow-hidden rounded-xl border border-border-subtle bg-background-secondary">
                    <Image
                      src={portrait.src}
                      alt={portrait.alt}
                      width={portrait.width}
                      height={portrait.height}
                      quality={90}
                      preload
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                  <figcaption className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {portrait.caption}
                      </p>
                      <p className="font-mono text-xs text-foreground-muted">
                        {portrait.src}
                      </p>
                    </div>
                    <Badge variant="violet">Portrait</Badge>
                  </figcaption>
                </figure>
              </Surface>

              <Surface className="overflow-hidden p-4 sm:p-5">
                <figure className="space-y-4">
                  <div className="relative aspect-[4/5] max-h-[26rem] w-full overflow-hidden rounded-xl border border-border-subtle bg-background-secondary">
                    <Image
                      src={speaking.src}
                      alt={speaking.alt}
                      width={speaking.width}
                      height={speaking.height}
                      quality={90}
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="h-full w-full object-cover object-[50%_72%]"
                    />
                  </div>
                  <figcaption className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {speaking.caption}
                      </p>
                      <p className="font-mono text-xs text-foreground-muted">
                        {speaking.src}
                      </p>
                    </div>
                    <Badge variant="cyan">Speaking</Badge>
                  </figcaption>
                </figure>
              </Surface>
            </div>
          </section>
        </Reveal>

        {/* Architecture & Known Projects Directory */}
        <Reveal delayMs={120}>
          <section className="grid gap-6 lg:grid-cols-12">
            <Surface className="space-y-5 p-6 sm:p-7 lg:col-span-7">
              <div className="flex items-center gap-2.5 text-foreground">
                <Layers3
                  className="size-4 text-accent-primary-hover"
                  aria-hidden="true"
                />
                <Heading as="h2" size="h3">
                  Established Routes
                </Heading>
              </div>
              <ul className="grid gap-3 sm:grid-cols-2">
                {subRoutes.map((route) => (
                  <li key={route.href}>
                    <Link
                      href={route.href}
                      className="group flex flex-col gap-1 rounded-xl border border-border-subtle bg-background-secondary/70 p-4 transition-[border-color,background-color] duration-[var(--duration-fast)] hover:border-[var(--border-accent)] hover:bg-surface-elevated"
                    >
                      <span className="flex items-center justify-between text-sm font-medium text-foreground">
                        <span>{route.label}</span>
                        <span className="font-mono text-xs text-foreground-muted group-hover:text-accent-primary-hover">
                          {route.href}
                        </span>
                      </span>
                      <span className="text-xs leading-relaxed text-foreground-secondary">
                        {route.description}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </Surface>

            <Surface className="space-y-5 p-6 sm:p-7 lg:col-span-5">
              <div className="flex items-center gap-2.5 text-foreground">
                <FolderGit2
                  className="size-4 text-accent-secondary"
                  aria-hidden="true"
                />
                <Heading as="h2" size="h3">
                  Configured Projects
                </Heading>
              </div>
              <Text variant="secondary">
                Registered in{" "}
                <code className="rounded bg-background-secondary px-1.5 py-0.5 font-mono text-xs text-foreground">
                  src/data/profile.ts
                </code>{" "}
                for Phase 2 case studies.
              </Text>
              <ul className="space-y-2.5">
                {profileConfig.projects.map((project) => (
                  <li
                    key={project.slug}
                    className="flex items-center justify-between gap-3 rounded-xl border border-border-subtle bg-background-secondary/70 px-4 py-3"
                  >
                    <span className="text-sm font-medium text-foreground">
                      {project.name}
                    </span>
                    <span className="font-mono text-xs text-foreground-muted">
                      configurable
                    </span>
                  </li>
                ))}
              </ul>
            </Surface>
          </section>
        </Reveal>
      </Container>
    </div>
  );
}
