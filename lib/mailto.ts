import { siteConfig } from "@/config/site";
import type { MessageField } from "@/lib/whatsapp";

type MailtoOptions = {
  subject: string;
  body?: string;
  to?: string;
};

/**
 * Build a mailto: link with an encoded subject and body.
 *
 * buildMailtoLink({ subject: "Booking", body: "Hello" })
 *   → "mailto:hello@…?subject=Booking&body=Hello"
 */
export function buildMailtoLink({
  subject,
  body,
  to = siteConfig.contact.email,
}: MailtoOptions) {
  const params = new URLSearchParams();
  params.set("subject", subject);
  if (body) params.set("body", body);

  // URLSearchParams encodes spaces as "+", which some mail apps show literally.
  // Replace with %20 for consistent results across Gmail, Outlook and Apple Mail.
  const query = params.toString().replace(/\+/g, "%20");
  return `mailto:${to}?${query}`;
}

/**
 * Format a title + list of fields into a plain-text email body.
 * Empty fields are skipped.
 */
export function buildEmailBody(
  title: string,
  fields: MessageField[],
  footer = "Sent from the website.",
) {
  const lines = fields
    .filter((field) => field.value !== undefined && field.value !== null && `${field.value}`.trim() !== "")
    .map((field) => `${field.label}: ${field.value}`);

  return [`Hello ${siteConfig.name} team,`, "", title, "", ...lines, "", footer].join("\n");
}