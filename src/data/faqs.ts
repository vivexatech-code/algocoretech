import type { FaqItem } from "@/types";

export const faqs: FaqItem[] = [
  // General
  {
    id: "general-1",
    category: "General",
    question: "What services does AlgoCore Tech provide?",
    answer:
      "We are a digital technology partner offering design, development, mobile apps, growth services, technology solutions, and ongoing support. This includes websites, web applications, e-commerce, custom software, SEO, digital marketing, AI automation, API integrations, analytics, security, performance, maintenance, hosting, and migration.",
  },
  {
    id: "general-2",
    category: "General",
    question: "Do you work with startups, SMEs, and established businesses?",
    answer:
      "Yes. We support organizations at different stages — from launching a first product to redesigning existing systems, adding integrations, or improving performance and SEO. Scope and delivery approach are tailored during discovery based on your goals, timeline, and budget.",
  },
  {
    id: "general-3",
    category: "General",
    question: "How do we start a project with AlgoCore Tech?",
    answer:
      "Start by sharing your requirement through our contact or quote form. We schedule a discovery conversation to understand goals, users, constraints, and success criteria. From there, we propose scope, milestones, and a delivery plan before development begins.",
  },
  {
    id: "general-4",
    category: "General",
    question: "Can you help if we only have an idea and no technical documentation?",
    answer:
      "Yes. Many engagements begin with a concept rather than detailed specs. We help translate ideas into user flows, feature lists, wireframes, and a phased roadmap so you can move forward with clarity before full development.",
  },
  {
    id: "general-5",
    category: "General",
    question: "Do you provide ongoing support after launch?",
    answer:
      "Yes. We offer maintenance, performance monitoring, security updates, content support, and feature enhancements. Our goal is to remain your technology partner after launch, not just deliver a one-time build.",
  },

  // Development
  {
    id: "development-1",
    category: "Development",
    question: "Can you build a custom website for my business?",
    answer:
      "Yes. We design and develop custom business websites tailored to your brand, services, and conversion goals. This includes responsive layouts, structured content, inquiry forms, SEO foundations, and integrations such as analytics, CRM, or payment tools where needed.",
  },
  {
    id: "development-2",
    category: "Development",
    question: "Do you develop mobile applications?",
    answer:
      "Yes. We build mobile apps for Android, iOS, and cross-platform use cases using technologies such as Flutter and React Native. Engagements typically include UX design, API integration, authentication, notifications, and post-launch support.",
  },
  {
    id: "development-3",
    category: "Development",
    question: "How long does it take to build a website or web application?",
    answer:
      "Timelines depend on scope, content readiness, integrations, and approval cycles. A focused business website may take a few weeks, while complex web applications or custom software often require phased delivery over several months. We provide milestone-based estimates after discovery.",
  },
  {
    id: "development-4",
    category: "Development",
    question: "Can you redesign an existing website or application?",
    answer:
      "Yes. We audit your current experience, identify UX and technical gaps, and plan a redesign that improves clarity, performance, SEO, and maintainability. Redesigns can include visual refresh, information architecture updates, and underlying platform improvements.",
  },
  {
    id: "development-5",
    category: "Development",
    question: "Which technologies do you use for development?",
    answer:
      "We work with modern stacks including Next.js, React, Vue, Angular, Node.js, Python, PHP, Laravel, PostgreSQL, MongoDB, Flutter, and React Native. Technology choices are based on project requirements, scalability, team maintainability, and integration needs.",
  },
  {
    id: "development-6",
    category: "Development",
    question: "Can you build e-commerce stores with payment integration?",
    answer:
      "Yes. We develop e-commerce experiences with product catalogs, cart and checkout flows, payment gateway integration, order management patterns, and SEO-friendly structure. Scope can range from focused storefronts to more advanced operational workflows.",
  },

  // SEO
  {
    id: "seo-1",
    category: "SEO",
    question: "Do you provide SEO services?",
    answer:
      "Yes. Our SEO services cover technical SEO, on-page optimization, site structure, content guidance, local SEO foundations, and performance-related improvements that affect search visibility. We focus on sustainable practices aligned with how search engines evaluate quality and relevance.",
  },
  {
    id: "seo-2",
    category: "SEO",
    question: "Will my website be SEO-friendly during development?",
    answer:
      "Yes. SEO-friendly development is part of our standard approach — including semantic markup, metadata structure, mobile responsiveness, performance considerations, clean URLs, and indexability. Dedicated SEO engagements add audits, keyword strategy, and ongoing optimization.",
  },
  {
    id: "seo-3",
    category: "SEO",
    question: "Can you improve SEO for an existing website?",
    answer:
      "Yes. We audit technical issues, content gaps, site speed, mobile experience, and internal linking, then prioritize fixes and improvements. Existing sites often benefit from a combination of technical corrections, content refinement, and performance optimization.",
  },
  {
    id: "seo-4",
    category: "SEO",
    question: "Do you guarantee first-page Google rankings?",
    answer:
      "No. Ethical SEO depends on competition, content quality, domain authority, and ongoing effort. We do not guarantee specific rankings, but we implement proven technical and on-page practices and provide transparent reporting on progress and next steps.",
  },

  // Maintenance
  {
    id: "maintenance-1",
    category: "Maintenance",
    question: "Do you offer website maintenance and support plans?",
    answer:
      "Yes. Maintenance plans can include security updates, backups, uptime monitoring, bug fixes, content updates, dependency upgrades, and minor enhancements. Plans are structured based on your platform, traffic, and support needs.",
  },
  {
    id: "maintenance-2",
    category: "Maintenance",
    question: "Can you fix issues on a website someone else built?",
    answer:
      "In many cases, yes. We review the existing codebase, hosting setup, and issue history to determine feasibility. After an initial assessment, we can address bugs, performance problems, security concerns, or integration failures and recommend a longer-term support path.",
  },
  {
    id: "maintenance-3",
    category: "Maintenance",
    question: "Do you provide hosting and SSL setup?",
    answer:
      "Yes. We help with hosting selection, deployment, domain configuration, SSL certificates, environment setup, and production readiness. We can manage hosting on your preferred provider or recommend options based on performance, budget, and compliance needs.",
  },
  {
    id: "maintenance-4",
    category: "Maintenance",
    question: "Can you migrate my website to a new platform or host?",
    answer:
      "Yes. Website migration includes content and asset transfer, URL mapping, redirect planning, DNS cutover, post-migration testing, and SEO preservation. We aim to minimize downtime and protect search visibility during the transition.",
  },
  {
    id: "maintenance-5",
    category: "Maintenance",
    question: "How do you handle website security?",
    answer:
      "Security practices include secure authentication patterns, HTTPS, dependency updates, access control reviews, backup strategy, and monitoring for common vulnerabilities. For existing sites, we perform security assessments and implement prioritized hardening measures.",
  },

  // Custom Projects
  {
    id: "custom-1",
    category: "Custom Projects",
    question: "Can you build custom management software for our operations?",
    answer:
      "Yes. We develop management systems for inventory, CRM-style workflows, booking, internal dashboards, and other operational needs. Discovery focuses on roles, permissions, data models, and integrations so the software fits how your team actually works.",
  },
  {
    id: "custom-2",
    category: "Custom Projects",
    question: "Do you integrate third-party APIs and business tools?",
    answer:
      "Yes. API integrations connect your website or software with CRMs, payment gateways, ERPs, marketing tools, analytics platforms, and custom internal systems. We design reliable data flows, error handling, and documentation for maintainability.",
  },
  {
    id: "custom-3",
    category: "Custom Projects",
    question: "Can you automate repetitive business workflows?",
    answer:
      "Yes. Automation engagements identify manual steps suitable for scripting, scheduled jobs, webhooks, or AI-assisted processing. Examples include lead routing, report generation, data synchronization, and notification workflows — scoped to your operational priorities.",
  },
  {
    id: "custom-4",
    category: "Custom Projects",
    question: "Do you offer technology consulting before development?",
    answer:
      "Yes. Technology consulting helps you evaluate options, define architecture, choose stacks, plan integrations, and estimate delivery phases. This is useful when stakeholders need alignment before committing to a full build.",
  },
  {
    id: "custom-5",
    category: "Custom Projects",
    question: "Can you build admin dashboards and internal tools?",
    answer:
      "Yes. We create dashboards and admin interfaces for reporting, user management, approvals, inventory, finance views, and other operational data. Designs prioritize clarity, role-based access, and performance when working with larger datasets.",
  },
  {
    id: "custom-6",
    category: "Custom Projects",
    question: "What information do you need for a custom project quote?",
    answer:
      "Helpful inputs include business goals, target users, core features, existing systems, integrations, design preferences, timeline expectations, and budget range. Even partial information is fine — discovery helps fill gaps and shape a realistic proposal.",
  },
];

export function getFaqsByCategory(
  category: FaqItem["category"],
): FaqItem[] {
  return faqs.filter((faq) => faq.category === category);
}
