import type { ComponentPropsWithRef, ReactNode } from "react";
import { ChevronDown } from "lucide-react";

import { cn } from "@/lib/utils";

/* ==================================================================
 * Shared control styles (Input, Select, Textarea)
 * ================================================================== */
const controlBase =
  "w-full rounded-[var(--radius-button)] border bg-background/60 px-4 text-sm text-foreground " +
  "placeholder:text-muted/70 transition-colors duration-300 " +
  "hover:border-border-strong " +
  "focus:border-accent focus:outline-none focus:ring-4 focus:ring-accent/15 " +
  "disabled:cursor-not-allowed disabled:opacity-50";

const controlValid = "border-border";
const controlInvalid =
  "border-danger/70 hover:border-danger focus:border-danger focus:ring-danger/15";

/** Builds the ARIA props that connect a control to its error message. */
function errorAria(id: string | undefined, invalid: boolean | undefined) {
  return {
    "aria-invalid": invalid || undefined,
    "aria-describedby": invalid && id ? `${id}-error` : undefined,
  };
}

/* ==================================================================
 * FormField — label + control + hint/error
 * ================================================================== */
export type FormFieldProps = {
  /** Must match the `id` of the control inside. */
  htmlFor: string;
  label: string;
  required?: boolean;
  /** Helper text shown below the control (hidden when there's an error). */
  hint?: string;
  /** Error message (e.g. from React Hook Form's formState.errors). */
  error?: string;
  className?: string;
  children: ReactNode;
};

export function FormField({
  htmlFor,
  label,
  required,
  hint,
  error,
  className,
  children,
}: FormFieldProps) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label htmlFor={htmlFor} className="text-sm font-medium text-silver">
        {label}
        {required && (
          <span className="ml-1 text-accent" aria-hidden="true">
            *
          </span>
        )}
      </label>

      {children}

      {error ? (
        <p
          id={`${htmlFor}-error`}
          role="alert"
          className="text-xs font-medium text-danger"
        >
          {error}
        </p>
      ) : (
        hint && <p className="text-xs text-muted">{hint}</p>
      )}
    </div>
  );
}

/* ==================================================================
 * Input
 * ================================================================== */
export type InputProps = ComponentPropsWithRef<"input"> & {
  invalid?: boolean;
};

export function Input({ id, invalid, className, ...rest }: InputProps) {
  return (
    <input
      id={id}
      {...errorAria(id, invalid)}
      {...rest}
      className={cn(
        controlBase,
        "h-12",
        invalid ? controlInvalid : controlValid,
        className,
      )}
    />
  );
}

/* ==================================================================
 * Select
 * ================================================================== */
export type SelectProps = ComponentPropsWithRef<"select"> & {
  invalid?: boolean;
};

export function Select({
  id,
  invalid,
  className,
  children,
  ...rest
}: SelectProps) {
  return (
    <div className="relative">
      <select
        id={id}
        {...errorAria(id, invalid)}
        {...rest}
        className={cn(
          controlBase,
          "h-12 cursor-pointer appearance-none pr-11",
          "[&>option]:bg-surface [&>option]:text-foreground",
          invalid ? controlInvalid : controlValid,
          className,
        )}
      >
        {children}
      </select>
      <ChevronDown
        className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-muted"
        aria-hidden="true"
      />
    </div>
  );
}

/* ==================================================================
 * Textarea
 * ================================================================== */
export type TextareaProps = ComponentPropsWithRef<"textarea"> & {
  invalid?: boolean;
};

export function Textarea({ id, invalid, className, ...rest }: TextareaProps) {
  return (
    <textarea
      id={id}
      rows={5}
      {...errorAria(id, invalid)}
      {...rest}
      className={cn(
        controlBase,
        "min-h-32 resize-y py-3 leading-relaxed",
        invalid ? controlInvalid : controlValid,
        className,
      )}
    />
  );
}