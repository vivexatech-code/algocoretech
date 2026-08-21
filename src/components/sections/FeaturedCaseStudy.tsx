import { ArrowRight, CheckCircle2 } from "lucide-react";
import { caseStudies } from "@/data/caseStudies";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { CloudinaryImage } from "@/components/ui/CloudinaryImage";

export function FeaturedCaseStudy() {
  const study = caseStudies[0];
  if (!study) return null;

  return (
    <section className="section-pad">
      <Container wide>
        <Reveal>
          <div className="grid overflow-hidden rounded-3xl border border-border bg-surface lg:grid-cols-2">
            <div className="relative aspect-[4/3] lg:aspect-auto">
              <CloudinaryImage
                publicId={study.imagePublicId}
                alt={study.projectName}
                width={1600}
                height={1200}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
            </div>

            <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-12">
              <div className="flex flex-wrap items-center gap-2">
                <Badge>Featured Case Study</Badge>
                <Badge>{study.industry}</Badge>
              </div>

              <h2 className="mt-5 text-balance text-3xl font-bold leading-[1.15] text-foreground sm:text-4xl">
                {study.title}
              </h2>

              <p className="mt-4 text-base leading-relaxed text-muted">{study.overview}</p>

              <ul className="mt-6 space-y-3">
                {study.features.slice(0, 4).map((feature) => (
                  <li key={feature} className="flex gap-2.5 text-sm text-muted-strong">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                      aria-hidden
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap gap-1.5">
                {study.technologies.slice(0, 6).map((tech) => (
                  <Badge key={tech}>{tech}</Badge>
                ))}
              </div>

              <div className="mt-8">
                <Button href={`/case-studies/${study.slug}`} className="group">
                  Read the Full Case Study
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
