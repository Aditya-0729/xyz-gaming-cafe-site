import { Hero } from "@/components/home/Hero";
import { Stats } from "@/components/home/Stats";
import { Experience } from "@/components/home/Experience";
import { FeaturedSetups } from "@/components/home/FeaturedSetups";
import { PopularGames } from "@/components/home/PopularGames";
import { PricingPreview } from "@/components/home/PricingPreview";
import { TournamentsPreview } from "@/components/home/TournamentsPreview";
import { Gallery } from "@/components/home/Gallery";
import { Testimonials } from "@/components/home/Testimonials";
import { ContactSection } from "@/components/home/ContactSection";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Stats />
      <Experience />
      <FeaturedSetups />
      <PopularGames />
      <PricingPreview />
      <TournamentsPreview />
      <Gallery />
      <Testimonials />
      <ContactSection />
    </main>
  );
}