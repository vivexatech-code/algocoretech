import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ServiceCategory } from "@/types";
import { renderIcon } from "@/lib/render-icon";
import { cn } from "@/lib/utils";

export function ServiceCard({
  service,
  className,
}: {
  service: ServiceCategory;
  className?: string;
}) {
  return (
    <Link
      href={service.href}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface p-6 transition-all duration-300",
        "hover:-translate-y-1 hover:border-accent/40 hover:shadow-lift",
        className,
      )}
    >
      <div className="flex items-start justify-between">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-soft text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-accent-foreground">
          {renderIcon(service.icon, "h-6 w-6")}
        </span>
        <span className="font-display text-sm font-bold text-border-strong transition-colors duration-300 group-hover:text-accent">
          {service.number}
        </span>
      </div>

      <h3 className="mt-6 text-xl font-bold text-foreground">{service.title}</h3>
      <p className="mt-2.5 text-sm leading-relaxed text-muted">{service.description}</p>

      <ul className="mt-5 flex flex-wrap gap-1.5">
        {service.services.slice(0, 4).map((item) => (
          <li
            key={item}
            className="rounded-md border border-border bg-surface-muted px-2 py-1 text-xs font-medium text-muted-strong"
          >
            {item}
          </li>
        ))}
      </ul>

      <div className="mt-auto flex items-center gap-1.5 pt-6 text-sm font-semibold text-accent">
        Explore Service
        <ArrowUpRight
          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden
        />
      </div>
    </Link>
  );
}
