import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

type PageHeroCta = {
  label: string;
  href: string;
  variant?: "primary" | "secondary" | "ghost" | "dark";
};

export function PageHero({
  eyebrow,
  title,
  description,
  ctas,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  ctas?: PageHeroCta[];
  align?: "left" | "center";
}) {
  return (
    <section className="relative isolate overflow-hidden surface-dark">
      <div className="pointer-events-none absolute inset-0 grid-fade opacity-[0.12]" aria-hidden />
      <div
        className="pointer-events-none absolute -top-32 right-[-5%] h-80 w-80 rounded-full bg-accent/20 blur-[100px]"
        aria-hidden
      />

      <Container className="relative py-16 sm:py-20 lg:py-24">
        <Reveal>
          <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center")}>
            {eyebrow ? (
              <p className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                {eyebrow}
              </p>
            ) : null}
            <h1 className="text-balance text-4xl font-bold leading-[1.1] text-white sm:text-5xl">
              {title}
            </h1>
            {description ? (
              <p className="mt-5 text-lg leading-relaxed text-white/70">{description}</p>
            ) : null}

            {ctas && ctas.length > 0 ? (
              <div
                className={cn(
                  "mt-9 flex flex-col gap-3 sm:flex-row",
                  align === "center" && "sm:justify-center",
                )}
              >
                {ctas.map((cta) => (
                  <Button
                    key={cta.href + cta.label}
                    href={cta.href}
                    size="lg"
                    variant={cta.variant ?? "primary"}
                    className={
                      cta.variant === "ghost"
                        ? "border border-white/20 bg-white/[0.03] text-white hover:border-white/35 hover:bg-white/10"
                        : undefined
                    }
                  >
                    {cta.label}
                  </Button>
                ))}
              </div>
            ) : null}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
