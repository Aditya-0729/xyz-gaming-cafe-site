import type { PricingCategory, PricingPlan } from "@/types";

export const pricingCategories: PricingCategory[] = [
  {
    id: "hourly",
    label: "Hourly",
    description: "Pay as you play — perfect for quick sessions.",
    plans: [
      {
        id: "hourly-standard",
        name: "Standard",
        description: "Standard Gaming PC",
        price: "₹99",
        unit: "/hour",
        features: ["RTX 5060 Ti · 180Hz", "Full games library", "Pro peripherals"],
      },
      {
        id: "hourly-premium",
        name: "Premium",
        description: "Premium Gaming PC",
        price: "₹149",
        unit: "/hour",
        features: ["RTX 5080 · 240Hz OLED", "Wireless peripherals", "Spatial audio headset", "Priority seating"],
        popular: true,
      },
      {
        id: "hourly-ps5",
        name: "PS5 Lounge",
        description: "PlayStation 5 Pro + 65\" 4K",
        price: "₹199",
        unit: "/hour",
        features: ["Up to 4 controllers", "Lounge sofa seating", "Full PS5 library"],
      },
    ],
  },
  {
    id: "daily",
    label: "Daily",
    description: "All-day access for marathon sessions.",
    plans: [
      {
        id: "day-night-owl",
        name: "Night Owl",
        description: "10 PM – 2 AM, Standard PC",
        price: "₹349",
        unit: "/night",
        features: ["4 hours of play", "Late-night snack combo", "Standard PC"],
      },
      {
        id: "day-standard",
        name: "Day Pass",
        description: "Up to 8 hours, Standard PC",
        price: "₹599",
        unit: "/day",
        features: ["Up to 8 hours", "Come and go freely", "1 free soft drink"],
      },
      {
        id: "day-premium",
        name: "Premium Day Pass",
        description: "Up to 8 hours, Premium PC",
        price: "₹899",
        unit: "/day",
        features: ["Up to 8 hours on RTX 5080", "Priority seating", "2 free drinks", "Save over 20% vs hourly"],
        popular: true,
      },
    ],
  },
  {
    id: "weekly",
    label: "Weekly",
    description: "Prepaid hours to use across the week.",
    plans: [
      {
        id: "weekly-casual",
        name: "Weekly Casual",
        description: "15 hours · Standard PC",
        price: "₹1,199",
        unit: "/week",
        features: ["15 hours within 7 days", "Use any day", "Standard PC"],
      },
      {
        id: "weekly-pro",
        name: "Weekly Pro",
        description: "25 hours · Premium PC",
        price: "₹2,199",
        unit: "/week",
        features: ["25 hours within 7 days", "Premium PC access", "Priority booking", "Save over 40% vs hourly"],
        popular: true,
      },
    ],
  },
  {
    id: "monthly",
    label: "Monthly",
    description: "Memberships for regulars and competitive players.",
    plans: [
      {
        id: "monthly-member",
        name: "Member",
        description: "40 hours · Standard PC",
        price: "₹2,999",
        unit: "/month",
        features: ["40 hours per month", "10% off food & drinks", "Member-only events"],
      },
      {
        id: "monthly-pro",
        name: "Pro Member",
        description: "60 hours · Premium PC",
        price: "₹4,999",
        unit: "/month",
        features: ["60 hours per month", "Premium PC access", "Free tournament entry (1/month)", "Priority booking"],
        popular: true,
      },
      {
        id: "monthly-elite",
        name: "Elite",
        description: "Unlimited daytime · Premium PC",
        price: "₹8,999",
        unit: "/month",
        features: ["Unlimited play 10 AM – 6 PM", "2 VIP hours per month", "Reserved favourite station", "Free tournament entries"],
      },
    ],
  },
  {
    id: "group",
    label: "Group",
    description: "Squads, parties and team practice.",
    plans: [
      {
        id: "group-squad",
        name: "Squad of 5",
        description: "5 Premium PCs side by side",
        price: "₹649",
        unit: "/hour",
        features: ["5 adjacent Premium PCs", "Team voice setup", "Save over 10%"],
      },
      {
        id: "group-lan",
        name: "LAN Party",
        description: "Private Multiplayer Arena · 10 players",
        price: "₹1,999",
        unit: "/hour",
        features: ["Exclusive arena access", "85\" spectator screen", "Custom tournament setup", "Food packages available"],
        popular: true,
      },
      {
        id: "group-event",
        name: "Private Event",
        description: "Birthdays & corporate events",
        price: "₹5,999",
        unit: "/3 hours",
        features: ["Arena + PS5 lounge", "Dedicated host", "Decor & catering on request"],
      },
    ],
  },
  {
    id: "vip",
    label: "VIP",
    description: "Private suites with flagship hardware.",
    plans: [
      {
        id: "vip-hour",
        name: "VIP Hour",
        description: "Private suite · RTX 5090",
        price: "₹299",
        unit: "/hour",
        features: ["Private sound-dampened suite", "RTX 5090 · 4K 240Hz", "Complimentary drinks"],
      },
      {
        id: "vip-duo",
        name: "VIP Duo",
        description: "Private suite for 2 players",
        price: "₹549",
        unit: "/hour",
        features: ["Two flagship rigs", "Streaming-ready setup", "Seat-side service", "Complimentary snacks"],
        popular: true,
      },
      {
        id: "vip-night",
        name: "VIP Night",
        description: "4-hour private suite session",
        price: "₹1,999",
        unit: "/4 hours",
        features: ["4 hours in a private suite", "Meal & drinks included", "Up to 2 players"],
      },
    ],
  },
];

/** Shown under the pricing tabs on /pricing */
export const includedPerks: string[] = [
  "High-refresh displays and pro-grade peripherals on every station",
  "Dedicated fibre with wired, low-latency connections",
  "Full games library — pre-installed and kept updated",
  "Sanitised stations and noise-isolating headsets",
  "Free Wi-Fi, secure lockers and phone charging",
  "Friendly staff who actually play",
];

/* ------------------------------------------------------------------
 * Homepage preview: three plans across categories.
 * The middle plan is highlighted as "Most popular".
 * ------------------------------------------------------------------ */
function findPlan(id: string): PricingPlan {
  for (const category of pricingCategories) {
    const plan = category.plans.find((p) => p.id === id);
    if (plan) return plan;
  }
  throw new Error(`Pricing plan "${id}" not found in data/pricing.ts`);
}

export const homepagePlans: PricingPlan[] = [
  { ...findPlan("hourly-premium"), popular: false },
  { ...findPlan("day-premium"), popular: true },
  { ...findPlan("monthly-pro"), popular: false },
];
/** Every plan from every tab in one flat list — e.g. to look up a plan by id */
export const pricingPlans: PricingPlan[] = pricingCategories.flatMap(
  (category) => category.plans,
);