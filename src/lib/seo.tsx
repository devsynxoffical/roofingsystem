import type { Metadata } from "next";
import { site } from "./site";
import { faqs } from "./faqs";

/*
  Structured data (schema.org JSON-LD) for search engines and AI answer engines.
  Only facts already stated on the site are used here — no ratings or reviews.
  sameAs lists the company's own social profiles from site.socials.
*/

const ORG_ID = `${site.url}/#organization`;
const SITE_ID = `${site.url}/#website`;

const realSocials = site.socials
  .filter((s) => s.sameAs && new URL(s.href).pathname.replace(/\/$/, "") !== "")
  .map((s) => s.href);

// Third-party company profiles, added only after each one is verified live with a link to the site.
const directoryProfiles = ["https://agencyvista.com/agency/roofing-systems-co/marketing-agency"];

// Parent company (owner supplied): Vaishali Media Productions LLC, with its Google Business Profile.
const PARENT_ID = `${site.url}/#parent-organization`;
const parentOrganization = {
  "@type": "Organization",
  "@id": PARENT_ID,
  name: "Vaishali Media Productions LLC",
  alternateName: "VMPL",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Rajouri Garden, New Delhi",
    addressRegion: "Delhi",
    addressCountry: "IN",
  },
  hasMap: "https://share.google/mzNtE3dN27B7hNJGo",
  sameAs: ["https://share.google/mzNtE3dN27B7hNJGo"],
};

// Founder (owner supplied): the named author of the site's guides and articles.
export const FOUNDER_ID = `${site.url}/#founder`;
const founderPerson = {
  "@type": "Person",
  "@id": FOUNDER_ID,
  name: site.founder.name,
  jobTitle: site.founder.jobTitle,
  url: `${site.url}/about#founder`,
  worksFor: { "@id": ORG_ID },
  sameAs: [site.founder.linkedin],
};

/** Author reference for Article and BlogPosting schema. */
export const authorRef = {
  "@type": "Person",
  "@id": FOUNDER_ID,
  name: site.founder.name,
  url: `${site.url}/about#founder`,
};

export const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": ORG_ID,
      name: site.name,
      legalName: site.legalName,
      url: site.url,
      logo: `${site.url}/logo.png`,
      image: `${site.url}/opengraph-image`,
      description: site.description,
      foundingDate: String(site.founded),
      numberOfEmployees: { "@type": "QuantitativeValue", minValue: 15, maxValue: 50 },
      email: site.email,
      telephone: site.usPhone,
      address: {
        "@type": "PostalAddress",
        addressLocality: site.location.addressLocality,
        addressRegion: site.location.addressRegion,
        addressCountry: site.location.addressCountry,
      },
      areaServed: { "@type": "Country", name: "United States" },
      audience: {
        "@type": "BusinessAudience",
        audienceType: "Roofing contractors doing $1M+ in annual revenue",
      },
      knowsAbout: [
        "Roofing marketing",
        "Roofing lead generation",
        "Client acquisition systems for roofing companies",
        "Meta (Facebook and Instagram) ads for roofers",
        "Roofing landing pages and sales funnels",
        "CRM setup and AI follow-up for contractors",
        "Lead qualification",
      ],
      makesOffer: {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Done-for-you roofing client acquisition system",
          serviceType: "Marketing and client acquisition for roofing companies",
          description:
            "Offer positioning, Meta ads, ad creatives, landing pages, sales funnel, CRM setup, AI follow-up, email and SMS sequences, and lead qualification, installed and managed for roofing contractors.",
          provider: { "@id": ORG_ID },
          areaServed: { "@type": "Country", name: "United States" },
        },
      },
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "sales",
          email: site.email,
          telephone: site.usPhone,
          areaServed: "US",
          url: `${site.url}${site.bookCallUrl}`,
          availableLanguage: ["English"],
        },
        {
          "@type": "ContactPoint",
          contactType: "customer support",
          email: site.email,
          telephone: site.phone,
          availableLanguage: ["English"],
        },
      ],
      parentOrganization: { "@id": PARENT_ID },
      founder: { "@id": FOUNDER_ID },
      sameAs: [...realSocials, ...directoryProfiles],
    },
    parentOrganization,
    founderPerson,
    {
      "@type": "WebSite",
      "@id": SITE_ID,
      url: site.url,
      name: site.name,
      description: site.description,
      publisher: { "@id": ORG_ID },
      inLanguage: "en-US",
    },
  ],
};

export const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "" }, ...items].map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${site.url}${it.path}`,
    })),
  };
}

/** Renders JSON-LD. `<` is escaped so content can never close the script tag. */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

/** Per-page metadata: canonical URL plus matching Open Graph / Twitter tags. */
export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    // Markdown copy of the page for AI agents (written by scripts/agent-files.mjs after the build)
    alternates: { canonical: path || "/", types: { "text/markdown": !path || path === "/" ? "/index.md" : `${path}.md` } },
    openGraph: {
      title,
      description,
      url: path || "/",
      siteName: site.name,
      type: "website",
      locale: "en_US",
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${site.name}: Double your roofing revenue in 90 days` }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] },
  };
}
