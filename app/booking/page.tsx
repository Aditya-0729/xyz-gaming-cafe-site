import type { Metadata } from "next";
import { Mail, MessageCircle, Phone, Info } from "lucide-react";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BookingForm } from "@/components/booking/BookingForm";
import { siteConfig } from "@/config/site";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { buildMailtoLink } from "@/lib/mailto";

export const metadata: Metadata = {
  title: "Book a Session",
  description:
    "Send a booking request for gaming PCs, VIP stations, PlayStation 5, racing simulators or the multiplayer arena. Our team will confirm availability.",
};

const steps = [
  {
    title: "Send your request",
    text: "Choose your setup, date, time and group size.",
  },
  {
    title: "We check availability",
    text: "Our staff review your request and reserve a suitable station.",
  },
  {
    title: "Get confirmation",
    text: "We confirm by phone, WhatsApp or email before your session.",
  },
];

type BookingPageProps = {
  // In Next.js 15+, searchParams is a Promise and must be awaited.
  searchParams: Promise<{ category?: string; plan?: string }>;
};

export default async function BookingPage({ searchParams }: BookingPageProps) {
  const { category, plan } = await searchParams;

  const whatsappHref = buildWhatsAppLink(
    `Hi ${siteConfig.name}! I'd like to enquire about booking a gaming session.`,
  );
  const mailtoHref = buildMailtoLink({
    subject: "Booking enquiry",
    body: `Hi ${siteConfig.name} team,\n\nI'd like to enquire about booking a gaming session.\n\nThanks,`,
  });

  return (
    <main>
      {/* ---------------------------------------------------------
       * 1. PAGE HEADER
       * ------------------------------------------------------- */}
      <section className="bg-accent-glow pb-12 pt-32 md:pb-16 md:pt-40">
        <Container>
          <SectionHeading
            as="h1"
            align="center"
            eyebrow="// Booking Request"
            title="Reserve your next session."
            description="Tell us how you want to play. We'll confirm availability and get back to you shortly."
          />
        </Container>
      </section>

      {/* ---------------------------------------------------------
       * 2. FORM + SIDE PANEL
       * ------------------------------------------------------- */}
      <section className="pb-24 md:pb-32">
        <Container className="grid gap-8 lg:grid-cols-[1fr_380px] lg:gap-12">
          {/* Form (client component: validation + confirmation screen) */}
          <div className="rounded-[var(--radius-card)] border border-border bg-surface p-6 md:p-10">
            <BookingForm defaultCategory={category} defaultPlan={plan} />
          </div>

          {/* Side panel */}
          <aside className="flex flex-col gap-6 lg:sticky lg:top-28 lg:self-start">
            {/* Important notice */}
            <div className="flex gap-3 rounded-[var(--radius-card)] border border-accent/30 bg-accent/10 p-5">
              <Info
                className="mt-0.5 size-5 shrink-0 text-accent"
                aria-hidden="true"
              />
              <p className="text-sm leading-relaxed text-silver">
                This is a <strong className="text-foreground">booking request</strong>,
                not a confirmed reservation. All requests are subject to
                availability and confirmation by café staff.
              </p>
            </div>

            {/* How it works */}
            <div className="rounded-[var(--radius-card)] border border-border bg-surface p-6">
              <h2 className="font-heading text-lg font-semibold">How it works</h2>
              <ol className="mt-5 flex flex-col gap-5">
                {steps.map((step, index) => (
                  <li key={step.title} className="flex gap-4">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-border font-mono text-xs text-accent">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="font-medium">{step.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-muted">
                        {step.text}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Direct contact */}
            <div className="rounded-[var(--radius-card)] border border-border bg-surface p-6">
              <h2 className="font-heading text-lg font-semibold">
                Prefer to talk?
              </h2>
              <p className="mt-2 text-sm text-muted">
                Reach us directly during opening hours.
              </p>

              <div className="mt-5 flex flex-col gap-2">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-[var(--radius-button)] border border-border px-4 py-3 text-sm transition-colors duration-300 hover:border-accent hover:bg-surface-elevated"
                >
                  <MessageCircle className="size-4 text-accent" aria-hidden="true" />
                  WhatsApp us
                </a>
                <a
                  href={`tel:${siteConfig.contact.phone}`}
                  className="flex items-center gap-3 rounded-[var(--radius-button)] border border-border px-4 py-3 text-sm transition-colors duration-300 hover:border-accent hover:bg-surface-elevated"
                >
                  <Phone className="size-4 text-accent" aria-hidden="true" />
                  {siteConfig.contact.phoneDisplay}
                </a>
                <a
                  href={mailtoHref}
                  className="flex items-center gap-3 rounded-[var(--radius-button)] border border-border px-4 py-3 text-sm transition-colors duration-300 hover:border-accent hover:bg-surface-elevated"
                >
                  <Mail className="size-4 text-accent" aria-hidden="true" />
                  {siteConfig.contact.email}
                </a>
              </div>
            </div>
          </aside>
        </Container>
      </section>
    </main>
  );
}