import type { Metadata } from "next";
import Link from "next/link";
import { whatWeBuild } from "@/data/whatWeBuild";
import { company } from "@/data/company";
import { buildMetadata } from "@/lib/seo";
import { getIcon } from "@/lib/icon-map";
import { PageHero } from "@/components/hero/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { CTASection } from "@/components/sections/CTASection";
import { cn } from "@/lib/utils";

export const metadata: Metadata = buildMetadata({
  title: "Digital Solutions We Build | AgloCore Tech",
  description:
    "Explore what AgloCore Tech builds — business websites, e-commerce, web and mobile apps, dashboards, custom software, automation, and customer portals.",
  path: "/solutions",
});

type SolutionSection = {
  id: string;
  title: string;
  description: string;
};

const solutionSections: SolutionSection[] = [
  {
    id: "business-websites",
    title: "Business & Corporate Websites",
    description:
      "Clear, credible websites that explain your offer, establish trust, and guide visitors toward inquiry or purchase.",
  },
  {
    id: "ecommerce",
    title: "E-Commerce Stores",
    description:
      "Online storefronts with product catalogs, checkout flows, payments, and operational patterns your team can manage.",
  },
  {
    id: "web-apps",
    title: "Web Applications",
    description:
      "Browser-based software with authentication, workflows, and business logic for teams and customers.",
  },
  {
    id: "mobile-apps",
    title: "Mobile Applications",
    description:
      "Android, iOS, and cross-platform apps designed for real usage, performance, and integration with your systems.",
  },
  {
    id: "dashboards",
    title: "Dashboards & Analytics",
    description:
      "Operational and analytics interfaces that make performance, trends, and decisions easier to understand.",
  },
  {
    id: "custom-software",
    title: "Custom Software & Systems",
    description:
      "Purpose-built tools and management systems aligned to how your organization actually works.",
  },
  {
    id: "automation",
    title: "Automation Systems",
    description:
      "Workflow automation that reduces manual steps, improves consistency, and connects your digital tools.",
  },
  {
    id: "portals",
    title: "Portals & Platforms",
    description:
      "Secure customer, education, and booking experiences where users access services, updates, and self-service tools.",
  },
];

const itemAnchorMap: Record<string, string> = {
  "Business Websites": "business-websites",
  "Corporate Websites": "business-websites",
  "E-Commerce Stores": "ecommerce",
  "Web Applications": "web-apps",
  "Mobile Applications": "mobile-apps",
  "Management Systems": "custom-software",
  "CRM / ERP": "custom-software",
  "Education Platforms": "portals",
  "Booking Platforms": "portals",
  "Customer Portals": "portals",
  "Admin Dashboards": "dashboards",
  "Custom Software": "custom-software",
  "Automation Systems": "automation",
  "Analytics Dashboards": "dashboards",
};

const serviceLinks: Record<string, string> = {
  "Business Websites": "/services/web-development",
  "Corporate Websites": "/services/web-design",
  "E-Commerce Stores": "/services/ecommerce",
  "Web Applications": "/services/web-applications",
  "Mobile Applications": "/services/mobile-app-development",
  "Custom Software": "/services/custom-software",
  "Automation Systems": "/services/ai-automation",
  "Admin Dashboards": "/services/data-analytics",
  "Analytics Dashboards": "/services/data-analytics",
  "Customer Portals": "/services/web-applications",
};

function getItemsForSection(sectionId: string) {
  return whatWeBuild.filter((item) => itemAnchorMap[item.title] === sectionId);
}

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title="What We Build for Growing Businesses"
        description={`From marketing websites to custom software, ${company.name} delivers digital products with the same disciplined design and engineering approach — and stays involved after launch.`}
        ctas={[
          { label: company.cta.primary, href: "/quote" },
          { label: "Explore Services", href: "/services", variant: "ghost" },
        ]}
      />

      <section className="border-b border-border bg-surface-muted/40 py-6">
        <Container wide>
          <nav aria-label="Solution categories">
            <ul className="flex flex-wrap gap-2">
              {solutionSections.map((section) => (
                <li key={section.id}>
                  <Link
                    href={`#${section.id}`}
                    className="rounded-full border border-border bg-surface px-4 py-2 text-sm font-semibold text-muted-strong transition-colors hover:border-accent/40 hover:text-accent"
                  >
                    {section.title.split(" & ")[0]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </Container>
      </section>

      {solutionSections.map((section, sectionIndex) => {
        const items = getItemsForSection(section.id);
        if (items.length === 0) return null;

        return (
          <section
            key={section.id}
            id={section.id}
            className={cn(
              "section-pad scroll-mt-28",
              sectionIndex % 2 === 1 && "bg-surface-muted/60",
            )}
          >
            <Container wide>
              <Reveal>
                <SectionHeading
                  eyebrow="Solution Area"
                  title={section.title}
                  description={section.description}
                />
              </Reveal>

              <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((item, index) => {
                  const Icon = getIcon(item.icon);
                  const relatedService = serviceLinks[item.title];

                  return (
                    <Reveal key={item.title} delay={Math.min(index * 0.05, 0.2)}>
                      <div className="flex h-full flex-col rounded-2xl border border-border bg-surface p-6 transition-all duration-300 hover:border-accent/40 hover:shadow-lift">
                        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-soft text-accent">
                          <Icon className="h-5 w-5" aria-hidden />
                        </span>
                        <h3 className="mt-5 text-lg font-bold text-foreground">{item.title}</h3>
                        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                          {item.description}
                        </p>
                        {relatedService ? (
                          <Link
                            href={relatedService}
                            className="mt-5 text-sm font-semibold text-accent hover:underline"
                          >
                            Related service →
                          </Link>
                        ) : null}
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </Container>
          </section>
        );
      })}

      <section className="section-pad">
        <Container wide>
          <Reveal>
            <div className="rounded-2xl border border-border bg-surface p-8 text-center sm:p-10">
              <SectionHeading
                eyebrow="Not Sure Where to Start?"
                title="We Help You Choose the Right Format"
                description="Share your goals and constraints — we will recommend the solution type, scope, and delivery approach that fits."
                align="center"
                className="mx-auto"
              />
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Button href="/quote" size="lg">
                  {company.cta.primary}
                </Button>
                <Button href="/contact" size="lg" variant="secondary">
                  Talk to Our Team
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
