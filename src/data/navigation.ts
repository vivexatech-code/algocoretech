import type { NavGroup, NavLink } from "@/types";

export const primaryNav: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Technologies", href: "/technologies" },
  { label: "Contact", href: "/contact" },
];

export const servicesNav: NavGroup[] = [
  {
    title: "Design",
    items: [
      { label: "UI/UX Design", href: "/services/ui-ux-design" },
      { label: "Website Design", href: "/services/web-design" },
      { label: "Responsive Design", href: "/services/web-design" },
      { label: "Landing Page Design", href: "/services/web-design" },
    ],
  },
  {
    title: "Development",
    items: [
      { label: "Web Development", href: "/services/web-development" },
      { label: "Web Applications", href: "/services/web-applications" },
      { label: "E-Commerce", href: "/services/ecommerce" },
      { label: "Custom Software", href: "/services/custom-software" },
      { label: "CMS", href: "/services/web-development" },
    ],
  },
  {
    title: "Mobile",
    items: [{ label: "Mobile App Development", href: "/services/mobile-app-development" }],
  },
  {
    title: "Growth",
    items: [
      { label: "SEO", href: "/services/seo" },
      { label: "Digital Marketing", href: "/services/digital-marketing" },
      { label: "Content", href: "/services/digital-marketing" },
    ],
  },
  {
    title: "Technology",
    items: [
      { label: "AI & Automation", href: "/services/ai-automation" },
      { label: "API & Integrations", href: "/services/api-integrations" },
      { label: "Data & Analytics", href: "/services/data-analytics" },
    ],
  },
  {
    title: "Support",
    items: [
      { label: "Security", href: "/services/website-security" },
      { label: "Performance", href: "/services/website-performance" },
      { label: "Maintenance", href: "/services/website-maintenance" },
      { label: "Hosting & Deployment", href: "/services/hosting-deployment" },
      { label: "Migration", href: "/services/website-migration" },
    ],
  },
];

export const solutionsNav: NavGroup[] = [
  {
    title: "By Outcome",
    items: [
      { label: "Business Websites", href: "/solutions#business-websites" },
      { label: "E-Commerce Stores", href: "/solutions#ecommerce" },
      { label: "Web Applications", href: "/solutions#web-apps" },
      { label: "Mobile Applications", href: "/solutions#mobile-apps" },
      { label: "Admin Dashboards", href: "/solutions#dashboards" },
      { label: "Custom Software", href: "/solutions#custom-software" },
    ],
  },
  {
    title: "By Need",
    items: [
      { label: "Launch a Product", href: "/quote" },
      { label: "Redesign Existing Systems", href: "/services/web-design" },
      { label: "Grow Traffic & Leads", href: "/services/seo" },
      { label: "Automate Operations", href: "/services/ai-automation" },
      { label: "Secure & Maintain", href: "/services/website-maintenance" },
      { label: "Technology Consulting", href: "/services/technology-consulting" },
    ],
  },
];

export const resourcesNav: NavGroup[] = [
  {
    title: "Learn",
    items: [
      { label: "All Resources", href: "/resources" },
      { label: "Web Development", href: "/resources?category=Web%20Development" },
      { label: "SEO", href: "/resources?category=SEO" },
      { label: "Digital Marketing", href: "/resources?category=Digital%20Marketing" },
      { label: "AI & Automation", href: "/resources?category=AI" },
    ],
  },
  {
    title: "Tools",
    items: [
      { label: "Future Tools Hub", href: "/tools" },
      { label: "Project Cost Estimator", href: "/tools#estimator" },
      { label: "Website Audit Tool", href: "/tools#audit" },
    ],
  },
];

export const footerServices: NavLink[] = [
  { label: "Web Design", href: "/services/web-design" },
  { label: "Web Development", href: "/services/web-development" },
  { label: "Web Applications", href: "/services/web-applications" },
  { label: "Mobile Apps", href: "/services/mobile-app-development" },
  { label: "E-Commerce", href: "/services/ecommerce" },
  { label: "SEO", href: "/services/seo" },
];

export const footerSolutions: NavLink[] = [
  { label: "Business Websites", href: "/solutions#business-websites" },
  { label: "Custom Software", href: "/solutions#custom-software" },
  { label: "Dashboards", href: "/solutions#dashboards" },
  { label: "Automation Systems", href: "/solutions#automation" },
  { label: "Customer Portals", href: "/solutions#portals" },
];

export const footerResources: NavLink[] = [
  { label: "Resources", href: "/resources" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Technologies", href: "/technologies" },
  { label: "Tools", href: "/tools" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms & Conditions", href: "/terms" },
];
