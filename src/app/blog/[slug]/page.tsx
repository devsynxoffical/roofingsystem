import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContentPage } from "@/components/content/ContentPage";
import { articles, getArticle } from "@/lib/content";
import { pageMeta, JsonLd } from "@/lib/seo";
import { site } from "@/lib/site";

export const dynamicParams = false;

// Dataset schema for articles built on original data, so search engines and AI tools can cite them.
const datasets: Record<string, Record<string, unknown>> = {
  "roofing-storm-season-by-city": {
    name: "Hail and Storm Season by City: NOAA Data for 16 Roofing Markets",
    description:
      "Hail reports, hail 1 inch or larger, largest hail, top hail months, thunderstorm wind reports and tornadoes from 2021 to 2025 for the main county of 16 US roofing markets, counted from the NOAA Storm Events Database.",
    temporalCoverage: "2021-01-01/2025-12-31",
    spatialCoverage: { "@type": "Country", name: "United States" },
    variableMeasured: ["Hail reports", "Hail reports 1 inch or larger", "Largest hail (inches)", "Thunderstorm wind reports", "Tornadoes"],
    keywords: ["hail season by city", "storm season", "roofing", "NOAA storm data", "hail reports"],
    isBasedOn: "https://www.ncei.noaa.gov/stormevents/",
  },
};

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const doc = getArticle((await params).slug);
  if (!doc) return {};
  const meta = pageMeta({ title: doc.title, description: doc.description, path: doc.path });
  return {
    ...meta,
    openGraph: { ...meta.openGraph, type: "article", publishedTime: doc.published, modifiedTime: doc.updated },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const doc = getArticle((await params).slug);
  if (!doc) notFound();
  const dataset = datasets[doc.slug];
  return (
    <>
      {dataset && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Dataset",
            ...dataset,
            url: `${site.url}${doc.path}`,
            creator: { "@type": "Organization", "@id": `${site.url}/#organization`, name: site.name },
            isAccessibleForFree: true,
            datePublished: doc.published,
            dateModified: doc.updated,
          }}
        />
      )}
      <ContentPage doc={doc} />
    </>
  );
}
