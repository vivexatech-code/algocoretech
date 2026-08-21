import {
  BarChart3,
  Calculator,
  FileText,
  Gauge,
  Image,
  QrCode,
  Receipt,
  Search,
  Sparkles,
  Wrench,
} from "lucide-react";
import { company } from "@/data/company";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/hero/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { LucideIcon } from "lucide-react";

export const metadata = buildMetadata({
  title: `Tools Hub | ${company.name}`,
  description:
    "A future-ready tools hub from AgloCore Tech — planned utilities for website audits, SEO checks, performance analysis, calculators, and project estimation.",
  path: "/tools",
});

type PlannedTool = {
  id?: string;
  name: string;
  description: string;
  icon: LucideIcon;
  category: string;
};

const plannedTools: PlannedTool[] = [
  {
    id: "audit",
    name: "Website Audit",
    description:
      "Scan pages for common technical, SEO, and accessibility issues with actionable recommendations.",
    icon: Search,
    category: "Analysis",
  },
  {
    name: "SEO Checker",
    description:
      "Review on-page SEO elements — titles, headings, meta tags, and internal linking patterns.",
    icon: BarChart3,
    category: "Analysis",
  },
  {
    name: "Page Speed Insights",
    description:
      "Measure load performance and Core Web Vitals with suggestions to improve user experience.",
    icon: Gauge,
    category: "Performance",
  },
  {
    name: "QR Code Generator",
    description: "Create branded QR codes for URLs, contact details, and campaign landing pages.",
    icon: QrCode,
    category: "Utilities",
  },
  {
    name: "Invoice Generator",
    description:
      "Generate professional invoice PDFs for freelancers and small teams — templates coming soon.",
    icon: Receipt,
    category: "Business",
  },
  {
    name: "Calculators",
    description:
      "Useful business and development calculators for pricing, timelines, and capacity planning.",
    icon: Calculator,
    category: "Business",
  },
  {
    name: "Image Tools",
    description:
      "Compress, resize, and convert images for web use without leaving your browser.",
    icon: Image,
    category: "Utilities",
  },
  {
    name: "Meta Tag Generator",
    description:
      "Draft SEO-friendly title tags, meta descriptions, and Open Graph fields for your pages.",
    icon: FileText,
    category: "SEO",
  },
  {
    id: "estimator",
    name: "Project Cost Estimator",
    description:
      "Answer a few questions about scope and complexity to receive a ballpark project range.",
    icon: Sparkles,
    category: "Planning",
  },
  {
    name: "Website Requirement Calculator",
    description:
      "Map pages, features, and integrations to understand what your website project may involve.",
    icon: Wrench,
    category: "Planning",
  },
];

export default function ToolsPage() {
  return (
    <>
      <PageHero
        eyebrow="Tools Hub"
        title="Future Tools for Smarter Digital Decisions"
        description="We're building a collection of practical utilities for audits, SEO, performance, and project planning. Each tool will launch here when ready."
        align="center"
      />

      <section className="section-pad">
        <Container wide>
          <Reveal>
            <SectionHeading
              eyebrow="Coming Soon"
              title="Planned Tools"
              description="These utilities are on our roadmap. The architecture below is ready — implementations will roll out incrementally."
              align="center"
              className="mx-auto"
            />
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {plannedTools.map((tool, index) => (
              <Reveal key={tool.name} delay={index * 0.04}>
                <article
                  id={tool.id}
                  className="scroll-mt-28 flex h-full flex-col rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent/30"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-soft text-accent">
                      <tool.icon className="h-5 w-5" aria-hidden />
                    </span>
                    <Badge className="shrink-0 border-accent/20 bg-accent-soft text-accent">
                      Coming Soon
                    </Badge>
                  </div>

                  <h2 className="mt-5 text-lg font-bold text-foreground">{tool.name}</h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                    {tool.description}
                  </p>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-muted">
                    {tool.category}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mx-auto mt-16 max-w-2xl rounded-2xl border border-dashed border-border bg-surface-muted/60 p-8 text-center">
              <p className="text-sm leading-relaxed text-muted">
                Need something sooner? Our team can run manual audits, requirement workshops, and
                project scoping sessions while these tools are in development.
              </p>
            </div>
          </Reveal>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
