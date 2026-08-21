"use client";

import { useEffect } from "react";
import { AlertTriangle, RefreshCw } from "lucide-react";
import { company } from "@/data/company";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="relative flex flex-1 items-center section-pad">
      <div className="pointer-events-none absolute inset-0 grid-fade opacity-[0.08]" aria-hidden />

      <Container>
        <div className="mx-auto max-w-lg text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-error/10 text-error">
            <AlertTriangle className="h-9 w-9" aria-hidden />
          </div>

          <h1 className="mt-8 text-3xl font-bold text-foreground sm:text-4xl">
            Something went wrong
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted">
            We hit an unexpected error while loading this page. You can try again, or reach out if
            the problem continues.
          </p>

          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <Button type="button" size="lg" onClick={reset} className="group">
              <RefreshCw
                className="h-4 w-4 transition-transform duration-300 group-hover:rotate-180"
                aria-hidden
              />
              Try Again
            </Button>
            <Button href="/contact" size="lg" variant="secondary">
              Contact Support
            </Button>
          </div>

          <p className="mt-8 text-sm text-muted">
            {company.name} ·{" "}
            <a href={`mailto:${company.email}`} className="font-medium text-accent hover:underline">
              {company.email}
            </a>
          </p>
        </div>
      </Container>
    </section>
  );
}
