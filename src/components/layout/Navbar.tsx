"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronDown, Menu } from "lucide-react";
import { company } from "@/data/company";
import {
  primaryNav,
  resourcesNav,
  servicesNav,
  solutionsNav,
} from "@/data/navigation";
import type { NavGroup } from "@/types";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { cn } from "@/lib/utils";

type DropdownKey = "services" | "solutions" | "resources";

const dropdownConfig: Record<
  DropdownKey,
  { label: string; groups: NavGroup[] }
> = {
  services: { label: "Services", groups: servicesNav },
  solutions: { label: "Solutions", groups: solutionsNav },
  resources: { label: "Resources", groups: resourcesNav },
};

function Logo() {
  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-2.5 font-display text-lg font-bold tracking-tight sm:text-xl"
      aria-label={`${company.name} home`}
    >
      <span
        className="h-8 w-1 rounded-full bg-accent transition-transform duration-200 group-hover:scale-y-110"
        aria-hidden
      />
      <span>
        <span className="text-foreground">AlgoCore</span>
        <span className="text-accent"> Tech</span>
      </span>
    </Link>
  );
}

function NavDropdown({
  menuKey,
  open,
  onOpen,
  onClose,
}: {
  menuKey: DropdownKey;
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
}) {
  const { label, groups } = dropdownConfig[menuKey];
  const panelId = `${menuKey}-dropdown`;
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        buttonRef.current?.focus();
      }
    },
    [onClose],
  );

  useEffect(() => {
    if (!open) return;
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, handleKeyDown]);

  return (
    <div
      className="relative"
      onMouseEnter={onOpen}
      onMouseLeave={onClose}
      onFocus={onOpen}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node)) {
          onClose();
        }
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        id={`${menuKey}-trigger`}
        aria-expanded={open}
        aria-haspopup="true"
        aria-controls={panelId}
        onClick={() => (open ? onClose() : onOpen())}
        className={cn(
          "inline-flex items-center gap-1 rounded-md px-2.5 py-2 text-sm font-medium text-muted-strong",
          "transition-colors hover:text-foreground",
          open && "text-accent",
        )}
      >
        {label}
        <ChevronDown
          className={cn("h-4 w-4 transition-transform duration-200", open && "rotate-180")}
          aria-hidden
        />
      </button>

      <div
        ref={panelRef}
        id={panelId}
        role="menu"
        aria-labelledby={`${menuKey}-trigger`}
        className={cn(
          "absolute left-1/2 top-full z-50 mt-2 -translate-x-1/2 transition-all duration-200",
          open
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-1 opacity-0",
        )}
      >
        <div className={cn(
          "surface-card overflow-hidden p-6 shadow-lift",
          groups.length <= 2 ? "min-w-[24rem]" : "min-w-[42rem]",
        )}>
          <div
            className={cn(
              "grid gap-8",
              groups.length <= 2 ? "grid-cols-2" : "grid-cols-3",
            )}
          >
            {groups.map((group) => (
              <div key={group.title}>
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-accent">
                  {group.title}
                </p>
                <ul className="space-y-1" role="none">
                  {group.items.map((item) => (
                    <li key={`${group.title}-${item.label}`} role="none">
                      <Link
                        href={item.href}
                        role="menuitem"
                        onClick={onClose}
                        className="block rounded-md px-2 py-1.5 text-sm text-muted-strong transition-colors hover:bg-surface-muted hover:text-foreground"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<DropdownKey | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeDropdown = () => setOpenDropdown(null);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 border-b transition-all duration-300",
          scrolled
            ? "border-border/80 bg-surface/90 shadow-sm backdrop-blur-md"
            : "border-transparent bg-surface/70 backdrop-blur-sm",
        )}
      >
        <Container>
          <div className="flex h-[var(--header-height)] items-center justify-between gap-4">
            <Logo />

            <nav className="hidden items-center gap-1 xl:flex" aria-label="Primary">
              <Link
                href="/"
                className="rounded-md px-2.5 py-2 text-sm font-medium text-muted-strong transition-colors hover:text-foreground"
              >
                Home
              </Link>
              <Link
                href="/about"
                className="rounded-md px-2.5 py-2 text-sm font-medium text-muted-strong transition-colors hover:text-foreground"
              >
                About
              </Link>

              <NavDropdown
                menuKey="services"
                open={openDropdown === "services"}
                onOpen={() => setOpenDropdown("services")}
                onClose={closeDropdown}
              />
              <NavDropdown
                menuKey="solutions"
                open={openDropdown === "solutions"}
                onOpen={() => setOpenDropdown("solutions")}
                onClose={closeDropdown}
              />

              {primaryNav
                .filter((link) => !["Home", "About", "Contact"].includes(link.label))
                .map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="rounded-md px-2.5 py-2 text-sm font-medium text-muted-strong transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                ))}

              <NavDropdown
                menuKey="resources"
                open={openDropdown === "resources"}
                onOpen={() => setOpenDropdown("resources")}
                onClose={closeDropdown}
              />

              <Link
                href="/contact"
                className="rounded-md px-2.5 py-2 text-sm font-medium text-muted-strong transition-colors hover:text-foreground"
              >
                Contact
              </Link>
            </nav>

            <div className="flex items-center gap-2">
              <Button href="/quote" size="sm" className="hidden sm:inline-flex">
                {company.cta.primary}
              </Button>

              <button
                type="button"
                className="inline-flex rounded-md p-2 text-muted-strong transition-colors hover:bg-surface-muted hover:text-foreground xl:hidden"
                aria-label="Open menu"
                aria-expanded={mobileOpen}
                onClick={() => setMobileOpen(true)}
              >
                <Menu className="h-5 w-5" aria-hidden />
              </button>
            </div>
          </div>
        </Container>
      </header>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
