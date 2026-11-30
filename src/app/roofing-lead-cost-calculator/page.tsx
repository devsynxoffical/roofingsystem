import type { Metadata } from "next";
import { ContentPage } from "@/components/content/ContentPage";
import { LeadCostCalculator } from "@/components/tools/LeadCostCalculator";
import { leadCostCalculator as doc } from "@/lib/guides";
import { pageMeta, JsonLd } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMeta({ title: doc.title, description: doc.description, path: doc.path });

// Tool schema: a free, browser-based calculator.
const tool = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Roofing Lead Cost Calculator",
  url: `${site.url}${doc.path}`,
  description: doc.description,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Any (web browser)",
  isAccessibleForFree: true,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  publisher: { "@id": `${site.url}/#organization` },
  dateModified: doc.updated,
};

export default function Page() {
  return (
    <>
      <JsonLd data={tool} />
      <ContentPage doc={doc}>
        <LeadCostCalculator />
      </ContentPage>
    </>
  );
}
