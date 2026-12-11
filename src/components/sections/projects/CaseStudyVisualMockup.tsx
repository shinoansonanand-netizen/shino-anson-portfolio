import type { CaseStudySlideVariant } from "@/data/projects";

export interface CaseStudyVisualMockupProps {
  readonly variant: CaseStudySlideVariant;
  readonly compact?: boolean;
}

/**
 * Original conceptual UI and architecture visual previews for each project.
 * Explicitly illustrative previews — not live application screenshots.
 */
export function CaseStudyVisualMockup({
  variant,
  compact = false,
}: CaseStudyVisualMockupProps) {
  const pad = compact ? "p-4" : "p-5 sm:p-7";

  switch (variant) {
    /* =========================== COGNOVA =========================== */
    case "cognova-cms":
      return (
        <div
          aria-hidden="true"
          className={`relative flex h-full w-full flex-col justify-between overflow-hidden ${pad}`}
          style={{
            background:
              "linear-gradient(135deg, #24202A 0%, #311E46 58%, #24202A 100%)",
          }}
        >
          {/* Top Chrome */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span
                className="inline-flex size-6 items-center justify-center rounded-md font-display text-xs font-bold"
                style={{ backgroundColor: "#552B7A", color: "#FFF9EF" }}
              >
                C
              </span>
              <span
                className="font-display text-xs font-semibold tracking-wide"
                style={{ color: "#FFF9EF" }}
              >
                Cognova CMS
              </span>
            </div>
            <span
              className="rounded-full px-2.5 py-0.5 font-mono text-[0.625rem] font-semibold"
              style={{
                backgroundColor: "rgba(242, 184, 75, 0.16)",
                color: "#F2B84B",
                border: "1px solid rgba(242, 184, 75, 0.42)",
              }}
            >
              JWT Admin Session
            </span>
          </div>

          {/* CMS Workspace Grid */}
          <div className="my-3 grid flex-1 grid-cols-12 gap-3">
            {/* Sidebar */}
            <div
              className="col-span-4 flex flex-col justify-between rounded-xl p-3"
              style={{
                backgroundColor: "rgba(36, 32, 42, 0.9)",
                border: "1px solid rgba(255, 249, 239, 0.1)",
              }}
            >
              <div className="space-y-2">
                {["Courses", "Modules", "Media (GCS)", "Access"].map(
                  (item, idx) => (
                    <div
                      key={item}
                      className="rounded-lg px-2 py-1 font-mono text-[0.625rem]"
                      style={{
                        backgroundColor:
                          idx === 0 ? "#552B7A" : "rgba(255, 249, 239, 0.04)",
                        color: idx === 0 ? "#FFF9EF" : "rgba(255, 249, 239, 0.72)",
                      }}
                    >
                      {item}
                    </div>
                  ),
                )}
              </div>
              <div className="flex items-center gap-1.5 pt-2">
                <span
                  className="size-2 rounded-full"
                  style={{ backgroundColor: "#F2B84B" }}
                />
                <span
                  className="font-mono text-[0.5625rem]"
                  style={{ color: "rgba(255, 249, 239, 0.65)" }}
                >
                  Flask API
                </span>
              </div>
            </div>

            {/* Course Authoring Panel */}
            <div
              className="col-span-8 flex flex-col justify-between rounded-xl p-3.5"
              style={{
                backgroundColor: "#FFF9EF",
                color: "#24202A",
              }}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-xs font-bold">
                  Course Content Manager
                </span>
                <span
                  className="rounded-md px-2 py-0.5 font-mono text-[0.5625rem] font-semibold"
                  style={{ backgroundColor: "#552B7A", color: "#FFF9EF" }}
                >
                  Publish
                </span>
              </div>

              <div className="my-2.5 space-y-2">
                {[
                  { label: "Module 01 · Foundations", tag: "Structured" },
                  { label: "Module 02 · Interactive Lessons", tag: "Media" },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between rounded-lg px-2.5 py-2"
                    style={{
                      backgroundColor: "rgba(85, 43, 122, 0.08)",
                      border: "1px solid rgba(85, 43, 122, 0.18)",
                    }}
                  >
                    <span className="text-[0.6875rem] font-semibold">
                      {row.label}
                    </span>
                    <span
                      className="rounded px-1.5 py-0.5 font-mono text-[0.5625rem] font-semibold"
                      style={{ backgroundColor: "#F2B84B", color: "#24202A" }}
                    >
                      {row.tag}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between text-[0.625rem] opacity-75">
                <span className="font-mono">SQLAlchemy · MySQL / SQLite</span>
                <span className="font-mono">React 18 + Vite</span>
              </div>
            </div>
          </div>

          {/* Brand Swatch Strip */}
          <div className="flex items-center justify-between text-[0.625rem]">
            <div className="flex items-center gap-1.5">
              {["#552B7A", "#F2B84B", "#FFF9EF", "#24202A"].map((hex) => (
                <span
                  key={hex}
                  className="size-3 rounded-full border border-white/25"
                  style={{ backgroundColor: hex }}
                />
              ))}
            </div>
            <span
              className="font-mono"
              style={{ color: "rgba(255, 249, 239, 0.72)" }}
            >
              Brand Identity Preview
            </span>
          </div>
        </div>
      );

    case "cognova-learner":
      return (
        <div
          aria-hidden="true"
          className={`relative flex h-full w-full flex-col justify-between overflow-hidden ${pad}`}
          style={{
            background:
              "linear-gradient(145deg, #24202A 0%, #3A1F54 65%, #24202A 100%)",
          }}
        >
          <div className="flex items-center justify-between">
            <span
              className="font-display text-xs font-semibold"
              style={{ color: "#FFF9EF" }}
            >
              Educational Content Delivery
            </span>
            <span
              className="rounded-full px-2.5 py-0.5 font-mono text-[0.625rem]"
              style={{
                backgroundColor: "rgba(255, 249, 239, 0.12)",
                color: "#FFF9EF",
              }}
            >
              React Router Views
            </span>
          </div>

          <div className="my-4 grid grid-cols-2 gap-3">
            <div
              className="space-y-2 rounded-xl p-3.5"
              style={{
                backgroundColor: "rgba(255, 249, 239, 0.96)",
                color: "#24202A",
              }}
            >
              <span
                className="inline-block rounded px-2 py-0.5 font-mono text-[0.5625rem] font-semibold"
                style={{ backgroundColor: "#552B7A", color: "#FFF9EF" }}
              >
                Course View
              </span>
              <div className="h-2.5 w-3/4 rounded bg-[#24202A]/80" />
              <div className="h-2 w-full rounded bg-[#24202A]/20" />
              <div className="h-2 w-5/6 rounded bg-[#24202A]/20" />
              <div
                className="mt-2 h-1.5 w-full overflow-hidden rounded-full"
                style={{ backgroundColor: "rgba(85, 43, 122, 0.18)" }}
              >
                <div
                  className="h-full w-3/5 rounded-full"
                  style={{ backgroundColor: "#F2B84B" }}
                />
              </div>
            </div>

            <div
              className="flex flex-col justify-between rounded-xl p-3.5"
              style={{
                backgroundColor: "rgba(36, 32, 42, 0.9)",
                border: "1px solid rgba(242, 184, 75, 0.35)",
                color: "#FFF9EF",
              }}
            >
              <span
                className="font-mono text-[0.625rem] uppercase"
                style={{ color: "#F2B84B" }}
              >
                Cloud Media (GCS)
              </span>
              <div className="my-2 space-y-1.5">
                <div className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 font-mono text-[0.625rem]">
                  Lesson Assets &amp; Docs
                </div>
                <div className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 font-mono text-[0.625rem]">
                  Protected JWT Stream
                </div>
              </div>
              <span className="font-mono text-[0.5625rem] opacity-70">
                Google Cloud Storage
              </span>
            </div>
          </div>

          <div
            className="font-mono text-[0.625rem]"
            style={{ color: "rgba(255, 249, 239, 0.72)" }}
          >
            Role-separated learner browsing &amp; admin CMS routes
          </div>
        </div>
      );

    case "cognova-architecture":
      return (
        <div
          aria-hidden="true"
          className={`relative flex h-full w-full flex-col justify-between overflow-hidden ${pad}`}
          style={{
            background:
              "linear-gradient(145deg, #24202A 0%, #2B1B3B 55%, #1A1721 100%)",
          }}
        >
          <span
            className="font-mono text-[0.625rem] tracking-[0.12em] uppercase"
            style={{ color: "#F2B84B" }}
          >
            Cognova System Architecture
          </span>

          <div className="my-3 grid grid-cols-3 items-center gap-2.5">
            {[
              {
                title: "Frontend",
                items: ["React 18", "Vite", "React Router"],
                accent: "#F2B84B",
              },
              {
                title: "Backend API",
                items: ["Python Flask", "JWT Auth", "SQLAlchemy"],
                accent: "#FFF9EF",
              },
              {
                title: "Persistence",
                items: ["MySQL", "SQLite (Dev)", "Cloud Storage"],
                accent: "#F2B84B",
              },
            ].map((node) => (
              <div
                key={node.title}
                className="flex h-full flex-col justify-between rounded-xl p-3"
                style={{
                  backgroundColor: "rgba(85, 43, 122, 0.35)",
                  border: "1px solid rgba(255, 249, 239, 0.14)",
                }}
              >
                <p
                  className="font-mono text-[0.625rem] font-semibold uppercase"
                  style={{ color: node.accent }}
                >
                  {node.title}
                </p>
                <ul className="mt-2 space-y-1 text-[0.625rem] text-[#FFF9EF]/90">
                  {node.items.map((item) => (
                    <li key={item} className="truncate font-mono">
                      &bull; {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between font-mono text-[0.625rem] text-[#FFF9EF]/70">
            <span>REST + JWT Boundary</span>
            <span>ORM Abstraction</span>
          </div>
        </div>
      );

    /* ========================== LAPTOPCAST ========================== */
    case "laptopcast-console":
      return (
        <div
          aria-hidden="true"
          className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0D1726] via-[#11111B] to-[#171228] ${pad}`}
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[0.625rem] tracking-[0.1em] uppercase text-accent-secondary">
              LaptopCast · Windows
            </span>
            <span className="rounded-full border border-[var(--border-accent-cyan)] bg-[var(--accent-secondary-soft)] px-2.5 py-0.5 font-mono text-[0.625rem] text-accent-secondary">
              DIAL Ready
            </span>
          </div>

          <div className="my-4 flex items-center justify-between gap-3">
            <div className="w-[38%] rounded-xl border border-[var(--border-accent-cyan)] bg-background-secondary/90 p-3">
              <p className="font-mono text-[0.625rem] text-accent-secondary">
                Sender
              </p>
              <p className="mt-1 font-display text-xs font-semibold text-foreground">
                Cast Request
              </p>
              <div className="mt-2 space-y-1">
                <div className="h-1.5 w-full rounded bg-border-default" />
                <div className="h-1.5 w-2/3 rounded bg-accent-secondary/60" />
              </div>
            </div>

            <div className="flex flex-1 flex-col items-center gap-1">
              <div className="h-0.5 w-full bg-gradient-to-r from-accent-secondary via-accent-primary to-accent-secondary" />
              <span className="font-mono text-[0.5625rem] uppercase text-foreground-muted">
                DIAL Endpoint
              </span>
            </div>

            <div className="w-[40%] rounded-xl border border-[var(--border-accent)] bg-surface/95 p-3 shadow-[0_0_28px_-12px_rgba(135,87,255,0.55)]">
              <p className="font-mono text-[0.625rem] text-accent-primary-hover">
                Receiver
              </p>
              <p className="mt-1 font-display text-xs font-semibold text-foreground">
                Electron Window
              </p>
              <p className="mt-1 font-mono text-[0.5625rem] text-foreground-secondary">
                YouTubeView &middot; Fullscreen
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between font-mono text-[0.625rem] text-foreground-muted">
            <span>Electron Main Process</span>
            <span>Native Fullscreen</span>
          </div>
        </div>
      );

    case "laptopcast-playback":
      return (
        <div
          aria-hidden="true"
          className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0B1220] via-[#10101A] to-[#1A132B] ${pad}`}
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[0.625rem] uppercase text-accent-primary-hover">
              YouTubeView Playback Engine
            </span>
            <span className="rounded border border-border-default bg-surface px-2 py-0.5 font-mono text-[0.5625rem] text-foreground-secondary">
              Fullscreen Mode
            </span>
          </div>

          <div className="my-3 flex flex-1 flex-col justify-between rounded-xl border border-[var(--border-accent)] bg-background/90 p-4">
            <div className="flex flex-1 items-center justify-center">
              <div className="flex size-12 items-center justify-center rounded-full border border-[var(--border-accent-cyan)] bg-[var(--accent-secondary-soft)]">
                <div className="ml-0.5 size-0 border-y-[7px] border-l-[12px] border-y-transparent border-l-accent-secondary" />
              </div>
            </div>
            <div className="space-y-1.5">
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface">
                <div className="h-full w-1/2 rounded-full bg-gradient-to-r from-accent-secondary to-accent-primary" />
              </div>
              <div className="flex justify-between font-mono text-[0.5625rem] text-foreground-muted">
                <span>Browser Playback Surface</span>
                <span>Electron IPC</span>
              </div>
            </div>
          </div>
        </div>
      );

    case "laptopcast-architecture":
      return (
        <div
          aria-hidden="true"
          className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0E1624] via-[#111118] to-[#171226] ${pad}`}
        >
          <span className="font-mono text-[0.625rem] tracking-[0.12em] uppercase text-accent-secondary">
            LaptopCast Runtime Pipeline
          </span>

          <div className="my-3 grid grid-cols-3 gap-2.5">
            {[
              {
                title: "Signaling",
                lines: ["Sender", "DIAL Endpoints", "Launch Trigger"],
              },
              {
                title: "Main Process",
                lines: ["Electron Shell", "Window State", "Native Fullscreen"],
              },
              {
                title: "Playback",
                lines: ["Browser Engine", "YouTubeView", "Receiver UI"],
              },
            ].map((block) => (
              <div
                key={block.title}
                className="rounded-xl border border-border-default bg-surface/85 p-3"
              >
                <p className="font-mono text-[0.625rem] font-semibold uppercase text-accent-primary-hover">
                  {block.title}
                </p>
                <ul className="mt-2 space-y-1 font-mono text-[0.625rem] text-foreground-secondary">
                  {block.lines.map((line) => (
                    <li key={line} className="truncate">
                      &bull; {line}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <span className="font-mono text-[0.625rem] text-foreground-muted">
            Windows Desktop Sender &amp; Receiver Flow
          </span>
        </div>
      );

    /* ================== EVENT MEDIA CONTROL SYSTEM ================== */
    case "event-media-console":
      return (
        <div
          aria-hidden="true"
          className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#161326] via-[#101018] to-[#0C1422] ${pad}`}
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[0.625rem] tracking-[0.1em] uppercase text-foreground-secondary">
              Operator Console
            </span>
            <span className="rounded-full border border-[var(--border-accent)] bg-[var(--accent-primary-soft)] px-2.5 py-0.5 font-mono text-[0.5625rem] text-accent-primary-hover">
              Screen Cards
            </span>
          </div>

          <div className="my-3 grid grid-cols-3 gap-2.5">
            {[
              { name: "Screen 01", state: "Active Cue", active: true },
              { name: "Screen 02", state: "Standby", active: false },
              { name: "Screen 03", state: "Display Node", active: false },
            ].map((card) => (
              <div
                key={card.name}
                className="flex flex-col justify-between rounded-xl border p-2.5"
                style={{
                  borderColor: card.active
                    ? "rgba(135, 87, 255, 0.7)"
                    : "rgba(245, 243, 250, 0.1)",
                  backgroundColor: card.active
                    ? "rgba(135, 87, 255, 0.16)"
                    : "rgba(23, 21, 31, 0.9)",
                }}
              >
                <span className="font-mono text-[0.625rem] font-semibold text-foreground">
                  {card.name}
                </span>
                <div className="my-2 h-8 rounded border border-white/10 bg-background/70" />
                <span className="font-mono text-[0.5625rem] text-foreground-secondary">
                  {card.state}
                </span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between rounded-lg border border-border-subtle bg-background-secondary/85 px-3 py-1.5 font-mono text-[0.625rem] text-foreground-muted">
            <span>Realtime Command Protocol</span>
            <span className="text-accent-secondary">API Contract</span>
          </div>
        </div>
      );

    case "event-media-confidence":
      return (
        <div
          aria-hidden="true"
          className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#121626] via-[#0F1018] to-[#1A1328] ${pad}`}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[0.625rem] uppercase text-accent-secondary">
              Confidence Preview
            </span>
            <span className="rounded-full border border-[var(--border-accent-cyan)] bg-[var(--accent-secondary-soft)] px-2.5 py-0.5 font-mono text-[0.5625rem] text-accent-secondary">
              Planned · 30 FPS Target
            </span>
          </div>

          <div className="my-3 grid flex-1 grid-cols-12 gap-2.5">
            <div className="col-span-8 flex flex-col justify-between rounded-xl border border-[var(--border-accent-cyan)] bg-background/85 p-3">
              <span className="font-mono text-[0.5625rem] text-foreground-muted">
                Async Binary WebP Frame Stream
              </span>
              <div className="my-2 flex flex-1 items-center justify-center rounded-lg border border-dashed border-border-default bg-surface/60">
                <span className="font-mono text-[0.625rem] text-accent-secondary">
                  Display Node Feed Preview
                </span>
              </div>
              <span className="font-mono text-[0.5625rem] text-foreground-secondary">
                Target: 30 FPS (Planned Pipeline)
              </span>
            </div>

            <div className="col-span-4 flex flex-col justify-between rounded-xl border border-border-subtle bg-surface/85 p-2.5 font-mono text-[0.5625rem] text-foreground-secondary">
              <span className="text-foreground">Output Detection</span>
              <span className="rounded bg-background-secondary px-1.5 py-1">
                Native Enum
              </span>
              <span className="rounded bg-background-secondary px-1.5 py-1">
                Physical Out
              </span>
              <span className="text-accent-primary-hover">Planned</span>
            </div>
          </div>
        </div>
      );

    case "event-media-architecture":
      return (
        <div
          aria-hidden="true"
          className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#161326] via-[#101018] to-[#0C1422] ${pad}`}
        >
          <span className="font-mono text-[0.625rem] tracking-[0.12em] uppercase text-accent-primary-hover">
            Implemented Core vs. Planned Pipeline
          </span>

          <div className="my-3 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-[var(--border-accent)] bg-[var(--accent-primary-soft)] p-3">
              <p className="font-mono text-[0.625rem] font-semibold uppercase text-foreground">
                Implemented Foundation
              </p>
              <ul className="mt-2 space-y-1 font-mono text-[0.625rem] text-foreground-secondary">
                <li>&bull; Operator Console</li>
                <li>&bull; Display Node Model</li>
                <li>&bull; Screen Cards &amp; Contract</li>
              </ul>
            </div>

            <div className="rounded-xl border border-[var(--border-accent-cyan)] bg-[var(--accent-secondary-soft)] p-3">
              <p className="font-mono text-[0.625rem] font-semibold uppercase text-foreground">
                Planned Architecture
              </p>
              <ul className="mt-2 space-y-1 font-mono text-[0.625rem] text-foreground-secondary">
                <li>&bull; Binary WebP (30 FPS)</li>
                <li>&bull; Native Display Enum</li>
                <li>&bull; Physical Output Detect</li>
              </ul>
            </div>
          </div>

          <span className="font-mono text-[0.625rem] text-foreground-muted">
            Explicit architectural milestone separation
          </span>
        </div>
      );
  }
}
