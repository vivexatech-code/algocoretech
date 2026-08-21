import Link from "next/link";
import { ArrowLeft, Home, SearchX } from "lucide-react";
import { company } from "@/data/company";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export default function NotFound() {
  return (
    <section className="relative flex flex-1 items-center section-pad">
      <div className="pointer-events-none absolute inset-0 grid-fade opacity-[0.08]" aria-hidden />
      <div
        className="pointer-events-none absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 rounded-full bg-accent/15 blur-[100px]"
        aria-hidden
      />

      <Container className="relative">
        <Reveal>
          <div className="mx-auto max-w-xl text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-accent-soft text-accent">
              <SearchX className="h-9 w-9" aria-hidden />
            </div>

            <p className="mt-8 text-sm font-semibold uppercase tracking-[0.16em] text-accent">
              404 — Page Not Found
            </p>
            <h1 className="mt-4 text-balance text-4xl font-bold text-foreground sm:text-5xl">
              This page doesn&apos;t exist
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              The link may be outdated or the page may have moved. Let&apos;s get you back to
              something useful on {company.name}.
            </p>

            <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
              <Button href="/" size="lg" className="group">
                <Home className="h-4 w-4" aria-hidden />
                Back to Home
              </Button>
              <Button href="/contact" size="lg" variant="secondary">
                Contact Us
              </Button>
            </div>

            <div className="mt-12 rounded-2xl border border-border bg-surface p-6 text-left">
              <p className="text-sm font-semibold text-foreground">Popular destinations</p>
              <ul className="mt-4 space-y-2">
                {[
                  { label: "Services", href: "/services" },
                  { label: "Portfolio", href: "/portfolio" },
                  { label: "Resources", href: "/resources" },
                  { label: "Start a Project", href: "/quote" },
                ].map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-accent-hover"
                    >
                      <ArrowLeft className="h-3.5 w-3.5 rotate-180" aria-hidden />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
