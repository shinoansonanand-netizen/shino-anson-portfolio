import type { ProjectVisualKey } from "@/data/types";

export interface ProjectVisualPreviewProps {
  readonly visualKey: ProjectVisualKey;
}

/**
 * Bespoke dark-mode architectural UI schematic previews for each featured project.
 * Zero stock imagery, zero external network dependencies, crisp GPU hover transitions.
 */
export function ProjectVisualPreview({ visualKey }: ProjectVisualPreviewProps) {
  switch (visualKey) {
    case "cognova":
      return (
        <div
          aria-hidden="true"
          className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#17132A] via-[#11111B] to-[#0B0B11] p-5"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-accent-primary" />
              <span className="size-2 rounded-full bg-accent-secondary/70" />
              <span className="size-2 rounded-full bg-border-strong" />
            </div>
            <span className="rounded-md border border-[var(--border-accent)] bg-[var(--accent-primary-soft)] px-2 py-0.5 font-mono text-[0.625rem] tracking-wider uppercase text-accent-primary-hover">
              CMS Studio
            </span>
          </div>

          <div className="my-3 grid grid-cols-12 gap-2.5">
            <div className="col-span-4 space-y-2 rounded-xl border border-border-subtle bg-surface/80 p-2.5">
              <div className="h-2 w-3/4 rounded bg-accent-primary/60" />
              <div className="h-1.5 w-full rounded bg-border-default" />
              <div className="h-1.5 w-5/6 rounded bg-border-subtle" />
              <div className="h-1.5 w-2/3 rounded bg-border-subtle" />
            </div>
            <div className="col-span-8 space-y-2.5 rounded-xl border border-border-default/80 bg-background-secondary/90 p-3 transition-transform duration-300 group-hover:-translate-y-0.5">
              <div className="flex items-center justify-between">
                <div className="h-2.5 w-1/2 rounded bg-foreground/80" />
                <div className="h-4 w-12 rounded-full bg-accent-secondary/20 border border-[var(--border-accent-cyan)]" />
              </div>
              <div className="grid grid-cols-2 gap-2 pt-1">
                <div className="h-10 rounded-lg border border-[var(--border-accent)] bg-gradient-to-br from-accent-primary/20 to-transparent" />
                <div className="h-10 rounded-lg border border-border-subtle bg-surface/70" />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-surface">
              <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-accent-primary to-accent-secondary" />
            </div>
            <span className="font-mono text-[0.625rem] text-foreground-muted">
              Modules
            </span>
          </div>
        </div>
      );

    case "laptopcast":
      return (
        <div
          aria-hidden="true"
          className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#0F1826] via-[#11111B] to-[#171226] p-5"
        >
          {/* Subtle signal arcs */}
          <div className="flex w-full max-w-[18rem] items-center justify-between gap-3">
            {/* Source laptop */}
            <div className="flex flex-col items-center gap-1.5 transition-transform duration-300 group-hover:-translate-x-0.5">
              <div className="flex h-16 w-24 flex-col justify-between rounded-lg border border-[var(--border-accent-cyan)] bg-background-secondary/95 p-2 shadow-[0_0_24px_-10px_rgba(56,189,248,0.5)]">
                <div className="h-1.5 w-1/2 rounded bg-accent-secondary/80" />
                <div className="space-y-1">
                  <div className="h-1.5 w-full rounded bg-border-default" />
                  <div className="h-1.5 w-3/4 rounded bg-border-subtle" />
                </div>
              </div>
              <div className="h-1.5 w-28 rounded-full bg-border-default" />
              <span className="font-mono text-[0.625rem] text-foreground-muted">
                Sender
              </span>
            </div>

            {/* Cast stream beam */}
            <div className="flex flex-1 flex-col items-center gap-1.5">
              <div className="relative h-0.5 w-full bg-gradient-to-r from-accent-secondary via-accent-primary to-accent-secondary">
                <span className="absolute -top-1 left-1/2 size-2.5 -translate-x-1/2 rounded-full bg-accent-secondary shadow-[0_0_12px_rgba(56,189,248,0.9)]" />
              </div>
              <span className="font-mono text-[0.625rem] tracking-widest uppercase text-accent-secondary">
                Cast
              </span>
            </div>

            {/* Target display */}
            <div className="flex flex-col items-center gap-1.5 transition-transform duration-300 group-hover:translate-x-0.5">
              <div className="flex h-18 w-24 items-center justify-center rounded-lg border border-[var(--border-accent)] bg-gradient-to-br from-accent-primary/20 via-surface to-background p-2 shadow-[0_0_26px_-10px_rgba(135,87,255,0.6)]">
                <div className="size-7 rounded-full border border-accent-primary/60 bg-accent-primary/20" />
              </div>
              <div className="h-1 w-10 rounded-full bg-border-default" />
              <span className="font-mono text-[0.625rem] text-foreground-muted">
                Display
              </span>
            </div>
          </div>
        </div>
      );

    case "event-media":
      return (
        <div
          aria-hidden="true"
          className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#161326] via-[#101018] to-[#0C1420] p-5"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[0.625rem] tracking-wider uppercase text-foreground-muted">
              Multi-Screen Output
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-accent-cyan)] bg-[var(--accent-secondary-soft)] px-2 py-0.5 font-mono text-[0.625rem] text-accent-secondary">
              <span className="size-1.5 rounded-full bg-accent-secondary" />
              Sync Deck
            </span>
          </div>

          <div className="my-3 grid grid-cols-3 gap-2">
            {[
              { id: "DISP 01", active: true },
              { id: "DISP 02", active: false },
              { id: "DISP 03", active: false },
            ].map((screen) => (
              <div
                key={screen.id}
                className={
                  screen.active
                    ? "flex h-18 flex-col justify-between rounded-lg border border-accent-primary bg-gradient-to-br from-accent-primary/25 to-surface p-2 transition-transform duration-300 group-hover:-translate-y-0.5"
                    : "flex h-18 flex-col justify-between rounded-lg border border-border-subtle bg-surface/80 p-2"
                }
              >
                <span className="font-mono text-[0.5625rem] text-foreground-secondary">
                  {screen.id}
                </span>
                <div className="h-1.5 w-3/4 rounded bg-foreground/25" />
              </div>
            ))}
          </div>

          <div className="grid grid-cols-4 gap-1.5 rounded-lg border border-border-subtle bg-background-secondary/85 p-2">
            <div className="h-3 rounded bg-accent-primary/70" />
            <div className="h-3 rounded bg-accent-secondary/50" />
            <div className="h-3 rounded bg-surface-elevated" />
            <div className="h-3 rounded bg-surface-elevated" />
          </div>
        </div>
      );
  }
}
