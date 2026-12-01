import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { stats } from "@/data/stats";

export function Stats() {
  return (
    <section id="stats" className="scroll-mt-20 py-16 md:py-20">
      <Container>
        <dl className="grid grid-cols-2 overflow-hidden rounded-[var(--radius-card)] border border-border bg-border md:grid-cols-4 [&>*]:bg-background gap-px">
          {stats.map((stat, index) => (
            <Reveal
              key={stat.label}
              delay={index * 0.08}
              className="flex flex-col items-center px-4 py-10 text-center md:py-12"
            >
              <dd className="text-gradient font-heading text-4xl font-bold tracking-tight md:text-5xl">
                {stat.value}
              </dd>
              <dt className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                {stat.label}
              </dt>
            </Reveal>
          ))}
        </dl>
      </Container>
    </section>
  );
}