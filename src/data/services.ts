import type { ServiceCategory, ServiceDetail } from "@/types";

export const serviceCategories: ServiceCategory[] = [
  {
    id: "design",
    number: "01",
    title: "Design",
    slug: "design",
    description:
      "User-centered design that translates business goals into clear, credible, and conversion-ready digital experiences.",
    icon: "Palette",
    services: ["UI/UX Design", "Website Design", "Responsive Design", "Landing Page Design"],
    href: "/services/ui-ux-design",
  },
  {
    id: "development",
    number: "02",
    title: "Development",
    slug: "development",
    description:
      "Robust websites, applications, e-commerce platforms, and custom software built with scalable, maintainable architecture.",
    icon: "Code2",
    services: [
      "Web Development",
      "Web Applications",
      "E-Commerce",
      "Custom Software",
      "CMS",
    ],
    href: "/services/web-development",
  },
  {
    id: "mobile",
    number: "03",
    title: "Mobile",
    slug: "mobile",
    description:
      "Native and cross-platform mobile applications designed for real-world usage, performance, and long-term support.",
    icon: "Smartphone",
    services: ["Mobile App Development", "Android", "iOS", "Cross-Platform Apps"],
    href: "/services/mobile-app-development",
  },
  {
    id: "growth",
    number: "04",
    title: "Growth",
    slug: "growth",
    description:
      "SEO and digital marketing strategies that improve visibility, attract qualified traffic, and support measurable business growth.",
    icon: "TrendingUp",
    services: ["SEO", "Digital Marketing", "Content Strategy", "Analytics"],
    href: "/services/seo",
  },
  {
    id: "technology",
    number: "05",
    title: "Technology",
    slug: "technology",
    description:
      "AI automation, API integrations, analytics, and consulting that connect your digital products to broader business systems.",
    icon: "Cpu",
    services: ["AI & Automation", "API & Integrations", "Data & Analytics", "Technology Consulting"],
    href: "/services/ai-automation",
  },
  {
    id: "support",
    number: "06",
    title: "Support",
    slug: "support",
    description:
      "Security, performance, maintenance, hosting, and migration services that keep your digital presence reliable after launch.",
    icon: "ShieldCheck",
    services: [
      "Security",
      "Performance",
      "Maintenance",
      "Hosting & Deployment",
      "Migration",
    ],
    href: "/services/website-maintenance",
  },
];

export const serviceDetails: ServiceDetail[] = [
  {
    slug: "web-design",
    title: "Website Design",
    shortTitle: "Web Design",
    category: "Design",
    excerpt:
      "Professional website design that communicates your brand, guides visitors, and converts attention into meaningful business actions.",
    overview:
      "Your website is often the first credible touchpoint between your business and a potential customer. AlgoCore Tech delivers website design that balances brand expression with usability — structuring pages so services are easy to understand, trust is established quickly, and visitors know exactly what to do next. We design for real devices, real content, and real business goals rather than generic templates.",
    whatWeProvide: [
      "Brand-aligned visual design systems for web",
      "Homepage, service, and landing page layouts",
      "Responsive design for mobile, tablet, and desktop",
      "UI components for forms, CTAs, and content sections",
      "Design handoff ready for development implementation",
    ],
    features: [
      "Custom layout design tailored to your industry and audience",
      "Typography, color, and spacing systems for consistency",
      "Mobile-first page structures and navigation patterns",
      "Conversion-focused hero sections and call-to-action placement",
      "Reusable component designs for scalable page building",
      "Accessibility-conscious contrast and interaction targets",
    ],
    benefits: [
      "A professional first impression that reflects your brand standards",
      "Clearer communication of services and value propositions",
      "Improved user journeys that reduce confusion and bounce rates",
      "Design assets structured for efficient development",
      "Foundation for SEO-friendly, performance-conscious implementation",
    ],
    process: [
      {
        title: "Discovery & Content Mapping",
        description:
          "We review your business goals, audience, competitors, and existing brand assets to define page structure and messaging priorities.",
      },
      {
        title: "Wireframes & Layout Planning",
        description:
          "Low-fidelity layouts establish hierarchy, navigation, and section flow before visual design begins.",
      },
      {
        title: "Visual Design & Review",
        description:
          "High-fidelity designs apply brand identity to key templates with collaborative feedback rounds.",
      },
      {
        title: "Responsive Adaptation",
        description:
          "Designs are adapted across breakpoints so mobile and tablet experiences remain intentional.",
      },
      {
        title: "Handoff & Development Support",
        description:
          "We deliver organized design specs and support developers during implementation for fidelity and quality.",
      },
    ],
    technologies: ["Figma", "HTML", "CSS", "React", "Next.js", "Tailwind CSS"],
    useCases: [
      "New business websites launching a digital presence",
      "Corporate sites requiring premium brand presentation",
      "Service businesses needing clearer lead-generation pages",
      "Landing pages for campaigns, products, or events",
      "Website redesigns with outdated visual identity",
    ],
    faqs: [
      {
        question: "Do you design websites from scratch or redesign existing ones?",
        answer:
          "Both. We create new designs for launches and refresh existing sites when branding, UX, or conversion performance needs improvement.",
      },
      {
        question: "Will the design work with our development stack?",
        answer:
          "Yes. We design with implementation in mind and commonly hand off to Next.js, React, and modern CSS frameworks.",
      },
      {
        question: "Do you provide content writing as part of web design?",
        answer:
          "We structure pages and can guide messaging, but final copy is often supplied by your team or added as a separate content engagement.",
      },
    ],
    metaTitle: "Professional Website Design Services | AlgoCore Tech",
    metaDescription:
      "AlgoCore Tech provides professional website design — brand-aligned layouts, responsive UI, and conversion-focused pages built for modern development.",
  },
  {
    slug: "web-development",
    title: "Web Development",
    shortTitle: "Web Dev",
    category: "Development",
    excerpt:
      "Custom web development for fast, secure, and SEO-friendly business websites built with modern frameworks and clean architecture.",
    overview:
      "AlgoCore Tech builds business websites that are more than visually polished — they are engineered for performance, maintainability, and growth. From marketing sites to content-driven platforms, we develop with semantic structure, responsive behavior, analytics readiness, and integration hooks so your website remains a dependable business asset long after launch.",
    whatWeProvide: [
      "Front-end and back-end web development",
      "CMS integration and content management workflows",
      "Form handling, analytics, and third-party embeds",
      "Responsive implementation across devices",
      "Launch support, QA, and deployment assistance",
    ],
    features: [
      "Component-based front-end development with React or Next.js",
      "Server-side rendering and static generation where appropriate",
      "Contact forms, inquiry routing, and spam protection",
      "SEO-friendly markup, metadata, and sitemap setup",
      "Performance optimization for images, fonts, and scripts",
      "Documentation and handoff for internal teams",
    ],
    benefits: [
      "A website built to your requirements rather than rigid template limits",
      "Faster load times and smoother mobile experience",
      "Easier future enhancements with modular code structure",
      "Search-engine-ready technical foundations from day one",
      "A technology partner for post-launch support and iteration",
    ],
    process: [
      {
        title: "Requirements & Architecture",
        description:
          "We define features, integrations, hosting approach, and technical stack based on project scope.",
      },
      {
        title: "UI Implementation",
        description:
          "Designs are translated into responsive, accessible front-end components and page templates.",
      },
      {
        title: "Back-End & Integrations",
        description:
          "We implement forms, CMS connections, APIs, and server logic required for your workflows.",
      },
      {
        title: "Testing & QA",
        description:
          "Cross-browser, device, and functional testing validate behavior before production release.",
      },
      {
        title: "Launch & Monitoring",
        description:
          "Deployment, DNS/SSL verification, analytics checks, and post-launch issue resolution.",
      },
    ],
    technologies: ["Next.js", "React", "Node.js", "HTML", "CSS", "JavaScript", "PostgreSQL"],
    useCases: [
      "Company websites and multi-page service sites",
      "Content-driven sites with blog or resource sections",
      "Marketing sites with campaign landing pages",
      "Brochure-to-dynamic website upgrades",
      "Headless CMS-powered web properties",
    ],
    faqs: [
      {
        question: "Which frameworks do you use for web development?",
        answer:
          "We commonly use Next.js and React for modern websites, selecting stacks based on performance, SEO, and maintainability needs.",
      },
      {
        question: "Can you integrate our CRM or analytics tools?",
        answer:
          "Yes. We integrate tools such as Google Analytics, Tag Manager, CRMs, chat widgets, and marketing platforms.",
      },
      {
        question: "Do you offer maintenance after the website launches?",
        answer:
          "Yes. We provide ongoing maintenance, updates, and enhancement support as a long-term technology partner.",
      },
    ],
    metaTitle: "Custom Web Development Services | AlgoCore Tech",
    metaDescription:
      "Custom web development with Next.js and React — fast, secure, SEO-friendly business websites with integrations, QA, and launch support.",
  },
  {
    slug: "web-applications",
    title: "Web Application Development",
    shortTitle: "Web Apps",
    category: "Development",
    excerpt:
      "Custom web applications with authentication, dashboards, workflows, and business logic — built for teams and customers who need more than a brochure site.",
    overview:
      "When your users need to log in, manage data, track progress, or complete multi-step workflows, a web application is the right investment. AlgoCore Tech designs and develops browser-based software with role-based access, scalable data models, and integration-ready architecture — helping you digitize operations without unnecessary complexity.",
    whatWeProvide: [
      "Full-stack web application development",
      "User authentication and role-based permissions",
      "Admin dashboards and operational interfaces",
      "API development and third-party integrations",
      "Testing, deployment, and ongoing enhancement support",
    ],
    features: [
      "Secure login, session management, and access controls",
      "CRUD workflows, search, filters, and data tables",
      "Notification and email trigger patterns",
      "Modular architecture for phased feature delivery",
      "Audit logs and activity history where required",
      "Responsive interfaces for desktop and tablet users",
    ],
    benefits: [
      "Centralized workflows replace scattered spreadsheets and email chains",
      "Better visibility into operations through dashboards and reporting",
      "Scalable foundation for new modules and integrations",
      "Improved customer experience with self-service portals",
      "Long-term partnership for iteration and support",
    ],
    process: [
      {
        title: "Workflow Discovery",
        description:
          "We map users, roles, data entities, and critical paths to define an MVP and future phases.",
      },
      {
        title: "UX & System Design",
        description:
          "Wireframes and technical design cover navigation, permissions, and data relationships.",
      },
      {
        title: "Agile Development",
        description:
          "Features are built in milestones with demos and feedback to manage scope and risk.",
      },
      {
        title: "Integration & Testing",
        description:
          "APIs, webhooks, and third-party services are connected and validated under realistic scenarios.",
      },
      {
        title: "Launch & Iteration",
        description:
          "Production deployment followed by monitoring, user feedback, and planned enhancements.",
      },
    ],
    technologies: ["Next.js", "React", "Node.js", "Python", "PostgreSQL", "MongoDB", "REST APIs"],
    useCases: [
      "Customer portals with account management",
      "Internal operations and task management tools",
      "Subscription or membership platforms",
      "Booking and scheduling systems",
      "Industry-specific workflow software",
    ],
    faqs: [
      {
        question: "How is a web application different from a website?",
        answer:
          "Websites primarily present information. Web applications support authenticated users, persistent data, and interactive business processes.",
      },
      {
        question: "Can you build an MVP first and expand later?",
        answer:
          "Yes. Phased delivery is common — we prioritize core workflows first, then add modules based on validated needs.",
      },
      {
        question: "Do web applications work on mobile browsers?",
        answer:
          "Yes. We design responsive application interfaces. Dedicated mobile apps are available as a separate service when native features are required.",
      },
    ],
    metaTitle: "Web Application Development Services | AlgoCore Tech",
    metaDescription:
      "Custom web application development with auth, dashboards, workflows, and API integrations — built for operational and customer-facing software.",
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    shortTitle: "Mobile Apps",
    category: "Mobile",
    excerpt:
      "Android, iOS, and cross-platform mobile app development for businesses that need reliable apps connected to modern back-end systems.",
    overview:
      "Mobile apps extend your digital presence into everyday user habits — whether for customer self-service, field operations, or on-the-go access to key data. AlgoCore Tech builds mobile applications with thoughtful UX, stable performance, and secure API integration, supporting both native and cross-platform approaches based on your timeline, budget, and feature requirements.",
    whatWeProvide: [
      "Mobile UX/UI design and prototyping",
      "Cross-platform development with Flutter or React Native",
      "Native Android and iOS implementation where needed",
      "API integration with existing websites or back-end systems",
      "App store preparation, launch support, and updates",
    ],
    features: [
      "Onboarding flows and authenticated user sessions",
      "Push notification setup and deep linking patterns",
      "Offline-tolerant data handling where appropriate",
      "Payment, booking, or form workflows integrated with APIs",
      "Performance profiling and device compatibility testing",
      "Post-launch bug fixes and feature iterations",
    ],
    benefits: [
      "Reach users on the devices they use most frequently",
      "Deliver branded experiences beyond mobile web limitations",
      "Connect mobile actions to central business systems in real time",
      "Support field teams, members, or customers with dedicated tools",
      "Partner with a team that maintains apps after initial release",
    ],
    process: [
      {
        title: "Use Case Definition",
        description:
          "We clarify mobile-specific user journeys, platform targets, and must-have device capabilities.",
      },
      {
        title: "UX Design & Prototyping",
        description:
          "Screen flows and interactive prototypes validate navigation before development investment.",
      },
      {
        title: "Development Sprints",
        description:
          "Front-end mobile build proceeds alongside API and back-end readiness with regular test builds.",
      },
      {
        title: "Device & Store QA",
        description:
          "Testing across target devices, OS versions, and store compliance requirements.",
      },
      {
        title: "Release & Support",
        description:
          "App store submission support, launch monitoring, and ongoing maintenance planning.",
      },
    ],
    technologies: ["Flutter", "React Native", "Android", "iOS", "Firebase", "REST APIs", "Node.js"],
    useCases: [
      "Customer booking and service apps",
      "Member portals for subscriptions or communities",
      "Field service data capture and task apps",
      "E-commerce companion apps",
      "Internal staff tools for operations teams",
    ],
    faqs: [
      {
        question: "Should we choose native or cross-platform development?",
        answer:
          "Cross-platform is often efficient for shared business logic across Android and iOS. Native or hybrid approaches are recommended when specific platform capabilities are central to the product.",
      },
      {
        question: "Do you build the back-end API as well?",
        answer:
          "Yes. We can develop APIs and admin systems alongside the mobile app or integrate with your existing back-end.",
      },
      {
        question: "Can you help with app store publishing?",
        answer:
          "Yes. We assist with store assets, build configuration, submission steps, and resolving common review issues.",
      },
    ],
    metaTitle: "Mobile App Development Services | AlgoCore Tech",
    metaDescription:
      "Mobile app development for Android and iOS — Flutter, React Native, API integration, UX design, app store launch, and ongoing support.",
  },
  {
    slug: "ecommerce",
    title: "E-Commerce Development",
    shortTitle: "E-Commerce",
    category: "Development",
    excerpt:
      "E-commerce development with product catalogs, checkout flows, payment integration, and operational patterns designed for growth.",
    overview:
      "Selling online requires more than product photos and a cart button — it demands intuitive discovery, trustworthy checkout, and maintainable catalog management. AlgoCore Tech builds e-commerce experiences that connect merchandising, payments, fulfillment workflows, and SEO into a cohesive storefront your team can operate confidently.",
    whatWeProvide: [
      "Custom e-commerce storefront development",
      "Product catalog, collections, and search UX",
      "Cart, checkout, and payment gateway integration",
      "Order management and admin workflow patterns",
      "Performance, security, and SEO implementation",
    ],
    features: [
      "Product listing and detail pages optimized for conversion",
      "Inventory-aware catalog structures and variant handling",
      "Secure checkout with popular payment providers",
      "Promotional banners, coupons, and campaign landing pages",
      "Mobile shopping experiences with fast page loads",
      "Analytics events for funnel and product performance tracking",
    ],
    benefits: [
      "A storefront tailored to your product strategy and brand",
      "Reduced friction from browse to purchase on mobile and desktop",
      "Operational clarity for catalog updates and order handling",
      "Technical foundations that support marketing and SEO efforts",
      "Ongoing partner support for enhancements and integrations",
    ],
    process: [
      {
        title: "Catalog & Commerce Planning",
        description:
          "We define product data structure, categories, shipping logic, and payment requirements.",
      },
      {
        title: "Storefront UX Design",
        description:
          "Shopping flows, product templates, and checkout screens are designed for clarity and trust.",
      },
      {
        title: "Development & Integrations",
        description:
          "Storefront, admin tools, payment gateways, and optional ERP or fulfillment integrations are built.",
      },
      {
        title: "Commerce QA",
        description:
          "Test purchases, edge cases, tax/shipping rules, and mobile checkout paths are validated.",
      },
      {
        title: "Launch & Optimization",
        description:
          "Go-live support followed by performance tuning, SEO checks, and conversion improvements.",
      },
    ],
    technologies: ["Next.js", "React", "Node.js", "PostgreSQL", "Payment Integration", "Stripe"],
    useCases: [
      "Direct-to-consumer product brands",
      "B2B catalogs with inquiry or checkout flows",
      "Retailers migrating from offline-first sales",
      "Niche stores with complex product variants",
      "Brands needing custom merchandising beyond template limits",
    ],
    faqs: [
      {
        question: "Do you build custom e-commerce or use platforms like Shopify?",
        answer:
          "We primarily develop custom storefronts when flexibility, integrations, or UX requirements exceed standard platform constraints. Platform recommendations depend on your operational needs.",
      },
      {
        question: "Which payment gateways can you integrate?",
        answer:
          "We integrate providers such as Stripe, Razorpay, PayPal, and others supported in your target markets.",
      },
      {
        question: "Can you migrate products from an existing store?",
        answer:
          "Yes. Product, customer, and order migrations are planned with URL mapping and SEO preservation where applicable.",
      },
    ],
    metaTitle: "E-Commerce Development Services | AlgoCore Tech",
    metaDescription:
      "Custom e-commerce development — product catalogs, checkout, payments, order workflows, SEO, and performance for scalable online stores.",
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    shortTitle: "UI/UX",
    category: "Design",
    excerpt:
      "UI/UX design services that align user needs with business goals — from research and wireframes to polished interface systems.",
    overview:
      "Great digital products start with understanding how people think, scan, decide, and act. AlgoCore Tech provides UI/UX design that connects user research, information architecture, interaction design, and visual polish into cohesive experiences for websites, applications, and mobile products.",
    whatWeProvide: [
      "UX research and stakeholder workshops",
      "User flows, wireframes, and information architecture",
      "UI design systems and component libraries",
      "Interactive prototypes for validation",
      "Usability-focused handoff documentation",
    ],
    features: [
      "Persona and journey mapping for key user segments",
      "Low- and high-fidelity wireframes",
      "Design systems with reusable components and tokens",
      "Accessibility considerations in layout and interaction design",
      "Prototype testing to validate flows before development",
      "Developer-ready specs with states and edge cases",
    ],
    benefits: [
      "Reduced development rework through validated designs upfront",
      "Clearer navigation and lower cognitive load for users",
      "Consistent brand experience across pages and products",
      "Higher confidence in feature priorities before build investment",
      "Interfaces that support conversion, retention, and support efficiency",
    ],
    process: [
      {
        title: "Research & Discovery",
        description:
          "We gather business goals, user needs, constraints, and competitive context to frame design decisions.",
      },
      {
        title: "Architecture & Flows",
        description:
          "Site maps, user flows, and wireframes define structure before visual styling.",
      },
      {
        title: "Visual UI Design",
        description:
          "Interface design applies brand, typography, spacing, and component patterns across key screens.",
      },
      {
        title: "Prototype & Validate",
        description:
          "Clickable prototypes support stakeholder review and early usability feedback.",
      },
      {
        title: "Handoff & Design Support",
        description:
          "Specs, assets, and collaboration during development ensure faithful implementation.",
      },
    ],
    technologies: ["Figma", "FigJam", "HTML", "CSS", "React", "Design Systems"],
    useCases: [
      "New product UX from concept to launch",
      "Website or app redesigns with usability issues",
      "Dashboard and admin interface design",
      "Mobile app screen design and flow optimization",
      "Design system creation for growing product teams",
    ],
    faqs: [
      {
        question: "Do you conduct user testing?",
        answer:
          "We facilitate prototype reviews and usability validation. Formal large-scale user research can be scoped based on project needs.",
      },
      {
        question: "Can you redesign only part of an existing product?",
        answer:
          "Yes. Engagements can focus on specific flows such as onboarding, checkout, or dashboard experiences.",
      },
      {
        question: "Will you work with our in-house developers?",
        answer:
          "Absolutely. We provide organized handoff materials and remain available for implementation questions.",
      },
    ],
    metaTitle: "UI/UX Design Services | AlgoCore Tech",
    metaDescription:
      "UI/UX design services — user research, wireframes, prototypes, design systems, and developer handoff for websites and applications.",
  },
  {
    slug: "custom-software",
    title: "Custom Software Development",
    shortTitle: "Custom Software",
    category: "Development",
    excerpt:
      "Purpose-built software designed around your workflows — when off-the-shelf tools do not fit how your business actually operates.",
    overview:
      "Every organization has processes that generic software bends awkwardly around. AlgoCore Tech builds custom software aligned to your roles, data, approvals, and integrations — giving you control over features, ownership, and long-term evolution as a trusted technology partner.",
    whatWeProvide: [
      "Custom business software development",
      "Requirements analysis and solution architecture",
      "Web-based admin and user-facing modules",
      "Database design and API layers",
      "Deployment, documentation, and support",
    ],
    features: [
      "Workflow automation tailored to internal processes",
      "Role-based dashboards and reporting",
      "Document, record, and inventory management modules",
      "Integration with existing CRM, ERP, or accounting tools",
      "Audit trails and approval chains where required",
      "Phased delivery for manageable scope and budget",
    ],
    benefits: [
      "Software that mirrors real operations instead of forcing workarounds",
      "Competitive advantage through proprietary workflows and data models",
      "Reduced license sprawl from overlapping SaaS tools",
      "Ownership of feature roadmap and integration strategy",
      "Partner support for enhancements as business needs evolve",
    ],
    process: [
      {
        title: "Process Discovery",
        description:
          "We interview stakeholders and observe workflows to identify pain points and automation opportunities.",
      },
      {
        title: "Solution Blueprint",
        description:
          "Data models, module boundaries, and integration points are documented before development.",
      },
      {
        title: "Iterative Build",
        description:
          "Core modules ship in phases with user feedback guiding subsequent priorities.",
      },
      {
        title: "Data Migration & Integrations",
        description:
          "Legacy spreadsheets or systems are migrated with validation and rollback planning.",
      },
      {
        title: "Training & Support",
        description:
          "Documentation, onboarding, and maintenance plans ensure successful adoption.",
      },
    ],
    technologies: ["Node.js", "Python", "React", "Next.js", "PostgreSQL", "MongoDB", "REST APIs"],
    useCases: [
      "Internal operations and workflow management",
      "CRM/ERP extensions with custom logic",
      "Inventory, asset, and fleet tracking systems",
      "Compliance and audit-heavy record keeping",
      "Industry-specific platforms with unique rules",
    ],
    faqs: [
      {
        question: "How do you estimate custom software projects?",
        answer:
          "Estimates follow discovery workshops that define users, modules, integrations, and phased milestones with transparent assumptions.",
      },
      {
        question: "Can custom software integrate with tools we already use?",
        answer:
          "Yes. API integrations with CRMs, payment systems, accounting software, and internal databases are common.",
      },
      {
        question: "Who owns the source code?",
        answer:
          "Ownership terms are defined in your project agreement. We typically deliver code and documentation for client ownership upon completion.",
      },
    ],
    metaTitle: "Custom Software Development | AlgoCore Tech",
    metaDescription:
      "Custom software development for business workflows — tailored systems, integrations, dashboards, and long-term technology partnership.",
  },
  {
    slug: "seo",
    title: "SEO Services",
    shortTitle: "SEO",
    category: "Growth",
    excerpt:
      "Search engine optimization that improves technical health, relevance, and visibility — built on sustainable practices, not shortcuts.",
    overview:
      "Organic search remains one of the most durable channels for qualified traffic. AlgoCore Tech provides SEO services that combine technical fixes, on-page optimization, content guidance, and performance improvements — integrated with development so recommendations are actually implemented, not just reported.",
    whatWeProvide: [
      "Technical SEO audits and remediation",
      "On-page optimization and metadata strategy",
      "Site structure and internal linking improvements",
      "Local SEO foundations for service businesses",
      "Performance-related SEO enhancements",
    ],
    features: [
      "Crawlability, indexation, and canonical analysis",
      "Keyword and topic mapping aligned to service pages",
      "Title, heading, and meta description optimization",
      "Schema markup guidance where appropriate",
      "Core Web Vitals and mobile usability improvements",
      "Monthly or milestone-based progress reporting",
    ],
    benefits: [
      "Stronger foundations for long-term organic visibility",
      "Better alignment between site content and search intent",
      "Improved user experience through speed and clarity",
      "Actionable roadmap connected to development capacity",
      "Ethical practices that protect brand reputation",
    ],
    process: [
      {
        title: "SEO Audit",
        description:
          "We assess technical issues, content gaps, competitors, and baseline rankings/traffic where available.",
      },
      {
        title: "Strategy & Prioritization",
        description:
          "Recommendations are ranked by impact, effort, and business relevance.",
      },
      {
        title: "Implementation",
        description:
          "Our team executes technical and on-page fixes or coordinates with your developers.",
      },
      {
        title: "Content Support",
        description:
          "We guide page expansions, FAQs, and service content that matches search demand.",
      },
      {
        title: "Monitor & Refine",
        description:
          "Search console data, rankings, and conversions inform ongoing optimization cycles.",
      },
    ],
    technologies: ["Google Search Console", "Analytics", "Next.js", "HTML", "Structured Data"],
    useCases: [
      "New websites needing SEO-ready launch checklists",
      "Stagnant sites with declining or flat organic traffic",
      "Local service businesses targeting geographic queries",
      "E-commerce catalogs requiring category and product SEO",
      "Web apps with indexation or rendering challenges",
    ],
    faqs: [
      {
        question: "Do you guarantee top rankings?",
        answer:
          "No. We implement proven practices and transparent reporting, but rankings depend on competition, content, and ongoing effort.",
      },
      {
        question: "Can SEO be done on WordPress or custom sites?",
        answer:
          "Yes. We work across platforms, prioritizing fixes that match your stack and deployment process.",
      },
      {
        question: "How long before SEO results appear?",
        answer:
          "Technical improvements can show effects within weeks. Competitive keyword gains often take several months of consistent work.",
      },
    ],
    metaTitle: "SEO Services for Business Websites | AlgoCore Tech",
    metaDescription:
      "Professional SEO services — technical audits, on-page optimization, local SEO, performance improvements, and sustainable organic growth strategies.",
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    shortTitle: "Digital Marketing",
    category: "Growth",
    excerpt:
      "Digital marketing support that connects your website to campaigns, content, analytics, and funnels designed to attract and convert the right audience.",
    overview:
      "A capable website needs thoughtful marketing to reach the audiences it was built for. AlgoCore Tech supports digital marketing with strategy, landing pages, tracking setup, and content guidance — helping businesses present a consistent message from first ad click to inquiry submission.",
    whatWeProvide: [
      "Marketing funnel and channel planning",
      "Landing page design and development",
      "Analytics, conversion tracking, and UTM structure",
      "Content strategy for blogs, guides, and service pages",
      "Campaign support and iteration based on performance data",
    ],
    features: [
      "Audience and offer positioning workshops",
      "Conversion-focused landing page builds",
      "Event tracking for forms, calls, and key CTAs",
      "Email capture and lead magnet page patterns",
      "Content calendars aligned to SEO and campaign goals",
      "Reporting dashboards for marketing stakeholders",
    ],
    benefits: [
      "Clearer connection between marketing spend and on-site behavior",
      "Landing experiences that match campaign promises",
      "Better data for deciding what messages and channels work",
      "Cohesive brand presentation across touchpoints",
      "Technology partner that implements changes, not just slides",
    ],
    process: [
      {
        title: "Goal & Audience Definition",
        description:
          "We clarify offers, segments, and success metrics before creative or media work begins.",
      },
      {
        title: "Funnel Mapping",
        description:
          "Channels, content, and landing paths are mapped for awareness, consideration, and conversion.",
      },
      {
        title: "Asset Creation",
        description:
          "Pages, copy structures, and tracking are built and connected to analytics platforms.",
      },
      {
        title: "Launch & Monitor",
        description:
          "Campaigns go live with baseline reporting and anomaly checks.",
      },
      {
        title: "Optimize & Scale",
        description:
          "Insights drive messaging tests, page improvements, and budget reallocation recommendations.",
      },
    ],
    technologies: ["Google Analytics", "Tag Manager", "Next.js", "SEO", "Content Systems"],
    useCases: [
      "Service businesses launching lead-generation campaigns",
      "Product brands needing campaign landing pages",
      "Companies unifying SEO and paid media efforts",
      "Teams lacking tracking for form and call conversions",
      "Organizations refreshing outdated marketing sites",
    ],
    faqs: [
      {
        question: "Do you manage ad budgets on Google or Meta?",
        answer:
          "We can support campaign setup and landing experiences. Media buying scope depends on engagement level and can be discussed during planning.",
      },
      {
        question: "Can digital marketing work alongside SEO?",
        answer:
          "Yes. Integrated strategies share keyword insights, content assets, and landing page improvements across organic and paid channels.",
      },
      {
        question: "Do you create social media content?",
        answer:
          "We focus on web-centric marketing assets and strategy. Social content creation can be coordinated with your internal or external creative teams.",
      },
    ],
    metaTitle: "Digital Marketing Services | AlgoCore Tech",
    metaDescription:
      "Digital marketing services — funnel strategy, landing pages, analytics tracking, content guidance, and campaign support for business growth.",
  },
  {
    slug: "ai-automation",
    title: "AI & Automation",
    shortTitle: "AI Automation",
    category: "Technology",
    excerpt:
      "AI and workflow automation that reduces manual work — from intelligent document handling to integrated business process automation.",
    overview:
      "Automation and AI are most valuable when applied to well-understood, repetitive workflows. AlgoCore Tech helps businesses identify suitable processes, design reliable automations, and integrate AI-assisted steps with appropriate human oversight — connecting automation to your website, CRM, and internal tools as part of a broader technology strategy.",
    whatWeProvide: [
      "Workflow automation assessment and design",
      "AI-assisted document and data processing patterns",
      "Webhook, script, and scheduled job development",
      "Integration with CRMs, forms, and internal dashboards",
      "Monitoring, logging, and iteration support",
    ],
    features: [
      "Lead routing and notification automations",
      "Data sync between spreadsheets, CRMs, and databases",
      "AI summarization and classification with review gates",
      "Report generation and scheduled email delivery",
      "Chatbot or assistant interfaces connected to approved knowledge",
      "Error handling, retries, and audit logs",
    ],
    benefits: [
      "Less time spent on repetitive manual tasks",
      "More consistent execution of business rules",
      "Faster response times for customers and internal teams",
      "Scalable operations without linear headcount increases",
      "Practical AI adoption with clear scope and controls",
    ],
    process: [
      {
        title: "Workflow Mapping",
        description:
          "We document current steps, bottlenecks, systems involved, and automation suitability.",
      },
      {
        title: "Solution Design",
        description:
          "Automation architecture defines triggers, data transforms, AI usage, and failure handling.",
      },
      {
        title: "Build & Integrate",
        description:
          "Scripts, services, and connectors are implemented in staging for validation.",
      },
      {
        title: "Pilot & Review",
        description:
          "Automations run with monitoring and human checkpoints before full rollout.",
      },
      {
        title: "Scale & Maintain",
        description:
          "Successful automations expand to adjacent processes with ongoing support.",
      },
    ],
    technologies: ["Python", "Node.js", "AI", "Automation", "REST APIs", "Webhooks"],
    useCases: [
      "Support ticket triage and routing",
      "Sales lead enrichment and assignment",
      "Invoice and document data extraction",
      "Marketing ops and CRM hygiene automation",
      "Internal reporting and alert workflows",
    ],
    faqs: [
      {
        question: "Do we need AI for every automation?",
        answer:
          "No. Many automations are rule-based. AI is applied when language understanding or unstructured data processing adds clear value.",
      },
      {
        question: "How do you handle data privacy with AI tools?",
        answer:
          "We review data sensitivity, provider policies, and deployment options — including on-premise or private cloud when required.",
      },
      {
        question: "Can automations connect to our existing website forms?",
        answer:
          "Yes. Form submissions commonly trigger workflows that update CRMs, send notifications, or initiate AI processing.",
      },
    ],
    metaTitle: "AI & Automation Services | AlgoCore Tech",
    metaDescription:
      "AI and business workflow automation — process mapping, integrations, intelligent document handling, and reliable operational automations.",
  },
  {
    slug: "api-integrations",
    title: "API & Integrations",
    shortTitle: "API Integrations",
    category: "Technology",
    excerpt:
      "API integration services that connect websites and software with CRMs, payment gateways, ERPs, marketing tools, and custom internal systems.",
    overview:
      "Disconnected systems create duplicate work, stale data, and frustrated teams. AlgoCore Tech designs and implements API integrations that move data reliably between your digital products and the tools your business depends on — with documentation and error handling built for long-term maintenance.",
    whatWeProvide: [
      "Third-party API integration development",
      "Custom REST API design and implementation",
      "Webhook listeners and event-driven workflows",
      "Data mapping, transformation, and validation layers",
      "Integration testing, monitoring, and documentation",
    ],
    features: [
      "CRM and marketing platform synchronization",
      "Payment and billing gateway connections",
      "ERP and inventory system data exchange",
      "Authentication with OAuth, API keys, and secure vault patterns",
      "Retry logic, rate-limit handling, and dead-letter queues",
      "Admin visibility into sync status and error logs",
    ],
    benefits: [
      "Single source of truth across customer and operational data",
      "Reduced manual entry and human error",
      "Faster workflows triggered by real-time events",
      "Extensible architecture for future tool additions",
      "Documented integrations your team can understand and audit",
    ],
    process: [
      {
        title: "Systems Inventory",
        description:
          "We catalog platforms, endpoints, credentials, and desired data flows.",
      },
      {
        title: "Integration Architecture",
        description:
          "Sync direction, frequency, field mapping, and conflict rules are defined.",
      },
      {
        title: "Development & Staging Tests",
        description:
          "Connectors are built and validated with sandbox or staging environments.",
      },
      {
        title: "Production Rollout",
        description:
          "Gradual enablement with monitoring catches edge cases safely.",
      },
      {
        title: "Documentation & Support",
        description:
          "Runbooks and ownership details support ongoing operations.",
      },
    ],
    technologies: ["REST APIs", "Node.js", "Python", "Webhooks", "PostgreSQL", "MongoDB"],
    useCases: [
      "Website forms pushing leads to CRM",
      "E-commerce orders syncing to fulfillment systems",
      "Customer portals pulling account data from back-office tools",
      "Marketing automation triggered by product events",
      "Custom middleware between legacy and modern applications",
    ],
    faqs: [
      {
        question: "Can you integrate with legacy systems without modern APIs?",
        answer:
          "Sometimes via exports, database access, or middleware. Feasibility is confirmed during technical assessment.",
      },
      {
        question: "Do integrations run in real time?",
        answer:
          "Depends on requirements. We implement real-time webhooks, scheduled batch syncs, or hybrid models.",
      },
      {
        question: "What happens if a third-party API changes?",
        answer:
          "Monitoring and versioning practices help detect breaks early. Maintenance plans can include integration upkeep.",
      },
    ],
    metaTitle: "API Integration Services | AlgoCore Tech",
    metaDescription:
      "API and system integration services — CRM, payments, ERP, webhooks, custom REST APIs, and reliable data synchronization for business software.",
  },
  {
    slug: "data-analytics",
    title: "Data & Analytics",
    shortTitle: "Analytics",
    category: "Technology",
    excerpt:
      "Analytics dashboards and data workflows that turn scattered metrics into clear views for leadership and operational teams.",
    overview:
      "Data only drives decisions when it is accessible, trustworthy, and presented in context. AlgoCore Tech builds analytics solutions — from event tracking on your website to dashboards aggregating sales, operations, and marketing metrics — so stakeholders can monitor performance and spot opportunities without wrestling spreadsheets.",
    whatWeProvide: [
      "Analytics implementation and event tracking setup",
      "Custom dashboard and reporting interface development",
      "Data pipeline design from APIs and databases",
      "Metric definition workshops with stakeholders",
      "Ongoing refinement as business questions evolve",
    ],
    features: [
      "KPI dashboards with filters and date ranges",
      "Funnel and cohort views for marketing and product teams",
      "Exportable tables for meetings and audits",
      "Role-based access to sensitive business metrics",
      "Documentation of data sources and calculation logic",
      "Performance-conscious queries for larger datasets",
    ],
    benefits: [
      "Shared understanding of performance across teams",
      "Less time assembling manual reports each week",
      "Earlier detection of trends, anomalies, and bottlenecks",
      "Better alignment between marketing, sales, and operations data",
      "Foundation for advanced automation and forecasting later",
    ],
    process: [
      {
        title: "Metrics Discovery",
        description:
          "We identify decisions stakeholders need to make and metrics required to support them.",
      },
      {
        title: "Data Source Mapping",
        description:
          "Systems, APIs, and databases feeding reports are documented with ownership.",
      },
      {
        title: "Dashboard Design",
        description:
          "Wireframes prioritize clarity, hierarchy, and drill-down paths.",
      },
      {
        title: "Build & Validate",
        description:
          "Pipelines and UI are implemented with reconciliation against source systems.",
      },
      {
        title: "Train & Iterate",
        description:
          "Users receive walkthroughs; feedback drives additional views and refinements.",
      },
    ],
    technologies: ["Analytics", "React", "Next.js", "Python", "PostgreSQL", "MongoDB"],
    useCases: [
      "Executive summary dashboards for leadership",
      "Marketing performance and lead source reporting",
      "E-commerce sales and product analytics",
      "Operational throughput and SLA monitoring",
      "Client-facing reporting portals",
    ],
    faqs: [
      {
        question: "Can you work with our existing analytics tools?",
        answer:
          "Yes. We integrate with platforms like Google Analytics and build custom views when off-the-shelf reports are insufficient.",
      },
      {
        question: "Do you store sensitive data in dashboards?",
        answer:
          "Access controls and deployment choices follow your security requirements. Sensitive fields can be restricted or anonymized.",
      },
      {
        question: "How often is dashboard data updated?",
        answer:
          "Update frequency is configured per use case — from near real-time streams to daily batch summaries.",
      },
    ],
    metaTitle: "Data & Analytics Dashboard Services | AlgoCore Tech",
    metaDescription:
      "Data and analytics services — event tracking, KPI dashboards, reporting interfaces, and data pipelines for informed business decisions.",
  },
  {
    slug: "website-security",
    title: "Website Security",
    shortTitle: "Security",
    category: "Support",
    excerpt:
      "Website security services that protect your brand, users, and data through assessments, hardening, monitoring, and best-practice implementation.",
    overview:
      "Security vulnerabilities erode trust and can disrupt operations overnight. AlgoCore Tech helps businesses assess website and application security, implement hardening measures, and establish ongoing practices — from HTTPS and access control to dependency updates and backup strategy.",
    whatWeProvide: [
      "Security assessments for websites and web apps",
      "Vulnerability remediation and hardening",
      "SSL/TLS configuration and HTTPS enforcement",
      "Access control and authentication reviews",
      "Security monitoring and incident response guidance",
    ],
    features: [
      "Admin account and permission audits",
      "Dependency and framework update planning",
      "Form spam and abuse mitigation",
      "Security header and CSP implementation",
      "Backup verification and recovery testing",
      "Pre-launch security checklists for new deployments",
    ],
    benefits: [
      "Reduced risk of defacement, malware, and data exposure",
      "Stronger customer trust through visible security practices",
      "Clearer ownership of security tasks post-launch",
      "Compliance alignment for basic data protection expectations",
      "Partner support when issues or updates arise",
    ],
    process: [
      {
        title: "Security Review",
        description:
          "We examine hosting, codebase, access patterns, plugins, and integrations for common risks.",
      },
      {
        title: "Risk Prioritization",
        description:
          "Findings are ranked by severity and exploitability with recommended fixes.",
      },
      {
        title: "Remediation",
        description:
          "Patches, configuration changes, and code fixes are applied in controlled releases.",
      },
      {
        title: "Hardening & Monitoring",
        description:
          "Headers, backups, logging, and alerts are configured for ongoing visibility.",
      },
      {
        title: "Maintenance Planning",
        description:
          "Recurring update and review cycles are defined to keep security current.",
      },
    ],
    technologies: ["HTTPS", "Cloud", "Next.js", "Node.js", "Security Headers", "Backups"],
    useCases: [
      "Pre-launch security reviews for new sites",
      "Hardening legacy WordPress or custom applications",
      "Post-incident cleanup and prevention planning",
      "E-commerce checkout and customer data protection",
      "Internal admin panel access control improvements",
    ],
    faqs: [
      {
        question: "Can you fix a hacked website?",
        answer:
          "We assess malware, restore from clean backups when available, patch vulnerabilities, and recommend prevention steps.",
      },
      {
        question: "Do you perform penetration testing?",
        answer:
          "We conduct practical security assessments and hardening. Formal pen tests by certified third parties can be coordinated if required.",
      },
      {
        question: "How often should security updates be applied?",
        answer:
          "Critical patches should be applied promptly. Regular maintenance cycles handle routine dependency and platform updates.",
      },
    ],
    metaTitle: "Website Security Services | AlgoCore Tech",
    metaDescription:
      "Website security services — assessments, hardening, HTTPS, access control, monitoring, and ongoing protection for business websites and apps.",
  },
  {
    slug: "website-performance",
    title: "Website Performance Optimization",
    shortTitle: "Performance",
    category: "Support",
    excerpt:
      "Performance optimization that improves load times, Core Web Vitals, and user experience across devices and network conditions.",
    overview:
      "Slow websites lose visitors and weaken search visibility. AlgoCore Tech diagnoses performance bottlenecks — images, scripts, server response, caching, and third-party tags — then implements fixes that measurably improve speed without sacrificing functionality.",
    whatWeProvide: [
      "Performance audits using lab and field metrics",
      "Front-end optimization for assets and rendering",
      "Server and caching configuration guidance",
      "Core Web Vitals improvement plans",
      "Post-optimization monitoring and regression checks",
    ],
    features: [
      "Image compression, responsive sizing, and modern formats",
      "Script deferral, code splitting, and bundle analysis",
      "CDN and browser caching strategy",
      "Database and API response time tuning",
      "Lazy loading and critical CSS techniques",
      "Performance budgets for ongoing development",
    ],
    benefits: [
      "Better user experience especially on mobile networks",
      "Improved SEO signals tied to page experience",
      "Higher conversion rates on key landing and checkout pages",
      "Lower bounce rates from frustration with load times",
      "Documented benchmarks for future feature work",
    ],
    process: [
      {
        title: "Baseline Measurement",
        description:
          "We capture current metrics across key templates, devices, and regions.",
      },
      {
        title: "Bottleneck Analysis",
        description:
          "Waterfall charts, bundle reports, and server logs reveal root causes.",
      },
      {
        title: "Optimization Sprint",
        description:
          "High-impact fixes are implemented and validated against benchmarks.",
      },
      {
        title: "Infrastructure Tuning",
        description:
          "Hosting, CDN, and caching layers are adjusted where needed.",
      },
      {
        title: "Monitor & Prevent Regression",
        description:
          "Alerts and review checkpoints protect gains as content and features evolve.",
      },
    ],
    technologies: ["Next.js", "React", "Cloud", "CDN", "Analytics", "Core Web Vitals"],
    useCases: [
      "Marketing sites with heavy imagery or animations",
      "E-commerce stores with slow product pages",
      "Web apps with large JavaScript bundles",
      "Sites failing Core Web Vitals assessments",
      "Post-redesign performance validation",
    ],
    faqs: [
      {
        question: "Will optimization break existing functionality?",
        answer:
          "Changes are tested in staging with regression checks on forms, tracking, and critical user paths.",
      },
      {
        question: "How much faster can my site get?",
        answer:
          "Improvements depend on starting conditions. Audits quantify realistic gains before work begins.",
      },
      {
        question: "Is performance part of SEO services?",
        answer:
          "Yes. Performance overlaps with SEO, and dedicated optimization engagements go deeper into speed engineering.",
      },
    ],
    metaTitle: "Website Performance Optimization | AlgoCore Tech",
    metaDescription:
      "Website performance optimization — Core Web Vitals, speed audits, caching, asset optimization, and faster load times for business sites.",
  },
  {
    slug: "website-maintenance",
    title: "Website Maintenance & Support",
    shortTitle: "Maintenance",
    category: "Support",
    excerpt:
      "Reliable website maintenance and support — updates, monitoring, backups, content changes, and bug fixes from a long-term technology partner.",
    overview:
      "Websites require ongoing care after launch. AlgoCore Tech provides maintenance and support plans that keep your site secure, up to date, and aligned with business needs — handling technical updates, small enhancements, and incident response so your team can focus on operations.",
    whatWeProvide: [
      "Scheduled updates for frameworks, plugins, and dependencies",
      "Uptime and error monitoring with incident response",
      "Backup management and restore testing",
      "Content updates, landing pages, and form changes",
      "Bug fixes and minor feature enhancements",
    ],
    features: [
      "Monthly or weekly maintenance cycles based on plan tier",
      "Security patch application and verification",
      "Performance and broken link checks",
      "SSL renewal and DNS support",
      "Staging environment for safe change validation",
      "Ticket-based support with defined response targets",
    ],
    benefits: [
      "Reduced downtime and surprise breakage from neglected updates",
      "Predictable support channel instead of ad-hoc developer searches",
      "Continuity with a team that knows your codebase and hosting",
      "Faster turnaround for business-critical content changes",
      "Proactive recommendations before issues affect users",
    ],
    process: [
      {
        title: "Onboarding & Audit",
        description:
          "We document hosting, stack, integrations, access, and known issues.",
      },
      {
        title: "Maintenance Plan Setup",
        description:
          "Update cadence, backup policy, monitoring, and support channels are agreed.",
      },
      {
        title: "Routine Care Cycles",
        description:
          "Scheduled tasks run with reports summarizing changes and observations.",
      },
      {
        title: "Change Requests",
        description:
          "Content and minor feature requests are triaged, estimated, and delivered.",
      },
      {
        title: "Quarterly Reviews",
        description:
          "Performance, security, and roadmap items are discussed with stakeholders.",
      },
    ],
    technologies: ["Next.js", "React", "WordPress", "Cloud", "Backups", "Monitoring"],
    useCases: [
      "Business websites without in-house developers",
      "E-commerce stores needing reliable update support",
      "Marketing teams requiring fast content deployment help",
      "Applications needing dependency and security upkeep",
      "Organizations wanting a single technology partner post-launch",
    ],
    faqs: [
      {
        question: "Can you maintain sites built by other agencies?",
        answer:
          "Often yes, after a technical review confirms we can support the stack and access requirements.",
      },
      {
        question: "What is included versus billed separately?",
        answer:
          "Plans define included hours for updates and support. Larger features are scoped and approved separately.",
      },
      {
        question: "Do you provide emergency support?",
        answer:
          "Critical outage response can be included in premium plans or arranged as on-call support.",
      },
    ],
    metaTitle: "Website Maintenance & Support Plans | AlgoCore Tech",
    metaDescription:
      "Website maintenance and support — security updates, backups, monitoring, content changes, bug fixes, and ongoing care from AlgoCore Tech.",
  },
  {
    slug: "hosting-deployment",
    title: "Hosting & Deployment",
    shortTitle: "Hosting",
    category: "Support",
    excerpt:
      "Hosting setup, deployment pipelines, SSL configuration, and production readiness for reliable website and application launches.",
    overview:
      "Choosing the right hosting and deployment approach affects speed, security, and how confidently you can release updates. AlgoCore Tech configures cloud hosting, environments, CI/CD workflows, domains, and SSL so your digital products launch smoothly and remain operable as traffic and complexity grow.",
    whatWeProvide: [
      "Hosting selection and environment provisioning",
      "Production, staging, and development environment setup",
      "CI/CD pipeline configuration for deployments",
      "Domain, DNS, and SSL certificate management",
      "Launch checklists and rollback planning",
    ],
    features: [
      "Cloud deployment on leading providers",
      "Automated build and deploy workflows",
      "Environment variables and secrets management",
      "CDN configuration for static assets",
      "Database provisioning and connection security",
      "Post-deploy smoke tests and monitoring hooks",
    ],
    benefits: [
      "Controlled releases with less manual deployment risk",
      "Clear separation between staging tests and production changes",
      "Faster recovery through documented rollback procedures",
      "Infrastructure aligned to performance and budget needs",
      "Partner guidance as traffic and compliance requirements evolve",
    ],
    process: [
      {
        title: "Requirements Assessment",
        description:
          "Traffic expectations, compliance, integrations, and budget inform hosting choices.",
      },
      {
        title: "Environment Setup",
        description:
          "Servers or serverless resources, databases, and networking are configured securely.",
      },
      {
        title: "Pipeline Configuration",
        description:
          "Build, test, and deploy automation reduces human error during releases.",
      },
      {
        title: "DNS & SSL Cutover",
        description:
          "Domains point to production with valid HTTPS and verified redirects.",
      },
      {
        title: "Handoff & Documentation",
        description:
          "Runbooks explain access, deployment steps, and escalation contacts.",
      },
    ],
    technologies: ["Cloud", "CI/CD", "Docker", "Next.js", "Node.js", "PostgreSQL"],
    useCases: [
      "First-time production launches for new builds",
      "Migrating from shared hosting to scalable cloud infrastructure",
      "Setting up staging environments for client review cycles",
      "Automating deployments for agile product teams",
      "Configuring multi-region or CDN-backed global sites",
    ],
    faqs: [
      {
        question: "Do you provide hosting or use our account?",
        answer:
          "We can deploy to your cloud account for ownership transparency or recommend managed setups based on preference.",
      },
      {
        question: "Can you set up SSL certificates?",
        answer:
          "Yes. We configure SSL/TLS, renewal automation, and HTTPS redirects.",
      },
      {
        question: "What about email hosting?",
        answer:
          "Website hosting is our focus. Business email is typically configured with your domain registrar or email provider separately.",
      },
    ],
    metaTitle: "Hosting & Deployment Services | AlgoCore Tech",
    metaDescription:
      "Hosting and deployment services — cloud setup, CI/CD pipelines, SSL, DNS, staging environments, and production-ready launches.",
  },
  {
    slug: "website-migration",
    title: "Website Migration",
    shortTitle: "Migration",
    category: "Support",
    excerpt:
      "Website migration services that move content, design, and functionality to new platforms or hosts with minimal downtime and SEO disruption.",
    overview:
      "Platform or host changes are high-risk if handled casually — URLs break, rankings drop, and forms stop working. AlgoCore Tech plans and executes website migrations with structured content transfer, redirect mapping, testing, and post-launch monitoring to protect your traffic and business continuity.",
    whatWeProvide: [
      "Migration planning and risk assessment",
      "Content, asset, and database transfer",
      "URL mapping and 301 redirect implementation",
      "Design or platform reimplementation where required",
      "Post-migration QA, SEO checks, and monitoring",
    ],
    features: [
      "Inventory of pages, media, forms, and integrations",
      "Redirect maps preserving link equity",
      "Staging migration for stakeholder approval",
      "DNS cutover scheduling during low-traffic windows",
      "Analytics and Search Console verification post-launch",
      "Issue triage during stabilization period",
    ],
    benefits: [
      "Modern platform benefits without losing search visibility",
      "Reduced downtime through rehearsed cutover plans",
      "Cleaner information architecture opportunity during move",
      "Consolidated hosting and maintenance under one partner",
      "Documented new environment for future changes",
    ],
    process: [
      {
        title: "Migration Audit",
        description:
          "We catalog existing URLs, functionality, integrations, and SEO-sensitive elements.",
      },
      {
        title: "Target Architecture",
        description:
          "New platform, hosting, and URL structure are defined with redirect rules.",
      },
      {
        title: "Staging Migration",
        description:
          "Content and features are rebuilt or imported for review before go-live.",
      },
      {
        title: "Cutover & Redirects",
        description:
          "DNS changes, SSL verification, and redirects activate during a planned window.",
      },
      {
        title: "Stabilization & SEO Monitoring",
        description:
          "Crawl errors, analytics, and forms are monitored closely after launch.",
      },
    ],
    technologies: ["Next.js", "WordPress", "Cloud", "DNS", "SEO", "Redirects"],
    useCases: [
      "Moving from legacy CMS to modern frameworks",
      "Changing hosting providers for performance or cost",
      "Consolidating multiple microsites into one property",
      "Replatforming e-commerce catalogs",
      "HTTPS or domain structure changes with URL updates",
    ],
    faqs: [
      {
        question: "Will migration hurt our Google rankings?",
        answer:
          "Proper redirects and technical SEO checks minimize risk. We monitor coverage and fix issues quickly post-launch.",
      },
      {
        question: "Can you migrate email forms and integrations?",
        answer:
          "Yes. Forms, CRM connections, and third-party embeds are tested as part of migration QA.",
      },
      {
        question: "How long does a migration take?",
        answer:
          "Depends on site size and complexity. Small sites may migrate in weeks; larger properties require phased planning.",
      },
    ],
    metaTitle: "Website Migration Services | AlgoCore Tech",
    metaDescription:
      "Website migration services — platform moves, hosting transfers, redirect mapping, SEO preservation, and low-downtime cutover planning.",
  },
  {
    slug: "technology-consulting",
    title: "Technology Consulting",
    shortTitle: "Consulting",
    category: "Technology",
    excerpt:
      "Technology consulting to evaluate options, define architecture, plan integrations, and align digital investments with business outcomes.",
    overview:
      "Before committing to a major build or vendor decision, stakeholders need shared clarity on approach, cost, and risk. AlgoCore Tech provides technology consulting — helping leadership teams evaluate platforms, define roadmaps, assess existing systems, and plan integrations with practical, implementation-aware guidance.",
    whatWeProvide: [
      "Discovery workshops with business and technical stakeholders",
      "Architecture and stack recommendation reports",
      "Build-vs-buy and vendor evaluation support",
      "Integration and data flow planning",
      "Phased roadmap and budget estimation guidance",
    ],
    features: [
      "Current-state system and website audits",
      "Requirements documentation and user story mapping",
      "Security, scalability, and maintainability reviews",
      "ROI framing for proposed digital initiatives",
      "Workshop facilitation for cross-functional alignment",
      "Optional transition from consulting into delivery engagement",
    ],
    benefits: [
      "Fewer costly reversals from rushed technology choices",
      "Shared understanding across business and technical teams",
      "Realistic timelines and scope before contracts are signed",
      "Independent perspective grounded in delivery experience",
      "Clear path from strategy to implementation with one partner",
    ],
    process: [
      {
        title: "Stakeholder Interviews",
        description:
          "We gather goals, constraints, and success criteria from decision-makers and users.",
      },
      {
        title: "Technical Assessment",
        description:
          "Existing assets, integrations, and gaps are documented objectively.",
      },
      {
        title: "Options Analysis",
        description:
          "Approaches are compared on fit, cost, timeline, and operational impact.",
      },
      {
        title: "Roadmap Delivery",
        description:
          "Recommendations, phases, and next steps are presented with actionable clarity.",
      },
      {
        title: "Implementation Handoff",
        description:
          "Optional engagement transition moves from plan to design and development.",
      },
    ],
    technologies: ["Solution Architecture", "Cloud", "APIs", "Next.js", "Automation", "Analytics"],
    useCases: [
      "Leadership planning a major digital initiative",
      "Teams debating custom software versus SaaS products",
      "Organizations with fragmented tools needing integration strategy",
      "Pre-investment due diligence on technical proposals",
      "Post-acquisition digital platform assessments",
    ],
    faqs: [
      {
        question: "Is consulting separate from development?",
        answer:
          "Yes. Consulting engagements can stand alone or feed directly into a scoped build if you choose to proceed with us.",
      },
      {
        question: "Do you consult on non-web systems?",
        answer:
          "Our strength is web, mobile, and integrated business software. Related operational systems are in scope when connected to digital products.",
      },
      {
        question: "What deliverables should we expect?",
        answer:
          "Typical outputs include assessment summaries, architecture diagrams, phased roadmaps, and estimation assumptions — tailored to your needs.",
      },
    ],
    metaTitle: "Technology Consulting Services | AlgoCore Tech",
    metaDescription:
      "Technology consulting for digital projects — architecture planning, stack evaluation, integration strategy, and phased roadmaps before you build.",
  },
];

export function getServiceBySlug(slug: string): ServiceDetail | undefined {
  return serviceDetails.find((service) => service.slug === slug);
}

export function getServicesByCategory(category: string): ServiceDetail[] {
  return serviceDetails.filter((service) => service.category === category);
}

export function getAllServiceSlugs(): string[] {
  return serviceDetails.map((service) => service.slug);
}
