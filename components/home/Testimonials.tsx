import { Quote, Star } from "lucide-react";

import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { DemoNotice } from "@/components/ui/DemoNotice";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { testimonials } from "@/data/testimonials";

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function Testimonials() {
  return (
    <section className="border-t border-border py-20 md:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="// Testimonials"
            title="Players keep coming back."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.slice(0, 3).map((item, index) => (
            <Reveal key={item.name} delay={index * 0.1} className="h-full">
              <Card as="figure" padding="lg" className="flex h-full flex-col">
                <Quote className="size-6 text-accent/60" aria-hidden="true" />

                <div className="mt-6 flex gap-1" aria-label={`${item.rating} out of 5 stars`}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={i < item.rating ? "size-4 fill-accent text-accent" : "size-4 text-border-strong"}
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <blockquote className="mt-4 flex-1 leading-relaxed text-silver">
                  “{item.quote}”
                </blockquote>

                <figcaption className="mt-8 flex items-center gap-3 border-t border-border pt-6">
                  <span className="flex size-10 items-center justify-center rounded-full bg-accent/15 font-mono text-xs font-semibold text-accent">
                    {initials(item.name)}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold">{item.name}</span>
                    <span className="block text-xs text-muted">{item.role}</span>
                  </span>
                </figcaption>
              </Card>
            </Reveal>
          ))}
        </div>

        <DemoNotice className="mt-8 text-center">
          Sample testimonials for demonstration purposes.
        </DemoNotice>
      </Container>
    </section>
  );
}