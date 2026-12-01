import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { ArenaCard } from "@/components/arena/ArenaCard";
import { arenaCategories } from "@/data/arena";

export const metadata: Metadata = {
  title: "Gaming Arena",
  description:
    "Explore our gaming setups — high-refresh gaming PCs, private VIP stations, PlayStation 5 lounges, racing simulators and a full multiplayer arena.",
};

export default function ArenaPage() {
  return (
    <main>
      {/* ---------------------------------------------------------
       * 1. PAGE HEADER
       * ------------------------------------------------------- */}
      <section className="bg-accent-glow pb-16 pt-32 md:pb-20 md:pt-40">
        <Container>
          <SectionHeading
            as="h1"
            align="center"
            eyebrow="// The Arena"
            title="Six ways to play."
            description="From competitive-grade PCs to private VIP suites and full-motion racing rigs — every station is tuned, maintained and ready when you arrive."
          />

          {/* Quick-jump chips (anchor links to each category) */}
          <nav
            aria-label="Arena categories"
            className="mt-10 flex flex-wrap justify-center gap-2"
          >
            {arenaCategories.map((category) => (
              <a
                key={category.id}
                href={`#${category.id}`}
                className="rounded-full border border-border bg-surface px-4 py-2 font-mono text-xs uppercase tracking-wider text-muted transition-colors duration-300 hover:border-accent hover:text-foreground"
              >
                {category.shortName}
              </a>
            ))}
          </nav>
        </Container>
      </section>

      {/* ---------------------------------------------------------
       * 2. CATEGORY LIST (alternating layout)
       * ------------------------------------------------------- */}
      <section className="pb-24 md:pb-32">
        <Container className="flex flex-col gap-20 md:gap-28">
          {arenaCategories.map((category, index) => (
            <ArenaCard
              key={category.id}
              category={category}
              reverse={index % 2 === 1}
            />
          ))}
        </Container>
      </section>

      {/* ---------------------------------------------------------
       * 3. CLOSING CTA
       * ------------------------------------------------------- */}
      <section className="border-t border-border py-20 md:py-28">
        <Container className="flex flex-col items-center text-center">
          <h2 className="font-heading text-3xl font-semibold md:text-4xl">
            Not sure which setup fits?
          </h2>
          <p className="mt-4 max-w-xl leading-relaxed text-muted">
            Send a booking request with your group size and the games you want
            to play. Our staff will recommend the right station and confirm
            availability.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/booking" size="lg">
              Request a Booking
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
            <Button href="/pricing" variant="secondary" size="lg">
              View Pricing
            </Button>
          </div>

          <p className="mt-8 font-mono text-xs text-muted">
            Hardware specifications and prices shown are demonstration content.
          </p>
        </Container>
      </section>
    </main>
  );
}