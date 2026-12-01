import type { HTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------
 * Options
 * ------------------------------------------------------------------ */
type ContainerElement = "div" | "section" | "header" | "footer" | "nav";
type ContainerSize = "narrow" | "default" | "wide";

const sizeStyles: Record<ContainerSize, string> = {
  narrow: "max-w-3xl", //   768px — long text, forms
  default: "max-w-7xl", // 1280px — most sections
  wide: "max-w-[1440px]", // 1440px — galleries, full-bleed grids
};

export type ContainerProps = HTMLAttributes<HTMLElement> & {
  /** Maximum content width. Default: "default" (1280px) */
  size?: ContainerSize;
  /** Semantic HTML element to render. Default: "div" */
  as?: ContainerElement;
  children: ReactNode;
};

/* ------------------------------------------------------------------
 * Component
 * ------------------------------------------------------------------ */
export function Container({
  size = "default",
  as: Component = "div",
  className,
  children,
  ...rest
}: ContainerProps) {
  return (
    <Component
      {...rest}
      className={cn(
        "mx-auto w-full px-5 sm:px-6 lg:px-8",
        sizeStyles[size],
        className,
      )}
    >
      {children}
    </Component>
  );
}