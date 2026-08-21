import { ArrowRight } from "lucide-react";
import { company } from "@/data/company";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export function CTASection() {
  return (
    <section className="section-pad">
      <Container wide>
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-3xl surface-dark px-8 py-16 text-center sm:px-14 sm:py-20">
            <div className="pointer-events-none absolute inset-0 grid-fade opacity-[0.15]" aria-hidden />
            <div
              className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/25 blur-[110px]"
              aria-hidden
            />

            <div className="relative mx-auto max-w-2xl">
              <p className="eyebrow mb-4 justify-center text-accent">Let&apos;s Build Something</p>
              <h2 className="text-balance text-3xl font-bold leading-[1.1] text-white sm:text-4xl lg:text-[2.75rem]">
                {company.cta.inquiry}
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-white/70">
                Share your goals and requirements — we&apos;ll respond with a clear next step, not
                a generic sales pitch.
              </p>

              <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
                <Button href="/quote" size="lg" className="group">
                  {company.cta.primary}
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </Button>
                <Button
                  href="/contact"
                  size="lg"
                  variant="ghost"
                  className="border border-white/20 bg-white/[0.03] text-white hover:border-white/35 hover:bg-white/10"
                >
                  Contact Us
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
