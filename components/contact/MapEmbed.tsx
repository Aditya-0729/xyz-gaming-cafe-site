import { MapPin, Navigation } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";

export function MapEmbed() {
  const { address, name } = siteConfig;
  const fullAddress = address.lines.join(", ");

  const addressCard = (
    <div className="rounded-[var(--radius-card)] border border-border bg-background/90 p-5 backdrop-blur-xl">
      <div className="flex items-center gap-2">
        <MapPin className="size-4 text-accent" aria-hidden="true" />
        <p className="font-heading font-semibold">{name}</p>
      </div>
      <p className="mt-2 text-sm leading-relaxed text-muted">{fullAddress}</p>
      <Button href={address.mapsUrl} size="sm" className="mt-4">
        <Navigation className="size-4" aria-hidden="true" />
        Get directions
      </Button>
    </div>
  );

  /* ---------------- No embed URL: styled placeholder ---------------- */
  if (!address.mapEmbedUrl) {
    return (
      <div className="bg-accent-glow flex h-[380px] items-center justify-center rounded-[var(--radius-card)] border border-border bg-surface p-6 md:h-[460px]">
        <div className="w-full max-w-sm">{addressCard}</div>
      </div>
    );
  }

  /* ---------------- Live map ---------------- */
  return (
    <div className="relative overflow-hidden rounded-[var(--radius-card)] border border-border bg-surface">
      <iframe
        src={address.mapEmbedUrl}
        title={`Map showing ${name} at ${fullAddress}`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
        className="h-[380px] w-full border-0 md:h-[460px] [filter:grayscale(1)_invert(0.92)_hue-rotate(180deg)_contrast(0.9)]"
      />
      <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:w-80">{addressCard}</div>
    </div>
  );
}