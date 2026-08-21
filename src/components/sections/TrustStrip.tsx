import { trustMetrics } from "@/data/trust";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

function isPlaceholderMetric(note?: string) {
  if (!note) return false;
  const lowered = note.toLowerCase();
  return lowered.includes("placeholder");
}

export function TrustStrip() {
  const hasPlaceholders = trustMetrics.some((metric) => isPlaceholderMetric(metric.note));

  return (
    <section className="border-b border-border bg-surface">
      <Container wide className="py-10 sm:py-12">
        <Reveal>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-5 lg:divide-x lg:divide-border">
            {trustMetrics.map((metric) => {
              const placeholder = isPlaceholderMetric(metric.note);
              return (
                <div key={metric.label} className="lg:px-6 lg:first:pl-0">
                  <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-muted">
                    {metric.label}
                  </dt>
                  <dd className="mt-1.5 flex items-baseline gap-1 font-display text-2xl font-bold text-foreground sm:text-3xl">
                    {metric.value}
                    {placeholder ? (
                      <span className="text-base font-semibold text-accent" aria-hidden>
                        *
                      </span>
                    ) : null}
                  </dd>
                </div>
              );
            })}
          </dl>
        </Reveal>

        {hasPlaceholders ? (
          <p className="mt-6 text-xs text-muted">
            * Figures marked with an asterisk are placeholders pending verified company data.
          </p>
        ) : null}
      </Container>
    </section>
  );
}
