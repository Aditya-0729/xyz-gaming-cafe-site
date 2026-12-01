import type { Metadata } from "next";
import { ArrowRight, Check } from "lucide-react";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { PricingTabs } from "@/components/pricing/PricingTabs";
import { pricingCategories, includedPerks } from "@/data/pricing";

export const metadata: Metadata = {
  title: "Pricing & Memberships",
  description:
    "Hourly, daily, weekly and monthly gaming packages, group bookings and VIP experiences. Find the plan that fits how you play.",
};

export default function PricingPage() {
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
            eyebrow="// Pricing"
            title="Play by the hour. Or make it yours."
            description="Flexible packages for quick sessions, all-day marathons, squads and members. Every plan includes high-refresh displays, pro peripherals and fibre connectivity."
          />

          <p className="mt-6 text-center font-mono text-xs uppercase tracking-wider text-muted">
            Demo pricing · For illustration only
          </p>
        </Container>
      </section>

      {/* ---------------------------------------------------------
       * 2. TABBED PRICING CARDS (interactive client component)
       * ------------------------------------------------------- */}
      <section className="pb-20 md:pb-28">
        <Container>
          <PricingTabs categories={pricingCategories} />
        </Container>
      </section>

      {/* ---------------------------------------------------------
       * 3. INCLUDED WITH EVERY SESSION
       * ------------------------------------------------------- */}
      <section className="border-t border-border py-20 md:py-28">
        <Container>
          <SectionHeading
            align="center"
            eyebrow="// Always included"
            title="No hidden extras."
          />

          <ul className="mx-auto mt-12 grid max-w-4xl gap-4 sm:grid-cols-2">
            {includedPerks.map((perk) => (
              <li
                key={perk}
                className="flex items-start gap-3 rounded-[var(--radius-card)] border border-border bg-surface p-5"
              >
                <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-accent/15">
                  <Check className="size-3.5 text-accent" aria-hidden="true" />
                </span>
                <span className="leading-relaxed text-silver">{perk}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* ---------------------------------------------------------
       * 4. CLOSING CTA
       * ------------------------------------------------------- */}
      <section className="border-t border-border py-20 md:py-28">
        <Container className="flex flex-col items-center text-center">
          <h2 className="font-heading text-3xl font-semibold md:text-4xl">
            Ready to play?
          </h2>
          <p className="mt-4 max-w-xl leading-relaxed text-muted">
            Choose a plan in your booking request. Our staff will confirm
            availability and final pricing before your session.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/booking" size="lg">
              Request a Booking
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
            <Button href="/contact" variant="secondary" size="lg">
              Ask About Group Rates
            </Button>
          </div>

          <p className="mt-8 font-mono text-xs text-muted">
            All prices shown are demonstration content and subject to
            confirmation.
          </p>
        </Container>
      </section>
    </main>
  );
}