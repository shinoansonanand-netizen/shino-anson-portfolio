"use client";

import { ArrowLeft, RotateCcw } from "lucide-react";
import { useEffect } from "react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow, Heading, Text } from "@/components/ui/Typography";

export default function GlobalRouteError({
  error,
  reset,
}: {
  readonly error: Error & { digest?: string };
  readonly reset: () => void;
}) {
  useEffect(() => {
    console.error("[portfolio] Unexpected route error", {
      digest: error.digest ?? null,
    });
  }, [error]);

  return (
    <section className="py-[var(--section-space)] pb-24 sm:pb-28">
      <Container size="narrow" className="space-y-6">
        <Eyebrow accent="violet">Unexpected Error</Eyebrow>
        <Heading as="h1" size="h1">
          Something went wrong while loading this page.
        </Heading>
        <Text variant="lead">
          An unexpected error interrupted rendering. You can try loading this
          view again or return to the homepage.
        </Text>
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Button
            type="button"
            variant="primary"
            onClick={reset}
            leftIcon={<RotateCcw className="size-4" aria-hidden="true" />}
          >
            Try Again
          </Button>
          <ButtonLink
            href="/"
            variant="secondary"
            leftIcon={<ArrowLeft className="size-4" aria-hidden="true" />}
          >
            Return Home
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
