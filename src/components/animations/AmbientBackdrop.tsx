/**
 * Subtle obsidian atmospheric backdrop with soft violet/cyan washes and hairline grid.
 * Pure CSS, non-interactive, hidden from assistive technologies.
 */
export function AmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="ambient-grid absolute inset-0 opacity-70" />
      <div
        className="absolute -top-48 left-1/2 h-[34rem] w-[58rem] -translate-x-1/2 rounded-full opacity-35 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(135, 87, 255, 0.24) 0%, rgba(135, 87, 255, 0) 68%)",
        }}
      />
      <div
        className="absolute top-24 -right-32 h-[26rem] w-[30rem] rounded-full opacity-25 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(56, 189, 248, 0.16) 0%, rgba(56, 189, 248, 0) 70%)",
        }}
      />
    </div>
  );
}
