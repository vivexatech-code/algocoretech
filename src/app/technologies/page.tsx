import type { Metadata } from "next";
import { featuredTechnologies, technologyGroups } from "@/data/technologies";
import { company } from "@/data/company";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/hero/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Badge } from "@/components/ui/Badge";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = buildMetadata({
  title: "Technologies We Use | AgloCore Tech",
  description:
    "Explore the AgloCore Tech technology ecosystem — frontend, backend, mobile, database, cloud, AI, and integration tools we apply based on project fit.",
  path: "/technologies",
});

export default function TechnologiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Technologies"
        title="A Modern, Maintainable Technology Ecosystem"
        description={`${company.name} selects tools for longevity and fit — not trends — so what we build stays supportable as your business grows.`}
        ctas={[
          { label: "Discuss Your Stack", href: "/contact" },
          { label: "View Services", href: "/services", variant: "ghost" },
        ]}
      />

      <section className="section-pad">
        <Container wide>
          <Reveal>
            <SectionHeading
              eyebrow="Featured Stack"
              title="Technologies We Apply Most Often"
              description="Representative tools across design, development, mobile, data, and cloud — edited in src/data/technologies.ts to stay accurate."
            />
          </Reveal>

          <Reveal delay={0.06}>
            <div className="mt-10 flex flex-wrap gap-2.5 rounded-2xl border border-border bg-surface p-6 sm:p-8">
              {featuredTechnologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-border bg-surface-muted px-4 py-2.5 text-sm font-semibold text-muted-strong transition-colors hover:border-accent/40 hover:text-accent"
                >
                  {tech}
                </span>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="section-pad bg-surface-muted/60">
        <Container wide>
          <Reveal>
            <SectionHeading
              eyebrow="Full Ecosystem"
              title="Technology Groups"
              description="We organize our capabilities by layer so you can see where each tool fits in a typical project architecture."
            />
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {technologyGroups.map((group, index) => (
              <Reveal key={group.name} delay={Math.min(index * 0.05, 0.25)}>
                <div className="h-full rounded-2xl border border-border bg-surface p-6">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-accent">
                    {group.name}
                  </h3>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li key={item}>
                        <Badge>{item}</Badge>
                      </li>
                    ))}
                  </ul>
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
              eyebrow="How We Choose"
              title="Fit Over Fashion"
              description="Stack decisions follow project requirements — performance, SEO, integrations, team skills, hosting, and long-term maintenance — rather than a one-size default."
            />
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {[
              {
                title: "Requirements First",
                description:
                  "Discovery clarifies users, workflows, and integrations before we recommend frameworks or platforms.",
              },
              {
                title: "Maintainable Architecture",
                description:
                  "Modular code, documentation, and sensible dependencies keep future enhancements manageable.",
              },
              {
                title: "Honest Scope",
                description:
                  "We list only technologies we actively support — update technologies.ts as your capabilities evolve.",
              },
            ].map((item, index) => (
              <Reveal key={item.title} delay={Math.min(index * 0.06, 0.18)}>
                <div className="h-full rounded-2xl border border-border bg-surface p-6">
                  <h3 className="text-lg font-bold text-foreground">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
