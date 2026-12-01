import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { GameLibrary } from "@/components/games/GameLibrary";
import { games } from "@/data/games";

export const metadata: Metadata = {
  title: "Games Library",
  description:
    "Browse our games library — Valorant, Counter-Strike 2, GTA V, Fortnite, BGMI, Call of Duty, Forza Horizon, EA Sports FC and more. Search by title, genre or platform.",
};

export default function GamesPage() {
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
            eyebrow="// Games Library"
            title="Your next match is already installed."
            description="Every title is pre-installed, updated and ready to launch on our PCs and PlayStation 5 stations. Search the library or filter by genre and platform."
          />
        </Container>
      </section>

      {/* ---------------------------------------------------------
       * 2. SEARCH + FILTERS + GRID (interactive client component)
       * ------------------------------------------------------- */}
      <section className="pb-24 md:pb-32">
        <Container>
          <GameLibrary games={games} />
        </Container>
      </section>

      {/* ---------------------------------------------------------
       * 3. CLOSING CTA
       * ------------------------------------------------------- */}
      <section className="border-t border-border py-20 md:py-28">
        <Container className="flex flex-col items-center text-center">
          <h2 className="font-heading text-3xl font-semibold md:text-4xl">
            Found your game?
          </h2>
          <p className="mt-4 max-w-xl leading-relaxed text-muted">
            Request a session on the right setup, solo or with your squad.
            Looking for a title that isn&apos;t listed? Mention it in your
            booking request.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/booking" size="lg">
              Request a Booking
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
            <Button href="/arena" variant="secondary" size="lg">
              Explore the Arena
            </Button>
          </div>

          <p className="mt-8 max-w-xl font-mono text-xs leading-relaxed text-muted">
            Game titles and artwork are trademarks of their respective owners
            and are shown for demonstration purposes only.
          </p>
        </Container>
      </section>
    </main>
  );
}