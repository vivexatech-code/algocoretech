import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, Quote } from "lucide-react";
import { caseStudies, getCaseStudyBySlug } from "@/data/caseStudies";
import { getServiceBySlug } from "@/data/services";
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
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);

  if (!study) {
    return buildMetadata({
      title: "Case Study Not Found | AgloCore Tech",
      description: "The requested case study could not be found.",
      path: `/case-studies/${slug}`,
      noIndex: true,
    });
  }

  return buildMetadata({
    title: study.metaTitle,
    description: study.metaDescription,
    path: `/case-studies/${slug}`,
  });
}

export default async function CaseStudyDetailPage({ params }: Props) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);

  if (!study) notFound();

  return (
    <>
      <PageHero
        eyebrow="Case Study"
        title={study.title}
        description={study.overview}
        ctas={[
          { label: "Start a Similar Project", href: "/quote" },
          { label: "View Portfolio", href: "/portfolio", variant: "ghost" },
        ]}
      />

      <section className="section-pad">
        <Container wide>
          <Reveal>
            <SectionHeading eyebrow="Overview" title="Project Context" description={study.overview} />
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            <Reveal delay={0.04}>
              <div className="rounded-2xl border border-border bg-surface p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-accent">Client</p>
                <p className="mt-2 text-sm leading-relaxed text-muted-strong">
                  {study.clientPlaceholder}
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="rounded-2xl border border-border bg-surface p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                  Industry
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted-strong">{study.industry}</p>
                <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-accent">
                  Project
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted-strong">
                  {study.projectName}
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="section-pad bg-surface-muted/60">
        <Container wide>
          <div className="grid gap-12 lg:grid-cols-2">
            <Reveal>
              <SectionHeading
                eyebrow="Challenge"
                title="The Problem to Solve"
                description={study.challenge}
              />
            </Reveal>
            <Reveal delay={0.08}>
              <SectionHeading
                eyebrow="Solution"
                title="Our Approach"
                description={study.solution}
              />
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="section-pad">
        <Container wide>
          <Reveal>
            <SectionHeading
              eyebrow="Features"
              title="Capabilities Delivered"
              description="Key functionality and experience patterns included in the solution."
            />
          </Reveal>

          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {study.features.map((feature, index) => (
              <Reveal key={feature} delay={Math.min(index * 0.04, 0.2)}>
                <li className="flex gap-3 rounded-xl border border-border bg-surface p-5">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden />
                  <span className="text-sm leading-relaxed text-muted-strong">{feature}</span>
                </li>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <section className="section-pad bg-surface-muted/60">
        <Container wide>
          <Reveal>
            <SectionHeading
              eyebrow="Technology"
              title="Stack & Integrations"
              description="Technologies applied in this fictional demo project — selected for fit, maintainability, and scalability."
            />
          </Reveal>

          <div className="mt-8 flex flex-wrap gap-2">
            {study.technologies.map((tech) => (
              <Badge key={tech}>{tech}</Badge>
            ))}
          </div>

          {study.relatedServiceSlugs.length > 0 ? (
            <div className="mt-10">
              <p className="text-sm font-semibold text-foreground">Related services</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {study.relatedServiceSlugs.map((serviceSlug) => {
                  const service = getServiceBySlug(serviceSlug);
                  if (!service) return null;
                  return (
                    <Link
                      key={serviceSlug}
                      href={`/services/${serviceSlug}`}
                      className="rounded-full border border-border bg-surface px-4 py-2 text-sm font-semibold text-muted-strong transition-colors hover:border-accent/40 hover:text-accent"
                    >
                      {service.title}
                    </Link>
                  );
                })}
              </div>
            </div>
          ) : null}
        </Container>
      </section>

      <section className="section-pad">
        <Container wide>
          <Reveal>
            <SectionHeading
              eyebrow="Screenshots"
              title="Visual Walkthrough"
              description="Cloudinary image placeholders — replace with approved project screenshots when client assets are available."
            />
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[study.imagePublicId, ...study.galleryPublicIds].map((publicId, index) => (
              <Reveal key={publicId} delay={Math.min(index * 0.05, 0.2)}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border">
                  <CloudinaryImage
                    publicId={publicId}
                    alt={`${study.projectName} screenshot placeholder ${index + 1}`}
                    width={1200}
                    height={900}
                    fill
                    sizes="(min-width: 1024px) 33vw, 100vw"
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-pad bg-surface-muted/60">
        <Container wide>
          <Reveal>
            <SectionHeading
              eyebrow="Results"
              title="Outcome Placeholders"
              description="These metrics are editable placeholders — replace only with verified client results after approval."
            />
          </Reveal>

          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {study.outcomes.map((outcome, index) => (
              <Reveal key={outcome} delay={Math.min(index * 0.04, 0.16)}>
                <li className="rounded-xl border border-dashed border-accent/40 bg-surface p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                    Placeholder metric
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-strong">{outcome}</p>
                </li>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {study.testimonialPlaceholder ? (
        <section className="section-pad">
          <Container wide>
            <Reveal>
              <div className="mx-auto max-w-3xl rounded-2xl border border-border bg-surface p-8 sm:p-10">
                <Quote className="h-8 w-8 text-accent/60" aria-hidden />
                <blockquote className="mt-4 text-lg leading-relaxed text-foreground">
                  &ldquo;{study.testimonialPlaceholder.quote}&rdquo;
                </blockquote>
                <footer className="mt-6">
                  <p className="text-sm font-semibold text-foreground">
                    {study.testimonialPlaceholder.author}
                  </p>
                  <p className="text-sm text-muted">{study.testimonialPlaceholder.role}</p>
                  <p className="mt-3 text-xs text-muted">
                    Testimonial placeholder — replace with approved client feedback.
                  </p>
                </footer>
              </div>
            </Reveal>
          </Container>
        </section>
      ) : null}

      <section className="section-pad bg-surface-muted/60">
        <Container wide>
          <Reveal>
            <div className="text-center">
              <SectionHeading
                eyebrow="Next Step"
                title="Planning a Similar Project?"
                description="Share your requirements and we will outline a realistic scope, timeline, and delivery approach."
                align="center"
                className="mx-auto"
              />
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Button href="/quote" size="lg" className="group">
                  Start Your Project
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </Button>
                <Button href="/contact" size="lg" variant="secondary">
                  Contact Us
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
