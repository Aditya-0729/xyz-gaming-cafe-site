import Link from "next/link";
import { ArrowUpRight, Mail, MessageCircle, Phone } from "lucide-react";

import { Container } from "@/components/ui/Container";
import { DemoNotice } from "@/components/ui/DemoNotice";
import { Logo } from "@/components/layout/Logo";
import { mainNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { buildWhatsAppLink } from "@/lib/whatsapp";

const headingClass =
  "font-mono text-xs uppercase tracking-[0.25em] text-muted";
const linkClass =
  "text-sm text-silver transition-colors duration-300 hover:text-foreground";

export function Footer() {
  const { contact, address, hours, socials } = siteConfig;
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface/40">
      <Container className="grid gap-12 py-16 md:grid-cols-2 md:py-20 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        {/* Brand */}
        <div className="flex flex-col gap-6">
          <Logo />
          <p className="max-w-sm text-sm leading-relaxed text-muted">
            {siteConfig.description}
          </p>
          <ul className="flex flex-wrap gap-2">
            {socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-border px-3 py-1.5 text-xs text-silver transition-colors duration-300 hover:border-accent hover:text-foreground"
                >
                  {social.label}
                  <ArrowUpRight className="size-3" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Explore */}
        <nav aria-label="Footer navigation">
          <h2 className={headingClass}>Explore</h2>
          <ul className="mt-5 flex flex-col gap-3">
            {mainNav.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/booking" className={`${linkClass} text-accent hover:text-accent-hover`}>
                Book a Session
              </Link>
            </li>
          </ul>
        </nav>

        {/* Visit */}
        <div>
          <h2 className={headingClass}>Visit</h2>
          <address className="mt-5 text-sm not-italic leading-relaxed text-silver">
            {address.lines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
          <dl className="mt-5 flex flex-col gap-2 text-sm">
            {hours.map((slot) => (
              <div key={slot.days} className="flex flex-col">
                <dt className="text-muted">{slot.days}</dt>
                <dd className="font-mono text-silver">{slot.time}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Contact */}
        <div>
          <h2 className={headingClass}>Contact</h2>
          <ul className="mt-5 flex flex-col gap-3">
            <li>
              <a href={`tel:${contact.phone}`} className={`${linkClass} inline-flex items-center gap-2`}>
                <Phone className="size-4 text-accent" aria-hidden="true" />
                {contact.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${contact.email}`} className={`${linkClass} inline-flex items-center gap-2`}>
                <Mail className="size-4 text-accent" aria-hidden="true" />
                {contact.email}
              </a>
            </li>
            <li>
              <a
                href={buildWhatsAppLink(contact.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className={`${linkClass} inline-flex items-center gap-2`}
              >
                <MessageCircle className="size-4 text-accent" aria-hidden="true" />
                WhatsApp us
              </a>
            </li>
          </ul>
        </div>
      </Container>

      {/* Bottom bar */}
      <div className="border-t border-border">
        <Container className="flex flex-col gap-3 py-6 text-xs text-muted md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <DemoNotice>
            Demo website for a fictional brand. Built to showcase web development.
          </DemoNotice>
        </Container>
      </div>
    </footer>
  );
}