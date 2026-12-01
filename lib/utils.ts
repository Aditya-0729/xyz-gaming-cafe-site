import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Combine class names and resolve Tailwind conflicts.
 * Example: cn("px-4 py-2", isActive && "bg-accent", "px-6") → "py-2 bg-accent px-6"
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Format an ISO date string (e.g. "2026-12-20") for display.
 * Example: formatDate("2026-12-20") → "Sun, 20 Dec 2026"
 */
export function formatDate(isoDate: string) {
  return new Date(`${isoDate}T00:00:00`).toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}