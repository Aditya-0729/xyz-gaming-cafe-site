import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { arenaCategories } from "@/data/arena";

export function FeaturedSetups() {
  const featured = arenaCategories.filter((c) => c.featured).slice(0, 3);

  return (
    <section className="border-t border-border py-20 md:py-28">
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <SectionHeading
              eyebrow="// Featured setups"
              title="Choose your battlestation."
              description="From competitive PCs to private suites and racing cockpits."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <Button href="/arena" variant="secondary">
              View all setups
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {featured.map((setup, index) => (
            <Reveal key={setup.id} as="article" delay={index * 0.1}>
              <Link
                href={`/arena#${setup.id}`}
                className="group relative flex aspect-[3/4] flex-col justify-end overflow-hidden rounded-[var(--radius-card)] border border-border transition-colors duration-500 hover:border-border-strong"
              >
                <Image
                  src={setup.image}
                  alt={setup.name}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-[var(--ease-premium)] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />

                <div className="relative p-6 md:p-7">
                  <Badge variant="accent" size="sm">
                    From {setup.startingPrice}
                    {setup.priceUnit}
                  </Badge>
                  <h3 className="mt-4 flex items-center justify-between gap-3 font-heading text-2xl font-semibold">
                    {setup.name}
                    <ArrowUpRight
                      className="size-5 shrink-0 text-muted transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                      aria-hidden="true"
                    />
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {setup.tagline}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}