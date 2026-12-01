/* ==================================================================
 * NAVIGATION
 * Used by: Navbar (desktop), MobileMenu, Footer.
 * Home is reached via the logo, so it isn't listed here.
 * Booking is a CTA button, so it's handled separately.
 * ================================================================== */

export type NavLink = {
    label: string;
    href: string;
  };
  
  export const mainNav: NavLink[] = [
    { label: "Arena", href: "/arena" },
    { label: "Games", href: "/games" },
    { label: "Pricing", href: "/pricing" },
    { label: "Tournaments", href: "/tournaments" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];