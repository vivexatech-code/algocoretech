import type { CaseStudy } from "@/types";

/**
 * Case studies use fictional demo projects to illustrate delivery approach and storytelling structure.
 * Outcome metrics are editable placeholders — replace only with verified client results.
 */
export const caseStudies: CaseStudy[] = [
  {
    slug: "northline-retail-ecommerce",
    title: "Building a Scalable E-Commerce Experience for Northline Retail Co.",
    projectName: "Northline Retail Co. — Demo E-Commerce Storefront",
    industry: "Retail (Fictional Demo)",
    clientPlaceholder: "[Client Name / Company — replace with approved client details]",
    overview:
      "This portfolio case study walks through how AlgoCore Tech would approach an e-commerce engagement — from catalog structure and checkout UX to performance, security, and post-launch optimization. Northline Retail Co. is a fictional brand used to demonstrate our delivery framework.",
    challenge:
      "The fictional client needed a modern online store that could present a growing product catalog, support mobile shoppers, and integrate payments without sacrificing page speed or maintainability. Legacy spreadsheet-based inventory and a outdated brochure site made it difficult to scale digital sales.",
    solution:
      "We mapped product categories, designed a mobile-first storefront, and planned a modular architecture with clear separation between catalog content, cart logic, and payment flows. The solution included structured product data, optimized image delivery, and admin-friendly content updates so the team could manage promotions independently.",
    features: [
      "Product catalog with filters, search, and category navigation",
      "Cart and checkout flow with payment gateway integration",
      "Mobile-responsive product detail and listing pages",
      "Admin-friendly product and collection management patterns",
      "SEO-ready URL structure and metadata templates",
      "Performance-focused asset loading and caching strategy",
    ],
    technologies: ["Next.js", "React", "Node.js", "PostgreSQL", "Stripe", "Cloud"],
    outcomes: [
      "Outcome metric placeholder — replace with verified conversion rate or revenue impact",
      "Outcome metric placeholder — replace with verified page load or Core Web Vitals improvement",
      "Outcome metric placeholder — replace with verified reduction in checkout abandonment",
      "Operational outcome placeholder — replace with verified time saved in catalog management",
    ],
    testimonialPlaceholder: {
      quote:
        "Sample testimonial placeholder — replace with approved client feedback about the e-commerce launch experience and ongoing support.",
      author: "[Client Name]",
      role: "[Job Title], Northline Retail Co.",
    },
    imagePublicId: "algocore/case-studies/northline-retail-ecommerce",
    galleryPublicIds: [
      "algocore/case-studies/northline-retail-ecommerce-1",
      "algocore/case-studies/northline-retail-ecommerce-2",
      "algocore/case-studies/northline-retail-ecommerce-3",
    ],
    relatedServiceSlugs: ["ecommerce", "web-development", "seo", "website-performance"],
    metaTitle: "Northline Retail E-Commerce Case Study | AlgoCore Tech",
    metaDescription:
      "Explore our fictional Northline Retail Co. e-commerce case study — a portfolio example of catalog design, checkout UX, and scalable storefront architecture.",
  },
  {
    slug: "summit-field-services-website",
    title: "Launching a Lead-Ready Website for Summit Field Services",
    projectName: "Summit Field Services — Demo Business Website",
    industry: "Field Services (Fictional Demo)",
    clientPlaceholder: "[Client Name / Company — replace with approved client details]",
    overview:
      "Summit Field Services is a fictional local services business used to demonstrate how AlgoCore Tech structures business websites for clarity, trust, and inquiry generation. This case study covers discovery, content architecture, and conversion-focused design.",
    challenge:
      "The fictional client relied on referrals and phone calls but lacked a website that clearly explained services, service areas, and response times. Prospects had unanswered questions before contacting the team, and mobile visitors struggled to find key information quickly.",
    solution:
      "We designed a service-focused site map with dedicated pages for core offerings, a prominent inquiry funnel, and trust elements such as process explanations and FAQ sections. The build prioritized fast loading, accessible forms, and SEO foundations so the site could support local discovery over time.",
    features: [
      "Service pages with clear scope, process, and call-to-action placement",
      "Mobile-first layout with click-to-call and inquiry forms",
      "Location and service area content structure",
      "FAQ and trust sections to reduce pre-sale friction",
      "SEO-friendly headings, metadata, and internal linking",
      "Analytics-ready event tracking for form submissions",
    ],
    technologies: ["Next.js", "React", "Tailwind CSS", "Cloud"],
    outcomes: [
      "Outcome metric placeholder — replace with verified inquiry volume change",
      "Outcome metric placeholder — replace with verified organic traffic growth",
      "Outcome metric placeholder — replace with verified mobile engagement improvement",
      "Qualitative outcome placeholder — replace with verified client feedback on lead quality",
    ],
    imagePublicId: "algocore/case-studies/summit-field-services-website",
    galleryPublicIds: [
      "algocore/case-studies/summit-field-services-website-1",
      "algocore/case-studies/summit-field-services-website-2",
    ],
    relatedServiceSlugs: ["web-design", "web-development", "seo", "digital-marketing"],
    metaTitle: "Summit Field Services Website Case Study | AlgoCore Tech",
    metaDescription:
      "A fictional field services website case study showing how AlgoCore Tech approaches service pages, lead capture, and mobile-first business websites.",
  },
  {
    slug: "atlas-operations-portal",
    title: "Designing an Operations Portal for Atlas Field Teams",
    projectName: "Atlas Operations Portal — Demo Web Application",
    industry: "Operations (Fictional Demo)",
    clientPlaceholder: "[Client Name / Company — replace with approved client details]",
    overview:
      "Atlas Operations Portal is a fictional web application case study illustrating how AlgoCore Tech delivers role-based software for internal teams — combining discovery, UX design, secure development, and ongoing support as a digital technology partner.",
    challenge:
      "The fictional operations team managed tasks across spreadsheets, email threads, and disconnected tools. Managers lacked a single view of assignments, status updates were inconsistent, and new team members faced a steep onboarding curve.",
    solution:
      "We defined user roles, mapped core workflows, and built a portal with dashboards, task management, and audit-friendly activity history. The architecture supported modular feature expansion so additional modules could be added without disrupting existing users.",
    features: [
      "Role-based dashboards for managers and field staff",
      "Task assignment, status tracking, and activity history",
      "Searchable records with filters and export options",
      "Notification patterns for assignment and deadline updates",
      "Secure authentication and permission controls",
      "API-ready structure for future integrations",
    ],
    technologies: ["Next.js", "React", "Node.js", "PostgreSQL", "REST APIs"],
    outcomes: [
      "Outcome metric placeholder — replace with verified reduction in manual coordination time",
      "Outcome metric placeholder — replace with verified improvement in task completion visibility",
      "Outcome metric placeholder — replace with verified onboarding time reduction for new staff",
      "Operational outcome placeholder — replace with verified integration or automation benefit",
    ],
    testimonialPlaceholder: {
      quote:
        "Sample testimonial placeholder — replace with approved client feedback about portal usability and delivery partnership.",
      author: "[Client Name]",
      role: "[Job Title], Atlas Operations",
    },
    imagePublicId: "algocore/case-studies/atlas-operations-portal",
    galleryPublicIds: [
      "algocore/case-studies/atlas-operations-portal-1",
      "algocore/case-studies/atlas-operations-portal-2",
      "algocore/case-studies/atlas-operations-portal-3",
    ],
    relatedServiceSlugs: [
      "web-applications",
      "custom-software",
      "api-integrations",
      "website-maintenance",
    ],
    metaTitle: "Atlas Operations Portal Case Study | AlgoCore Tech",
    metaDescription:
      "A fictional operations portal case study demonstrating role-based web application design, workflow software, and scalable internal tooling.",
  },
  {
    slug: "clearpath-analytics-hub",
    title: "Creating an Analytics Hub for Operational Decision-Making",
    projectName: "ClearPath Analytics Hub — Demo Dashboard",
    industry: "Analytics (Fictional Demo)",
    clientPlaceholder: "[Client Name / Company — replace with approved client details]",
    overview:
      "ClearPath Analytics Hub is a fictional dashboard project used to show how AlgoCore Tech translates business questions into actionable reporting interfaces — without inventing unverified performance claims.",
    challenge:
      "The fictional client had data spread across multiple systems and no consistent way for leaders to monitor KPIs. Reports were manually compiled, trends were hard to compare, and teams lacked confidence in the numbers they presented in meetings.",
    solution:
      "We identified priority metrics, designed dashboard layouts for different roles, and implemented filterable views with export support. Data pipelines and visualization choices were documented so the client team could evolve reports as their operations matured.",
    features: [
      "KPI summary cards with period-over-period comparisons",
      "Filterable charts for trends, segments, and date ranges",
      "Role-based views for leadership and operational teams",
      "Export-ready tables for meetings and audits",
      "Documented metric definitions and data source mapping",
      "Performance-conscious rendering for large datasets",
    ],
    technologies: ["React", "Next.js", "PostgreSQL", "Python", "Analytics"],
    outcomes: [
      "Outcome metric placeholder — replace with verified reporting time saved",
      "Outcome metric placeholder — replace with verified decision-making speed improvement",
      "Outcome metric placeholder — replace with verified data accuracy or consistency gain",
    ],
    imagePublicId: "algocore/case-studies/clearpath-analytics-hub",
    galleryPublicIds: [
      "algocore/case-studies/clearpath-analytics-hub-1",
      "algocore/case-studies/clearpath-analytics-hub-2",
    ],
    relatedServiceSlugs: ["data-analytics", "web-applications", "api-integrations"],
    metaTitle: "ClearPath Analytics Hub Case Study | AlgoCore Tech",
    metaDescription:
      "A fictional analytics dashboard case study showing KPI design, data visualization, and reporting workflows for business teams.",
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug);
}

export function getCaseStudiesByServiceSlug(serviceSlug: string): CaseStudy[] {
  return caseStudies.filter((study) =>
    study.relatedServiceSlugs.includes(serviceSlug),
  );
}
