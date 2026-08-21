import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ResourceCategory } from "@/types";
import { company } from "@/data/company";
import { resources } from "@/data/resources";
import { buildMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/utils";
import { PageHero } from "@/components/hero/PageHero";
import { Badge } from "@/components/ui/Badge";
import { CloudinaryImage } from "@/components/ui/CloudinaryImage";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

export const metadata = buildMetadata({
  title: `Resources & Guides | ${company.name}`,
  description:
    "Practical articles and guides on web development, SEO, digital marketing, automation, AI, and business technology from AgloCore Tech.",
  path: "/resources",
});

const categories: Array<ResourceCategory | "All"> = [
  "All",
  ...Array.from(new Set(resources.map((resource) => resource.category))),
];

type ResourcesPageProps = {
  searchParams: Promise<{ category?: string }>;
};

export default async function ResourcesPage({ searchParams }: ResourcesPageProps) {
  const { category: categoryParam } = await searchParams;
  const activeCategory =
    categoryParam && categories.includes(categoryParam as ResourceCategory)
      ? (categoryParam as ResourceCategory)
      : "All";

  const filteredResources =
    activeCategory === "All"
      ? resources
      : resources.filter((resource) => resource.category === activeCategory);

  return (
    <>
      <PageHero
        eyebrow="Resources"
        title="Insights for Building & Growing Digitally"
        description="Guides and articles on planning, development, SEO, security, and technology decisions — written for business teams, not just developers."
        align="center"
      />

      <section className="section-pad">
        <Container wide>
          <Reveal>
            <div className="flex flex-wrap justify-center gap-2">
              {categories.map((category) => {
                const href =
                  category === "All" ? "/resources" : `/resources?category=${encodeURIComponent(category)}`;
                const isActive = category === activeCategory;

                return (
                  <Link
                    key={category}
                    href={href}
                    className={cn(
                      "rounded-full border px-4 py-2 text-sm font-semibold transition-colors",
                      isActive
                        ? "border-accent bg-accent text-accent-foreground"
                        : "border-border bg-surface text-muted-strong hover:border-accent/40 hover:text-accent",
                    )}
                  >
                    {category}
                  </Link>
                );
              })}
            </div>
          </Reveal>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filteredResources.map((resource, index) => (
              <Reveal key={resource.slug} delay={index * 0.05}>
                <Link
                  href={`/resources/${resource.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-lift"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-surface-muted">
                    <CloudinaryImage
                      publicId={resource.imagePublicId}
                      alt={resource.title}
                      width={1200}
                      height={750}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge className="border-accent/20 bg-accent-soft text-accent">
                        {resource.category}
                      </Badge>
                      <Badge>{resource.type}</Badge>
                    </div>

                    <h2 className="mt-4 text-lg font-bold leading-snug text-foreground group-hover:text-accent">
                      {resource.title}
                    </h2>
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">
                      {resource.excerpt}
                    </p>

                    <div className="mt-auto flex items-center justify-between pt-6 text-sm">
                      <span className="text-muted">{formatDate(resource.publishedAt)}</span>
                      <span className="font-semibold text-accent">
                        {resource.readingTime}
                      </span>
                    </div>

                    <div className="mt-4 flex items-center gap-1.5 text-sm font-semibold text-accent">
                      Read article
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden
                      />
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          {filteredResources.length === 0 ? (
            <p className="mt-12 text-center text-muted">
              No resources found in this category yet.
            </p>
          ) : null}
        </Container>
      </section>
    </>
  );
}
