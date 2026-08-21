import type { MetadataRoute } from "next";
import { caseStudies } from "@/data/caseStudies";
import { portfolioProjects } from "@/data/portfolio";
import { resources } from "@/data/resources";
import { getAllServiceSlugs } from "@/data/services";
import { absoluteUrl } from "@/lib/utils";

const staticPaths = [
  "/",
  "/about",
  "/services",
  "/solutions",
  "/portfolio",
  "/case-studies",
  "/technologies",
  "/resources",
  "/contact",
  "/quote",
  "/tools",
  "/privacy",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticEntries: MetadataRoute.Sitemap = staticPaths.map((path) => ({
    url: absoluteUrl(path),
    lastModified,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.8,
  }));

  const serviceEntries: MetadataRoute.Sitemap = getAllServiceSlugs().map((slug) => ({
    url: absoluteUrl(`/services/${slug}`),
    lastModified,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const portfolioEntries: MetadataRoute.Sitemap = portfolioProjects.map((project) => ({
    url: absoluteUrl(`/portfolio/${project.slug}`),
    lastModified,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const caseStudyEntries: MetadataRoute.Sitemap = caseStudies.map((study) => ({
    url: absoluteUrl(`/case-studies/${study.slug}`),
    lastModified,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const resourceEntries: MetadataRoute.Sitemap = resources.map((resource) => ({
    url: absoluteUrl(`/resources/${resource.slug}`),
    lastModified: new Date(resource.publishedAt),
    changeFrequency: "yearly",
    priority: 0.5,
  }));

  return [
    ...staticEntries,
    ...serviceEntries,
    ...portfolioEntries,
    ...caseStudyEntries,
    ...resourceEntries,
  ];
}
