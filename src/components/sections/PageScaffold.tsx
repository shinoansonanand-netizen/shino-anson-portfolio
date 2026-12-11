import { ArrowLeft, ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { Reveal } from "@/components/animations/Reveal";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Surface } from "@/components/ui/Surface";
import { Eyebrow, Heading, Text } from "@/components/ui/Typography";
import type { RoutePath } from "@/data/types";

export interface PageScaffoldProps {
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly routePath: RoutePath;
  readonly nextRoute?: {
    readonly label: string;
    readonly href: RoutePath;
  };
  readonly children?: ReactNode;
}

/**
 * Reusable Phase 1 route shell establishing semantic structure, spacing,
 * typography, and navigation continuity prior to full page content authoring.
 */
export function PageScaffold({
  eyebrow,
  title,
  description,
  routePath,
  nextRoute,
  children,
}: PageScaffoldProps) {
  return (
    <section className="py-[var(--section-space)]">
      <Container>
        <Reveal immediate>
          <div className="max-w-3xl space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <Eyebrow>{eyebrow}</Eyebrow>
              <Badge variant="neutral" className="font-mono">
                {routePath}
              </Badge>
            </div>
            <Heading as="h1" size="h1">
              {title}
            </Heading>
            <Text variant="lead">{description}</Text>
          </div>
        </Reveal>

        {children ? (
          <Reveal delayMs={80} className="mt-10">
            {children}
          </Reveal>
        ) : (
          <Reveal delayMs={80} className="mt-10">
            <Surface className="p-6 sm:p-8">
              <Text variant="secondary">
                This route is initialized and wired into the global layout,
                navigation system, and metadata pipeline. Verified content and
                tailored sections will be authored in upcoming phases.
              </Text>
            </Surface>
          </Reveal>
        )}

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <ButtonLink
            href="/"
            variant="secondary"
            leftIcon={<ArrowLeft className="size-4" aria-hidden="true" />}
          >
            Back to Home
          </ButtonLink>
          {nextRoute && (
            <ButtonLink
              href={nextRoute.href}
              variant="outline"
              rightIcon={<ArrowRight className="size-4" aria-hidden="true" />}
            >
              {nextRoute.label}
            </ButtonLink>
          )}
        </div>
      </Container>
    </section>
  );
}
