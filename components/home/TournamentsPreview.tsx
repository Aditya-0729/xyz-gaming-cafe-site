import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { tournaments } from "@/data/tournaments";

function dateParts(isoDate: string) {
  const date = new Date(`${isoDate}T00:00:00`);
  return {
    day: date.getDate().toString().padStart(2, "0"),
    month: date.toLocaleString("en-IN", { month: "short" }),
  };
}

export function TournamentsPreview() {
  const upcoming = tournaments.slice(0, 3);

  return (
    <section className="border-t border-border py-20 md:py-28">
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <SectionHeading
              eyebrow="// Tournaments"
              title="Compete for real prizes."
              description="Monthly events with live casting and pro-grade setups."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <Button href="/tournaments" variant="secondary">
              All events
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          </Reveal>
        </div>

        <ul className="mt-12 flex flex-col gap-4">
          {upcoming.map((event, index) => {
            const { day, month } = dateParts(event.date);
            return (
              <Reveal as="li" key={event.id} delay={index * 0.08}>
                <Link
                  href={`/tournaments?tournament=${event.id}#register`}
                  className="group grid items-center gap-5 rounded-[var(--radius-card)] border border-border bg-surface p-5 transition-all duration-500 ease-[var(--ease-premium)] hover:border-border-strong hover:bg-surface-elevated md:grid-cols-[auto_1fr_auto_auto] md:gap-8 md:p-6"
                >
                  {/* Date block */}
                  <div className="flex size-16 flex-col items-center justify-center rounded-xl border border-border bg-background">
                    <span className="font-heading text-2xl font-bold leading-none">{day}</span>
                    <span className="mt-1 font-mono text-[10px] uppercase tracking-wider text-accent">
                      {month}
                    </span>
                  </div>

                  {/* Title */}
                  <div>
                    <Badge size="sm" variant="outline">{event.game}</Badge>
                    <h3 className="mt-2 font-heading text-xl font-semibold">{event.title}</h3>
                    <p className="mt-1 text-sm text-muted">{event.format}</p>
                  </div>

                  {/* Prize + fee */}
                  <dl className="flex gap-8 text-sm">
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-wider text-muted">Prize pool</dt>
                      <dd className="mt-1 font-heading text-lg font-semibold text-gradient">{event.prizePool}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-wider text-muted">Entry</dt>
                      <dd className="mt-1 font-heading text-lg font-semibold">{event.entryFee}</dd>
                    </div>
                  </dl>

                  {/* Register */}
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-accent">
                    Register
                    <ArrowUpRight
                      className="size-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}