import type { TechnologyGroup } from "@/types";

/**
 * Only list technologies the company actively supports.
 * Edit this file to keep the website stack accurate.
 */
export const technologyGroups: TechnologyGroup[] = [
  {
    name: "Frontend",
    items: ["HTML", "CSS", "JavaScript", "React", "Next.js", "Vue", "Angular"],
  },
  {
    name: "Backend",
    items: ["Node.js", "Python", "Django", "Flask", "Java", "Spring", "PHP", "Laravel"],
  },
  {
    name: "Database",
    items: ["MySQL", "PostgreSQL", "MongoDB", "SQL Server"],
  },
  {
    name: "Mobile",
    items: ["Flutter", "React Native", "Android", "iOS"],
  },
  {
    name: "Other",
    items: ["APIs", "Cloud", "AI", "Automation", "Analytics", "Payment Integration"],
  },
];

export const featuredTechnologies = [
  "Next.js",
  "React",
  "Node.js",
  "Python",
  "Flutter",
  "Firebase",
  "Cloud",
  "PostgreSQL",
  "MongoDB",
  "AI",
  "Automation",
  "Analytics",
];
