"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CalendarDays, CheckCircle2, Mail, MessageCircle, Trophy } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { DemoNotice } from "@/components/ui/DemoNotice";
import { FormField, Input, Select } from "@/components/ui/FormField";
import { buildEmailBody, buildMailtoLink } from "@/lib/mailto";
import { buildWhatsAppLink, buildWhatsAppMessage, type MessageField } from "@/lib/whatsapp";
import { formatDate } from "@/lib/utils";
import { tournamentSchema, type TournamentFormValues } from "@/lib/validation";
import type { Tournament } from "@/types";

type RegistrationFormProps = {
  tournaments: Tournament[];
  /** Pre-selected tournament id from the URL (?tournament=…) */
  defaultTournamentId?: string;
};

export function RegistrationForm({ tournaments, defaultTournamentId }: RegistrationFormProps) {
  const initial = tournaments.find((t) => t.id === defaultTournamentId);
  const [submitted, setSubmitted] = useState<TournamentFormValues | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<TournamentFormValues>({
    resolver: zodResolver(tournamentSchema),
    defaultValues: {
      tournamentId: initial?.id ?? "",
      teamName: "",
      captainName: "",
      mobile: "",
      email: "",
      teamSize: initial?.teamSize ?? 1,
      acceptRules: false,
    },
  });

  const selected = tournaments.find((t) => t.id === watch("tournamentId"));

  /* ---------------- Submit (demo: no server) ---------------- */
  function onSubmit(values: TournamentFormValues) {
    setSubmitted(values);
  }

  /* ---------------- Success screen ---------------- */
  if (submitted) {
    const event = tournaments.find((t) => t.id === submitted.tournamentId);
    const fields: MessageField[] = [
      { label: "Tournament", value: event?.title },
      { label: "Date", value: event ? `${formatDate(event.date)}, ${event.time}` : undefined },
      { label: "Team / player", value: submitted.teamName },
      { label: "Captain", value: submitted.captainName },
      { label: "Team size", value: submitted.teamSize },
      { label: "Mobile", value: submitted.mobile },
      { label: "Email", value: submitted.email },
    ];
    const title = "Tournament Registration";
    const whatsappHref = buildWhatsAppLink(buildWhatsAppMessage(title, fields));
    const mailtoHref = buildMailtoLink({
      subject: `Tournament registration — ${event?.title ?? ""}`,
      body: buildEmailBody(title, fields),
    });

    return (
      <div className="flex flex-col">
        <CheckCircle2 className="size-10 text-success" aria-hidden="true" />
        <h3 className="mt-5 font-heading text-2xl font-semibold">Registration prepared</h3>
        <p className="mt-2 text-muted">
          Send it to our events team to reserve your slot.
        </p>

        <dl className="mt-6 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
          {fields.map((field) => (
            <div key={field.label} className="bg-background p-4">
              <dt className="font-mono text-[10px] uppercase tracking-wider text-muted">{field.label}</dt>
              <dd className="mt-1 text-sm font-medium">{field.value}</dd>
            </div>
          ))}
        </dl>

        <DemoNotice variant="banner" title="Not sent yet" className="mt-6">
          This demo doesn&apos;t send data to a server. Use WhatsApp or Email below
          to send your registration to our team.
        </DemoNotice>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Button href={whatsappHref} className="flex-1">
            <MessageCircle className="size-4" aria-hidden="true" />
            Send via WhatsApp
          </Button>
          <Button href={mailtoHref} variant="secondary" className="flex-1">
            <Mail className="size-4" aria-hidden="true" />
            Send via Email
          </Button>
        </div>

        <Button
          variant="ghost"
          className="mt-3 self-start"
          onClick={() => {
            setSubmitted(null);
            reset();
          }}
        >
          Register another team
        </Button>
      </div>
    );
  }

  /* ---------------- Form ---------------- */
  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">
      <h3 className="font-heading text-2xl font-semibold">Register your team</h3>

      <FormField htmlFor="tournamentId" label="Tournament" required error={errors.tournamentId?.message}>
        <Select
          id="tournamentId"
          invalid={!!errors.tournamentId}
          {...register("tournamentId", {
            onChange: (event) => {
              const picked = tournaments.find((t) => t.id === event.target.value);
              if (picked) setValue("teamSize", picked.teamSize, { shouldValidate: true });
            },
          })}
        >
          <option value="">Select a tournament</option>
          {tournaments.map((t) => (
            <option key={t.id} value={t.id}>
              {t.title} — {formatDate(t.date)}
            </option>
          ))}
        </Select>
      </FormField>

      {/* Selected tournament summary */}
      {selected && (
        <div className="grid gap-3 rounded-xl border border-border bg-background/60 p-4 text-sm sm:grid-cols-2">
          <p className="flex items-center gap-2 text-silver">
            <CalendarDays className="size-4 text-accent" aria-hidden="true" />
            {formatDate(selected.date)} · {selected.time}
          </p>
          <p className="flex items-center gap-2 text-silver">
            <Trophy className="size-4 text-accent" aria-hidden="true" />
            {selected.prizePool} prize · {selected.entryFee}
          </p>
          <p className="text-muted sm:col-span-2">{selected.format}</p>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField htmlFor="teamName" label="Team / player name" required error={errors.teamName?.message}>
          <Input id="teamName" placeholder="Night Owls" invalid={!!errors.teamName} {...register("teamName")} />
        </FormField>
        <FormField htmlFor="captainName" label="Captain name" required error={errors.captainName?.message}>
          <Input id="captainName" placeholder="Full name" autoComplete="name" invalid={!!errors.captainName} {...register("captainName")} />
        </FormField>
        <FormField htmlFor="mobile" label="Mobile number" required error={errors.mobile?.message}>
          <Input id="mobile" type="tel" placeholder="98765 43210" autoComplete="tel" invalid={!!errors.mobile} {...register("mobile")} />
        </FormField>
        <FormField htmlFor="email" label="Email" required error={errors.email?.message}>
          <Input id="email" type="email" placeholder="you@example.com" autoComplete="email" invalid={!!errors.email} {...register("email")} />
        </FormField>
      </div>

      <FormField
        htmlFor="teamSize"
        label="Team size"
        required
        hint={selected ? `This tournament is ${selected.teamSize === 1 ? "solo" : `${selected.teamSize} players per team`}.` : undefined}
        error={errors.teamSize?.message}
      >
        <Input
          id="teamSize"
          type="number"
          min={1}
          max={10}
          invalid={!!errors.teamSize}
          {...register("teamSize", { valueAsNumber: true })}
        />
      </FormField>

      {/* Rules checkbox */}
      <div className="flex flex-col gap-2">
        <label className="flex cursor-pointer items-start gap-3 text-sm text-silver">
          <input
            type="checkbox"
            className="mt-0.5 size-4 shrink-0 cursor-pointer accent-[var(--color-accent)]"
            aria-invalid={!!errors.acceptRules || undefined}
            {...register("acceptRules")}
          />
          I agree to the tournament rules, fair-play policy and check-in time.
        </label>
        {errors.acceptRules && (
          <p role="alert" className="text-xs font-medium text-danger">
            {errors.acceptRules.message}
          </p>
        )}
      </div>

      <Button type="submit" size="lg" disabled={isSubmitting} className="mt-2">
        Submit Registration
      </Button>
    </form>
  );
}