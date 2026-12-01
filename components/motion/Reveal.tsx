"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

/* ------------------------------------------------------------------
 * Elements Reveal can render as.
 * motion.div, motion.li, etc. are all built into Motion.
 * ------------------------------------------------------------------ */
const elements = {
  div: motion.div,
  section: motion.section,
  article: motion.article,
  li: motion.li,
  span: motion.span,
} as const;

type RevealElement = keyof typeof elements;

export type RevealProps = {
  children: ReactNode;
  /** Delay in seconds before animating. Use index * 0.08 for staggered grids. */
  delay?: number;
  /** Vertical offset in px the content rises from. 0 = fade only. */
  y?: number;
  /** Animation duration in seconds. */
  duration?: number;
  /** HTML element to render. Default: "div" */
  as?: RevealElement;
  className?: string;
};

/** Same easing curve as --ease-premium in globals.css */
const PREMIUM_EASE = [0.22, 1, 0.36, 1] as const;

export function Reveal({
  children,
  delay = 0,
  y = 24,
  duration = 0.7,
  as = "div",
  className,
}: RevealProps) {
  const prefersReducedMotion = useReducedMotion();
  const Component = elements[as];

  // Users who prefer reduced motion: render immediately, no animation.
  if (prefersReducedMotion) {
    return <Component className={className}>{children}</Component>;
  }

  return (
    <Component
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration, delay, ease: PREMIUM_EASE }}
    >
      {children}
    </Component>
  );
}