import type { PortfolioCategory, PortfolioProject } from "@/types";

/**
 * Portfolio examples use fictional demo project names to illustrate structure and presentation.
 * Replace with real client work only after permission and assets are approved.
 */
export const portfolioCategories: PortfolioCategory[] = [
  "All",
  "Websites",
  "Web Applications",
  "E-Commerce",
  "Mobile Apps",
  "Dashboards",
  "Management Systems",
  "Custom Software",
];

export const portfolioProjects: PortfolioProject[] = [
  {
    slug: "northline-retail-storefront",
    name: "Northline Retail Co. — Demo E-Commerce Storefront",
    category: "E-Commerce",
    description:
      "Portfolio example: a fictional retail brand storefront with product catalog, cart, and checkout flows designed to demonstrate e-commerce UX patterns.",
    summary:
      "Sample e-commerce project showcasing catalog architecture, mobile-first shopping experience, and conversion-focused product pages.",
    technologies: ["Next.js", "React", "Node.js", "PostgreSQL", "Stripe"],
    imagePublicId: "algocore/portfolio/northline-retail-storefront",
    imageAlt: "Demo e-commerce storefront portfolio example for Northline Retail Co.",
    industry: "Retail (Fictional Demo)",
    featured: true,
    caseStudySlug: "northline-retail-ecommerce",
  },
  {
    slug: "summit-field-services-website",
    name: "Summit Field Services — Demo Business Website",
    category: "Websites",
    description:
      "Portfolio example: a fictional field services company website with service pages, lead capture, and trust-focused content structure.",
    summary:
      "Sample business website demonstrating clear service positioning, inquiry funnels, and responsive layout for local service providers.",
    technologies: ["Next.js", "React", "Tailwind CSS"],
    imagePublicId: "algocore/portfolio/summit-field-services-website",
    imageAlt: "Demo business website portfolio example for Summit Field Services",
    industry: "Field Services (Fictional Demo)",
    featured: true,
    caseStudySlug: "summit-field-services-website",
  },
  {
    slug: "atlas-operations-portal",
    name: "Atlas Operations Portal — Demo Web Application",
    category: "Web Applications",
    description:
      "Portfolio example: a fictional operations portal with role-based access, task workflows, and team collaboration interfaces.",
    summary:
      "Sample web application illustrating authenticated user flows, dashboard navigation, and modular feature architecture.",
    technologies: ["Next.js", "React", "Node.js", "PostgreSQL", "REST APIs"],
    imagePublicId: "algocore/portfolio/atlas-operations-portal",
    imageAlt: "Demo web application portfolio example for Atlas Operations Portal",
    industry: "Operations (Fictional Demo)",
    featured: true,
    caseStudySlug: "atlas-operations-portal",
  },
  {
    slug: "meridian-health-booking-app",
    name: "Meridian Health — Demo Mobile Booking App",
    category: "Mobile Apps",
    description:
      "Portfolio example: a fictional healthcare scheduling app with appointment booking, reminders, and profile management screens.",
    summary:
      "Sample mobile app project demonstrating appointment flows, notification patterns, and accessible mobile UI design.",
    technologies: ["Flutter", "Firebase", "REST APIs"],
    imagePublicId: "algocore/portfolio/meridian-health-booking-app",
    imageAlt: "Demo mobile app portfolio example for Meridian Health booking",
    industry: "Healthcare (Fictional Demo)",
    featured: false,
  },
  {
    slug: "clearpath-analytics-hub",
    name: "ClearPath Analytics Hub — Demo Dashboard",
    category: "Dashboards",
    description:
      "Portfolio example: a fictional analytics dashboard with KPI cards, trend charts, and filterable reporting views.",
    summary:
      "Sample dashboard project showing data visualization layout, role-based metrics, and export-ready reporting interfaces.",
    technologies: ["React", "Next.js", "Chart.js", "PostgreSQL"],
    imagePublicId: "algocore/portfolio/clearpath-analytics-hub",
    imageAlt: "Demo analytics dashboard portfolio example for ClearPath Analytics Hub",
    industry: "Analytics (Fictional Demo)",
    featured: true,
  },
  {
    slug: "vertex-inventory-system",
    name: "Vertex Inventory System — Demo Management System",
    category: "Management Systems",
    description:
      "Portfolio example: a fictional inventory management system with stock tracking, supplier records, and audit logs.",
    summary:
      "Sample management system demonstrating inventory workflows, admin tables, and operational control panels.",
    technologies: ["React", "Node.js", "MongoDB", "REST APIs"],
    imagePublicId: "algocore/portfolio/vertex-inventory-system",
    imageAlt: "Demo inventory management system portfolio example for Vertex",
    industry: "Logistics (Fictional Demo)",
    featured: false,
  },
  {
    slug: "harbor-legal-group-website",
    name: "Harbor Legal Group — Demo Corporate Website",
    category: "Websites",
    description:
      "Portfolio example: a fictional law firm website with practice area pages, attorney profiles, and consultation request forms.",
    summary:
      "Sample corporate website illustrating professional brand presentation, structured content, and credibility-focused design.",
    technologies: ["Next.js", "React", "Tailwind CSS"],
    imagePublicId: "algocore/portfolio/harbor-legal-group-website",
    imageAlt: "Demo corporate website portfolio example for Harbor Legal Group",
    industry: "Legal (Fictional Demo)",
    featured: false,
  },
  {
    slug: "pulsefit-member-portal",
    name: "PulseFit Member Portal — Demo Custom Software",
    category: "Custom Software",
    description:
      "Portfolio example: a fictional fitness membership portal with class schedules, membership tiers, and payment history.",
    summary:
      "Sample custom software project combining member self-service, admin controls, and subscription management patterns.",
    technologies: ["Next.js", "Node.js", "PostgreSQL", "Payment Integration"],
    imagePublicId: "algocore/portfolio/pulsefit-member-portal",
    imageAlt: "Demo custom software portfolio example for PulseFit Member Portal",
    industry: "Fitness (Fictional Demo)",
    featured: false,
  },
  {
    slug: "ledgerflow-finance-dashboard",
    name: "LedgerFlow — Demo Financial Dashboard",
    category: "Dashboards",
    description:
      "Portfolio example: a fictional finance operations dashboard with receivables tracking, cash flow views, and approval queues.",
    summary:
      "Sample dashboard for finance teams showing transaction summaries, approval workflows, and exportable reports.",
    technologies: ["React", "Python", "PostgreSQL", "REST APIs"],
    imagePublicId: "algocore/portfolio/ledgerflow-finance-dashboard",
    imageAlt: "Demo financial dashboard portfolio example for LedgerFlow",
    industry: "Finance (Fictional Demo)",
    featured: false,
  },
];

export function getPortfolioBySlug(slug: string): PortfolioProject | undefined {
  return portfolioProjects.find((project) => project.slug === slug);
}

export function getFeaturedPortfolio(): PortfolioProject[] {
  return portfolioProjects.filter((project) => project.featured);
}

export function getPortfolioByCategory(
  category: PortfolioCategory,
): PortfolioProject[] {
  if (category === "All") return portfolioProjects;
  return portfolioProjects.filter((project) => project.category === category);
}
