/**
 * Homepage — TEMPORARY PLACEHOLDER
 * In Step 4 this file will import and arrange the homepage sections
 * (Hero, Stats, Experience, FeaturedSetups, PopularGames, etc.).
 */
export default function HomePage() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-6 px-6 text-center">
      {/* Technical label — JetBrains Mono */}
      <span className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
        {"// Setup check"}
      </span>

      {/* Heading — Space Grotesk */}
      <h1 className="font-heading text-5xl font-bold tracking-tight md:text-7xl">
        XYZ Gaming Café
      </h1>

      {/* Body text — Inter */}
      <p className="max-w-xl text-lg leading-relaxed text-muted">
        Premium gaming lounge. The project is configured — homepage sections
        will be built here in Step 4.
      </p>

      {/* Font confirmation row */}
      <div className="flex items-center gap-3 font-mono text-xs text-muted">
        <span>Space Grotesk</span>
        <span aria-hidden="true">·</span>
        <span>Inter</span>
        <span aria-hidden="true">·</span>
        <span>JetBrains Mono</span>
      </div>
    </main>
  );
}