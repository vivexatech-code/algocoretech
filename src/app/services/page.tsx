import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  serviceCategories,
  serviceDetails,
  getServicesByCategory,
} from "@/data/services";
import { company } from "@/data/company";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/hero/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ServiceCard } from "@/components/services/ServiceCard";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = buildMetadata({
  title: "Digital Services — Design, Development & Growth | AgloCore Tech",
  description:
    "Explore AlgoCore Tech services — UI/UX design, web and mobile development, e-commerce, SEO, AI automation, and ongoing support from one technology partner.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="End-to-End Digital Services"
        description={`${company.name} combines design, engineering, growth, and support so you can launch and evolve digital products with one accountable partner.`}
        ctas={[
          { label: company.cta.primary, href: "/quote" },
          { label: "View Solutions", href: "/solutions", variant: "ghost" },
        ]}
      />

      <section className="section-pad">
        <Container wide>
          <Reveal>
            <SectionHeading
              eyebrow="Service Categories"
              title="Six Disciplines, One Partner"
              description="Each category groups related capabilities — from first design sketches through launch, optimization, and long-term maintenance."
            />
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {serviceCategories.map((service, index) => (
              <Reveal key={service.id} delay={Math.min(index * 0.06, 0.24)}>
                <ServiceCard service={service} className="h-full" />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-pad bg-surface-muted/60">
        <Container wide>
          <Reveal>
            <SectionHeading
              eyebrow="All Services"
              title="Every Major Service We Offer"
              description="Browse individual service pages for scope, process, technologies, and answers to common questions."
            />
          </Reveal>

          <div className="mt-12 space-y-12">
            {serviceCategories.map((category) => {
              const services = getServicesByCategory(category.title);
              if (services.length === 0) return null;

              return (
                <Reveal key={category.id}>
                  <div>
                    <h3 className="text-xl font-bold text-foreground">{category.title}</h3>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
                      {category.description}
                    </p>

                    <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      {services.map((service) => (
                        <li key={service.slug}>
                          <Link
                            href={`/services/${service.slug}`}
                            className="group flex items-start justify-between gap-3 rounded-xl border border-border bg-surface p-4 transition-all duration-200 hover:border-accent/40 hover:shadow-lift"
                          >
                            <div>
                              <p className="font-semibold text-foreground">{service.title}</p>
                              <p className="mt-1 line-clamp-2 text-sm text-muted">
                                {service.excerpt}
                              </p>
                            </div>
                            <ArrowUpRight
                              className="mt-0.5 h-4 w-4 shrink-0 text-accent transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              aria-hidden
                            />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={0.08}>
            <p className="mt-10 text-sm text-muted">
              {serviceDetails.length} service pages covering design, development, mobile, growth,
              technology, and support engagements.
            </p>
          </Reveal>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
