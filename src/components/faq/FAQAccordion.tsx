"use client";

import { useId, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";
import { faqs as allFaqs } from "@/data/faqs";
import type { FaqItem } from "@/types";
import { cn } from "@/lib/utils";

const categories = Array.from(new Set(allFaqs.map((faq) => faq.category))) as FaqItem["category"][];

function AccordionItem({
  faq,
  isOpen,
  onToggle,
}: {
  faq: FaqItem;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const panelId = useId();
  const reduceMotion = useReducedMotion();

  return (
    <div className="border-b border-border py-1 last:border-b-0">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={panelId}
        className="flex w-full items-center justify-between gap-4 py-4 text-left"
      >
        <span className="text-base font-semibold text-foreground sm:text-lg">
          {faq.question}
        </span>
        <span
          className={cn(
            "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border text-muted-strong transition-all duration-300",
            isOpen && "rotate-45 border-accent bg-accent text-accent-foreground",
          )}
          aria-hidden
        >
          <Plus className="h-4 w-4" />
        </span>
      </button>

      <motion.div
        id={panelId}
        role="region"
        initial={false}
        animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
        transition={reduceMotion ? { duration: 0 } : { duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="overflow-hidden"
      >
        <p className="pb-5 pr-12 text-sm leading-relaxed text-muted sm:text-base">{faq.answer}</p>
      </motion.div>
    </div>
  );
}

type SimpleFaqItem = {
  question: string;
  answer: string;
};

export function FAQAccordion({
  showCategoryFilter = false,
  limit,
  className,
  items,
}: {
  showCategoryFilter?: boolean;
  limit?: number;
  className?: string;
  items?: SimpleFaqItem[];
}) {
  const sourceFaqs = useMemo<FaqItem[]>(() => {
    if (items) {
      return items.map((item, index) => ({
        id: `inline-${index}`,
        category: "General" as const,
        question: item.question,
        answer: item.answer,
      }));
    }
    return allFaqs;
  }, [items]);

  const [activeCategory, setActiveCategory] = useState<FaqItem["category"] | "All">("All");
  const [openId, setOpenId] = useState<string | null>(sourceFaqs[0]?.id ?? null);

  const filtered = useMemo(() => {
    const base =
      activeCategory === "All"
        ? sourceFaqs
        : sourceFaqs.filter((faq) => faq.category === activeCategory);
    return typeof limit === "number" ? base.slice(0, limit) : base;
  }, [activeCategory, limit, sourceFaqs]);

  return (
    <div className={className}>
      {showCategoryFilter ? (
        <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter FAQs by category">
          {(["All", ...categories] as const).map((category) => {
            const isActive = category === activeCategory;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-200",
                  isActive
                    ? "border-accent bg-accent text-accent-foreground"
                    : "border-border bg-surface text-muted-strong hover:border-border-strong hover:text-foreground",
                )}
              >
                {category}
              </button>
            );
          })}
        </div>
      ) : null}

      <div className="rounded-2xl border border-border bg-surface px-6 sm:px-8">
        {filtered.map((faq) => (
          <AccordionItem
            key={faq.id}
            faq={faq}
            isOpen={openId === faq.id}
            onToggle={() => setOpenId((current) => (current === faq.id ? null : faq.id))}
          />
        ))}
      </div>
    </div>
  );
}
