import type { Resource } from "@/types";

export const resources: Resource[] = [
  {
    slug: "how-to-plan-a-business-website",
    title: "How to Plan a Business Website Before Development Starts",
    excerpt:
      "A practical guide to defining goals, pages, content, and success metrics so your website project starts with clarity instead of guesswork.",
    category: "Web Development",
    type: "Guide",
    publishedAt: "2025-06-12",
    readingTime: "8 min read",
    imagePublicId: "algocore/resources/how-to-plan-a-business-website",
    content: [
      "A business website succeeds when it reflects how customers actually decide — not when it simply lists everything your company can do. Before development begins, align stakeholders on the primary job of the site: generate inquiries, explain a complex offer, support sales conversations, or serve existing customers.",
      "Start with a simple sitemap. Most service businesses need a clear homepage, dedicated service pages, an about or trust section, contact paths, and optionally a blog or resources area. Each page should answer one primary question and guide visitors toward a next step.",
      "Content readiness often determines timeline more than design complexity. Identify who will provide copy, photography, testimonials, and legal pages. Placeholder content is fine during design, but launching with incomplete messaging usually delays go-live and weakens conversion.",
      "Define measurable success criteria early. Examples include form submissions, phone clicks, demo requests, or qualified traffic to key service pages. These metrics help prioritize features and avoid building sections that look impressive but do not support business outcomes.",
      "Finally, document integrations and compliance needs — analytics, CRM, chat, payment links, cookie consent, accessibility expectations, and languages. Capturing these during planning prevents expensive rework during development.",
    ],
    metaTitle: "How to Plan a Business Website | AlgoCore Tech Resources",
    metaDescription:
      "Learn how to plan a business website with clear goals, sitemap structure, content readiness, and success metrics before development begins.",
  },
  {
    slug: "technical-seo-checklist-for-new-websites",
    title: "Technical SEO Checklist for New Websites",
    excerpt:
      "Essential technical SEO steps to implement during development — indexing, metadata, performance, mobile experience, and structured data foundations.",
    category: "SEO",
    type: "Guide",
    publishedAt: "2025-07-03",
    readingTime: "10 min read",
    imagePublicId: "algocore/resources/technical-seo-checklist",
    content: [
      "Technical SEO is the infrastructure that helps search engines discover, crawl, and understand your website. Addressing it during development is far more efficient than retrofitting fixes after launch.",
      "Ensure every important page is indexable with unique title tags, meta descriptions, and canonical URLs. Use a logical heading hierarchy — one primary H1 per page — and descriptive internal links that reflect your site structure.",
      "Performance affects both user experience and search visibility. Optimize images, minimize render-blocking resources, and test Core Web Vitals on real devices. Mobile responsiveness is non-negotiable for modern indexing and usability.",
      "Submit an XML sitemap and configure robots.txt appropriately. Verify ownership in search console tools and monitor coverage reports after launch to catch crawl errors early.",
      "Structured data can enhance how pages appear in results when used accurately. Implement schema types that match your content — organization, local business, product, article — and validate markup before publishing.",
    ],
    metaTitle: "Technical SEO Checklist for New Websites | AlgoCore Tech",
    metaDescription:
      "A technical SEO checklist covering indexing, metadata, performance, mobile usability, sitemaps, and structured data for new website launches.",
  },
  {
    slug: "choosing-between-web-app-and-website",
    title: "Choosing Between a Website and a Web Application",
    excerpt:
      "Understand when a marketing website is enough and when you need authenticated workflows, dashboards, or custom business logic.",
    category: "Business Technology",
    type: "Article",
    publishedAt: "2025-05-20",
    readingTime: "7 min read",
    imagePublicId: "algocore/resources/website-vs-web-app",
    content: [
      "Websites and web applications are often discussed interchangeably, but they solve different problems. A website primarily communicates information and drives actions such as inquiries, bookings, or purchases. A web application supports logged-in users, persistent data, and operational workflows.",
      "If your goal is brand presence, lead generation, or content marketing, a well-structured website is usually the right starting point. Adding a CMS, forms, and integrations can cover many business needs without full application complexity.",
      "Consider a web application when users must authenticate, manage records, approve tasks, track status, or interact with data over time. Examples include customer portals, internal dashboards, subscription platforms, and industry-specific management tools.",
      "Cost and timeline scale with complexity. Applications require user roles, security, data modeling, testing, and ongoing maintenance. Starting with a phased roadmap — website first, application modules later — can reduce risk when requirements are still evolving.",
      "The decision should be driven by user jobs-to-be-done, not technology preference. Document core user journeys and identify where static content ends and interactive software begins.",
    ],
    metaTitle: "Website vs Web Application — How to Choose | AlgoCore Tech",
    metaDescription:
      "Learn when a business website is sufficient and when to invest in a web application with authentication, workflows, and custom logic.",
  },
  {
    slug: "api-integration-basics-for-business-systems",
    title: "API Integration Basics for Business Systems",
    excerpt:
      "An introduction to connecting websites and software with CRMs, payment gateways, analytics, and internal tools through reliable APIs.",
    category: "Automation",
    type: "Tutorial",
    publishedAt: "2025-08-01",
    readingTime: "9 min read",
    imagePublicId: "algocore/resources/api-integration-basics",
    content: [
      "API integrations allow separate systems to exchange data automatically — reducing manual entry, errors, and delays. Common examples include sending form leads to a CRM, syncing orders with inventory, or pulling analytics into a dashboard.",
      "Start by mapping data flows: what triggers an integration, what data is sent, where it lands, and how errors should be handled. Clear mapping prevents brittle connections that break silently when fields or formats change.",
      "Authentication and security are central. Use official SDKs or documented endpoints, store credentials securely, rotate keys when needed, and apply least-privilege access. Never expose secrets in client-side code.",
      "Plan for failure scenarios — network timeouts, rate limits, partial payloads, and third-party downtime. Retry strategies, logging, and alerting help operations teams diagnose issues without guessing.",
      "Documentation matters as much as code. Maintain a simple integration register listing systems, endpoints, owners, and expected behavior so future updates remain manageable.",
    ],
    metaTitle: "API Integration Basics for Business | AlgoCore Tech Resources",
    metaDescription:
      "Learn API integration fundamentals for connecting business websites and software with CRMs, payments, analytics, and internal systems.",
  },
  {
    slug: "website-maintenance-what-to-expect",
    title: "Website Maintenance: What to Expect After Launch",
    excerpt:
      "Why ongoing maintenance matters — security updates, backups, monitoring, content changes, and performance tuning for long-term reliability.",
    category: "Web Development",
    type: "Article",
    publishedAt: "2025-04-15",
    readingTime: "6 min read",
    imagePublicId: "algocore/resources/website-maintenance-guide",
    content: [
      "Launch day is a milestone, not the finish line. Websites depend on hosting environments, third-party libraries, browsers, and integrations that change over time. Maintenance keeps your digital presence secure, stable, and aligned with business needs.",
      "Core maintenance activities include applying security patches, updating dependencies, verifying backups, monitoring uptime, and reviewing error logs. These tasks prevent small issues from becoming outages or data-loss incidents.",
      "Content and marketing teams often need ongoing support — new landing pages, banner updates, form changes, and SEO refinements. A structured support process with clear request channels keeps updates predictable.",
      "Performance should be revisited periodically. Traffic patterns, media assets, and new features can slow pages over time. Regular audits help maintain fast load times and good mobile experience.",
      "Define ownership after launch: who approves changes, who has admin access, and what response times are expected for critical issues. Clarity here makes post-launch collaboration smoother for everyone involved.",
    ],
    metaTitle: "Website Maintenance After Launch | AlgoCore Tech",
    metaDescription:
      "Understand post-launch website maintenance — security updates, backups, monitoring, content support, and performance tuning.",
  },
  {
    slug: "introduction-to-ai-automation-for-operations",
    title: "Introduction to AI Automation for Business Operations",
    excerpt:
      "Practical ways teams evaluate AI and automation — from document processing to customer support triage — without overpromising outcomes.",
    category: "AI",
    type: "Guide",
    publishedAt: "2025-07-22",
    readingTime: "8 min read",
    imagePublicId: "algocore/resources/ai-automation-introduction",
    content: [
      "AI automation is most valuable when applied to repetitive, well-defined tasks with clear inputs and outputs. Examples include categorizing support tickets, extracting fields from documents, summarizing meeting notes, or routing leads based on rules plus language understanding.",
      "Begin with workflow mapping. Identify steps that consume time, follow predictable patterns, and tolerate human review at first. Automating a broken process only accelerates inefficiency — optimize the workflow before adding AI.",
      "Data privacy and accuracy requirements should guide tool selection. Understand where data is processed, whether outputs require human approval, and how mistakes are detected and corrected in production.",
      "Pilot small, measure honestly, and expand gradually. Track time saved, error rates, and user satisfaction rather than assuming immediate transformation. Successful automation programs combine software, process design, and team training.",
      "AI works best as part of a broader technology strategy — integrated with your website, CRM, dashboards, and APIs — rather than as an isolated experiment.",
    ],
    metaTitle: "Introduction to AI Automation for Business | AlgoCore Tech",
    metaDescription:
      "A practical introduction to AI automation for business operations — use cases, workflow mapping, privacy, and phased implementation.",
  },
  {
    slug: "essential-website-security-practices",
    title: "Essential Website Security Practices for Small Teams",
    excerpt:
      "Foundational security practices every business website should consider — HTTPS, access control, updates, backups, and monitoring.",
    category: "Cybersecurity",
    type: "Guide",
    publishedAt: "2025-06-28",
    readingTime: "7 min read",
    imagePublicId: "algocore/resources/website-security-practices",
    content: [
      "Website security protects your brand, customer data, and operational continuity. You do not need enterprise-scale tooling to implement meaningful baseline protections.",
      "Always serve traffic over HTTPS with valid SSL certificates. Enforce strong passwords, multi-factor authentication for admin accounts, and role-based access so team members only reach what they need.",
      "Keep platforms, plugins, and dependencies updated. Many compromises exploit known vulnerabilities in outdated software. Pair updates with tested backups stored separately from production.",
      "Validate and sanitize user input on forms and applications to reduce injection and spam risks. Use reputable hosting, restrict file uploads, and monitor logs for unusual activity.",
      "Prepare an incident response outline — who to contact, how to take affected systems offline if needed, and how to communicate with stakeholders. Preparation reduces panic when something unexpected occurs.",
    ],
    metaTitle: "Essential Website Security Practices | AlgoCore Tech",
    metaDescription:
      "Foundational website security guide covering HTTPS, access control, updates, backups, input validation, and incident response basics.",
  },
  {
    slug: "digital-marketing-funnel-basics",
    title: "Digital Marketing Funnel Basics for Service Businesses",
    excerpt:
      "How awareness, consideration, and conversion stages connect — and how your website supports each step of the customer journey.",
    category: "Digital Marketing",
    type: "Article",
    publishedAt: "2025-05-08",
    readingTime: "6 min read",
    imagePublicId: "algocore/resources/digital-marketing-funnel",
    content: [
      "A marketing funnel describes how strangers become leads and customers. For service businesses, the website is often the hub where awareness turns into action.",
      "At the awareness stage, content should address problems your audience recognizes — blog articles, guides, social proof, and clear service explanations. SEO and paid campaigns typically drive traffic to these entry points.",
      "During consideration, visitors compare options. Case studies, process explanations, FAQs, and transparent next steps reduce uncertainty. Avoid clutter; help users find evidence that you understand their situation.",
      "Conversion paths must be obvious — contact forms, booking links, quote requests, or calls-to-action placed where decision momentum is highest. Friction such as long forms or missing mobile click-to-call directly impacts results.",
      "Measurement closes the loop. Track which channels and pages contribute to inquiries, review follow-up quality with sales teams, and refine messaging based on real conversations — not assumptions.",
    ],
    metaTitle: "Digital Marketing Funnel Basics | AlgoCore Tech Resources",
    metaDescription:
      "Learn digital marketing funnel basics for service businesses — awareness, consideration, conversion, and how your website supports each stage.",
  },
];

export function getResourceBySlug(slug: string): Resource | undefined {
  return resources.find((resource) => resource.slug === slug);
}

export function getResourcesByCategory(
  category: Resource["category"],
): Resource[] {
  return resources.filter((resource) => resource.category === category);
}
