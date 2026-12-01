import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------
 * Style definitions
 * ------------------------------------------------------------------ */
type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

const baseStyles =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[var(--radius-button)] font-semibold " +
  "transition-all duration-300 ease-[var(--ease-premium)] active:scale-[0.98] " +
  "disabled:pointer-events-none disabled:opacity-50";

const variantStyles: Record<Variant, string> = {
  primary:
    "bg-accent text-background shadow-[0_8px_24px_-10px_rgb(167_139_250/0.6)] " +
    "hover:bg-accent-hover hover:shadow-[0_12px_32px_-10px_rgb(167_139_250/0.75)]",
  secondary:
    "border border-border-strong bg-white/[0.03] text-foreground " +
    "hover:border-accent/60 hover:bg-white/[0.06]",
  ghost: "text-silver hover:bg-white/5 hover:text-foreground",
};

const sizeStyles: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-13 px-7 text-base",
};

export function buttonStyles({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: Variant;
  size?: Size;
  className?: string;
} = {}) {
  return cn(baseStyles, variantStyles[variant], sizeStyles[size], className);
}

/* ------------------------------------------------------------------
 * Props: either a link (href) or a native button (no href)
 * ------------------------------------------------------------------ */
type CommonProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
};

type ButtonAsLink = CommonProps &
  Omit<ComponentPropsWithoutRef<"a">, keyof CommonProps | "href"> & {
    href: string;
  };

type ButtonAsButton = CommonProps &
  Omit<ComponentPropsWithoutRef<"button">, keyof CommonProps> & {
    href?: undefined;
  };

export type ButtonProps = ButtonAsLink | ButtonAsButton;

/* ------------------------------------------------------------------
 * Component
 * ------------------------------------------------------------------ */
export function Button(props: ButtonProps) {
  if (props.href !== undefined) {
    const { href, variant, size, className, children, ...rest } = props;
    const classes = buttonStyles({ variant, size, className });

    const isInternal = href.startsWith("/") || href.startsWith("#");
    if (isInternal) {
      return (
        <Link href={href} {...rest} className={classes}>
          {children}
        </Link>
      );
    }

    const isWebLink = href.startsWith("http");
    return (
      <a
        href={href}
        {...(isWebLink && { target: "_blank", rel: "noopener noreferrer" })}
        {...rest}
        className={classes}
      >
        {children}
      </a>
    );
  }

  const { variant, size, className, children, type = "button", ...rest } =
    props;

  return (
    <button
      type={type}
      {...rest}
      className={buttonStyles({ variant, size, className })}
    >
      {children}
    </button>
  );
}