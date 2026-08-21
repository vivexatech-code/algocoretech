import { whatWeBuild } from "@/data/whatWeBuild";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { getIcon } from "@/lib/icon-map";
import { cn } from "@/lib/utils";

export function WhatWeBuild() {
  return (
    <section className="section-pad bg-surface-muted/60">
      <Container wide>
        <Reveal>
          <SectionHeading
            eyebrow="What We Build"
            title="Every Kind of Digital Product, Built to Last"
            description="Whichever format your idea takes, we bring the same disciplined design and engineering approach to it."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {whatWeBuild.map((item, index) => {
            const Icon = getIcon(item.icon);
            const isFeatured = index === 0 || index === 5;

            return (
              <Reveal
                key={item.title}
                delay={Math.min(index * 0.04, 0.32)}
                className={cn(isFeatured && "sm:col-span-2")}
              >
                <div
                  className={cn(
                    "group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-border bg-surface p-5 transition-all duration-300",
                    "hover:-translate-y-1 hover:border-accent/40 hover:shadow-lift",
                  )}
                >
                  <div
                    className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-accent/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    aria-hidden
                  />
                  <span className="relative flex h-10 w-10 items-center justify-center rounded-lg bg-accent-soft text-accent">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <div className="relative mt-4">
                    <h3 className="text-base font-bold text-foreground">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
