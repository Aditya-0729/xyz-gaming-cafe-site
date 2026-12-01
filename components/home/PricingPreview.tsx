import { ArrowRight, Check, Sparkles } from "lucide-react";

import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { DemoNotice } from "@/components/ui/DemoNotice";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { homepagePlans } from "@/data/pricing";
import { cn } from "@/lib/utils";

export function PricingPreview() {
  return (
    <section className="border-t border-border py-20 md:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="// Pricing"
            title="Simple plans. Serious play."
            description="Drop in by the hour, stay all day or join as a member."
          />
        </Reveal>

        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3">
          {homepagePlans.map((plan, index) => (
            <Reveal key={plan.id} delay={index * 0.1} className="h-full">
              <Card
                highlighted={plan.popular}
                padding="lg"
                className={cn("flex h-full flex-col", plan.popular && "lg:-mt-4 lg:pb-14")}
              >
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
                  <span className="font-heading text-5xl font-bold tracking-tight">
                    {plan.price}
                  </span>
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
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2} className="mt-10 flex flex-col items-center gap-4">
          <Button href="/pricing" variant="ghost">
            See all packages
            <ArrowRight className="size-4" aria-hidden="true" />
          </Button>
          <DemoNotice className="text-center">
            Demo pricing for illustration only.
          </DemoNotice>
        </Reveal>
      </Container>
    </section>
  );
}