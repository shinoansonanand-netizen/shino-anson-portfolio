import { ArrowLeft, FolderKanban, Mail } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow, Heading, Text } from "@/components/ui/Typography";

export default function NotFound() {
  return (
    <section className="py-[var(--section-space)] pb-24 sm:pb-28">
      <Container size="narrow" className="space-y-6">
        <Eyebrow accent="cyan">404 &middot; Route Not Found</Eyebrow>
        <Heading as="h1" size="h1">
          This page does not exist.
        </Heading>
        <Text variant="lead">
          The requested path is not part of the portfolio route map. Return to
          the main page or jump directly to projects or contact.
        </Text>
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <ButtonLink
            href="/"
            variant="primary"
            leftIcon={<ArrowLeft className="size-4" aria-hidden="true" />}
          >
            Return Home
          </ButtonLink>
          <ButtonLink
            href="/projects"
            variant="secondary"
            leftIcon={<FolderKanban className="size-4" aria-hidden="true" />}
          >
            Explore Projects
          </ButtonLink>
          <ButtonLink
            href="/contact"
            variant="outline"
            leftIcon={<Mail className="size-4" aria-hidden="true" />}
          >
            Contact
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
