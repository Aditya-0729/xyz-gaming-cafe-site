import { Search, X } from "lucide-react";

import { gameGenres, gamePlatforms } from "@/data/games";
import { cn } from "@/lib/utils";
import type { GameGenre, GamePlatform } from "@/types";

export type GenreFilter = "All" | GameGenre;
export type PlatformFilter = "All" | GamePlatform;

type GameFiltersProps = {
  query: string;
  onQueryChange: (value: string) => void;
  genre: GenreFilter;
  onGenreChange: (value: GenreFilter) => void;
  platform: PlatformFilter;
  onPlatformChange: (value: PlatformFilter) => void;
};

const genreOptions: GenreFilter[] = ["All", ...gameGenres];
const platformOptions: PlatformFilter[] = ["All", ...gamePlatforms];

export function GameFilters({
  query,
  onQueryChange,
  genre,
  onGenreChange,
  platform,
  onPlatformChange,
}: GameFiltersProps) {
  return (
    <div className="flex flex-col gap-5">
      {/* Search + platform switch */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="Search games, genres…"
            aria-label="Search games"
            className="h-12 w-full rounded-[var(--radius-button)] border border-border bg-surface pl-11 pr-11 text-sm text-foreground placeholder:text-muted/70 transition-colors duration-300 hover:border-border-strong focus:border-accent focus:outline-none focus:ring-4 focus:ring-accent/15 [&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <button
              type="button"
              onClick={() => onQueryChange("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 flex size-7 -translate-y-1/2 items-center justify-center rounded-full text-muted transition-colors hover:bg-white/10 hover:text-foreground"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Platform segmented control */}
        <div
          role="group"
          aria-label="Filter by platform"
          className="flex h-12 shrink-0 items-center gap-1 rounded-[var(--radius-button)] border border-border bg-surface p-1"
        >
          {platformOptions.map((option) => {
            const active = platform === option;
            return (
              <button
                key={option}
                type="button"
                onClick={() => onPlatformChange(option)}
                aria-pressed={active}
                className={cn(
                  "h-full flex-1 rounded-lg px-5 font-mono text-xs uppercase tracking-wider transition-colors duration-300 md:flex-none",
                  active
                    ? "bg-accent text-background"
                    : "text-muted hover:text-foreground",
                )}
              >
                {option}
              </button>
            );
          })}
        </div>
      </div>

      {/* Genre chips */}
      <div role="group" aria-label="Filter by genre" className="flex flex-wrap gap-2">
        {genreOptions.map((option) => {
          const active = genre === option;
          return (
            <button
              key={option}
              type="button"
              onClick={() => onGenreChange(option)}
              aria-pressed={active}
              className={cn(
                "rounded-full border px-4 py-2 text-sm transition-colors duration-300",
                active
                  ? "border-accent bg-accent/15 text-foreground"
                  : "border-border text-muted hover:border-border-strong hover:text-foreground",
              )}
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
}