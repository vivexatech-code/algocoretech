"use client";

import { portfolioCategories } from "@/data/portfolio";
import type { PortfolioCategory } from "@/types";
import { cn } from "@/lib/utils";

export function PortfolioFilter({
  active,
  onChange,
  categories = portfolioCategories,
  className,
}: {
  active: PortfolioCategory;
  onChange: (category: PortfolioCategory) => void;
  categories?: PortfolioCategory[];
  className?: string;
}) {
  return (
    <div
      role="tablist"
      aria-label="Filter portfolio by category"
      className={cn("flex flex-wrap gap-2", className)}
    >
      {categories.map((category) => {
        const isActive = category === active;
        return (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(category)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-200",
              isActive
                ? "border-accent bg-accent text-accent-foreground shadow-[0_10px_24px_rgb(15_118_110_/_0.25)]"
                : "border-border bg-surface text-muted-strong hover:border-border-strong hover:text-foreground",
            )}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}
