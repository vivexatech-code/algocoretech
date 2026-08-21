export const company = {
  name: "AlgoCore Tech",
  legalName: "AlgoCore Tech",
  tagline: "A Digital Development & Technology Partner",
  description:
    "We help businesses move from idea to launch and beyond — designing, building, integrating, and growing digital products with ongoing technology support.",
  positioning:
    "We understand your digital requirement, design the solution, develop it, help you reach your customers, and continue supporting it after launch.",
  email: "hello@algocore.tech",
  phone: "+91 00000 00000",
  phoneHref: "tel:+910000000000",
  whatsapp: "+91 00000 00000",
  whatsappHref: "https://wa.me/910000000000",
  address: "City, State — update in src/data/company.ts",
  locationNote: "Location details are configurable placeholders until finalized.",
  foundedPlaceholder: "Update founding year in company.ts",
  social: {
    linkedin: "https://linkedin.com/company/algocore-tech",
    twitter: "https://x.com/algocoretech",
    github: "https://github.com/algocoretech",
    instagram: "https://instagram.com/algocoretech",
  },
  cta: {
    primary: "Start Your Project",
    secondary: "Explore Services",
    inquiry: "Tell Us About Your Project",
  },
  hours: "Mon–Sat, 10:00–19:00 IST",
} as const;

export type CompanyConfig = typeof company;
