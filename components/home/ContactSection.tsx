import { ArrowRight, ArrowUpRight, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { siteConfig } from "@/config/site";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export function ContactSection() {
  const { contact, address, hours } = siteConfig;

  const actions = [
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: "Chat with our team",
      href: buildWhatsAppLink(contact.whatsappMessage),
      external: true,
    },
    {
      icon: Phone,
      label: "Call",
      value: contact.phoneDisplay,
      href: `tel:${contact.phone}`,
      external: false,
    },
    {
      icon: Mail,
      label: "Email",
      value: contact.email,
      href: `mailto:${contact.email}`,
      external: false,
    },
  ];

  return (
    <section className="bg-accent-glow border-t border-border py-20 md:py-28">
      <Container className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        {/* Left: heading + actions */}
        <div>
          <Reveal>
            <SectionHeading
              eyebrow="// Get in touch"
              title="Questions? We're one tap away."
              description="Message us about bookings, group packages or events — or just drop by."
            />
          </Reveal>

          <ul className="mt-10 flex flex-col gap-3">
            {actions.map(({ icon: Icon, label, value, href, external }, index) => (
              <Reveal as="li" key={label} delay={index * 0.08}>
                <a
                  href={href}
                  {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                  className="group flex items-center gap-4 rounded-[var(--radius-card)] border border-border bg-surface p-5 transition-all duration-500 ease-[var(--ease-premium)] hover:border-border-strong hover:bg-surface-elevated"
                >
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent/15">
                    <Icon className="size-5 text-accent" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-muted">{label}</span>
                    <span className="mt-0.5 block break-words font-medium">{value}</span>
                  </span>
                  <ArrowUpRight
                    className="size-5 text-muted transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                    aria-hidden="true"
                  />
                </a>
              </Reveal>
            ))}
          </ul>
        </div>

        {/* Right: visit info */}
        <Reveal delay={0.15}>
          <Card padding="lg" className="flex h-full flex-col">
            <div className="flex items-center gap-2">
              <MapPin className="size-4 text-accent" aria-hidden="true" />
              <h3 className="font-heading text-lg font-semibold">Visit the lounge</h3>
            </div>
            <address className="mt-4 not-italic leading-relaxed text-silver">
              {address.lines.map((line) => (
                <span key={line} className="block">{line}</span>
              ))}
            </address>

            <div className="mt-8 flex items-center gap-2">
              <Clock className="size-4 text-accent" aria-hidden="true" />
              <h3 className="font-heading text-lg font-semibold">Opening hours</h3>
            </div>
            <dl className="mt-4 flex flex-col gap-3">
              {hours.map((slot) => (
                <div key={slot.days} className="flex justify-between gap-4 border-b border-border pb-3 text-sm last:border-0">
                  <dt className="text-muted">{slot.days}</dt>
                  <dd className="font-mono text-silver">{slot.time}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-auto flex flex-col gap-3 pt-8 sm:flex-row">
              <Button href={address.mapsUrl} variant="secondary" className="flex-1">
                Get directions
              </Button>
              <Button href="/contact" className="flex-1">
                Contact page
                <ArrowRight className="size-4" aria-hidden="true" />
              </Button>
            </div>
          </Card>
        </Reveal>
      </Container>
    </section>
  );
}