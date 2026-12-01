import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import { siteConfig } from "@/config/site";
import { buildMailtoLink } from "@/lib/mailto";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export function ContactMethods() {
  const { contact, address } = siteConfig;

  const methods = [
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: "Chat with our team",
      hint: "Fastest response",
      href: buildWhatsAppLink(contact.whatsappMessage),
      external: true,
    },
    {
      icon: Phone,
      label: "Call",
      value: contact.phoneDisplay,
      hint: "During opening hours",
      href: `tel:${contact.phone}`,
      external: false,
    },
    {
      icon: Mail,
      label: "Email",
      value: contact.email,
      hint: "Replies within a day",
      href: buildMailtoLink({ subject: `Enquiry — ${siteConfig.name}` }),
      external: false,
    },
    {
      icon: MapPin,
      label: "Visit",
      value: address.lines[address.lines.length - 1],
      hint: "Get directions",
      href: address.mapsUrl,
      external: true,
    },
  ];

  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {methods.map(({ icon: Icon, label, value, hint, href, external }) => (
        <li key={label}>
          <a
            href={href}
            {...(external && { target: "_blank", rel: "noopener noreferrer" })}
            className="group flex h-full flex-col rounded-[var(--radius-card)] border border-border bg-surface p-6 transition-all duration-500 ease-[var(--ease-premium)] hover:-translate-y-1 hover:border-border-strong hover:bg-surface-elevated"
          >
            <div className="flex items-center justify-between">
              <span className="flex size-11 items-center justify-center rounded-xl bg-accent/15">
                <Icon className="size-5 text-accent" aria-hidden="true" />
              </span>
              <ArrowUpRight
                className="size-5 text-muted transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                aria-hidden="true"
              />
            </div>

            <p className="mt-6 font-mono text-[10px] uppercase tracking-wider text-muted">
              {label}
            </p>
            <p className="mt-1 break-words font-medium">{value}</p>
            <p className="mt-auto pt-4 text-xs text-muted">{hint}</p>
          </a>
        </li>
      ))}
    </ul>
  );
}