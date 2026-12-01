import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, CalendarDays, Trophy, Users } from "lucide-react";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { TournamentCard } from "@/components/tournaments/TournamentCard";
import { RegistrationForm } from "@/components/tournaments/RegistrationForm";
import { tournaments } from "@/data/tournaments";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Tournaments & Events",
  description:
    "Compete in Valorant, Counter-Strike 2, BGMI, EA Sports FC and racing tournaments. View dates, entry fees, prize pools and register your team.",
};

const registrationSteps = [
  "Pick a tournament and submit the registration form below.",
  "Our events team confirms your slot and shares payment details for the entry fee.",
  "Check in at the venue 30 minutes before the first match.",
];

type TournamentsPageProps = {
  searchParams: Promise<{ tournament?: string }>;
};

export default async function TournamentsPage({
  searchParams,
}: TournamentsPageProps) {
  const { tournament: selectedId } = await searchParams;

  // First entry in data/tournaments.ts is the featured event.
  const [featured, ...upcoming] = tournaments;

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
            eyebrow="// Tournaments"
            title="Compete on the big stage."
            description="Monthly tournaments with real prize pools, pro-grade setups and live casting. Bring your squad or enter solo."
          />
        </Container>
      </section>

      {/* ---------------------------------------------------------
       * 2. FEATURED TOURNAMENT
       * ------------------------------------------------------- */}
      <section className="pb-20 md:pb-28">
        <Container>
          <article className="group relative overflow-hidden rounded-[var(--radius-card)] border border-border">
            <div className="relative aspect-[16/10] md:aspect-[21/9]">
              <Image
                src={featured.image}
                alt={featured.title}
                fill
                priority
                sizes="(min-width: 1280px) 1200px, 100vw"
                className="object-cover transition-transform duration-700 ease-[var(--ease-premium)] group-hover:scale-105"
              />
              {/* Gradient for text readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
            </div>

            <div className="absolute inset-x-0 bottom-0 p-6 md:p-10">
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-accent">
                {`// Featured · ${featured.game}`}
              </span>
              <h2 className="mt-3 max-w-2xl font-heading text-3xl font-bold md:text-5xl">
                {featured.title}
              </h2>

              <dl className="mt-5 flex flex-wrap gap-x-8 gap-y-3 text-sm">
                <div className="flex items-center gap-2">
                  <CalendarDays className="size-4 text-accent" aria-hidden="true" />
                  <dt className="sr-only">Date</dt>
                  <dd className="text-silver">{formatDate(featured.date)}</dd>
                </div>
                <div className="flex items-center gap-2">
                  <Trophy className="size-4 text-accent" aria-hidden="true" />
                  <dt className="sr-only">Prize pool</dt>
                  <dd className="text-silver">{featured.prizePool} prize pool</dd>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="size-4 text-accent" aria-hidden="true" />
                  <dt className="sr-only">Format</dt>
                  <dd className="text-silver">{featured.format}</dd>
                </div>
              </dl>

              <div className="mt-7">
                <Button
                  href={`/tournaments?tournament=${featured.id}#register`}
                  size="lg"
                >
                  Register Now
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </article>
        </Container>
      </section>

      {/* ---------------------------------------------------------
       * 3. UPCOMING TOURNAMENTS GRID
       * ------------------------------------------------------- */}
      <section className="border-t border-border py-20 md:py-28">
        <Container>
          <SectionHeading
            eyebrow="// Upcoming"
            title="On the calendar."
            description="Entry fees, prize pools and formats for upcoming events."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {upcoming.map((tournament) => (
              <TournamentCard key={tournament.id} tournament={tournament} />
            ))}
          </div>
        </Container>
      </section>

      {/* ---------------------------------------------------------
       * 4. REGISTRATION (how it works + form)
       * ------------------------------------------------------- */}
      <section
        id="register"
        className="scroll-mt-24 border-t border-border py-20 md:py-28"
      >
        <Container className="grid gap-12 lg:grid-cols-[380px_1fr]">
          {/* How registration works */}
          <div>
            <SectionHeading
              eyebrow="// Registration"
              title="Lock in your slot."
              description="Slots are limited and allocated on a first-come basis after confirmation."
            />

            <ol className="mt-8 flex flex-col gap-5">
              {registrationSteps.map((step, index) => (
                <li key={step} className="flex gap-4">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-border font-mono text-xs text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="pt-1 text-sm leading-relaxed text-silver">
                    {step}
                  </p>
                </li>
              ))}
            </ol>

            <p className="mt-8 font-mono text-xs leading-relaxed text-muted">
              Demo form: no registration is processed. Tournaments, fees and
              prize pools shown are demonstration content.
            </p>
          </div>

          {/* Form (client component) */}
          <div className="rounded-[var(--radius-card)] border border-border bg-surface p-6 md:p-10">
            <RegistrationForm
              tournaments={tournaments}
              defaultTournamentId={selectedId}
            />
          </div>
        </Container>
      </section>
    </main>
  );
}