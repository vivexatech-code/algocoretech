import { getFeaturedPortfolio } from "@/data/portfolio";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { PortfolioCard } from "@/components/portfolio/PortfolioCard";

export function FeaturedPortfolio() {
  const projects = getFeaturedPortfolio();
  if (projects.length === 0) return null;

  const [lead, ...rest] = projects;

  return (
    <section className="section-pad">
      <Container wide>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="Portfolio"
              title="Recent Work & Case Studies"
              description="A look at how we approach real-world briefs — from storefronts to internal operations software."
            />
          </Reveal>
          <Reveal delay={0.08}>
            <Button href="/portfolio" variant="secondary" className="shrink-0">
              View All Projects
            </Button>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          <Reveal className="lg:row-span-2">
            <PortfolioCard project={lead} featured className="h-full" />
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
            {rest.slice(0, 2).map((project, index) => (
              <Reveal key={project.slug} delay={0.08 + index * 0.06}>
                <PortfolioCard project={project} className="h-full" />
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
