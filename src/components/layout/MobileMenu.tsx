"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef } from "react";
import { ChevronDown, X } from "lucide-react";
import { company } from "@/data/company";
import {
  resourcesNav,
  servicesNav,
  solutionsNav,
} from "@/data/navigation";
import type { NavGroup } from "@/types";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
};

function AccordionGroup({
  title,
  groups,
  onNavigate,
}: {
  title: string;
  groups: NavGroup[];
  onNavigate: () => void;
}) {
  return (
    <details className="group border-b border-border/80">
      <summary
        className={cn(
          "flex cursor-pointer list-none items-center justify-between py-4 text-base font-semibold text-foreground",
          "[&::-webkit-details-marker]:hidden",
        )}
      >
        {title}
        <ChevronDown
          className="h-5 w-5 text-muted transition-transform duration-200 group-open:rotate-180"
          aria-hidden
        />
      </summary>
      <div className="space-y-5 pb-5 pl-1">
        {groups.map((group) => (
          <div key={group.title}>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-accent">
              {group.title}
            </p>
            <ul className="space-y-1">
              {group.items.map((item) => (
                <li key={`${group.title}-${item.label}`}>
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    className="block rounded-md px-2 py-2 text-sm text-muted-strong transition-colors hover:bg-surface-muted hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </details>
  );
}

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab" || !panelRef.current) return;

      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), summary, [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    },
    [onClose],
  );

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, handleKeyDown]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 xl:hidden" role="dialog" aria-modal="true" aria-label="Navigation menu">
      <button
        type="button"
        className="absolute inset-0 bg-surface-dark/40 backdrop-blur-sm"
        aria-label="Close menu"
        onClick={onClose}
      />

      <div
        ref={panelRef}
        className="absolute inset-y-0 right-0 flex w-full max-w-sm flex-col bg-surface shadow-lift"
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <Link href="/" onClick={onClose} className="font-display text-lg font-bold tracking-tight">
            <span className="text-foreground">{company.name.split(" ")[0]}</span>
            <span className="text-accent"> {company.name.split(" ").slice(1).join(" ")}</span>
          </Link>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="rounded-md p-2 text-muted transition-colors hover:bg-surface-muted hover:text-foreground"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" aria-hidden />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-5 py-2" aria-label="Mobile">
          <Link
            href="/"
            onClick={onClose}
            className="block border-b border-border/80 py-4 text-base font-semibold text-foreground"
          >
            Home
          </Link>
          <Link
            href="/about"
            onClick={onClose}
            className="block border-b border-border/80 py-4 text-base font-semibold text-foreground"
          >
            About
          </Link>

          <AccordionGroup title="Services" groups={servicesNav} onNavigate={onClose} />
          <AccordionGroup title="Solutions" groups={solutionsNav} onNavigate={onClose} />

          {[
            { label: "Portfolio", href: "/portfolio" },
            { label: "Case Studies", href: "/case-studies" },
            { label: "Technologies", href: "/technologies" },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={onClose}
              className="block border-b border-border/80 py-4 text-base font-semibold text-foreground"
            >
              {link.label}
            </Link>
          ))}

          <AccordionGroup title="Resources" groups={resourcesNav} onNavigate={onClose} />

          <Link
            href="/contact"
            onClick={onClose}
            className="block border-b border-border/80 py-4 text-base font-semibold text-foreground"
          >
            Contact
          </Link>
        </nav>

        <div className="border-t border-border p-5">
          <Button href="/quote" className="w-full" onClick={onClose}>
            {company.cta.primary}
          </Button>
        </div>
      </div>
    </div>
  );
}
