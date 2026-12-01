/* ==================================================================
 * SITE CONFIGURATION
 * All brand, contact and location details live here.
 * Values below are DEMO PLACEHOLDERS — replace before showing clients.
 * ================================================================== */

export type OpeningHours = { days: string; time: string };
export type SocialLink = { label: string; href: string };

export type SiteConfig = {
  name: string;
  shortName: string;
  descriptor: string;
  description: string;
  url: string;
  currency: string;
  hoursSummary: string;
  contact: {
    /** Used in tel: links — international format, no spaces */
    phone: string;
    /** Human-friendly format shown on screen */
    phoneDisplay: string;
    /** WhatsApp number for wa.me links — country code + number, digits only */
    whatsapp: string;
    /** Default pre-filled WhatsApp greeting */
    whatsappMessage: string;
    email: string;
  };
  address: {
    lines: string[];
    city: string;
    /** Opens Google Maps for directions */
    mapsUrl: string;
    /** Used by the map iframe on the Contact page. Empty = styled placeholder. */
    mapEmbedUrl: string;
  };
  hours: OpeningHours[];
  socials: SocialLink[];
};

export const siteConfig: SiteConfig = {
  /* ---------------- Brand ---------------- */
  name: "XYZ Gaming Café",
  shortName: "XYZ",
  descriptor: "Gaming Lounge",
  description:
    "A premium gaming lounge with pro-grade PCs, PlayStation 5 stations, racing simulators, private VIP suites and monthly esports tournaments.",
  url: "https://xyzgamingcafe.example",
  currency: "₹",

  /* ---------------- Contact ---------------- */
  contact: {
    phone: "+919876543210",
    phoneDisplay: "+91 98765 43210",
    whatsapp: "919876543210",
    whatsappMessage:
      "Hi XYZ Gaming Café! I'd like to know more about booking a gaming session.",
    email: "hello@xyzgamingcafe.example",
  },

  /* ---------------- Location ---------------- */
  address: {
    lines: [
      "Level 2, Nova Arcade",
      "100 Feet Road, Indiranagar",
      "Bengaluru, Karnataka 560038",
    ],
    city: "Bengaluru",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Indiranagar+Bengaluru",
    mapEmbedUrl: "https://www.google.com/maps?q=Indiranagar,Bengaluru&output=embed",
  },

  /* ---------------- Opening hours ---------------- */
  hoursSummary: "Open daily · 10 AM – late",
  hours: [
    { days: "Monday – Thursday", time: "10:00 – 00:00" },
    { days: "Friday – Saturday", time: "10:00 – 02:00" },
    { days: "Sunday", time: "11:00 – 00:00" },
  ],

  /* ---------------- Social ---------------- */
  socials: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "YouTube", href: "https://youtube.com" },
    { label: "Discord", href: "https://discord.com" },
    { label: "X", href: "https://x.com" },
  ],
};