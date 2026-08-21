import { featuredTechnologies, technologyGroups } from "@/data/technologies";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Badge } from "@/components/ui/Badge";

export function TechnologyExpertise() {
  return (
    <section className="section-pad bg-surface-muted/60">
      <Container wide>
        <Reveal>
          <SectionHeading
            eyebrow="Technology"
            title="A Modern, Proven Technology Stack"
            description="We choose tools based on fit and longevity — not trends — so what we build stays maintainable as your business grows."
          />
        </Reveal>

        <Reveal delay={0.06}>
          <div className="mt-10 flex flex-wrap gap-2.5 rounded-2xl border border-border bg-surface p-5 sm:p-6">
            {featuredTechnologies.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-border bg-surface-muted px-3.5 py-2 text-sm font-semibold text-muted-strong transition-colors hover:border-accent/40 hover:text-accent"
              >
                {tech}
              </span>
            ))}
          </div>
        </Reveal>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {technologyGroups.map((group, index) => (
            <Reveal key={group.name} delay={0.08 + index * 0.05}>
              <div className="h-full rounded-2xl border border-border bg-surface p-5">
                <h3 className="text-sm font-bold uppercase tracking-wider text-accent">
                  {group.name}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-1.5">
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
  );
}
