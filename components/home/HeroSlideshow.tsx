"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useReducedMotion } from "motion/react";

import { cn } from "@/lib/utils";

export type HeroSlide = {
  src: string;
  alt: string;
  /**
   * Which part of the image stays visible when cropped.
   * Examples: "center", "top", "70% center", "right 30%". Default: "center"
   */
  position?: string;
};

type HeroSlideshowProps = {
  slides: HeroSlide[];
  /** Time each slide stays on screen, in ms. Default: 6000 */
  interval?: number;
};

export function HeroSlideshow({ slides, interval = 6000 }: HeroSlideshowProps) {
  const [active, setActive] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const canRotate = !prefersReducedMotion && slides.length > 1;

  useEffect(() => {
    if (!canRotate) return;
    const timer = window.setTimeout(() => {
      setActive((current) => (current + 1) % slides.length);
    }, interval);
    return () => window.clearTimeout(timer);
  }, [active, canRotate, interval, slides.length]);

  return (
    <>
      {/* Stacked images — only the active one is visible */}
      <div className="absolute inset-0">
        {slides.map((slide, index) => {
          const isActive = index === active;
          return (
            <Image
              key={slide.src}
              src={slide.src}
              alt={isActive ? slide.alt : ""}
              aria-hidden={!isActive}
              fill
              priority={index === 0}
              sizes="100vw"
              className={cn(
                "object-cover",
                isActive ? "scale-[1.02] opacity-100" : "scale-100 opacity-0",
              )}
              style={{
                objectPosition: slide.position ?? "center",
                transition: `opacity 1.5s cubic-bezier(0.22, 1, 0.36, 1), transform ${interval + 1500}ms linear`,
              }}
            />
          );
        })}
      </div>

      {/* Readability overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/40" />
      <div className="bg-accent-glow absolute inset-0 opacity-60" />

      {/* Slide indicators */}
      {slides.length > 1 && (
        <div className="absolute bottom-8 right-5 z-10 flex items-center gap-2 sm:right-8">
          {slides.map((slide, index) => {
            const isActive = index === active;
            return (
              <button
                key={slide.src}
                type="button"
                onClick={() => setActive(index)}
                aria-label={`Show image ${index + 1} of ${slides.length}`}
                aria-current={isActive ? "true" : undefined}
                className="group flex h-6 items-center"
              >
                <span
                  className={cn(
                    "block h-1 rounded-full transition-all duration-500 ease-[var(--ease-premium)]",
                    isActive ? "w-8 bg-accent" : "w-3 bg-white/30 group-hover:bg-white/60",
                  )}
                />
              </button>
            );
          })}
        </div>
      )}
    </>
  );
}