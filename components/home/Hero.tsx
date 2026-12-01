import { ArrowRight, ChevronDown, Clock, MapPin, Monitor } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { HeroSlideshow, type HeroSlide } from "@/components/home/HeroSlideshow";
import { siteConfig } from "@/config/site";

/* ------------------------------------------------------------------
 * Hero background images (3–5 recommended).
 * Add/remove entries to match the files in public/images/hero/.
 * ------------------------------------------------------------------ */
const heroSlides: HeroSlide[] = [
  { src: "/images/hero/hero-1.jpg", alt: "Gaming lounge with rows of illuminated PC stations" },
  { src: "/images/hero/hero-2.jpg", alt: "Player focused on a high-refresh gaming monitor" },
  { src: "/images/hero/hero-3.jpg", alt: "Racing simulator cockpit with curved displays" },
  { src: "/images/hero/hero-4.jpg", alt: "Friends playing PlayStation 5 in the lounge" },
  { src: "/images/hero/hero-5.jpg", alt: "Esports tournament night on the main stage" },
];

const highlights = [
  { icon: Monitor, text: "240Hz pro-grade stations" },
  { icon: Clock, text: siteConfig.hoursSummary },
  { icon: MapPin, text: siteConfig.address.city },
];

export function Hero() {
  return (
    <section className="relative flex min-h-dvh items-end overflow-hidden pb-24 pt-32 md:items-center md:pb-0">
      {/* Background slideshow + overlays + indicators */}
      <HeroSlideshow slides={heroSlides} />

      <Container className="relative">
        <div className="max-w-3xl">
          <Reveal>
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-accent">
              {`// ${siteConfig.descriptor} · ${siteConfig.address.city}`}
            </span>
          </Reveal>

          <Reveal delay={0.1}>
            <h1 className="mt-6 font-heading text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-8xl">
              Play at the <span className="text-gradient">next level.</span>
            </h1>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-silver md:text-xl">
              High-performance PCs, private VIP suites, PlayStation 5 lounges
              and full-motion racing rigs — in a space designed for players who
              expect more.
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Button href="/booking" size="lg">
                Book Your Session
                <ArrowRight className="size-4" aria-hidden="true" />
              </Button>
              <Button href="/arena" variant="secondary" size="lg">
                Explore Arena
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.4}>
            <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-3">
              {highlights.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-2 text-sm text-muted">
                  <Icon className="size-4 text-accent" aria-hidden="true" />
                  {text}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Container>

      {/* Scroll cue (desktop only) */}
      <a
        href="#stats"
        aria-label="Scroll to content"
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-muted transition-colors hover:text-foreground md:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <ChevronDown className="size-4 animate-bounce" aria-hidden="true" />
      </a>
    </section>
  );
}