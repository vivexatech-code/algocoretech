import { serviceCategories } from "@/data/services";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ServiceCard } from "@/components/services/ServiceCard";

export function ServicesOverview() {
  return (
    <section className="section-pad">
      <Container wide>
        <Reveal>
          <SectionHeading
            eyebrow="What We Do"
            title="End-to-End Digital Services"
            description="From first sketch to long-term support, every capability you need to launch and grow lives under one technology partner."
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
  );
}
