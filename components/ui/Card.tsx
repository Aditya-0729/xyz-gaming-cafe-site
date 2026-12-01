import type { HTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------
 * Options
 * ------------------------------------------------------------------ */
type CardElement = "div" | "article" | "li" | "section" | "aside" | "figure";
type Padding = "none" | "sm" | "md" | "lg";

const paddingStyles: Record<Padding, string> = {
  none: "",
  sm: "p-5",
  md: "p-6 md:p-8",
  lg: "p-6 md:p-10",
};

export type CardProps = HTMLAttributes<HTMLElement> & {
  /** Semantic HTML element to render. Default: "div" */
  as?: CardElement;
  /** Inner spacing. Use "none" for cards with edge-to-edge images. */
  padding?: Padding;
  /** Adds hover lift + surface change. Use for clickable/browsable cards. */
  interactive?: boolean;
  /** Violet border + glow. Use sparingly (e.g. "Most Popular" plan). */
  highlighted?: boolean;
  children: ReactNode;
};

/* ------------------------------------------------------------------
 * Component
 * ------------------------------------------------------------------ */
export function Card({
  as: Component = "div",
  padding = "md",
  interactive = false,
  highlighted = false,
  className,
  children,
  ...rest
}: CardProps) {
  return (
    <Component
      {...rest}
      className={cn(
        // Base surface
        "relative overflow-hidden rounded-[var(--radius-card)] border bg-surface",

        // Border: accent glow when highlighted, subtle otherwise
        highlighted
          ? "border-accent/50 shadow-[0_0_0_1px_rgb(167_139_250/0.15),0_24px_60px_-30px_rgb(167_139_250/0.55)]"
          : "border-border",

        // Hover behaviour for interactive cards
        interactive &&
          "transition-all duration-500 ease-[var(--ease-premium)] hover:-translate-y-1 hover:bg-surface-elevated hover:shadow-[0_24px_48px_-24px_rgb(0_0_0/0.8)]",
        interactive && !highlighted && "hover:border-border-strong",

        paddingStyles[padding],
        className,
      )}
    >
      {children}
    </Component>
  );
}