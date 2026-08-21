import { industries } from "@/data/industries";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { getIcon } from "@/lib/icon-map";

export function IndustriesSection() {
  return (
    <section className="section-pad">
      <Container wide>
        <Reveal>
          <SectionHeading
            eyebrow="Industries"
            title="Experience Across Diverse Industries"
            description="We adapt process and architecture to the realities of your sector — not the other way around."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {industries.map((industry, index) => {
            const Icon = getIcon(industry.icon);
            return (
              <Reveal key={industry.slug} delay={Math.min(index * 0.04, 0.28)}>
                <div className="group h-full rounded-2xl border border-border bg-surface p-5 text-center transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-lift sm:text-left">
                  <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-accent-soft text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-accent-foreground sm:mx-0">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <h3 className="mt-4 text-sm font-bold text-foreground">{industry.title}</h3>
                  <p className="mt-1.5 hidden text-sm leading-relaxed text-muted sm:block">
                    {industry.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
