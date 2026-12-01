import Image from "next/image";
import { ArrowRight, Check, Users } from "lucide-react";

import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import type { ArenaCategory } from "@/types";

type ArenaCardProps = {
  category: ArenaCategory;
  /** Put the image on the right instead of the left (desktop). */
  reverse?: boolean;
};

export function ArenaCard({ category, reverse = false }: ArenaCardProps) {
  return (
    <article
      id={category.id}
      className="grid scroll-mt-28 items-center gap-8 lg:grid-cols-2 lg:gap-14"
    >
      {/* ---------------- Image ---------------- */}
      <div
        className={cn(
          "group relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] border border-border",
          reverse && "lg:order-2",
        )}
      >
        <Image
          src={category.image}
          alt={category.name}
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-[var(--ease-premium)] group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
        <Badge variant="accent" className="absolute left-4 top-4">
          {category.shortName}
        </Badge>
      </div>

      {/* ---------------- Content ---------------- */}
      <div>
        <h2 className="font-heading text-3xl font-semibold tracking-tight md:text-4xl">
          {category.name}
        </h2>
        <p className="mt-3 text-lg text-silver">{category.tagline}</p>
        <p className="mt-4 leading-relaxed text-muted">{category.description}</p>

        {/* Specs */}
        {category.specs.length > 0 && (
          <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border">
            {category.specs.map((spec) => (
              <div key={spec.label} className="bg-surface p-4">
                <dt className="font-mono text-[10px] uppercase tracking-wider text-muted">
                  {spec.label}
                </dt>
                <dd className="mt-1 text-sm font-medium text-foreground">{spec.value}</dd>
              </div>
            ))}
          </dl>
        )}

        {/* Features */}
        <ul className="mt-6 flex flex-col gap-2.5">
          {category.features.map((feature) => (
            <li key={feature} className="flex items-start gap-3 text-sm text-silver">
              <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
              {feature}
            </li>
          ))}
        </ul>

        {/* Price + capacity */}
        <div className="mt-8 flex flex-wrap items-end justify-between gap-4 border-t border-border pt-6">
          <p className="flex items-baseline gap-1">
            <span className="font-mono text-xs uppercase tracking-wider text-muted">From</span>
            <span className="ml-1 font-heading text-3xl font-bold">{category.startingPrice}</span>
            <span className="text-sm text-muted">{category.priceUnit}</span>
          </p>
          <p className="flex items-center gap-2 text-sm text-muted">
            <Users className="size-4 text-accent" aria-hidden="true" />
            {category.capacity}
          </p>
        </div>

        {/* CTAs */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Button href={`/booking?category=${category.id}`}>
            Book this setup
            <ArrowRight className="size-4" aria-hidden="true" />
          </Button>
          <Button href="/pricing" variant="secondary">
            View pricing
          </Button>
        </div>
      </div>
    </article>
  );
}