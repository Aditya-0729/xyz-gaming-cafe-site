import type { Metadata } from "next";
import Link from "next/link";
import { Gamepad2, House } from "lucide-react";

export const metadata: Metadata = {
  title: "Page Not Found",
};

/**
 * Branded 404 page.
 * Shown automatically by Next.js for any unmatched route.
 */
export default function NotFound() {
  return (
    <main className="bg-accent-glow relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-6 text-center">
      {/* Icon badge */}
      <div className="mb-8 flex size-16 items-center justify-center rounded-2xl border border-border bg-surface">
        <Gamepad2 className="size-7 text-accent" aria-hidden="true" />
      </div>

      {/* Technical label */}
      <span className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-muted">
        {"Error_404 // Route_Not_Found"}
      </span>

      {/* Large 404 */}
      <h1 className="text-gradient font-heading text-8xl font-bold leading-none tracking-tighter md:text-9xl">
        404
      </h1>

      {/* Message */}
      <h2 className="mt-6 font-heading text-2xl font-semibold md:text-3xl">
        Respawn point not found
      </h2>
      <p className="mt-3 max-w-md text-base leading-relaxed text-muted">
        The page you&apos;re looking for has left the lobby. It may have been
        moved, renamed, or never existed.
      </p>

      {/* Action */}
      <Link
        href="/"
        className="mt-10 inline-flex items-center gap-2 rounded-[var(--radius-button)] bg-accent px-6 py-3 text-sm font-semibold text-background transition-colors duration-300 ease-[var(--ease-premium)] hover:bg-accent-hover"
      >
        <House className="size-4" aria-hidden="true" />
        Back to Home
      </Link>
    </main>
  );
}