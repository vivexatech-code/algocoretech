import { ArrowRight, Sparkles } from "lucide-react";
import { company } from "@/data/company";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { HeroVisual } from "@/components/hero/HeroVisual";

export function HomeHero() {
  return (
    <section className="relative isolate overflow-hidden surface-dark">
      <div className="pointer-events-none absolute inset-0 grid-fade opacity-[0.15]" aria-hidden />
      <div
        className="pointer-events-none absolute -top-40 right-[-10%] h-[32rem] w-[32rem] rounded-full bg-accent/25 blur-[120px]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute bottom-[-20%] left-[-10%] h-[28rem] w-[28rem] rounded-full bg-accent/10 blur-[120px]"
        aria-hidden
      />

      <Container wide className="relative py-20 sm:py-24 lg:py-28">
        <div className="grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          <div>
            <Reveal>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5">
                <Sparkles className="h-3.5 w-3.5 text-accent" aria-hidden />
                <span className="text-sm font-semibold tracking-wide text-white">
                  {company.name}
                </span>
                <span className="hidden text-sm text-white/50 sm:inline">
                  · {company.tagline}
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <h1 className="mt-7 max-w-2xl text-balance text-4xl font-bold leading-[1.08] text-white sm:text-5xl lg:text-[3.4rem]">
                We Design, Build &amp; Grow Digital Experiences.
              </h1>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
                From websites and web applications to mobile apps, SEO, digital
                marketing and ongoing technology support, we help businesses
                build and grow their digital presence.
              </p>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <Button href="/quote" size="lg" className="group">
                  {company.cta.primary}
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </Button>
                <Button
                  href="/services"
                  size="lg"
                  variant="ghost"
                  className="border border-white/20 bg-white/[0.03] text-white hover:border-white/35 hover:bg-white/10"
                >
                  {company.cta.secondary}
                </Button>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.2} y={32} className="relative">
            <HeroVisual />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
