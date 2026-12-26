export const dynamic = "force-static";
import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { landings } from "@/lib/landings";
import { roofingLeadsHub, cityPages } from "@/lib/cities";
import { articles, services, costReport } from "@/lib/content";
import { guides } from "@/lib/guides";
import { intlPages } from "@/lib/international";
import { NOINDEX_CASES, caseStudies } from "@/lib/caseStudies";

// The blog index changes when a post is added or updated, so it takes the newest post date.
function latest(dates: (string | undefined)[]): string | undefined {
  return dates.filter((d): d is string => Boolean(d)).sort().pop();
}

// Hub and legal pages have no "updated" field in their content, so their dates are set here.
// Change a date when that page's visible content changes; never leave it to the build time.
// Every public page on the site. Add new pages here so search engines find them.
const pages: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"]; updated?: string }[] = [
  { path: "/", priority: 1, changeFrequency: "weekly", updated: "2026-12-23" },
  { path: "/privatemastermind", priority: 0.9, changeFrequency: "monthly", updated: "2026-11-27" },
  { path: "/book", priority: 0.9, changeFrequency: "monthly", updated: "2026-11-27" },
  ...services.map((d) => ({ path: d.path, priority: 0.9, changeFrequency: "monthly" as const, updated: d.updated })),
  { path: "/services", priority: 0.9, changeFrequency: "monthly", updated: "2026-12-21" },
  ...landings.map((d) => ({ path: d.path, priority: 0.9, changeFrequency: "monthly" as const, updated: d.updated })),
  { path: roofingLeadsHub.path, priority: 0.8, changeFrequency: "monthly", updated: roofingLeadsHub.updated },
  ...cityPages.map((d) => ({ path: d.path, priority: 0.7, changeFrequency: "monthly" as const, updated: d.updated })),
  ...intlPages.map((d) => ({ path: d.path, priority: d.areaCity ? 0.6 : 0.7, changeFrequency: "monthly" as const, updated: d.updated })),
  { path: "/case-studies", priority: 0.9, changeFrequency: "weekly", updated: "2026-12-09" },
  ...caseStudies.filter((c) => !NOINDEX_CASES.has(c.slug)).map((c) => ({ path: `/case-studies/${c.slug}`, priority: 0.7, changeFrequency: "monthly" as const, updated: c.date })),
  { path: costReport.path, priority: 0.8, changeFrequency: "monthly", updated: costReport.updated },
  ...guides.map((d) => ({ path: d.path, priority: 0.8, changeFrequency: "monthly" as const, updated: d.updated })),
  { path: "/blog", priority: 0.7, changeFrequency: "weekly", updated: latest(articles.map((d) => d.updated)) },
  ...articles.map((d) => ({ path: d.path, priority: 0.7, changeFrequency: "monthly" as const, updated: d.updated })),
  { path: "/income-disclosure", priority: 0.3, changeFrequency: "yearly", updated: "2026-11-27" },
  { path: "/privacy", priority: 0.3, changeFrequency: "yearly", updated: "2026-11-27" },
  { path: "/terms", priority: 0.3, changeFrequency: "yearly", updated: "2026-11-27" },
  { path: "/dmca", priority: 0.3, changeFrequency: "yearly", updated: "2026-11-27" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return pages.map(({ path, priority, changeFrequency, updated }) => ({
    url: `${site.url}${path}`,
    lastModified: updated ? new Date(updated) : lastModified,
    changeFrequency,
    priority,
  }));
}
