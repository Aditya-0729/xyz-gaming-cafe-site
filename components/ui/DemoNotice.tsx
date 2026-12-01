import type { ReactNode } from "react";
import { Info } from "lucide-react";

import { cn } from "@/lib/utils";

type DemoNoticeVariant = "inline" | "banner";

export type DemoNoticeProps = {
  /** "inline" = small mono text line. "banner" = boxed notice with icon. */
  variant?: DemoNoticeVariant;
  /** Optional bold heading (banner variant only). */
  title?: string;
  /** Custom message. Falls back to a generic demo notice. */
  children?: ReactNode;
  className?: string;
};

const DEFAULT_MESSAGE =
  "Demonstration content. Prices, specifications and availability are illustrative only.";

export function DemoNotice({
  variant = "inline",
  title,
  children,
  className,
}: DemoNoticeProps) {
  const message = children ?? DEFAULT_MESSAGE;

  /* ---------------- Inline: a single subtle line ---------------- */
  if (variant === "inline") {
    return (
      <p
        className={cn(
          "font-mono text-xs leading-relaxed text-muted",
          className,
        )}
      >
        <span className="mr-2 text-accent" aria-hidden="true">
          {"//"}
        </span>
        {message}
      </p>
    );
  }

  /* ---------------- Banner: boxed notice with icon ---------------- */
  return (
    <div
      role="note"
      className={cn(
        "flex gap-3 rounded-[var(--radius-card)] border border-accent/30 bg-accent/10 p-5",
        className,
      )}
    >
      <Info className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
      <div className="text-sm leading-relaxed">
        {title && (
          <p className="mb-1 font-semibold text-foreground">{title}</p>
        )}
        <div className="text-silver">{message}</div>
      </div>
    </div>
  );
}