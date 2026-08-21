import type { Metadata } from "next";
import { company } from "@/data/company";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/hero/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { PortfolioPageClient } from "@/components/portfolio/PortfolioPageClient";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = buildMetadata({
  title: "Portfolio — Digital Projects & Examples | AgloCore Tech",
  description:
    "Browse AgloCore Tech portfolio examples — websites, web apps, e-commerce, mobile apps, dashboards, and custom software project structures.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Projects That Show How We Work"
        description="These portfolio entries use fictional demo names to illustrate our delivery approach, UX patterns, and technical structure. Replace with approved client work when available."
        ctas={[
          { label: "Start Your Project", href: "/quote" },
          { label: "View Case Studies", href: "/case-studies", variant: "ghost" },
        ]}
      />

      <section className="section-pad">
        <Container wide>
          <Reveal>
            <SectionHeading
              eyebrow="Work Samples"
              title="Filter by Project Type"
              description={`Explore representative project structures across the formats ${company.name} delivers — from marketing sites to operational software.`}
            />
          </Reveal>

          <PortfolioPageClient />
        </Container>
      </section>

      <CTASection />
    </>
  );
}
