import type { Metadata } from "next";
import { ArrowUpRight, Clock, MapPin } from "lucide-react";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactMethods } from "@/components/contact/ContactMethods";
import { ContactForm } from "@/components/contact/ContactForm";
import { MapEmbed } from "@/components/contact/MapEmbed";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch by WhatsApp, phone or email, or visit the lounge. View our address, opening hours and directions.",
};

export default function ContactPage() {
  const { address, hours, socials } = siteConfig;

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
            eyebrow="// Contact"
            title="Let's get you in the game."
            description="Questions about bookings, events or group packages? Reach out however suits you — we usually reply within a few hours during opening times."
          />
        </Container>
      </section>

      {/* ---------------------------------------------------------
       * 2. QUICK CONTACT CARDS (WhatsApp / Call / Email / Visit)
       * ------------------------------------------------------- */}
      <section className="pb-16 md:pb-20">
        <Container>
          <ContactMethods />
        </Container>
      </section>

      {/* ---------------------------------------------------------
       * 3. FORM + INFO PANEL
       * ------------------------------------------------------- */}
      <section className="border-t border-border py-20 md:py-28">
        <Container className="grid gap-8 lg:grid-cols-[1fr_380px] lg:gap-12">
          {/* Contact form (client component) */}
          <div className="rounded-[var(--radius-card)] border border-border bg-surface p-6 md:p-10">
            <h2 className="font-heading text-2xl font-semibold">Send us a message</h2>
            <p className="mt-2 text-sm text-muted">
              Fill in the form and we&apos;ll get back to you.
            </p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>

          {/* Info panel */}
          <aside className="flex flex-col gap-6">
            {/* Address */}
            <div className="rounded-[var(--radius-card)] border border-border bg-surface p-6">
              <div className="flex items-center gap-2">
                <MapPin className="size-4 text-accent" aria-hidden="true" />
                <h2 className="font-heading text-lg font-semibold">Visit us</h2>
              </div>
              <address className="mt-4 not-italic leading-relaxed text-silver">
                {address.lines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
              <a
                href={address.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-accent transition-colors hover:text-accent-hover"
              >
                Get directions
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>

            {/* Opening hours */}
            <div className="rounded-[var(--radius-card)] border border-border bg-surface p-6">
              <div className="flex items-center gap-2">
                <Clock className="size-4 text-accent" aria-hidden="true" />
                <h2 className="font-heading text-lg font-semibold">Opening hours</h2>
              </div>
              <dl className="mt-4 flex flex-col gap-3">
                {hours.map((slot) => (
                  <div
                    key={slot.days}
                    className="flex items-center justify-between gap-4 border-b border-border pb-3 text-sm last:border-0 last:pb-0"
                  >
                    <dt className="text-muted">{slot.days}</dt>
                    <dd className="font-mono text-silver">{slot.time}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Socials */}
            <div className="rounded-[var(--radius-card)] border border-border bg-surface p-6">
              <h2 className="font-heading text-lg font-semibold">Follow along</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-border px-4 py-2 text-sm text-silver transition-colors duration-300 hover:border-accent hover:text-foreground"
                    >
                      {social.label}
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </Container>
      </section>

      {/* ---------------------------------------------------------
       * 4. MAP
       * ------------------------------------------------------- */}
      <section className="pb-24 md:pb-32">
        <Container>
          <MapEmbed />
        </Container>
      </section>
    </main>
  );
}