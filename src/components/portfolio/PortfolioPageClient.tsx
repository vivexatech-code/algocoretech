"use client";

import { useMemo, useState } from "react";
import { portfolioProjects } from "@/data/portfolio";
import type { PortfolioCategory } from "@/types";
import { PortfolioFilter } from "@/components/portfolio/PortfolioFilter";
import { PortfolioCard } from "@/components/portfolio/PortfolioCard";
import { Reveal } from "@/components/ui/Reveal";

export function PortfolioPageClient() {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>("All");

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return portfolioProjects;
    return portfolioProjects.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  return (
    <>
      <PortfolioFilter active={activeCategory} onChange={setActiveCategory} className="mt-12" />

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project, index) => (
          <Reveal key={project.slug} delay={Math.min(index * 0.05, 0.25)}>
            <PortfolioCard project={project} className="h-full" />
          </Reveal>
        ))}
      </div>

      {filteredProjects.length === 0 ? (
        <p className="mt-10 text-center text-muted">No projects match this category yet.</p>
      ) : null}
    </>
  );
}
