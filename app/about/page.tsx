import type { Metadata } from "next";
import Image from "next/image";
import {
  ArrowRight,
  Armchair,
  Coffee,
  Cpu,
  Gauge,
  Headphones,
  ShieldCheck,
  Snowflake,
  Sparkles,
  Trophy,
  Users,
  Wifi,
  type LucideIcon,
} from "lucide-react";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { stats } from "@/data/stats";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "The story behind our premium gaming lounge — built by gamers for players who expect pro-grade hardware, comfort and a community worth coming back to.",
};

/* ------------------------------------------------------------------
 * Page content (specific to this page)
 * ------------------------------------------------------------------ */
type Feature = { icon: LucideIcon; title: string; text: string };

const philosophy: Feature[] = [
  {
    icon: Gauge,
    title: "Performance first",
    text: "Every station is benchmarked, updated and maintained so frame rates and latency are never the reason you lose.",
  },
  {
    icon: Armchair,
    title: "Comfort by design",
    text: "Ergonomic chairs, calibrated lighting and climate control built for long sessions, not quick visits.",
  },
  {
    icon: Users,
    title: "Community over crowds",
    text: "A respectful, welcoming space where solo players, squads and competitors all feel at home.",
  },
];

const facilities: Feature[] = [
  { icon: Cpu, title: "High-end hardware", text: "Latest-gen GPUs, high-refresh displays and pro peripherals." },
  { icon: Wifi, title: "Fibre connectivity", text: "Dedicated low-latency line with wired connections at every station." },
  { icon: Headphones, title: "Pro audio", text: "Noise-isolating headsets with clear voice chat." },
  { icon: Snowflake, title: "Climate controlled", text: "Cool, quiet and comfortable all day." },
  { icon: Coffee, title: "Café & snacks", text: "Coffee, cold drinks and quick bites delivered to your seat." },
  { icon: ShieldCheck, title: "Clean & secure", text: "Sanitised stations, CCTV and secure lockers." },
];

const reasons = [
  {
    title: "Pro-grade, every seat",
    text: "No 'budget corner'. Even our standard stations run competitive-level hardware.",
  },
  {
    title: "Staff who actually play",
    text: "Our team can help with settings, game recommendations and troubleshooting.",
  },
  {
    title: "Events that matter",
    text: "Monthly tournaments with real prize pools, live casting and a growing competitive scene.",
  },
  {
    title: "Flexible for every player",
    text: "Hourly sessions, memberships, group packages and private VIP suites.",
  },
];

/* ------------------------------------------------------------------
 * Page
 * ------------------------------------------------------------------ */
export default function AboutPage() {
  return (
    <main>
      {/* 1. HEADER */}
      <section className="bg-accent-glow pb-16 pt-32 md:pb-20 md:pt-40">
        <Container>
          <SectionHeading
            as="h1"
            align="center"
            eyebrow="// About Us"
            title="Built by gamers. Designed for players."
            description={`${siteConfig.name} is a premium gaming lounge created for people who take play seriously — and want to enjoy every minute of it.`}
          />
        </Container>
      </section>

      {/* 2. BRAND STORY */}
      <section className="pb-20 md:pb-28">
        <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] border border-border">
            <Image
              src="/images/about/story.jpg"
              alt="Rows of gaming stations inside the lounge"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>

          <div>
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-accent">
              {"// Our story"}
            </span>
            <h2 className="mt-4 font-heading text-3xl font-semibold md:text-4xl">
              From a late-night LAN to a lounge worth visiting.
            </h2>
            <div className="mt-6 flex flex-col gap-4 leading-relaxed text-muted">
              <p>
                It started the way most gaming stories do — a group of friends,
                too many cables and a shared belief that playing together beats
                playing alone. What we couldn&apos;t find was a place that
                matched the quality of the games we loved.
              </p>
              <p>
                So we built one. A space with the performance of a pro setup,
                the comfort of a premium lounge and the energy of a real gaming
                community — open to everyone, from first-time players to
                tournament regulars.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. PHILOSOPHY */}
      <section className="border-t border-border py-20 md:py-28">
        <Container>
          <SectionHeading
            align="center"
            eyebrow="// Philosophy"
            title="What we believe in."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {philosophy.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="rounded-[var(--radius-card)] border border-border bg-surface p-8 transition-colors duration-300 hover:border-border-strong"
              >
                <span className="flex size-12 items-center justify-center rounded-xl bg-accent/15">
                  <Icon className="size-5 text-accent" aria-hidden="true" />
                </span>
                <h3 className="mt-6 font-heading text-xl font-semibold">{title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 4. FACILITIES */}
      <section className="border-t border-border py-20 md:py-28">
        <Container>
          <SectionHeading
            eyebrow="// Facilities"
            title="Everything you need. Nothing you don't."
          />
          <div className="mt-12 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {facilities.map(({ icon: Icon, title, text }) => (
              <div key={title} className="bg-background p-7 transition-colors duration-300 hover:bg-surface">
                <Icon className="size-5 text-accent" aria-hidden="true" />
                <h3 className="mt-4 font-heading text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 5. EXPERIENCE IN NUMBERS (shared with homepage) */}
      <section className="border-t border-border py-20 md:py-28">
        <Container>
          <dl className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <dt className="font-mono text-xs uppercase tracking-wider text-muted">
                  {stat.label}
                </dt>
                <dd className="text-gradient mt-2 font-heading text-4xl font-bold md:text-5xl">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* 6. WHY CHOOSE US */}
      <section className="border-t border-border py-20 md:py-28">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeading
            eyebrow="// Why choose us"
            title="The difference is in the details."
            description="Plenty of places have PCs. Here's what makes a session with us feel different."
          />
          <ul className="grid gap-6 sm:grid-cols-2">
            {reasons.map((reason) => (
              <li key={reason.title} className="border-l-2 border-accent/40 pl-5">
                <div className="flex items-center gap-2">
                  <Sparkles className="size-4 text-accent" aria-hidden="true" />
                  <h3 className="font-heading text-lg font-semibold">{reason.title}</h3>
                </div>
                <p className="mt-2 leading-relaxed text-muted">{reason.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* 7. CLOSING CTA */}
      <section className="border-t border-border py-20 md:py-28">
        <Container className="flex flex-col items-center text-center">
          <Trophy className="size-8 text-accent" aria-hidden="true" />
          <h2 className="mt-6 font-heading text-3xl font-semibold md:text-4xl">
            Come see it for yourself.
          </h2>
          <p className="mt-4 max-w-xl leading-relaxed text-muted">
            Book a session, drop in for a tour or join our next tournament.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/booking" size="lg">
              Book Your Session
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
            <Button href="/contact" variant="secondary" size="lg">
              Visit Us
            </Button>
          </div>
        </Container>
      </section>
    </main>
  );
}