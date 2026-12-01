import Image from "next/image";
import { ArrowRight } from "lucide-react";

import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { games } from "@/data/games";

export function PopularGames() {
  const popular = games.filter((g) => g.popular).slice(0, 6);

  return (
    <section className="border-t border-border py-20 md:py-28">
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <SectionHeading
              eyebrow="// Popular games"
              title="Installed. Updated. Ready."
              description="The titles our players queue for most — and 100+ more in the library."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <Button href="/games" variant="secondary">
              Browse library
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          </Reveal>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-6">
          {popular.map((game, index) => (
            <Reveal as="li" key={game.id} delay={index * 0.06} className="group">
              <div className="relative aspect-[3/4] overflow-hidden rounded-[var(--radius-card)] border border-border bg-surface">
                <Image
                  src={game.cover}
                  alt={`${game.title} cover art`}
                  fill
                  sizes="(min-width: 1024px) 16vw, (min-width: 768px) 33vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-[var(--ease-premium)] group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 flex flex-wrap gap-1 bg-gradient-to-t from-background/90 to-transparent p-3 pt-10">
                  {game.platforms.map((platform) => (
                    <Badge key={platform} size="sm" variant="neutral">
                      {platform}
                    </Badge>
                  ))}
                </div>
              </div>
              <h3 className="mt-3 truncate font-heading text-base font-semibold">
                {game.title}
              </h3>
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                {game.genre}
              </p>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}