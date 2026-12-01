"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, Mail, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { buildMailtoLink } from "@/lib/mailto";
import { siteConfig } from "@/config/site";
import { contactSchema, type ContactFormValues } from "@/lib/validation";

const SUBJECTS = [
  "General question",
  "Birthday / private party",
  "Corporate event",
  "Tournaments",
  "Membership",
  "Feedback",
];

const fieldClass =
  "h-12 w-full rounded-xl border border-white/10 bg-[#0B0D12] px-4 text-sm text-[#F5F5F7] placeholder:text-[#9296A3]/70 transition-colors focus:border-[#A78BFA]/60 focus:outline-none aria-[invalid=true]:border-red-400/60";

function Field({
  label,
  htmlFor,
  error,
  optional,
  className,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  optional?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("space-y-2", className)}>
      <label htmlFor={htmlFor} className="flex items-center justify-between text-sm font-medium text-[#C7CBD4]">
        {label}
        {optional && <span className="text-xs font-normal text-[#9296A3]">Optional</span>}
      </label>
      {children}
      {error && (
        <p role="alert" className="text-xs text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}

type Channel = "email" | "whatsapp";

export function ContactForm() {
  const [sentVia, setSentVia] = useState<Channel | null>(null);
  const [channel, setChannel] = useState<Channel>("email");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", phone: "", subject: "", message: "" },
  });

  const onSubmit = (v: ContactFormValues) => {
    const body = [
      v.message,
      "",
      "—",
      `Name: ${v.name}`,
      `Email: ${v.email}`,
      ...(v.phone ? [`Phone: ${v.phone}`] : []),
    ].join("\n");

    // No backend: hand the message to the visitor's mail app or WhatsApp.
    if (channel === "whatsapp") {
      window.open(
        buildWhatsAppLink(`Hi ${siteConfig.name}! [${v.subject}]\n\n${body}`),
        "_blank",
        "noopener,noreferrer",
      );
    } else {
      window.location.href = buildMailtoLink({ subject: `${v.subject} · ${v.name}`, body });
    }
    setSentVia(channel);
  };

  return (
    <AnimatePresence mode="wait">
      {sentVia ? (
        <motion.div
          key="done"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="flex flex-col items-center rounded-3xl border border-white/10 bg-[#151821] p-10 text-center"
        >
          <span className="flex size-14 items-center justify-center rounded-full bg-[#A78BFA]/15">
            <CheckCircle2 className="size-7 text-[#A78BFA]" aria-hidden />
          </span>
          <h3 className="mt-5 text-2xl font-semibold text-[#F5F5F7]">Message ready to send</h3>
          <p className="mt-3 max-w-sm text-[#9296A3]">
            We opened {sentVia === "whatsapp" ? "WhatsApp" : "your email app"} with your message
            filled in. Hit send there and we&apos;ll get back to you shortly.
          </p>
          <button
            type="button"
            onClick={() => {
              reset();
              setSentVia(null);
            }}
            className="mt-8 rounded-full border border-white/15 px-6 py-2.5 text-sm text-[#F5F5F7] hover:border-[#A78BFA]/60"
          >
            Write another message
          </button>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, y: -16 }}
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="rounded-3xl border border-white/10 bg-[#151821] p-6 sm:p-8"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Name" htmlFor="c-name" error={errors.name?.message}>
              <input
                id="c-name"
                autoComplete="name"
                aria-invalid={!!errors.name}
                className={fieldClass}
                {...register("name")}
              />
            </Field>

            <Field label="Email" htmlFor="c-email" error={errors.email?.message}>
              <input
                id="c-email"
                type="email"
                autoComplete="email"
                aria-invalid={!!errors.email}
                className={fieldClass}
                {...register("email")}
              />
            </Field>

            <Field label="Phone" htmlFor="c-phone" error={errors.phone?.message} optional>
              <input
                id="c-phone"
                type="tel"
                autoComplete="tel"
                aria-invalid={!!errors.phone}
                className={fieldClass}
                {...register("phone")}
              />
            </Field>

            <Field label="Subject" htmlFor="c-subject" error={errors.subject?.message}>
              <select
                id="c-subject"
                aria-invalid={!!errors.subject}
                className={fieldClass}
                {...register("subject")}
              >
                <option value="">Choose one</option>
                {SUBJECTS.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </Field>

            <Field label="Message" htmlFor="c-message" error={errors.message?.message} className="sm:col-span-2">
              <textarea
                id="c-message"
                rows={5}
                placeholder="How can we help?"
                aria-invalid={!!errors.message}
                className={cn(fieldClass, "h-auto resize-none py-3")}
                {...register("message")}
              />
            </Field>
          </div>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div
              role="radiogroup"
              aria-label="Send via"
              className="flex gap-1 self-start rounded-full border border-white/10 bg-[#0B0D12] p-1"
            >
              {(
                [
                  ["email", "Email", Mail],
                  ["whatsapp", "WhatsApp", MessageCircle],
                ] as const
              ).map(([value, label, Icon]) => (
                <button
                  key={value}
                  type="button"
                  role="radio"
                  aria-checked={channel === value}
                  onClick={() => setChannel(value)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium transition-colors",
                    channel === value ? "bg-[#F5F5F7] text-[#0B0D12]" : "text-[#9296A3] hover:text-[#F5F5F7]",
                  )}
                >
                  <Icon className="size-3.5" aria-hidden />
                  {label}
                </button>
              ))}
            </div>

            <button
              type="submit"
              className="inline-flex h-12 items-center justify-center rounded-full bg-[#A78BFA] px-8 text-sm font-medium text-[#0B0D12] transition-colors hover:bg-[#C4B5FD]"
            >
              Send message
            </button>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
