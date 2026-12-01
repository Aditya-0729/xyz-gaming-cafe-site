"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

import { PricingCard } from "@/components/pricing/PricingCard";
import { cn } from "@/lib/utils";
import type { PricingCategory } from "@/types";

export function PricingTabs({ categories }: { categories: PricingCategory[] }) {
  const [activeId, setActiveId] = useState(categories[0]?.id ?? "");
  const active = categories.find((c) => c.id === activeId) ?? categories[0];

  if (!active) return null;

  return (
    <div>
      {/* Tabs */}
      <div
        role="tablist"
        aria-label="Pricing packages"
        className="mx-auto flex w-full max-w-3xl gap-1 overflow-x-auto rounded-full border border-border bg-surface p-1 [scrollbar-width:none]"
      >
        {categories.map((category) => {
          const selected = category.id === active.id;
          return (
            <button
              key={category.id}
              type="button"
              role="tab"
              id={`tab-${category.id}`}
              aria-selected={selected}
              aria-controls={`panel-${category.id}`}
              onClick={() => setActiveId(category.id)}
              className={cn(
                "relative flex-1 whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-medium transition-colors duration-300",
                selected ? "text-background" : "text-muted hover:text-foreground",
              )}
            >
              {selected && (
                <motion.span
                  layoutId="pricing-tab-indicator"
                  className="absolute inset-0 rounded-full bg-accent"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  aria-hidden="true"
                />
              )}
              <span className="relative">{category.label}</span>
            </button>
          );
        })}
      </div>

      <p className="mt-6 text-center text-muted">{active.description}</p>

      {/* Plans */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          role="tabpanel"
          id={`panel-${active.id}`}
          aria-labelledby={`tab-${active.id}`}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className={cn(
            "mx-auto mt-10 grid items-stretch gap-6",
            active.plans.length === 2 ? "max-w-4xl md:grid-cols-2" : "lg:grid-cols-3",
          )}
        >
          {active.plans.map((plan) => (
            <PricingCard key={plan.id} plan={plan} />
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}