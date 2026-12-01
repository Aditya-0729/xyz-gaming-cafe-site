import Image from "next/image";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { galleryImages } from "@/data/gallery";
import { cn } from "@/lib/utils";

/** Bento layout: tile sizes by position (desktop). Mobile is a simple 2-col grid. */
const tileLayout = [
  "col-span-2 row-span-2", // large feature
  "col-span-1 row-span-1",
  "col-span-1 row-span-1",
  "col-span-1 row-span-2", // tall
  "col-span-1 row-span-1",
  "col-span-2 row-span-1 md:col-span-1", // wide on mobile
];

export function Gallery() {
  const images = galleryImages.slice(0, tileLayout.length);

  return (
    <section className="border-t border-border py-20 md:py-28">
      <Container size="wide">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="// Inside the lounge"
            title="Designed to be played in."
          />
        </Reveal>

        <div className="mt-12 grid auto-rows-[180px] grid-cols-2 gap-3 sm:auto-rows-[220px] md:grid-cols-4 md:gap-4">
          {images.map((image, index) => (
            <Reveal
              key={image.src}
              delay={index * 0.06}
              className={cn(
                "group relative overflow-hidden rounded-[var(--radius-card)] border border-border",
                tileLayout[index],
              )}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes={index === 0 ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"}
                className="object-cover transition-transform duration-700 ease-[var(--ease-premium)] group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <p className="absolute bottom-4 left-4 right-4 translate-y-2 font-mono text-[11px] uppercase tracking-wider text-silver opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                {image.caption}
              </p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}