import type { Metadata } from "next";
import { company } from "@/data/company";
import { whyChooseUs } from "@/data/whyChooseUs";
import { serviceCategories } from "@/data/services";
import { technologyGroups, featuredTechnologies } from "@/data/technologies";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/hero/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Badge } from "@/components/ui/Badge";
import { ServiceCard } from "@/components/services/ServiceCard";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = buildMetadata({
  title: "About AgloCore Tech — Your Digital Technology Partner",
  description:
    "Learn about AgloCore Tech — mission, values, capabilities, and process. A long-term partner for design, development, growth, and support.",
  path: "/about",
});

const missionVisionValues = [
  {
    title: "Mission",
    description:
      "Help businesses move from idea to launch and beyond — designing, building, integrating, and supporting digital products with clarity and accountability.",
  },
  {
    title: "Vision",
    description:
      "Become the technology partner teams trust for every stage of their digital journey — from first website to complex software and ongoing optimization.",
  },
  {
    title: "Values",
    description:
      "Transparency in process, quality in execution, honesty in recommendations, and commitment to long-term support rather than one-off handoffs.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="A Long-Term Digital Technology Partner"
        description={company.description}
        ctas={[
          { label: company.cta.primary, href: "/quote" },
          { label: company.cta.secondary, href: "/services", variant: "ghost" },
        ]}
      />

      <section className="section-pad">
        <Container wide>
          <Reveal>
            <SectionHeading
              eyebrow="Who We Are"
              title={company.tagline}
              description={company.positioning}
            />
          </Reveal>

          <Reveal delay={0.06}>
            <p className="mt-8 max-w-3xl text-base leading-relaxed text-muted">
              {company.name} works with businesses that need more than a vendor who disappears
              after launch. We stay involved through optimization, maintenance, and the next
              phase of your roadmap. Contact and location details on this site are configurable
              placeholders until finalized.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="section-pad bg-surface-muted/60">
        <Container wide>
          <Reveal>
            <SectionHeading
              eyebrow="Purpose"
              title="Mission, Vision & Values"
              description="Guiding principles that shape how we plan, build, and support digital work — without inflated claims or unverified metrics."
            />
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {missionVisionValues.map((item, index) => (
              <Reveal key={item.title} delay={Math.min(index * 0.06, 0.18)}>
                <div className="h-full rounded-2xl border border-border bg-surface p-6">
                  <h3 className="text-lg font-bold text-accent">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{item.description}</p>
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
              eyebrow="Why Choose Us"
              title={whyChooseUs.title}
              description={whyChooseUs.subtitle}
            />
          </Reveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {whyChooseUs.features.map((feature, index) => (
              <Reveal key={feature.title} delay={Math.min(index * 0.04, 0.24)}>
                <div className="h-full rounded-2xl border border-border bg-surface p-5">
                  <h3 className="font-bold text-foreground">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{feature.description}</p>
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
              eyebrow="Capabilities"
              title="What We Help You Build & Run"
              description="Six service categories covering design, development, mobile, growth, technology, and support."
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

      <ProcessTimeline />

      <section className="section-pad">
        <Container wide>
          <Reveal>
            <SectionHeading
              eyebrow="Technology"
              title="Tools We Apply With Purpose"
              description="Our stack spans frontend, backend, mobile, data, and cloud — selected per project and maintained in technologies.ts."
            />
          </Reveal>

          <Reveal delay={0.06}>
            <div className="mt-8 flex flex-wrap gap-2">
              {featuredTechnologies.map((tech) => (
                <Badge key={tech}>{tech}</Badge>
              ))}
            </div>
          </Reveal>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {technologyGroups.map((group, index) => (
              <Reveal key={group.name} delay={0.08 + index * 0.04}>
                <div className="h-full rounded-2xl border border-border bg-surface p-5">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-accent">
                    {group.name}
                  </h3>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {group.items.slice(0, 4).map((item) => (
                      <li key={item}>
                        <Badge>{item}</Badge>
                      </li>
                    ))}
                    {group.items.length > 4 ? (
                      <li>
                        <Badge>+{group.items.length - 4}</Badge>
                      </li>
                    ) : null}
                  </ul>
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
