import { FitImage } from "@/components/ui/FitImage";

import { Badge } from "@/components/ui/Badge";
import type { Game } from "@/types";

export function GameCard({ game }: { game: Game }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-border bg-surface transition-all duration-500 ease-[var(--ease-premium)] hover:-translate-y-1 hover:border-border-strong hover:bg-surface-elevated">
      {/* Cover */}
      <div className="relative aspect-[3/4] overflow-hidden bg-gradient-to-br from-surface-elevated to-background">
       <FitImage
          src={game.cover}
          alt={`${game.title} cover art`}
          sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw"
          imageClassName="transition-transform duration-700 ease-[var(--ease-premium)] group-hover:scale-105"
        />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-surface to-transparent" />
        <div className="absolute left-3 top-3 flex gap-1.5">
          {game.platforms.map((platform) => (
            <Badge key={platform} size="sm">
              {platform}
            </Badge>
          ))}
        </div>
      </div>

      {/* Details */}
      <div className="flex flex-1 flex-col p-5">
        <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
          {game.genre}
        </p>
        <h3 className="mt-2 font-heading text-lg font-semibold leading-tight">
          {game.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
          {game.description}
        </p>
        <p className="mt-auto pt-4 text-xs text-muted">{game.mode}</p>
      </div>
    </article>
  );
}