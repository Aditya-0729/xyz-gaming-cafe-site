"use client";

import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { FormField, Input, Select, Textarea } from "@/components/ui/FormField";
import { BookingConfirmation } from "@/components/booking/BookingConfirmation";
import { arenaCategories } from "@/data/arena";
import { pricingCategories, pricingPlans } from "@/data/pricing";
import { bookingSchema, todayISO, type BookingFormValues } from "@/lib/validation";

/** 10:00 AM → 11:00 PM, hourly */
const timeSlots = Array.from({ length: 14 }, (_, i) => {
  const hour = 10 + i;
  const hour12 = hour % 12 === 0 ? 12 : hour % 12;
  return `${hour12}:00 ${hour < 12 ? "AM" : "PM"}`;
});

const durations = [
  "1 hour",
  "2 hours",
  "3 hours",
  "4 hours",
  "Half day (up to 6 hours)",
  "Full day (up to 8 hours)",
];

type BookingFormProps = {
  /** From /booking?category=… */
  defaultCategory?: string;
  /** From /booking?plan=… */
  defaultPlan?: string;
};

export function BookingForm({ defaultCategory, defaultPlan }: BookingFormProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [submitted, setSubmitted] = useState<BookingFormValues | null>(null);

  // Only accept URL values that actually exist in our data
  const initialCategory =
    defaultCategory && arenaCategories.some((c) => c.id === defaultCategory) ? defaultCategory : "";
  const initialPlan =
    defaultPlan && pricingPlans.some((p) => p.id === defaultPlan) ? defaultPlan : "";

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      fullName: "",
      mobile: "",
      email: "",
      category: initialCategory,
      date: "",
      time: "",
      duration: "",
      players: 1,
      plan: initialPlan,
      notes: "",
    },
  });

  function onSubmit(values: BookingFormValues) {
    setSubmitted(values);
    containerRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function handleReset() {
    setSubmitted(null);
    reset();
  }

  return (
    <div ref={containerRef} className="scroll-mt-28">
      {submitted ? (
        <BookingConfirmation values={submitted} onReset={handleReset} />
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-8">
          {/* ---------------- Your details ---------------- */}
          <fieldset className="flex flex-col gap-5">
            <legend className="mb-5 font-mono text-xs uppercase tracking-[0.25em] text-accent">
              {"// Your details"}
            </legend>

            <FormField htmlFor="fullName" label="Full name" required error={errors.fullName?.message}>
              <Input id="fullName" placeholder="Your full name" autoComplete="name" invalid={!!errors.fullName} {...register("fullName")} />
            </FormField>

            <div className="grid gap-5 sm:grid-cols-2">
              <FormField htmlFor="mobile" label="Mobile number" required error={errors.mobile?.message}>
                <Input id="mobile" type="tel" placeholder="98765 43210" autoComplete="tel" invalid={!!errors.mobile} {...register("mobile")} />
              </FormField>
              <FormField htmlFor="email" label="Email address" required error={errors.email?.message}>
                <Input id="email" type="email" placeholder="you@example.com" autoComplete="email" invalid={!!errors.email} {...register("email")} />
              </FormField>
            </div>
          </fieldset>

          {/* ---------------- Session details ---------------- */}
          <fieldset className="flex flex-col gap-5">
            <legend className="mb-5 font-mono text-xs uppercase tracking-[0.25em] text-accent">
              {"// Session details"}
            </legend>

            <div className="grid gap-5 sm:grid-cols-2">
              <FormField htmlFor="category" label="Gaming setup" required error={errors.category?.message}>
                <Select id="category" invalid={!!errors.category} {...register("category")}>
                  <option value="">Select a setup</option>
                  {arenaCategories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} — from {c.startingPrice}{c.priceUnit}
                    </option>
                  ))}
                </Select>
              </FormField>

              <FormField htmlFor="plan" label="Package" hint="Optional" error={errors.plan?.message}>
                <Select id="plan" {...register("plan")}>
                  <option value="">Pay as you play</option>
                  {pricingCategories.map((category) => (
                    <optgroup key={category.id} label={category.label}>
                      {category.plans.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name} — {p.price}{p.unit}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </Select>
              </FormField>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <FormField htmlFor="date" label="Preferred date" required error={errors.date?.message}>
                <Input id="date" type="date" min={todayISO()} suppressHydrationWarning invalid={!!errors.date} {...register("date")} />
              </FormField>
              <FormField htmlFor="time" label="Preferred time" required error={errors.time?.message}>
                <Select id="time" invalid={!!errors.time} {...register("time")}>
                  <option value="">Select a time</option>
                  {timeSlots.map((slot) => (
                    <option key={slot} value={slot}>{slot}</option>
                  ))}
                </Select>
              </FormField>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <FormField htmlFor="duration" label="Duration" required error={errors.duration?.message}>
                <Select id="duration" invalid={!!errors.duration} {...register("duration")}>
                  <option value="">Select duration</option>
                  {durations.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </Select>
              </FormField>
              <FormField htmlFor="players" label="Number of players" required error={errors.players?.message}>
                <Input id="players" type="number" min={1} max={20} invalid={!!errors.players} {...register("players", { valueAsNumber: true })} />
              </FormField>
            </div>

            <FormField htmlFor="notes" label="Additional requirements" hint="Games you want to play, birthday setup, accessibility needs…" error={errors.notes?.message}>
              <Textarea id="notes" maxLength={500} placeholder="Anything we should know?" invalid={!!errors.notes} {...register("notes")} />
            </FormField>
          </fieldset>

          <div className="flex flex-col gap-3">
            <Button type="submit" size="lg" disabled={isSubmitting}>
              <Send className="size-4" aria-hidden="true" />
              Submit Booking Request
            </Button>
            <p className="text-center text-xs text-muted">
              This is a request — your session is confirmed only after our staff contact you.
            </p>
          </div>
        </form>
      )}
    </div>
  );
}