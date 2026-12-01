import Image from "next/image";
import { ArrowRight, Armchair, Cpu, Users, Wifi } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";

const features = [
  {
    icon: Cpu,
    title: "Pro-grade hardware",
    text: "Latest-gen GPUs and 240Hz displays on every station.",
  },
  {
    icon: Wifi,
    title: "Ultra-low latency",
    text: "Dedicated fibre with wired connections throughout.",
  },
  {
    icon: Armchair,
    title: "Built for comfort",
    text: "Ergonomic chairs, climate control and seat-side service.",
  },
  {
    icon: Users,
    title: "A real community",
    text: "Weekly events, tournaments and a welcoming crowd.",
  },
];

export function Experience() {
  return (
    <section className="py-20 md:py-28">
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        {/* Image */}
        <Reveal className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-card)] border border-border sm:aspect-[4/3] lg:aspect-[4/5]">
          <Image
            src="/images/home/experience.jpg"
            alt="Player at a premium gaming station with ambient lighting"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
        </Reveal>

        {/* Content */}
        <div>
          <Reveal>
            <SectionHeading
              eyebrow="// The experience"
              title={
                <>
                  More than a café. <span className="text-gradient">A proper arena.</span>
                </>
              }
              description="Every detail is designed around one thing: how it feels to play here."
            />
          </Reveal>

          <ul className="mt-10 grid gap-6 sm:grid-cols-2">
            {features.map(({ icon: Icon, title, text }, index) => (
              <Reveal as="li" key={title} delay={index * 0.08}>
                <span className="flex size-11 items-center justify-center rounded-xl bg-accent/15">
                  <Icon className="size-5 text-accent" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-heading text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={0.3}>
            <Button href="/about" variant="ghost" className="mt-10 -ml-5">
              Our story
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}