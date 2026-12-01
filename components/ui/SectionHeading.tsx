import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------
 * Props
 * ------------------------------------------------------------------ */
type HeadingLevel = "h1" | "h2";
type Align = "left" | "center";

export type SectionHeadingProps = {
  /** Small monospace label above the title, e.g. "// Pricing" */
  eyebrow?: string;
  /** Main heading. Accepts JSX for highlighted words. */
  title: ReactNode;
  /** Optional supporting paragraph. */
  description?: string;
  /** "h1" for the page's top heading (once per page). Default: "h2" */
  as?: HeadingLevel;
  /** Text alignment. Default: "left" */
  align?: Align;
  className?: string;
};

/* ------------------------------------------------------------------
 * Styles
 * ------------------------------------------------------------------ */
const titleSizes: Record<HeadingLevel, string> = {
  h1: "text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight",
  h2: "text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight",
};

/* ------------------------------------------------------------------
 * Component
 * ------------------------------------------------------------------ */
export function SectionHeading({
  eyebrow,
  title,
  description,
  as: Heading = "h2",
  align = "left",
  className,
}: SectionHeadingProps) {
  const isCentered = align === "center";

  return (
    <div
      className={cn(
        "flex max-w-3xl flex-col",
        isCentered && "mx-auto items-center text-center",
        className,
      )}
    >
      {eyebrow && (
        <span className="mb-4 font-mono text-xs uppercase tracking-[0.25em] text-accent">
          {eyebrow}
        </span>
      )}

      <Heading
        className={cn("font-heading leading-[1.05]", titleSizes[Heading])}
      >
        {title}
      </Heading>

      {description && (
        <p
          className={cn(
            "mt-5 max-w-2xl text-base leading-relaxed text-muted md:text-lg",
            isCentered && "mx-auto",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}