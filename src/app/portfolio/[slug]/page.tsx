import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { getPortfolioBySlug, portfolioProjects } from "@/data/portfolio";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/hero/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { CloudinaryImage } from "@/components/ui/CloudinaryImage";
import { CTASection } from "@/components/sections/CTASection";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return portfolioProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getPortfolioBySlug(slug);

  if (!project) {
    return buildMetadata({
      title: "Project Not Found | AgloCore Tech",
      description: "The requested portfolio project could not be found.",
      path: `/portfolio/${slug}`,
      noIndex: true,
    });
  }

  return buildMetadata({
    title: `${project.name} | AgloCore Tech Portfolio`,
    description: project.summary,
    path: `/portfolio/${slug}`,
  });
}

export default async function PortfolioDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = getPortfolioBySlug(slug);

  if (!project) notFound();

  return (
    <>
      <PageHero
        eyebrow={project.category}
        title={project.name}
        description={project.summary}
        ctas={[
          { label: "Start a Similar Project", href: "/quote" },
          ...(project.caseStudySlug
            ? [{ label: "Read Case Study", href: `/case-studies/${project.caseStudySlug}`, variant: "ghost" as const }]
            : []),
        ]}
      />

      <section className="section-pad">
        <Container wide>
          <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
            <Reveal>
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-border">
                <CloudinaryImage
                  publicId={project.imagePublicId}
                  alt={project.imageAlt}
                  width={1600}
                  height={1000}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  priority
                />
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <SectionHeading
                eyebrow="Project Overview"
                title="About This Portfolio Example"
                description={project.description}
              />

              <dl className="mt-8 space-y-4">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-accent">
                    Industry
                  </dt>
                  <dd className="mt-1 text-sm text-muted-strong">{project.industry}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-accent">
                    Category
                  </dt>
                  <dd className="mt-1 text-sm text-muted-strong">{project.category}</dd>
                </div>
              </dl>

              <div className="mt-8">
                <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                  Technologies
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <Badge key={tech}>{tech}</Badge>
                  ))}
                </div>
              </div>

              {project.caseStudySlug ? (
                <div className="mt-8">
                  <Button href={`/case-studies/${project.caseStudySlug}`} className="group">
                    Read the Full Case Study
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden
                    />
                  </Button>
                </div>
              ) : (
                <p className="mt-8 text-sm text-muted">
                  A detailed case study for this project is not yet published.{" "}
                  <Link href="/case-studies" className="font-semibold text-accent hover:underline">
                    Browse available case studies
                  </Link>
                  .
                </p>
              )}
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="section-pad bg-surface-muted/60">
        <Container wide>
          <Reveal>
            <SectionHeading
              eyebrow="Highlights"
              title="What This Example Demonstrates"
              description="Representative capabilities and patterns illustrated by this portfolio entry."
            />
          </Reveal>

          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {[
              `${project.category} UX and information architecture patterns`,
              `Technology stack: ${project.technologies.slice(0, 3).join(", ")}`,
              "Responsive layout and performance-conscious implementation",
              "Structured for SEO, analytics, and future enhancements",
            ].map((item, index) => (
              <Reveal key={item} delay={Math.min(index * 0.04, 0.16)}>
                <li className="flex gap-3 rounded-xl border border-border bg-surface p-5">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden />
                  <span className="text-sm leading-relaxed text-muted-strong">{item}</span>
                </li>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
