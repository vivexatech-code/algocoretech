import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { caseStudies } from "@/data/caseStudies";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/hero/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Badge } from "@/components/ui/Badge";
import { CloudinaryImage } from "@/components/ui/CloudinaryImage";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = buildMetadata({
  title: "Case Studies — Delivery Stories & Examples | AgloCore Tech",
  description:
    "Read AgloCore Tech case studies — fictional demo projects that illustrate our discovery, design, development, and partnership approach.",
  path: "/case-studies",
});

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Case Studies"
        title="How We Approach Real-World Digital Projects"
        description="These case studies use fictional demo clients to show our delivery framework — challenge, solution, technology, and outcome placeholders you can replace with verified results."
        ctas={[
          { label: "Start Your Project", href: "/quote" },
          { label: "View Portfolio", href: "/portfolio", variant: "ghost" },
        ]}
      />

      <section className="section-pad">
        <Container wide>
          <Reveal>
            <SectionHeading
              eyebrow="Stories"
              title="Featured Case Studies"
              description="Each story walks through discovery, solution design, and the capabilities delivered — without unverified performance claims."
            />
          </Reveal>

          <div className="mt-12 grid gap-8 sm:grid-cols-2">
            {caseStudies.map((study, index) => (
              <Reveal key={study.slug} delay={Math.min(index * 0.06, 0.24)}>
                <Link
                  href={`/case-studies/${study.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-lift"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-surface-muted">
                    <CloudinaryImage
                      publicId={study.imagePublicId}
                      alt={study.projectName}
                      width={1600}
                      height={1000}
                      fill
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      className="transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex flex-wrap gap-2">
                      <Badge>{study.industry}</Badge>
                    </div>
                    <h2 className="mt-4 text-xl font-bold leading-snug text-foreground">
                      {study.title}
                    </h2>
                    <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-muted">
                      {study.overview}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {study.technologies.slice(0, 4).map((tech) => (
                        <Badge key={tech}>{tech}</Badge>
                      ))}
                    </div>

                    <div className="mt-6 flex items-center gap-1.5 text-sm font-semibold text-accent">
                      Read Case Study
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
        </Container>
      </section>

      <CTASection />
    </>
  );
}
