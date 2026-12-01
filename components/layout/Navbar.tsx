"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { Menu } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/layout/Logo";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { mainNav } from "@/config/navigation";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Switch to the frosted background once the user scrolls.
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b transition-all duration-500 ease-[var(--ease-premium)]",
          scrolled
            ? "border-border bg-background/75 backdrop-blur-xl"
            : "border-transparent bg-transparent",
        )}
      >
        <Container
          as="nav"
          aria-label="Main navigation"
          className="flex h-18 items-center justify-between gap-6"
        >
          <Logo />

          {/* Desktop links */}
          <ul className="hidden items-center gap-1 lg:flex">
            {mainNav.map((link) => {
              const active = isActive(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative block px-4 py-2 text-sm font-medium transition-colors duration-300",
                      active ? "text-foreground" : "text-muted hover:text-foreground",
                    )}
                  >
                    {link.label}
                    {active && (
                      <motion.span
                        layoutId="nav-active-indicator"
                        className="absolute inset-x-4 -bottom-0.5 h-px bg-accent"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        aria-hidden="true"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Right side: CTA + mobile toggle */}
          <div className="flex items-center gap-3">
            <Button href="/booking" size="sm" className="hidden sm:inline-flex">
              Book Session
            </Button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="flex size-10 items-center justify-center rounded-xl border border-border text-foreground transition-colors duration-300 hover:border-border-strong hover:bg-white/5 lg:hidden"
            >
              <Menu className="size-5" aria-hidden="true" />
            </button>
          </div>
        </Container>
      </header>

      {/* Rendered OUTSIDE <header> on purpose — see notes below */}
      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        links={mainNav}
        pathname={pathname}
      />
    </>
  );
}