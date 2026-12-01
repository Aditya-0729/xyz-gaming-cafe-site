import { CheckCircle2, Mail, MessageCircle, Phone, RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { DemoNotice } from "@/components/ui/DemoNotice";
import { siteConfig } from "@/config/site";
import { arenaCategories } from "@/data/arena";
import { pricingPlans } from "@/data/pricing";
import { buildEmailBody, buildMailtoLink } from "@/lib/mailto";
import { formatDate } from "@/lib/utils";
import type { BookingFormValues } from "@/lib/validation";
import { buildWhatsAppLink, buildWhatsAppMessage, type MessageField } from "@/lib/whatsapp";

type BookingConfirmationProps = {
  values: BookingFormValues;
  onReset: () => void;
};

export function BookingConfirmation({ values, onReset }: BookingConfirmationProps) {
  const setup = arenaCategories.find((c) => c.id === values.category);
  const plan = pricingPlans.find((p) => p.id === values.plan);
  const firstName = values.fullName.split(" ")[0];

  const fields: MessageField[] = [
    { label: "Name", value: values.fullName },
    { label: "Mobile", value: values.mobile },
    { label: "Email", value: values.email },
    { label: "Setup", value: setup?.name ?? values.category },
    { label: "Package", value: plan ? `${plan.name} (${plan.price}${plan.unit})` : undefined },
    { label: "Date", value: formatDate(values.date) },
    { label: "Time", value: values.time },
    { label: "Duration", value: values.duration },
    { label: "Players", value: values.players },
    { label: "Notes", value: values.notes },
  ];
  const visibleFields = fields.filter(
    (field) => field.value !== undefined && field.value !== null && `${field.value}`.trim() !== "",
  );

  const title = `Booking Request — ${siteConfig.name}`;
  const whatsappHref = buildWhatsAppLink(buildWhatsAppMessage(title, fields));
  const mailtoHref = buildMailtoLink({
    subject: `Booking request — ${setup?.name ?? "Gaming session"} on ${formatDate(values.date)}`,
    body: buildEmailBody(title, fields),
  });

  return (
    <div className="flex flex-col">
      <CheckCircle2 className="size-10 text-success" aria-hidden="true" />
      <h2 className="mt-5 font-heading text-2xl font-semibold md:text-3xl">
        Your request is ready, {firstName}.
      </h2>
      <p className="mt-2 text-muted">
        Review the details below, then send them to our team to confirm availability.
      </p>

      <dl className="mt-8 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
        {visibleFields.map((field) => (
          <div
            key={field.label}
            className={field.label === "Notes" ? "bg-background p-4 sm:col-span-2" : "bg-background p-4"}
          >
            <dt className="font-mono text-[10px] uppercase tracking-wider text-muted">{field.label}</dt>
            <dd className="mt-1 break-words text-sm font-medium">{field.value}</dd>
          </div>
        ))}
      </dl>

      <DemoNotice variant="banner" title="Not sent yet — one more step" className="mt-6">
        This demo doesn&apos;t send data to a server. Choose WhatsApp or Email below
        to send your request. Bookings are confirmed only by café staff.
      </DemoNotice>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <Button href={whatsappHref} size="lg">
          <MessageCircle className="size-4" aria-hidden="true" />
          Send via WhatsApp
        </Button>
        <Button href={mailtoHref} variant="secondary" size="lg">
          <Mail className="size-4" aria-hidden="true" />
          Send via Email
        </Button>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <Button href={`tel:${siteConfig.contact.phone}`} variant="ghost" size="sm">
          <Phone className="size-4" aria-hidden="true" />
          Or call {siteConfig.contact.phoneDisplay}
        </Button>
        <Button onClick={onReset} variant="ghost" size="sm">
          <RotateCcw className="size-4" aria-hidden="true" />
          Make another request
        </Button>
      </div>
    </div>
  );
}