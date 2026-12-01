import { z } from "zod";

/* ==================================================================
 * SHARED RULES
 * ================================================================== */

/** Indian mobile: optional +91, starts 6–9, 10 digits, spaces/dashes allowed. */
const INDIAN_MOBILE = /^(\+91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}$/;

/** Today's date as YYYY-MM-DD in the visitor's local time zone. */
export function todayISO() {
  const now = new Date();
  const offset = now.getTimezoneOffset() * 60_000;
  return new Date(now.getTime() - offset).toISOString().slice(0, 10);
}

const nameField = (label: string) =>
  z
    .string()
    .trim()
    .min(2, { error: `${label} must be at least 2 characters` })
    .max(60, { error: `${label} is too long` });

const mobileField = z
  .string()
  .trim()
  .regex(INDIAN_MOBILE, { error: "Enter a valid 10-digit mobile number" });

const emailField = z.email({ error: "Enter a valid email address" });

const requiredSelect = (message: string) =>
  z.string().min(1, { error: message });

/* ==================================================================
 * BOOKING REQUEST
 * ================================================================== */
export const bookingSchema = z.object({
  fullName: nameField("Name"),
  mobile: mobileField,
  email: emailField,
  category: requiredSelect("Select a gaming category"),
  date: z
    .string()
    .min(1, { error: "Select a preferred date" })
    .refine((value) => value >= todayISO(), {
      error: "Date can't be in the past",
    }),
  time: requiredSelect("Select a preferred time"),
  duration: requiredSelect("Select a session duration"),
  players: z
    .number({ error: "Enter the number of players" })
    .int({ error: "Enter a whole number" })
    .min(1, { error: "At least 1 player" })
    .max(20, { error: "For groups over 20, please contact us directly" }),
  plan: z.string().optional(),
  notes: z.string().trim().max(500, { error: "Keep it under 500 characters" }),
});

export type BookingFormValues = z.infer<typeof bookingSchema>;

/* ==================================================================
 * CONTACT FORM
 * ================================================================== */
export const contactSchema = z.object({
  name: nameField("Name"),
  email: emailField,
  // Phone is optional: empty string OR a valid number
  phone: z.union([z.literal(""), mobileField]),
  subject: z
    .string()
    .trim()
    .min(3, { error: "Add a short subject" })
    .max(100, { error: "Subject is too long" }),
  message: z
    .string()
    .trim()
    .min(10, { error: "Message should be at least 10 characters" })
    .max(1000, { error: "Keep it under 1000 characters" }),
});

export type ContactFormValues = z.infer<typeof contactSchema>;

/* ==================================================================
 * TOURNAMENT REGISTRATION
 * ================================================================== */
export const tournamentSchema = z.object({
  tournamentId: requiredSelect("Select a tournament"),
  teamName: nameField("Team / player name"),
  captainName: nameField("Captain name"),
  mobile: mobileField,
  email: emailField,
  teamSize: z
    .number({ error: "Enter team size" })
    .int({ error: "Enter a whole number" })
    .min(1, { error: "At least 1 player" })
    .max(10, { error: "Maximum 10 players" }),
  acceptRules: z.boolean().refine((value) => value, {
    error: "Please accept the tournament rules",
  }),
});

export type TournamentFormValues = z.infer<typeof tournamentSchema>;