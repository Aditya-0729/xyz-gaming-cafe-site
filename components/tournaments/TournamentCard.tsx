import Image from "next/image";
import { ArrowRight } from "lucide-react";

import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { formatDate } from "@/lib/utils";
import type { Tournament } from "@/types";

export function TournamentCard({ tournament }: { tournament: Tournament }) {
  const formatLabel =
    tournament.teamSize === 1 ? "Solo" : `${tournament.teamSize}v${tournament.teamSize}`;

  const details = [
    { label: "Date", value: `${formatDate(tournament.date)} · ${tournament.time}` },
    { label: "Entry", value: tournament.entryFee },
    { label: "Prize pool", value: tournament.prizePool, highlight: true },
    { label: "Slots", value: `${tournament.slots} ${tournament.teamSize === 1 ? "players" : "teams"}` },
  ];

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-border bg-surface transition-all duration-500 ease-[var(--ease-premium)] hover:-translate-y-1 hover:border-border-strong hover:bg-surface-elevated">
      {/* ---------------- Image ---------------- */}
      <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-surface-elevated to-background">
        <Image
          src={tournament.image}
          alt={tournament.title}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-[var(--ease-premium)] group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />

        <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
          <Badge variant="success" size="sm">
            Registrations open
          </Badge>
          <Badge size="sm">{formatLabel}</Badge>
        </div>
      </div>

      {/* ---------------- Content ---------------- */}
      <div className="flex flex-1 flex-col p-6">
        <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
          {tournament.game}
        </p>
        <h3 className="mt-2 font-heading text-xl font-semibold leading-tight">
          {tournament.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
          {tournament.description}
        </p>

        <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-4 border-t border-border pt-5">
          {details.map((item) => (
            <div key={item.label}>
              <dt className="font-mono text-[10px] uppercase tracking-wider text-muted">
                {item.label}
              </dt>
              <dd
                className={
                  item.highlight
                    ? "text-gradient mt-1 font-heading text-base font-semibold"
                    : "mt-1 text-sm font-medium text-silver"
                }
              >
                {item.value}
              </dd>
            </div>
          ))}
        </dl>

        <p className="mt-4 text-xs text-muted">{tournament.format}</p>

        <Button
          href={`/tournaments?tournament=${tournament.id}#register`}
          variant="secondary"
          className="mt-6 w-full"
        >
          Register
          <ArrowRight className="size-4" aria-hidden="true" />
        </Button>
      </div>
    </article>
  );
}