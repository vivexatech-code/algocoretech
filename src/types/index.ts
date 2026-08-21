export type NavLink = {
  label: string;
  href: string;
  description?: string;
};

export type NavGroup = {
  title: string;
  items: NavLink[];
};

export type ServiceCategory = {
  id: string;
  number: string;
  title: string;
  slug: string;
  description: string;
  icon: string;
  services: string[];
  href: string;
};

export type ServiceDetail = {
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  excerpt: string;
  overview: string;
  whatWeProvide: string[];
  features: string[];
  benefits: string[];
  process: { title: string; description: string }[];
  technologies: string[];
  useCases: string[];
  faqs: { question: string; answer: string }[];
  metaTitle: string;
  metaDescription: string;
};

export type PortfolioCategory =
  | "All"
  | "Websites"
  | "Web Applications"
  | "E-Commerce"
  | "Mobile Apps"
  | "Dashboards"
  | "Management Systems"
  | "Custom Software";

export type PortfolioProject = {
  slug: string;
  name: string;
  category: Exclude<PortfolioCategory, "All">;
  description: string;
  summary: string;
  technologies: string[];
  imagePublicId: string;
  imageAlt: string;
  industry: string;
  featured?: boolean;
  caseStudySlug?: string;
};

export type CaseStudy = {
  slug: string;
  title: string;
  projectName: string;
  industry: string;
  clientPlaceholder: string;
  overview: string;
  challenge: string;
  solution: string;
  features: string[];
  technologies: string[];
  outcomes: string[];
  testimonialPlaceholder?: {
    quote: string;
    author: string;
    role: string;
  };
  imagePublicId: string;
  galleryPublicIds: string[];
  relatedServiceSlugs: string[];
  metaTitle: string;
  metaDescription: string;
};

export type Testimonial = {
  id: string;
  name: string;
  company: string;
  role: string;
  review: string;
  service: string;
  imagePublicId?: string;
  isPlaceholder?: boolean;
};

export type FaqItem = {
  id: string;
  category: "General" | "Development" | "SEO" | "Maintenance" | "Custom Projects";
  question: string;
  answer: string;
};

export type TechnologyGroup = {
  name: string;
  items: string[];
};

export type Industry = {
  slug: string;
  title: string;
  description: string;
  icon: string;
};

export type ProcessStep = {
  number: string;
  title: string;
  description: string;
};

export type BuildItem = {
  title: string;
  description: string;
  icon: string;
};

export type ResourceCategory =
  | "Web Development"
  | "SEO"
  | "Digital Marketing"
  | "Business Technology"
  | "AI"
  | "Automation"
  | "Cybersecurity";

export type Resource = {
  slug: string;
  title: string;
  excerpt: string;
  category: ResourceCategory;
  type: "Article" | "Guide" | "Tutorial" | "Tool";
  publishedAt: string;
  readingTime: string;
  imagePublicId: string;
  content: string[];
  metaTitle: string;
  metaDescription: string;
};

export type TrustMetric = {
  label: string;
  value: string;
  note?: string;
};

export type FormStatus = "idle" | "submitting" | "success" | "error";
