import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import {
  getAllServiceSlugs,
  getServiceBySlug,
} from "@/data/services";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/hero/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Badge } from "@/components/ui/Badge";
import { FAQAccordion } from "@/components/faq/FAQAccordion";
import { CTASection } from "@/components/sections/CTASection";
import { company } from "@/data/company";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllServiceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return buildMetadata({
      title: "Service Not Found | AgloCore Tech",
      description: "The requested service page could not be found.",
      path: `/services/${slug}`,
      noIndex: true,
    });
  }

  return buildMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    path: `/services/${slug}`,
  });
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) notFound();

  return (
    <>
      <PageHero
        eyebrow={service.category}
        title={service.title}
        description={service.excerpt}
        ctas={[
          { label: company.cta.primary, href: "/quote" },
          { label: "Contact Us", href: "/contact", variant: "ghost" },
        ]}
      />

      <section className="section-pad">
        <Container wide>
          <Reveal>
            <SectionHeading
              eyebrow="Overview"
              title={`What ${service.shortTitle} Covers`}
              description={service.overview}
            />
          </Reveal>
        </Container>
      </section>

      <section className="section-pad bg-surface-muted/60">
        <Container wide>
          <Reveal>
            <SectionHeading
              eyebrow="What We Provide"
              title="Deliverables & Scope"
              description="A clear picture of what this engagement typically includes — tailored during discovery to your goals and constraints."
            />
          </Reveal>

          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {service.whatWeProvide.map((item, index) => (
              <Reveal key={item} delay={Math.min(index * 0.04, 0.2)}>
                <li className="flex gap-3 rounded-xl border border-border bg-surface p-5">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden />
                  <span className="text-sm leading-relaxed text-muted-strong">{item}</span>
                </li>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <section className="section-pad">
        <Container wide>
          <div className="grid gap-12 lg:grid-cols-2">
            <Reveal>
              <SectionHeading
                eyebrow="Features"
                title="Capabilities Built In"
                description="Technical and experience details we plan for during design and development."
              />
              <ul className="mt-8 space-y-3">
                {service.features.map((feature) => (
                  <li key={feature} className="flex gap-2.5 text-sm text-muted-strong">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.08}>
              <SectionHeading
                eyebrow="Benefits"
                title="Why It Matters for Your Business"
                description="Outcomes this service is designed to support — measured against your own goals after launch."
              />
              <ul className="mt-8 space-y-3">
                {service.benefits.map((benefit) => (
                  <li key={benefit} className="flex gap-2.5 text-sm text-muted-strong">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="section-pad bg-surface-muted/60">
        <Container wide>
          <Reveal>
            <SectionHeading
              eyebrow="Process"
              title="How We Deliver"
              description="A structured approach that keeps milestones, feedback, and quality checks visible throughout the engagement."
            />
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {service.process.map((step, index) => (
              <Reveal key={step.title} delay={Math.min(index * 0.05, 0.25)}>
                <div className="h-full rounded-2xl border border-border bg-surface p-6">
                  <p className="font-display text-sm font-bold text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-3 text-lg font-bold text-foreground">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{step.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-pad">
        <Container wide>
          <Reveal>
            <SectionHeading
              eyebrow="Technologies"
              title="Tools & Platforms"
              description="Technologies commonly applied for this service — selected based on project fit rather than a fixed default stack."
            />
          </Reveal>

          <div className="mt-8 flex flex-wrap gap-2">
            {service.technologies.map((tech) => (
              <Badge key={tech}>{tech}</Badge>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-pad bg-surface-muted/60">
        <Container wide>
          <Reveal>
            <SectionHeading
              eyebrow="Use Cases"
              title="When This Service Fits"
              description="Typical scenarios where clients engage us for this capability."
            />
          </Reveal>

          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {service.useCases.map((useCase, index) => (
              <Reveal key={useCase} delay={Math.min(index * 0.04, 0.2)}>
                <li className="rounded-xl border border-border bg-surface px-5 py-4 text-sm leading-relaxed text-muted-strong">
                  {useCase}
                </li>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <section className="section-pad">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="FAQ"
              title={`${service.title} — Common Questions`}
              description="Answers to questions we often hear during discovery and planning."
              align="center"
              className="mx-auto"
            />
          </Reveal>
          <div className="mx-auto mt-12 max-w-3xl">
            <FAQAccordion items={service.faqs} />
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
