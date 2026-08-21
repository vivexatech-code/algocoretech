import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { PortfolioProject } from "@/types";
import { CloudinaryImage } from "@/components/ui/CloudinaryImage";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

export function PortfolioCard({
  project,
  className,
  featured = false,
}: {
  project: PortfolioProject;
  className?: string;
  featured?: boolean;
}) {
  const href = project.caseStudySlug
    ? `/case-studies/${project.caseStudySlug}`
    : `/portfolio/${project.slug}`;
  const ctaLabel = project.caseStudySlug ? "View Case Study" : "View Project";

  return (
    <Link
      href={href}
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-300",
        "hover:-translate-y-1 hover:border-accent/40 hover:shadow-lift",
        className,
      )}
    >
      <div
        className={cn(
          "relative overflow-hidden bg-surface-muted",
          featured ? "aspect-[16/10]" : "aspect-[4/3]",
        )}
      >
        <CloudinaryImage
          publicId={project.imagePublicId}
          alt={project.imageAlt}
          width={1600}
          height={1200}
          fill
          sizes={featured ? "(min-width: 1024px) 60vw, 100vw" : "(min-width: 1024px) 33vw, 100vw"}
          className="transition-transform duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface-dark/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <span className="absolute left-4 top-4 rounded-md bg-surface/90 px-2.5 py-1 text-xs font-semibold text-muted-strong backdrop-blur-sm">
          {project.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent">
          {project.industry}
        </p>
        <h3 className="mt-2 text-lg font-bold leading-snug text-foreground">{project.name}</h3>
        <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-muted">
          {project.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 4).map((tech) => (
            <Badge key={tech}>{tech}</Badge>
          ))}
          {project.technologies.length > 4 ? (
            <Badge>+{project.technologies.length - 4}</Badge>
          ) : null}
        </div>

        <div className="mt-auto flex items-center gap-1.5 pt-6 text-sm font-semibold text-accent">
          {ctaLabel}
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden
          />
        </div>
      </div>
    </Link>
  );
}
