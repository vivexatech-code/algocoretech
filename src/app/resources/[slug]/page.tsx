import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { company } from "@/data/company";
import { getResourceBySlug, resources } from "@/data/resources";
import { buildMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/utils";
import { CTASection } from "@/components/sections/CTASection";
import { Badge } from "@/components/ui/Badge";
import { CloudinaryImage } from "@/components/ui/CloudinaryImage";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

type ResourcePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return resources.map((resource) => ({ slug: resource.slug }));
}

export async function generateMetadata({ params }: ResourcePageProps) {
  const { slug } = await params;
  const resource = getResourceBySlug(slug);

  if (!resource) {
    return buildMetadata({
      title: `Resource Not Found | ${company.name}`,
      description: "The requested resource could not be found.",
      path: `/resources/${slug}`,
      noIndex: true,
    });
  }

  return buildMetadata({
    title: resource.metaTitle,
    description: resource.metaDescription,
    path: `/resources/${resource.slug}`,
  });
}

export default async function ResourceDetailPage({ params }: ResourcePageProps) {
  const { slug } = await params;
  const resource = getResourceBySlug(slug);

  if (!resource) {
    notFound();
  }

  return (
    <>
      <article>
        <header className="relative isolate overflow-hidden surface-dark">
          <div className="pointer-events-none absolute inset-0 grid-fade opacity-[0.12]" aria-hidden />
          <Container className="relative py-16 sm:py-20">
            <Reveal>
              <Link
                href="/resources"
                className="inline-flex items-center gap-2 text-sm font-semibold text-white/70 transition-colors hover:text-accent"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden />
                All Resources
              </Link>

              <div className="mt-8 flex flex-wrap items-center gap-2">
                <Badge className="border-accent/30 bg-accent/10 text-accent">{resource.category}</Badge>
                <Badge className="border-white/15 bg-white/5 text-white/80">{resource.type}</Badge>
              </div>

              <h1 className="mt-6 max-w-4xl text-balance text-4xl font-bold leading-[1.1] text-white sm:text-5xl">
                {resource.title}
              </h1>

              <p className="mt-5 max-w-3xl text-lg leading-relaxed text-white/70">
                {resource.excerpt}
              </p>

              <div className="mt-6 flex flex-wrap gap-4 text-sm text-white/60">
                <time dateTime={resource.publishedAt}>{formatDate(resource.publishedAt)}</time>
                <span aria-hidden>·</span>
                <span>{resource.readingTime}</span>
              </div>
            </Reveal>
          </Container>
        </header>

        <div className="section-pad">
          <Container>
            <Reveal>
              <div className="relative mx-auto aspect-[16/9] max-w-4xl overflow-hidden rounded-2xl border border-border bg-surface-muted">
                <CloudinaryImage
                  publicId={resource.imagePublicId}
                  alt={resource.title}
                  width={1600}
                  height={900}
                  fill
                  priority
                  sizes="(min-width: 1024px) 896px, 100vw"
                  className="object-cover"
                />
              </div>
            </Reveal>

            <div className="mx-auto mt-12 max-w-3xl space-y-6">
              {resource.content.map((paragraph, index) => (
                <Reveal key={index} delay={index * 0.04}>
                  <p className="text-base leading-[1.85] text-muted-strong sm:text-lg">{paragraph}</p>
                </Reveal>
              ))}
            </div>
          </Container>
        </div>
      </article>

      <CTASection />
    </>
  );
}
