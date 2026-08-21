import { Check } from "lucide-react";
import { whyChooseUs } from "@/data/whyChooseUs";
import { company } from "@/data/company";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export function WhyChooseUs() {
  const [primary, ...rest] = whyChooseUs.features;
  const secondary = rest.slice(0, 2);
  const remaining = rest.slice(2);

  return (
    <section className="section-pad">
      <Container wide>
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow mb-3">Why AgloCore Tech</p>
              <h2 className="text-balance text-3xl font-bold leading-[1.1] sm:text-4xl lg:text-[2.75rem]">
                {whyChooseUs.title}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
                {whyChooseUs.subtitle}
              </p>
              <div className="mt-8">
                <Button href="/services">Explore Our Services</Button>
              </div>
            </div>
          </Reveal>

          <div className="space-y-4">
            <Reveal>
              <div className="rounded-2xl border border-accent/25 bg-accent-soft/50 p-7 sm:p-8">
                <p className="eyebrow mb-2">{company.name}</p>
                <h3 className="text-2xl font-bold text-foreground">{primary.title}</h3>
                <p className="mt-2.5 max-w-xl text-base leading-relaxed text-muted-strong">
                  {primary.description}
                </p>
              </div>
            </Reveal>

            <div className="grid gap-4 sm:grid-cols-2">
              {secondary.map((feature, index) => (
                <Reveal key={feature.title} delay={0.06 + index * 0.06}>
                  <div className="h-full rounded-2xl border border-border bg-surface p-6">
                    <h3 className="text-lg font-bold text-foreground">{feature.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {feature.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.16}>
              <div className="rounded-2xl border border-border bg-surface p-6 sm:p-7">
                <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
                  {remaining.map((feature) => (
                    <li key={feature.title} className="flex gap-3">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
                        <Check className="h-3 w-3" aria-hidden />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-foreground">{feature.title}</p>
                        <p className="mt-0.5 text-sm leading-relaxed text-muted">
                          {feature.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
