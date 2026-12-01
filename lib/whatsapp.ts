import { siteConfig } from "@/config/site";

export type MessageField = {
  label: string;
  value: string | number | undefined | null;
};

/**
 * Build a wa.me link that opens WhatsApp with a pre-filled message.
 * Works on mobile (opens the app) and desktop (opens WhatsApp Web).
 *
 * buildWhatsAppLink("Hi!") → "https://wa.me/919876543210?text=Hi!"
 */
export function buildWhatsAppLink(
  message?: string,
  phone: string = siteConfig.contact.whatsapp,
) {
  const digitsOnly = phone.replace(/\D/g, "");
  const base = `https://wa.me/${digitsOnly}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/**
 * Format a title + list of fields into a clean WhatsApp message.
 * Uses WhatsApp formatting: *bold*. Empty fields are skipped.
 *
 * Example output:
 *   *Booking Request — XYZ Gaming Café*
 *
 *   *Name:* Rahul Sharma
 *   *Date:* Sat, 20 Dec 2026
 *
 *   Sent from the website booking form.
 */
export function buildWhatsAppMessage(
  title: string,
  fields: MessageField[],
  footer = "Sent from the website.",
) {
  const lines = fields
    .filter((field) => field.value !== undefined && field.value !== null && `${field.value}`.trim() !== "")
    .map((field) => `*${field.label}:* ${field.value}`);

  return [`*${title}*`, "", ...lines, "", footer].join("\n");
}