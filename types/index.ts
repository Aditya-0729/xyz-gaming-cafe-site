/* ==================================================================
 * SHARED CONTENT TYPES
 * Every data file in /data follows these shapes.
 * ================================================================== */

/* ---------------- Stats ---------------- */
export type Stat = {
    /** Display value, e.g. "50+" */
    value: string;
    /** Short label, e.g. "Gaming Stations" */
    label: string;
  };
  
  /* ---------------- Arena / gaming setups ---------------- */
  export type ArenaSpec = {
    /** e.g. "GPU" */
    label: string;
    /** e.g. "RTX 5080 16GB" */
    value: string;
  };
  
  export type ArenaCategory = {
    /** URL-safe id, used for anchors (#vip-stations) and ?category= */
    id: string;
    /** Full name, e.g. "VIP Gaming Stations" */
    name: string;
    /** Short name for chips, e.g. "VIP" */
    shortName: string;
    /** One-line hook shown on cards */
    tagline: string;
    /** Longer paragraph for the Arena page */
    description: string;
    /** Path in /public, e.g. "/images/arena/vip.jpg" */
    image: string;
    /** Hardware or setup specs (can be empty for non-PC categories) */
    specs: ArenaSpec[];
    /** Highlights, e.g. "Private soundproof room" */
    features: string[];
    /** Formatted price, e.g. "₹149" */
    startingPrice: string;
    /** e.g. "/hr", "/session" */
    priceUnit: string;
    /** e.g. "1 player", "Up to 4 players" */
    capacity: string;
    /** Show on homepage FeaturedSetups */
    featured?: boolean;
  };
  
  /* ---------------- Games ---------------- */
  export type GameGenre =
    | "FPS"
    | "Battle Royale"
    | "Open World"
    | "Racing"
    | "Sports"
    | "Action";
  
  export type GamePlatform = "PC" | "PS5";
  
  export type Game = {
    id: string;
    title: string;
    genre: GameGenre;
    platforms: GamePlatform[];
    /** Short description for the library card */
    description: string;
    /** Path in /public, e.g. "/images/games/valorant.jpg" */
    cover: string;
    /** e.g. "Multiplayer", "Single-player & Online" */
    mode: string;
    /** Show on homepage PopularGames */
    popular?: boolean;
  };
  
  /* ---------------- Pricing ---------------- */
  export type PricingPlan = {
    /** Used in /booking?plan=… */
    id: string;
    name: string;
    description: string;
    /** Formatted price, e.g. "₹149" */
    price: string;
    /** e.g. "/hour", "/day", "/month" */
    unit: string;
    features: string[];
    /** Highlighted as "Most popular" */
    popular?: boolean;
  };
  
  export type PricingCategory = {
    /** Tab id, e.g. "hourly" */
    id: string;
    /** Tab label, e.g. "Hourly" */
    label: string;
    /** Short line shown under the tabs */
    description: string;
    plans: PricingPlan[];
  };
  
  /* ---------------- Tournaments ---------------- */
  export type Tournament = {
    /** Used in ?tournament=… */
    id: string;
    title: string;
    /** Game name, e.g. "Valorant" */
    game: string;
    /** Path in /public, e.g. "/images/tournaments/valorant.jpg" */
    image: string;
    /** ISO date, e.g. "2026-12-20" */
    date: string;
    /** Start time, e.g. "11:00 AM" */
    time: string;
    /** Formatted fee, e.g. "₹500 / team" */
    entryFee: string;
    /** Formatted prize, e.g. "₹50,000" */
    prizePool: string;
    /** e.g. "5v5 · Single elimination" */
    format: string;
    /** Players per team (1 = solo) */
    teamSize: number;
    /** Total team/player slots */
    slots: number;
    description: string;
  };
  
  /* ---------------- Gallery ---------------- */
  export type GalleryImage = {
    src: string;
    alt: string;
    caption: string;
  };
  
  /* ---------------- Testimonials ---------------- */
  export type Testimonial = {
    name: string;
    /** e.g. "Valorant player · Member since 2025" */
    role: string;
    quote: string;
    /** 1–5 */
    rating: 1 | 2 | 3 | 4 | 5;
  };