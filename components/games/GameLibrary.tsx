"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { SearchX } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { GameCard } from "@/components/games/GameCard";
import {
  GameFilters,
  type GenreFilter,
  type PlatformFilter,
} from "@/components/games/GameFilters";
import type { Game } from "@/types";

export function GameLibrary({ games }: { games: Game[] }) {
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState<GenreFilter>("All");
  const [platform, setPlatform] = useState<PlatformFilter>("All");

  const filteredGames = useMemo(() => {
    const search = query.trim().toLowerCase();

    return games.filter((game) => {
      const matchesSearch =
        search === "" ||
        game.title.toLowerCase().includes(search) ||
        game.genre.toLowerCase().includes(search) ||
        game.description.toLowerCase().includes(search);
      const matchesGenre = genre === "All" || game.genre === genre;
      const matchesPlatform =
        platform === "All" || game.platforms.includes(platform);

      return matchesSearch && matchesGenre && matchesPlatform;
    });
  }, [games, query, genre, platform]);

  const hasActiveFilters = query !== "" || genre !== "All" || platform !== "All";

  function resetFilters() {
    setQuery("");
    setGenre("All");
    setPlatform("All");
  }

  return (
    <div>
      <GameFilters
        query={query}
        onQueryChange={setQuery}
        genre={genre}
        onGenreChange={setGenre}
        platform={platform}
        onPlatformChange={setPlatform}
      />

      {/* Result count (announced to screen readers) */}
      <div className="mt-8 flex items-center justify-between gap-4 border-b border-border pb-4">
        <p aria-live="polite" className="font-mono text-xs uppercase tracking-wider text-muted">
          Showing {filteredGames.length} of {games.length} games
        </p>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={resetFilters}
            className="text-sm font-medium text-accent transition-colors hover:text-accent-hover"
          >
            Reset filters
          </button>
        )}
      </div>

      {/* Grid / empty state */}
      {filteredGames.length > 0 ? (
        <motion.ul
          layout
          className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 xl:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredGames.map((game) => (
              <motion.li
                key={game.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <GameCard game={game} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      ) : (
        <div className="mt-8 flex flex-col items-center rounded-[var(--radius-card)] border border-dashed border-border-strong px-6 py-20 text-center">
          <SearchX className="size-8 text-muted" aria-hidden="true" />
          <h3 className="mt-4 font-heading text-xl font-semibold">No games found</h3>
          <p className="mt-2 max-w-sm text-sm text-muted">
            Try a different search or filter. Looking for a specific title?
            Mention it in your booking request.
          </p>
          <Button onClick={resetFilters} variant="secondary" className="mt-6">
            Reset filters
          </Button>
        </div>
      )}
    </div>
  );
}