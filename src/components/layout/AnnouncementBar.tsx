"use client";

import Link from "next/link";
import { useState } from "react";
import { X } from "lucide-react";
import { company } from "@/data/company";
import { cn } from "@/lib/utils";

export function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div
      className="relative border-b border-accent/15 bg-accent-soft/60"
      role="region"
      aria-label="Announcement"
    >
      <div className="container-shell flex items-center justify-center gap-3 py-2.5 pr-10 text-center text-sm text-muted-strong">
        <p className="leading-snug">
          <span className="font-medium text-foreground">{company.positioning}</span>
          {" · "}
          <Link
            href="/quote"
            className="font-semibold text-accent underline-offset-2 transition-colors hover:text-accent-hover hover:underline"
          >
            {company.cta.primary}
          </Link>
        </p>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          className={cn(
            "absolute right-4 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-muted",
            "transition-colors hover:bg-surface/80 hover:text-foreground",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          )}
          aria-label="Dismiss announcement"
        >
          <X className="h-4 w-4" aria-hidden />
        </button>
      </div>
    </div>
  );
}
