import Link from "next/link";

import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} — Home`}
      className={cn("group inline-flex items-center gap-3", className)}
    >
      {/* Mark */}
      <span className="flex size-9 items-center justify-center rounded-xl border border-accent/40 bg-accent/10 transition-colors duration-300 group-hover:bg-accent/20">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
          strokeLinecap="round"
          className="size-5 text-accent"
          aria-hidden="true"
        >
          <path d="M12 2.5 20.5 7.25v9.5L12 21.5l-8.5-4.75v-9.5L12 2.5Z" />
          <path d="M8.5 12h7M12 8.5v7" />
        </svg>
      </span>

      {/* Wordmark */}
      <span className="flex flex-col leading-none">
        <span className="font-heading text-base font-bold tracking-tight text-foreground">
          {siteConfig.shortName}
        </span>
        <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.3em] text-muted">
          {siteConfig.descriptor}
        </span>
      </span>
    </Link>
  );
}