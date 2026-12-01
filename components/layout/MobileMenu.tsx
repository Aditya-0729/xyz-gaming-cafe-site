"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { MessageCircle, Phone, X } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/layout/Logo";
import type { NavLink } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
  links: NavLink[];
  pathname: string;
};

export function MobileMenu({ open, onClose, links, pathname }: MobileMenuProps) {
  // Lock page scroll + close on Escape while the menu is open.
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="bg-accent-glow fixed inset-0 z-[60] flex flex-col bg-background/95 backdrop-blur-2xl lg:hidden"
        >
          {/* Top bar */}
          <div className="flex h-18 items-center justify-between px-5 sm:px-6">
            <div onClick={onClose}>
              <Logo />
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="flex size-10 items-center justify-center rounded-xl border border-border text-foreground transition-colors duration-300 hover:border-border-strong hover:bg-white/5"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>

          {/* Links */}
          <nav aria-label="Mobile navigation" className="flex-1 overflow-y-auto px-5 pt-8 sm:px-6">
            <ul className="flex flex-col">
              {links.map((link, index) => {
                const active =
                  pathname === link.href || pathname.startsWith(`${link.href}/`);
                return (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.05 + index * 0.05,
                      duration: 0.4,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="border-b border-border"
                  >
                    <Link
                      href={link.href}
                      onClick={onClose}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex items-center justify-between py-5 font-heading text-3xl font-semibold tracking-tight transition-colors duration-300",
                        active ? "text-foreground" : "text-muted hover:text-foreground",
                      )}
                    >
                      {link.label}
                      <span className="font-mono text-xs text-muted">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </Link>
                  </motion.li>
                );
              })}
            </ul>
          </nav>

          {/* Bottom actions */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-3 border-t border-border p-5 sm:p-6"
          >
            <Button href="/booking" size="lg" onClick={onClose} className="w-full">
              Book Your Session
            </Button>
            <div className="grid grid-cols-2 gap-3">
              <Button href={`tel:${siteConfig.contact.phone}`} variant="secondary">
                <Phone className="size-4" aria-hidden="true" />
                Call
              </Button>
              <Button
                href={buildWhatsAppLink(siteConfig.contact.whatsappMessage)}
                variant="secondary"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                WhatsApp
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}