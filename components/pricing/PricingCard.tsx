import { Check, Sparkles } from "lucide-react";

import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import type { PricingPlan } from "@/types";

export function PricingCard({ plan }: { plan: PricingPlan }) {
  return (
    <Card highlighted={plan.popular} padding="lg" className="flex h-full flex-col">
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-heading text-xl font-semibold">{plan.name}</h3>
        {plan.popular && (
          <Badge variant="accent" size="sm">
            <Sparkles aria-hidden="true" />
            Most popular
          </Badge>
        )}
      </div>
      <p className="mt-2 text-sm text-muted">{plan.description}</p>

      <p className="mt-8 flex items-baseline gap-1">
        <span className="font-heading text-5xl font-bold tracking-tight">{plan.price}</span>
        <span className="text-sm text-muted">{plan.unit}</span>
      </p>

      <ul className="mt-8 flex flex-1 flex-col gap-3">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-3 text-sm text-silver">
            <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
            {feature}
          </li>
        ))}
      </ul>

      <Button
        href={`/booking?plan=${plan.id}`}
        variant={plan.popular ? "primary" : "secondary"}
        className="mt-10 w-full"
      >
        Choose {plan.name}
      </Button>
    </Card>
  );
}