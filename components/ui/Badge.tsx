import type { HTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------
 * Options
 * ------------------------------------------------------------------ */
type BadgeVariant = "neutral" | "accent" | "outline" | "success";
type BadgeSize = "sm" | "md";

const variantStyles: Record<BadgeVariant, string> = {
  neutral: "border-white/10 bg-white/[0.06] text-silver",
  accent: "border-accent/30 bg-accent/15 text-accent",
  outline: "border-border-strong bg-transparent text-muted",
  success: "border-success/30 bg-success/10 text-success",
};

const sizeStyles: Record<BadgeSize, string> = {
  sm: "h-6 gap-1 px-2.5 text-[10px] [&_svg]:size-3",
  md: "h-7 gap-1.5 px-3 text-[11px] [&_svg]:size-3.5",
};

export type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  variant?: BadgeVariant;
  size?: BadgeSize;
  children: ReactNode;
};

/* ------------------------------------------------------------------
 * Component
 * ------------------------------------------------------------------ */
export function Badge({
  variant = "neutral",
  size = "md",
  className,
  children,
  ...rest
}: BadgeProps) {
  return (
    <span
      {...rest}
      className={cn(
        "inline-flex shrink-0 items-center whitespace-nowrap rounded-full border font-mono font-medium uppercase tracking-wider",
        "backdrop-blur-md", // keeps badges readable when placed over photos
        variantStyles[variant],
        sizeStyles[size],
        className,
      )}
    >
      {children}
    </span>
  );
}