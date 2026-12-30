import { updated } from "./privacy/policy";
import type { MetadataRoute } from "next";
import { insightArticles } from "@/lib/content";
import { caseStudies, company, services } from "@/lib/site";

const routes = ["", "/services", "/industries", "/case-studies", "/about", "/insights", "/career", "/contact", "/privacy", "/terms", ...services.map((service) => `/services/${service.slug}`), ...caseStudies.map((study) => `/case-studies/${study.slug}`), ...insightArticles.map((article) => `/insights/${article.slug}`)];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${company.url}${route}`,
    lastModified: new Date(route === "/privacy" ? updated : "2026-11-01"),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8
  }));
}
