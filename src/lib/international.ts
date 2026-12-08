/*
  International market pages (from 8 Dec 2026, owner brief: expand globally, US stays primary).
  /international (hub), country hubs /uk /au /ca /ae and city pages under each, plus German pages
  in internationalDe.ts. Rules for every page:
  - Our published case studies are all from the US. Each page says so and labels US figures as US.
  - Local facts are general, well-established facts about roofing in that market (roof types,
    climate, licensing bodies, marketing consent law). No invented local prices, counts or clients.
  - One main keyword per page; keywords chosen from Search Console and buyer phrasing, still to
    validate with search volume data.
*/
import type { LandingDoc } from "./landings";

const UPDATED = "2026-12-08";

/** US results, labelled as US, shown on every international page. */
export const US_STATS: LandingDoc["stats"] = [
  { value: "$127.5K", label: "Closed in about 60 days (US campaign, Dallas)", slug: "dallas-roofer-127500-closed-34-installs" },
  { value: "$111.2K", label: "Won in 31 days (US campaign, Florida)", slug: "florida-roofer-111k-31-days" },
  { value: "850", label: "Leads in 8 days (US campaign, Texas)", slug: "texas-850-roofing-leads-8-days-7-60" },
  { value: "$13.40", label: "Median cost per lead, 18 US campaigns", href: "/roofing-lead-cost-report-2026", source: "Cost report" },
];
const US_PROOF = ["dallas-roofer-127500-closed-34-installs", "florida-roofer-111k-31-days", "texas-850-roofing-leads-8-days-7-60", "1480-roofing-leads-4-77-cpl"];
const PROOF_NOTE = "All published case studies are US campaigns. We will add local results here as they are published.";

const process = (consentLaw: string, currency: string): LandingDoc["process"] => [
  { title: "Map your service area", text: "We start from the towns, postcodes or radius your crews actually cover, not the whole country." },
  { title: "Build a local offer", text: "An offer that fits how homeowners in your market buy a roof, with your reviews and finished jobs." },
  { title: "Launch in your own ad account", text: `Facebook and Instagram campaigns under your company name, with the budget set and paid in ${currency}.` },
  { title: "Consent and verification", text: `Lead forms collect clear marketing consent under ${consentLaw}, and phone numbers are checked before your team calls.` },
  { title: "Instant follow-up", text: "Every lead lands in your CRM and gets a text and email within minutes, then routes to your estimator." },
  { title: "Weekly reporting", text: "Cost per lead, booked inspections and signed jobs, reviewed every week, so budget moves to what works." },
];

const compare = (marketplaces: string): LandingDoc["compare"] => ({
  title: "Lead marketplaces vs a system you own",
  intro: `Many roofers rely on directories and lead sites such as ${marketplaces}. They can help, but they are built differently.`,
  bad: { title: "Lead marketplaces", points: ["The same job is often offered to several trades", "Homeowners compare on price first", "The platform keeps the audience and data", "Leads stop when the subscription stops"] },
  good: { title: "Your own acquisition system", points: ["Ads run under your company name", "Every lead goes to your company only", "The ad account, pages and data stay yours", "Follow-up is automatic and measured to signed jobs"] },
});

const IN_HUB = { name: "International", path: "/international" };

/* ------------------------------------------------------------------ */
/* International hub                                                    */
/* ------------------------------------------------------------------ */
export const internationalHub: LandingDoc = {
  slug: "international",
  path: "/international",
  title: "International Roofing Marketing: UK, Australia, Canada",
  description:
    "Roofing marketing outside the US: Facebook ads, roofing SEO and owned lead systems for roofers in the UK, Australia, Canada, Germany and the UAE.",
  eyebrow: "International roofing marketing",
  h1: "International Roofing Marketing for Roofing Companies Outside the US",
  intro:
    "Our home market is the United States, and every case study we have published comes from US campaigns. The same system, ads under your own brand, a matching landing page, verified leads and instant follow-up, works wherever homeowners use Facebook, Instagram and Google. These pages cover the markets we are building in now.",
  heroPoints: ["Country and city pages with local roofing context", "Ads, pages and data in your own accounts", "Honest about proof: our published results are US campaigns"],
  serviceType: "International roofing marketing",
  breadcrumb: "International",
  stats: US_STATS,
  answer: {
    q: "Does Roofing Systems Co. work with roofing companies outside the US?",
    a: "Yes. We build the same client acquisition system for roofing companies in the UK, Australia, Canada, Germany and the UAE: Facebook and Instagram ads under your brand, a landing page, phone verification and CRM follow-up. Our published case studies are US campaigns, so each market page says what we can show and what we cannot yet.",
  },
  problems: {
    title: "Why roofing marketing breaks when it crosses a border",
    intro: "A campaign that works in Texas does not move to Manchester or Munich unchanged.",
    cards: [
      { icon: "map", title: "Different roofs", text: "Slate and tile in the UK, metal in Australia, asphalt shingles in Canada, flat concrete roofs in the UAE." },
      { icon: "shield", title: "Different consent rules", text: "UK GDPR and PECR, Canada's CASL, Australia's Spam Act, the GDPR and UWG in Germany, the UAE PDPL." },
      { icon: "storm", title: "Different seasons", text: "Storm, hail, snow and rain seasons decide when budgets should rise and fall." },
      { icon: "users", title: "Different lead sites", text: "Each country has its own directories and lead marketplaces that shape what homeowners expect." },
    ],
  },
  features: {
    eyebrow: "What stays the same",
    title: "One system, adapted to each market",
    intro: "The structure is the same everywhere. The offer, language, consent wording and timing change by market.",
    cards: [
      { icon: "megaphone", title: "Ads under your brand", text: "Facebook and Instagram campaigns from your own ad account, paid in your own currency." },
      { icon: "layers", title: "A page for one offer", text: "A landing page that matches the ad, in the local language and with local proof." },
      { icon: "shield", title: "Verified, consented leads", text: "Phone verification plus consent wording that fits local law." },
      { icon: "repeat", title: "Follow-up in minutes", text: "Text and email go out automatically; your team calls while the homeowner is still interested." },
    ],
  },
  proofTitle: "Published results (US campaigns)",
  proofIntro: PROOF_NOTE,
  proofSlugs: US_PROOF,
  process: process("the local consent law", "your local currency"),
  compare: compare("Checkatrade in the UK, hipages in Australia, HomeStars in Canada and MyHammer in Germany"),
  guide: [
    {
      id: "markets",
      title: "Markets we cover outside the US",
      body: ["Each country page covers the local roofing market, the consent rules for lead follow-up and the cities we have pages for. Pick your market below."],
      table: {
        head: ["Country", "Country page", "City pages", "Language"],
        rows: [
          ["United Kingdom", "[Roofing marketing UK](/uk)", "[London](/uk/london), [Manchester](/uk/manchester), [Birmingham](/uk/birmingham)", "English"],
          ["Australia", "[Roofing marketing Australia](/au)", "[Sydney](/au/sydney), [Melbourne](/au/melbourne), [Brisbane](/au/brisbane)", "English"],
          ["Canada", "[Roofing marketing Canada](/ca)", "[Toronto](/ca/toronto), [Calgary](/ca/calgary), [Vancouver](/ca/vancouver)", "English"],
          ["Germany", "[Marketing für Dachdecker](/de)", "[Berlin](/de/berlin), [München](/de/muenchen), [Hamburg](/de/hamburg)", "German"],
          ["United Arab Emirates", "[Roofing marketing UAE](/ae)", "[Dubai](/ae/dubai), [Abu Dhabi](/ae/abu-dhabi)", "English"],
          ["United States (main market)", "[Roofing leads by market](/roofing-leads)", "Dallas, Houston, Miami, Nashville and more", "English"],
        ],
      },
    },
    {
      id: "consent",
      title: "Lead follow-up and consent rules by country",
      body: ["Automatic texts and emails are what turn a lead into a booked inspection, so the form has to collect consent the local law accepts. This is a summary, not legal advice."],
      table: {
        head: ["Country", "Main rules for marketing messages", "Regulator"],
        rows: [
          ["United Kingdom", "UK GDPR and the Privacy and Electronic Communications Regulations (PECR)", "Information Commissioner's Office (ICO)"],
          ["Australia", "Spam Act 2003 and the Privacy Act 1988", "ACMA and the OAIC"],
          ["Canada", "Canada's Anti-Spam Legislation (CASL) and PIPEDA", "CRTC and the Privacy Commissioner"],
          ["Germany", "GDPR (DSGVO) and the Act Against Unfair Competition (UWG)", "State data protection authorities"],
          ["United Arab Emirates", "Federal Decree-Law No. 45 of 2021 on personal data (PDPL)", "UAE Data Office"],
        ],
      },
    },
    {
      id: "proof",
      title: "What we can and cannot show outside the US",
      body: [
        "Every number on our case study pages comes from a US campaign: a Dallas roofer closed [$127,500 and 34 installs in about 60 days](/case-studies/dallas-roofer-127500-closed-34-installs), and across 18 US campaigns the median cost per lead was $13.40 ([cost report](/roofing-lead-cost-report-2026)). We do not quote those as forecasts for other countries. Ad costs, competition and close rates differ by market, and we will publish local results as they come in.",
        "What does carry over is the method: a specific offer, real job creative, a matching page, verified leads and fast follow-up. That is what the [roofing marketing](/roofing-marketing) system is built on.",
      ],
    },
  ],
  faqs: [
    { q: "Which countries do you cover besides the US?", a: "We have market pages for the United Kingdom, Australia, Canada, Germany and the United Arab Emirates, with city pages for the main metro areas in each. The US remains our main market, and all of our published case studies are US campaigns." },
    { q: "Do your US results apply in my country?", a: "Not as a forecast. Ad prices, competition and buying habits differ by country. The method carries over, and the US results show what the system can do, but we do not promise the same cost per lead or revenue in another market." },
    { q: "Do you run ads in my local currency?", a: "Yes. Campaigns run in your own Meta ad account, so the budget is set and billed in your currency by Meta. You keep the ad account, the audience data and the leads whether or not you keep working with us." },
    { q: "How do you handle consent for texts and emails?", a: "Lead forms are written to collect the consent that local law expects before automatic follow-up, such as PECR in the UK, CASL in Canada or the UWG in Germany. We summarize the rules on each country page, but your own legal adviser has the final word." },
    { q: "Are your German pages in German?", a: "Yes. The German market pages are written in German, because German homeowners and roofers search in German. Pages for the UK, Australia, Canada and the UAE are in English." },
  ],
  related: [
    { href: "/uk", label: "Roofing marketing UK", text: "London, Manchester and Birmingham" },
    { href: "/au", label: "Roofing marketing Australia", text: "Sydney, Melbourne and Brisbane" },
    { href: "/ca", label: "Roofing marketing Canada", text: "Toronto, Calgary and Vancouver" },
    { href: "/de", label: "Marketing für Dachdecker", text: "Berlin, München und Hamburg" },
  ],
  updated: UPDATED,
  formTitle: "Get your free market breakdown",
};

/* ------------------------------------------------------------------ */
/* United Kingdom                                                       */
/* ------------------------------------------------------------------ */
const UK = { name: "UK", path: "/uk" };
const ukProcess = process("UK GDPR and PECR", "pounds sterling");
const ukCompare = compare("Checkatrade, MyBuilder and Rated People");

export const ukHub: LandingDoc = {
  slug: "uk",
  path: "/uk",
  title: "Roofing Marketing UK: Leads and Adverts for UK Roofers",
  description:
    "Roofing marketing for UK roofers: Facebook and Instagram adverts, roofing SEO and an owned lead system for pitched and flat roof work, built for UK rules.",
  eyebrow: "Roofing marketing UK",
  h1: "Roofing Marketing UK: Digital Marketing for UK Roofing Companies",
  intro:
    "UK roofers mostly win work through recommendations and lead sites where several trades chase the same job. We build an acquisition system you own instead: adverts under your company name, a landing page for one offer, consented and verified enquiries, and follow-up within minutes.",
  heroPoints: ["Adverts for re-roofs, flat roofs and repairs", "Enquiries that go to your company only", "Consent wording built for UK GDPR and PECR"],
  market: "United Kingdom",
  country: "United Kingdom",
  serviceType: "Roofing marketing and lead generation, United Kingdom",
  breadcrumb: "UK",
  breadcrumbs: [IN_HUB, UK],
  stats: US_STATS,
  answer: {
    q: "What is the best digital marketing for roofers in the UK?",
    a: "For most UK roofing companies, the best mix is a complete Google Business Profile with steady reviews, plus Facebook and Instagram adverts under your own name for re-roofs and flat roofs, sent to a landing page that collects consent and gets a call back within minutes. It reduces reliance on shared lead sites.",
  },
  problems: {
    title: "Why UK roofers struggle to get steady enquiries",
    intro: "The UK market has its own patterns, and most of them push roofers toward shared leads.",
    cards: [
      { icon: "users", title: "Shared lead sites", text: "On many directories and lead sites, several trades can quote for the same job." },
      { icon: "storm", title: "Storm-driven spikes", text: "Named storms bring a rush of repair calls, then demand drops again." },
      { icon: "wallet", title: "Price-first buyers", text: "Homeowners comparing three quotes often pick the cheapest without seeing your work." },
      { icon: "clock", title: "Slow call-backs", text: "A busy team on the roof cannot answer every enquiry the same hour." },
    ],
  },
  features: {
    eyebrow: "How we target UK work",
    title: "Built for UK roofs and UK homeowners",
    intro: "The offer and creative follow the jobs UK roofers actually want more of.",
    cards: [
      { icon: "building", title: "Re-roofs on pitched roofs", text: "Slate and tile replacements, with your finished roofs and reviews in the adverts." },
      { icon: "layers", title: "Flat roof replacements", text: "EPDM, GRP and felt flat roofs on extensions, garages and dormers." },
      { icon: "map", title: "Postcode targeting", text: "Adverts reach only the postcodes and towns your crews cover." },
      { icon: "shield", title: "Consented, verified enquiries", text: "Clear consent for follow-up and phone checks before your team calls." },
    ],
  },
  proofTitle: "Published results (US campaigns)",
  proofIntro: PROOF_NOTE,
  proofSlugs: US_PROOF,
  process: ukProcess,
  compare: ukCompare,
  guide: [
    {
      id: "uk-market",
      title: "The UK roofing market in short",
      body: [
        "Most UK houses have pitched roofs covered in natural slate or clay and concrete tiles, while extensions, garages and dormers often have flat roofs in EPDM rubber, GRP fibreglass or felt. Wind and rain cause most of the repair work, and the Met Office names the strongest storms each season, which is when repair enquiries peak.",
        "Trust signals matter. Many homeowners look for membership of the [National Federation of Roofing Contractors](https://www.nfrc.co.uk/) and for reviews before they invite anyone round. Adverts that show your real crews, finished roofs and reviews do better than stock photos.",
      ],
    },
    {
      id: "uk-cities",
      title: "UK city pages",
      body: ["Each city page covers the local housing stock, the areas we target and the work in most demand."],
      table: {
        head: ["City", "Page", "Typical work"],
        rows: [
          ["London", "[Roofing leads London](/uk/london)", "Flat roofs on extensions, slate repairs on terraces, conservation areas"],
          ["Manchester", "[Roofing leads Manchester](/uk/manchester)", "Victorian terraces with slate roofs, rain damage, flat roof replacements"],
          ["Birmingham", "[Roofing leads Birmingham](/uk/birmingham)", "Interwar semis with tiled roofs, re-roofs and flat roof garages"],
        ],
      },
    },
    {
      id: "uk-consent",
      title: "UK GDPR and PECR: what your lead form needs",
      body: [
        "Automatic texts and emails are what turn enquiries into surveys, so the form has to get them right. Under the Privacy and Electronic Communications Regulations, marketing texts and emails to individuals generally need their consent, and UK GDPR requires you to say who you are and how you will use their details. The [ICO](https://ico.org.uk/) publishes the guidance. Replies about the quote the homeowner asked for are a different matter from ongoing marketing.",
      ],
      steps: [
        "**Name your company on the form** and link your privacy notice.",
        "**Ask for consent in plain words** for follow-up by text and email, with an unticked box.",
        "**Reply to the enquiry quickly** with details of the survey they asked for.",
        "**Keep a record of the consent** in your CRM with the date and form.",
        "**Make opting out easy** in every message.",
      ],
    },
    {
      id: "uk-proof",
      title: "Our results so far",
      body: [
        "All of our published case studies are US campaigns, for example a Dallas roofer who closed [$127,500 and 34 installs in about 60 days](/case-studies/dallas-roofer-127500-closed-34-installs). We do not quote US costs as a UK forecast, because advert prices and buying habits differ. The method, offer, creative, landing page, verification and follow-up, is the same one described on [roofing marketing](/roofing-marketing).",
      ],
    },
  ],
  faqs: [
    { q: "Do Facebook adverts work for UK roofers?", a: "They can, when the advert makes a specific offer, shows real finished roofs and sends people to a page that matches it, and when someone calls back within minutes. Our published results are US campaigns, so we do not quote a UK cost per lead, but the method is the same." },
    { q: "How is this different from Checkatrade or MyBuilder?", a: "Directories and lead sites can bring work, but on many of them several trades see the same job and the platform keeps the relationship. With your own system, adverts run under your name, every enquiry is yours alone and the data stays in your accounts." },
    { q: "Can you target only the postcodes I cover?", a: "Yes. Adverts can be limited to the postcodes, towns or radius around your yard that your crews actually serve, and budget can move toward the areas that bring the most surveys and signed jobs." },
    { q: "Is texting enquiries allowed under PECR?", a: "Replying to the specific enquiry a homeowner made is part of handling their request. Ongoing marketing texts and emails generally need consent under PECR. Our forms ask for that consent clearly, but please confirm your own process with the ICO guidance or your adviser." },
    { q: "Which UK cities do you have pages for?", a: "London, Manchester and Birmingham have their own pages, and campaigns can run anywhere in England, Scotland, Wales and Northern Ireland. More city and regional pages will follow as the UK work grows." },
  ],
  related: [
    { href: "/uk/london", label: "Roofing leads London", text: "Extensions, terraces, conservation areas" },
    { href: "/uk/manchester", label: "Roofing leads Manchester", text: "Terraces, slate and rain" },
    { href: "/uk/birmingham", label: "Roofing leads Birmingham", text: "Semis, re-roofs and garages" },
    { href: "/international", label: "All international markets", text: "UK, Australia, Canada, Germany, UAE" },
  ],
  updated: UPDATED,
  formTitle: "Get your free UK market breakdown",
};

export const london: LandingDoc = {
  slug: "london",
  path: "/uk/london",
  title: "Roofing Leads London: Enquiries for London Roofers",
  description:
    "Roofing leads in London for roofers: flat roofs on extensions, slate repairs on terraces and re-roofs, from adverts under your name with fast follow-up.",
  eyebrow: "Roofing leads London",
  h1: "Roofing Leads in London for Roofing Companies",
  intro:
    "London roofing work is shaped by its housing: rows of Victorian and Edwardian terraces, rear extensions and dormers with flat roofs, and large conservation areas. We build adverts and follow-up around the jobs London roofers want, in the boroughs you can actually reach.",
  heroPoints: ["Flat roof and slate repair offers", "Borough-level targeting across Greater London", "Your enquiries only, never shared"],
  market: "London, UK",
  country: "United Kingdom",
  areaCity: { name: "London", state: "England" },
  serviceType: "Roofing lead generation, London",
  breadcrumb: "London",
  breadcrumbs: [IN_HUB, UK, { name: "London", path: "/uk/london" }],
  stats: US_STATS,
  answer: {
    q: "How do London roofers get more roofing leads?",
    a: "London roofers get steadier leads by running adverts under their own name to homeowners in the boroughs they cover, with offers for flat roof replacements and slate repairs, then calling back within minutes. Parking and scaffold rules make each job a planning task, so qualifying the address on the form saves wasted surveys.",
  },
  problems: {
    title: "What makes London roofing leads different",
    intro: "Access, permissions and competition shape every London job.",
    cards: [
      { icon: "building", title: "Terraces and extensions", text: "Much of the work is on older terraces and on flat roofs over rear extensions and dormers." },
      { icon: "shield", title: "Conservation areas", text: "Listed buildings and conservation areas can limit materials and need permission first." },
      { icon: "map", title: "Access and scaffolding", text: "Scaffolding on the pavement usually needs a licence from the borough council." },
      { icon: "users", title: "Crowded market", text: "Homeowners get several quotes, so speed and proof decide who wins." },
    ],
  },
  features: {
    eyebrow: "London targeting",
    title: "Built around the boroughs you serve",
    intro: "Greater London is too big for one campaign. We split it by the areas your crews reach in a day.",
    cards: [
      { icon: "map", title: "Borough and postcode areas", text: "Separate ad sets for the boroughs or postcode districts you want, so budget follows results." },
      { icon: "layers", title: "Flat roof offer", text: "Replacements for extension, garage and dormer roofs in EPDM or GRP." },
      { icon: "building", title: "Slate and tile repairs", text: "Repairs and re-roofs on terraces, with photos of jobs from the same streets." },
      { icon: "target", title: "Qualify the address", text: "The form asks for postcode and roof type, so surveys go to jobs you can do." },
    ],
  },
  proofTitle: "Published results (US campaigns)",
  proofIntro: PROOF_NOTE,
  proofSlugs: US_PROOF,
  process: ukProcess,
  compare: ukCompare,
  guide: [
    {
      id: "london-work",
      title: "The roofing work London homeowners ask for",
      body: [
        "London has a very large stock of older terraced and semi-detached houses with slate or tile roofs, and many homes have added rear extensions, loft dormers or garages with flat roofs. That gives two strong offers: flat roof replacement and repairs or re-roofs on pitched roofs.",
        "Conservation areas and listed buildings are common, and the local borough council may need to approve changes to roof materials there. A short question on the form about the building helps your estimator prepare before the survey.",
      ],
    },
    {
      id: "london-areas",
      title: "How we split Greater London",
      body: ["Travel time matters more than distance in London. We group the boroughs into areas your crews can reach and run each as its own ad set, so you can raise the budget where surveys turn into signed jobs."],
      steps: [
        "**Choose your base areas**, for example the boroughs within an hour of your yard.",
        "**Split them into groups** such as North, East, South and West London.",
        "**Run one offer per group** with photos of jobs from those streets.",
        "**Compare cost per survey** after two weeks and move budget to the best groups.",
      ],
    },
    {
      id: "london-proof",
      title: "Our results so far",
      body: ["Our published case studies are US campaigns, such as [850 leads in 8 days for a Texas roofer](/case-studies/texas-850-roofing-leads-8-days-7-60). We do not quote those numbers for London. The approach for the UK as a whole is on [roofing marketing UK](/uk)."],
    },
  ],
  faqs: [
    { q: "Which London boroughs can you target?", a: "Any of them. Adverts can be limited to the boroughs, postcode districts or radius your crews cover, and split into groups so you can see which areas bring surveys and signed jobs, then move the budget toward them." },
    { q: "What roofing jobs work best in London adverts?", a: "Flat roof replacements on rear extensions, garages and dormers, and repairs or re-roofs on slate and tile terraces, are strong offers in London because so many homes have them. The best offer depends on the work your team wants more of." },
    { q: "Do conservation areas affect roofing adverts?", a: "They affect the job more than the advert. In conservation areas and on listed buildings, roof materials may need council approval. Asking about the building on the form lets your estimator check before the survey rather than after." },
    { q: "Do you have London case studies?", a: "Not yet. All of our published case studies are US campaigns. We show them as examples of what the system has done, not as a London forecast, and we will add UK results when we publish them." },
    { q: "How fast should a London roofer call back?", a: "Within minutes if possible. Homeowners in London usually ask several roofers for quotes, and the first company to answer and book a survey has a clear advantage. Automatic texts keep the enquiry warm until your team calls." },
  ],
  related: [
    { href: "/uk", label: "Roofing marketing UK", text: "The UK approach and consent rules" },
    { href: "/uk/manchester", label: "Roofing leads Manchester", text: "Terraces, slate and rain" },
    { href: "/uk/birmingham", label: "Roofing leads Birmingham", text: "Semis and re-roofs" },
    { href: "/roofing-landing-pages", label: "Roofing landing pages", text: "Pages built for one offer" },
  ],
  updated: UPDATED,
  formTitle: "Get your free London breakdown",
};

export const manchester: LandingDoc = {
  slug: "manchester",
  path: "/uk/manchester",
  title: "Roofing Leads Manchester: Enquiries for Roofers",
  description:
    "Roofing leads in Manchester and Greater Manchester: slate terrace repairs, flat roof replacements and re-roofs, from adverts under your own name.",
  eyebrow: "Roofing leads Manchester",
  h1: "Roofing Leads in Manchester for Roofing Companies",
  intro:
    "Greater Manchester is ten boroughs of Victorian and Edwardian terraces, interwar semis and newer estates, in one of England's wetter cities. Rain finds every slipped slate and tired flat roof, which gives roofers steady repair work and a large market for replacements.",
  heroPoints: ["Repair and re-roof offers for terraces", "Targeting across the ten Greater Manchester boroughs", "Fast follow-up when the rain brings leaks"],
  market: "Manchester, UK",
  country: "United Kingdom",
  areaCity: { name: "Manchester", state: "England" },
  serviceType: "Roofing lead generation, Manchester",
  breadcrumb: "Manchester",
  breadcrumbs: [IN_HUB, UK, { name: "Manchester", path: "/uk/manchester" }],
  stats: US_STATS,
  answer: {
    q: "How do Manchester roofers get more roofing leads?",
    a: "Manchester roofers get more leads by running adverts under their own name across the Greater Manchester boroughs they cover, with a fast leak repair offer for wet spells and a re-roof or flat roof offer the rest of the year, then answering every enquiry within minutes before the homeowner calls someone else.",
  },
  problems: {
    title: "What shapes roofing demand in Manchester",
    intro: "The weather and the housing stock decide when and where the work comes.",
    cards: [
      { icon: "storm", title: "Rain and wind", text: "Long wet spells and winter storms turn small faults into urgent leaks." },
      { icon: "building", title: "Older terraces", text: "Many terraces have original slate roofs that now need repairs or replacement." },
      { icon: "layers", title: "Flat roofs", text: "Rear extensions, dormers and garages often have flat roofs due for renewal." },
      { icon: "clock", title: "Urgent callers", text: "A homeowner with water coming in books whoever answers first." },
    ],
  },
  features: {
    eyebrow: "Manchester targeting",
    title: "Built around Greater Manchester",
    intro: "Ten boroughs, different housing in each. Campaigns follow the areas you serve.",
    cards: [
      { icon: "map", title: "Borough targeting", text: "Separate ad sets for areas such as Manchester, Salford, Trafford, Stockport or Bolton." },
      { icon: "storm", title: "Wet-weather budgets", text: "Repair offers get more budget during wet and stormy spells." },
      { icon: "building", title: "Terrace re-roofs", text: "Replacement offers for slate terraces, with your local finished jobs." },
      { icon: "repeat", title: "Instant replies", text: "A text goes out within minutes, so leaking-roof callers wait for you." },
    ],
  },
  proofTitle: "Published results (US campaigns)",
  proofIntro: PROOF_NOTE,
  proofSlugs: US_PROOF,
  process: ukProcess,
  compare: ukCompare,
  guide: [
    {
      id: "manchester-work",
      title: "The roofing work Manchester homeowners ask for",
      body: [
        "Greater Manchester is made up of ten metropolitan boroughs: Bolton, Bury, Manchester, Oldham, Rochdale, Salford, Stockport, Tameside, Trafford and Wigan. Large parts of them are Victorian and Edwardian terraces, many with Welsh slate roofs, alongside interwar semis and newer estates with concrete tiles.",
        "Rain is the constant. Slipped slates, failed flashing and worn flat roofs show up as leaks in wet spells, which is why a quick repair offer works well in autumn and winter, while re-roofs and flat roof replacements suit the drier months.",
      ],
    },
    {
      id: "manchester-plan",
      title: "A simple year-round plan for Manchester",
      body: ["Match the offer to the season, and keep the follow-up fast all year."],
      table: {
        head: ["Season", "Main offer", "Why"],
        rows: [
          ["Autumn and winter", "Fast leak repair and inspection", "Wet spells and storms expose faults"],
          ["Spring", "Re-roof and flat roof replacement", "Homeowners plan bigger jobs after winter"],
          ["Summer", "Re-roofs, dormer and extension roofs", "Drier weather for full replacements"],
        ],
      },
    },
    {
      id: "manchester-proof",
      title: "Our results so far",
      body: ["Our published case studies are US campaigns, including a [Florida roofing company that won $111,200 in 31 days](/case-studies/florida-roofer-111k-31-days). We do not quote US numbers for Manchester. The UK approach and consent rules are on [roofing marketing UK](/uk)."],
    },
  ],
  faqs: [
    { q: "Which areas of Greater Manchester can you target?", a: "Any of the ten boroughs, Bolton, Bury, Manchester, Oldham, Rochdale, Salford, Stockport, Tameside, Trafford and Wigan, or just the postcodes your crews cover. Each area can run as its own ad set so you can compare results." },
    { q: "When should Manchester roofers advertise repairs?", a: "Repair offers work best in wet and stormy spells, mostly autumn and winter, when slipped slates and worn flat roofs start to leak. Budgets can rise during those spells and shift to re-roof offers in the drier months." },
    { q: "Do you advertise re-roofs or only repairs?", a: "Both. Repairs bring quick work and new customers, and re-roofs on older slate terraces and flat roof replacements bring larger jobs. We usually run both offers, with the budget split by season and by what your team wants more of." },
    { q: "Do you have Manchester case studies?", a: "Not yet. Our published case studies are US campaigns. They show what the system has done in the US, but they are not a forecast for Manchester, and we will add UK results as we publish them." },
    { q: "Can enquiries come straight into my CRM?", a: "Yes. Every enquiry goes into your CRM with its source, gets an automatic text and email within minutes, and is passed to your team to call. Consent for follow-up is recorded with the enquiry." },
  ],
  related: [
    { href: "/uk", label: "Roofing marketing UK", text: "The UK approach and consent rules" },
    { href: "/uk/london", label: "Roofing leads London", text: "Extensions and conservation areas" },
    { href: "/uk/birmingham", label: "Roofing leads Birmingham", text: "Semis and re-roofs" },
    { href: "/roofing-crm-automation", label: "Roofing CRM automation", text: "Follow-up within minutes" },
  ],
  updated: UPDATED,
  formTitle: "Get your free Manchester breakdown",
};

export const birmingham: LandingDoc = {
  slug: "birmingham",
  path: "/uk/birmingham",
  title: "Roofing Leads Birmingham: Enquiries for Roofers",
  description:
    "Roofing leads in Birmingham and the West Midlands: re-roofs on interwar semis, flat roof garages and repairs, from adverts under your own name.",
  eyebrow: "Roofing leads Birmingham",
  h1: "Roofing Leads in Birmingham for Roofing Companies",
  intro:
    "Birmingham is the UK's largest local authority, with large areas of interwar semi-detached houses, Victorian terraces closer to the centre and newer estates further out. Many tiled roofs are reaching the age for replacement, which makes re-roofs a strong offer alongside repairs and flat roofs.",
  heroPoints: ["Re-roof offers for tiled semis", "Targeting across Birmingham and the West Midlands", "Every enquiry yours alone"],
  market: "Birmingham, UK",
  country: "United Kingdom",
  areaCity: { name: "Birmingham", state: "England" },
  serviceType: "Roofing lead generation, Birmingham",
  breadcrumb: "Birmingham",
  breadcrumbs: [IN_HUB, UK, { name: "Birmingham", path: "/uk/birmingham" }],
  stats: US_STATS,
  answer: {
    q: "How do Birmingham roofers get more roofing leads?",
    a: "Birmingham roofers get more leads by advertising re-roofs and repairs under their own name to homeowners in the areas they cover, from Sutton Coldfield to Solihull, using photos of local finished roofs, and by replying within minutes. Asking about roof type and age on the form helps sort repairs from replacements.",
  },
  problems: {
    title: "What shapes roofing demand in Birmingham",
    intro: "A big city with a lot of roofs reaching the same age.",
    cards: [
      { icon: "building", title: "Ageing tiled roofs", text: "Large estates of interwar semis have tiled roofs that now need repairs or replacing." },
      { icon: "layers", title: "Flat roof garages", text: "Garages and rear extensions with flat roofs are common and wear out." },
      { icon: "map", title: "A wide area", text: "Birmingham joins the wider West Midlands, so targeting has to follow your crews." },
      { icon: "wallet", title: "Quote shopping", text: "Homeowners often compare several quotes for a re-roof." },
    ],
  },
  features: {
    eyebrow: "Birmingham targeting",
    title: "Built around the areas you cover",
    intro: "From the city centre to Solihull and Sutton Coldfield, campaigns follow your service area.",
    cards: [
      { icon: "building", title: "Re-roof offer", text: "Full replacements for tiled semis and terraces, with your local finished roofs." },
      { icon: "layers", title: "Garage and extension roofs", text: "Flat roof replacements in EPDM or GRP." },
      { icon: "map", title: "Area ad sets", text: "Separate ad sets for the parts of the city and West Midlands you serve." },
      { icon: "target", title: "Roof age question", text: "The form asks about roof age, so estimators know whether it is a repair or a re-roof." },
    ],
  },
  proofTitle: "Published results (US campaigns)",
  proofIntro: PROOF_NOTE,
  proofSlugs: US_PROOF,
  process: ukProcess,
  compare: ukCompare,
  guide: [
    {
      id: "birmingham-work",
      title: "The roofing work Birmingham homeowners ask for",
      body: [
        "Birmingham has a very large stock of interwar semi-detached houses with clay or concrete tiled roofs, Victorian terraces nearer the centre and post-war and newer estates further out. Many of those tiled roofs are old enough that homeowners are weighing a full re-roof against more repairs.",
        "That makes a clear re-roof offer, with photos of finished roofs on similar houses nearby, one of the strongest campaigns here. Flat roofs on garages and rear extensions are a second steady source of work.",
      ],
    },
    {
      id: "birmingham-steps",
      title: "How to win more re-roofs in Birmingham",
      body: ["A re-roof is a big decision, so the campaign has to build trust before the survey."],
      steps: [
        "**Lead with a re-roof offer**, not a generic free quote.",
        "**Show finished roofs on similar houses** in the same parts of the city.",
        "**Ask about roof age and type** on the form to sort repairs from replacements.",
        "**Follow up for several weeks**, because homeowners compare quotes before deciding.",
      ],
    },
    {
      id: "birmingham-proof",
      title: "Our results so far",
      body: ["Our published case studies are US campaigns, including a [Texas roofing company that won $77,100 in 30 days](/case-studies/texas-roofer-77k-closed-30-days). We do not quote US numbers for Birmingham. See [roofing marketing UK](/uk) for the UK approach and consent rules."],
    },
  ],
  faqs: [
    { q: "Which areas around Birmingham can you target?", a: "Any area your crews cover, for example the city itself, Solihull, Sutton Coldfield, or wider parts of the West Midlands. Each area can run as its own ad set so you can see which ones bring surveys and signed jobs." },
    { q: "Are re-roofs a good offer in Birmingham?", a: "Often, yes. Many interwar semis and terraces have tiled roofs old enough for replacement, so a clear re-roof offer with local finished jobs can bring larger projects than repair adverts alone. Repairs still help bring in new customers." },
    { q: "How do you tell repair leads from re-roof leads?", a: "The form asks about the roof type, its rough age and the problem. That lets your estimator see before the survey whether a homeowner wants a repair or is likely to need a full replacement." },
    { q: "Do you have Birmingham case studies?", a: "Not yet. Our published case studies are US campaigns. They show what the system has done in the US, but they are not a forecast for Birmingham, and we will add UK results as we publish them." },
    { q: "Do I keep the adverts and data?", a: "Yes. The adverts run in your own ad account, the landing page and CRM are yours, and the enquiry data and consent records stay with your company whether or not you keep working with us." },
  ],
  related: [
    { href: "/uk", label: "Roofing marketing UK", text: "The UK approach and consent rules" },
    { href: "/uk/london", label: "Roofing leads London", text: "Extensions and conservation areas" },
    { href: "/uk/manchester", label: "Roofing leads Manchester", text: "Terraces, slate and rain" },
    { href: "/roof-replacement-leads", label: "Roof replacement leads", text: "How replacement campaigns work" },
  ],
  updated: UPDATED,
  formTitle: "Get your free Birmingham breakdown",
};

/* ------------------------------------------------------------------ */
/* Australia                                                            */
/* ------------------------------------------------------------------ */
const AU = { name: "Australia", path: "/au" };
const auProcess = process("the Spam Act 2003 and the Privacy Act", "Australian dollars");
const auCompare = compare("hipages, Oneflare and ServiceSeeking");

export const auHub: LandingDoc = {
  slug: "au",
  path: "/au",
  title: "Roofing Marketing Australia: Leads for Australian Roofers",
  description:
    "Roofing marketing for Australian roofers: Facebook ads for roofing companies, roofing SEO and owned lead systems for metal, tile and storm work.",
  eyebrow: "Roofing marketing Australia",
  h1: "Roofing Marketing Australia: Facebook Ads and Leads for Roofers",
  intro:
    "Australian roofing runs on metal and tile roofs, summer storms and hail, and state-by-state licensing. We build an acquisition system the roofer owns: Facebook and Instagram ads under your name, a landing page, verified leads with consent under the Spam Act, and follow-up within minutes.",
  heroPoints: ["Offers for re-roofs, restorations and storm repairs", "Leads that go to your business only", "Consent and follow-up built for Australian rules"],
  market: "Australia",
  country: "Australia",
  serviceType: "Roofing marketing and lead generation, Australia",
  breadcrumb: "Australia",
  breadcrumbs: [IN_HUB, AU],
  stats: US_STATS,
  answer: {
    q: "What is the best way to get roofing leads in Australia?",
    a: "For most Australian roofing businesses, the steadiest source is Facebook and Instagram ads under their own brand for re-roofs, roof restorations and storm repairs, sent to a page that collects consent and verified phone numbers, with a call back within minutes. It reduces reliance on lead sites where several trades quote the same job.",
  },
  problems: {
    title: "Why Australian roofers struggle to get steady leads",
    intro: "Storms bring waves of work; quiet months leave crews short.",
    cards: [
      { icon: "storm", title: "Storm and hail waves", text: "Summer storms and hail bring a rush of calls, then demand drops off." },
      { icon: "users", title: "Shared lead sites", text: "On marketplaces, several businesses can quote for the same job." },
      { icon: "map", title: "Big service areas", text: "Metro areas sprawl, so untargeted leads land too far from your crews." },
      { icon: "clock", title: "Slow call-backs", text: "Crews on the roof miss calls, and homeowners book the next business." },
    ],
  },
  features: {
    eyebrow: "How we target Australian work",
    title: "Built for Australian roofs",
    intro: "Metal, tile, restorations and storm work, each with its own offer.",
    cards: [
      { icon: "building", title: "Metal re-roofs", text: "Tile-to-metal and old-sheet replacement offers, with your finished jobs." },
      { icon: "layers", title: "Roof restorations", text: "Cleaning, repointing and coating offers for tile roofs." },
      { icon: "storm", title: "Storm and hail repairs", text: "Ads ready to launch in the suburbs a storm has hit." },
      { icon: "shield", title: "Verified, consented leads", text: "Phone checks and clear consent for follow-up messages." },
    ],
  },
  proofTitle: "Published results (US campaigns)",
  proofIntro: PROOF_NOTE,
  proofSlugs: US_PROOF,
  process: auProcess,
  compare: auCompare,
  guide: [
    {
      id: "au-market",
      title: "The Australian roofing market in short",
      body: [
        "Australian homes are mostly roofed in pre-painted steel sheeting or concrete and terracotta tiles. Common jobs are full re-roofs, tile-to-metal conversions, tile roof restorations and storm and hail repairs. In bushfire-prone areas, new roofing work has to meet the construction requirements for the site's Bushfire Attack Level under Australian Standard AS 3959.",
        "Roofing work is regulated state by state, for example through the QBCC in Queensland and NSW Fair Trading in New South Wales, so licence details belong on your landing page and in your ads where relevant. Severe thunderstorms and hail, tracked by the [Bureau of Meteorology](http://www.bom.gov.au/), drive the busiest repair periods, mostly in the warmer months.",
      ],
    },
    {
      id: "au-cities",
      title: "Australian city pages",
      body: ["Each city page covers the local roofs, weather and the suburbs we target."],
      table: {
        head: ["City", "Page", "Typical work"],
        rows: [
          ["Sydney", "[Roofing leads Sydney](/au/sydney)", "Terracotta tile restorations, re-roofs, hail and storm repairs"],
          ["Melbourne", "[Roofing leads Melbourne](/au/melbourne)", "Tile and metal re-roofs, leaks from changeable weather"],
          ["Brisbane", "[Roofing leads Brisbane](/au/brisbane)", "Storm season repairs, metal re-roofs, Queenslander homes"],
        ],
      },
    },
    {
      id: "au-consent",
      title: "Spam Act and privacy: what your lead form needs",
      body: [
        "Under the Spam Act 2003, commercial texts and emails need the recipient's consent, must identify the sender and must offer a way to unsubscribe. The [ACMA](https://www.acma.gov.au/) enforces it. Personal information is covered by the Privacy Act 1988 for businesses it applies to.",
      ],
      steps: [
        "**Identify your business on the form** and link your privacy policy.",
        "**Ask for consent** for follow-up texts and emails in plain words.",
        "**Reply quickly** about the quote or inspection they asked for.",
        "**Include an unsubscribe option** in every marketing message.",
        "**Keep consent records** in your CRM.",
      ],
    },
    {
      id: "au-proof",
      title: "Our results so far",
      body: ["All of our published case studies are US campaigns, such as a Dallas roofer who closed [$127,500 and 34 installs in about 60 days](/case-studies/dallas-roofer-127500-closed-34-installs). We do not quote US costs as an Australian forecast. The method is the same one behind [Facebook ads for roofers](/facebook-ads-for-roofers)."],
    },
  ],
  faqs: [
    { q: "Do Facebook ads work for roofing companies in Australia?", a: "They can, when the ad has a specific offer such as a re-roof or restoration, shows real finished jobs and sends people to a matching page, and when someone calls back fast. Our published results are US campaigns, so we do not quote an Australian cost per lead." },
    { q: "How is this different from hipages or Oneflare?", a: "Lead marketplaces can bring jobs, but several businesses may quote the same one and the platform keeps the customer relationship. With your own system, ads run under your name, every lead is yours alone and the data stays in your accounts." },
    { q: "Can you target only the suburbs I service?", a: "Yes. Ads can be limited to the suburbs, postcodes or radius your crews cover, and budget can move toward the areas that bring the most inspections and signed jobs. After a storm, ads can focus on the affected suburbs." },
    { q: "Do I need consent to text leads in Australia?", a: "Commercial texts and emails generally need consent under the Spam Act 2003, must identify you and must include a way to unsubscribe. Our forms ask for consent clearly, but please confirm your own process with ACMA guidance or your adviser." },
    { q: "Which Australian cities do you have pages for?", a: "Sydney, Melbourne and Brisbane have their own pages, and campaigns can run anywhere in Australia. More city and state pages, such as Perth and Adelaide, will follow as the Australian work grows." },
  ],
  related: [
    { href: "/au/sydney", label: "Roofing leads Sydney", text: "Tile restorations and hail repairs" },
    { href: "/au/melbourne", label: "Roofing leads Melbourne", text: "Re-roofs and leak repairs" },
    { href: "/au/brisbane", label: "Roofing leads Brisbane", text: "Storm season and metal re-roofs" },
    { href: "/international", label: "All international markets", text: "UK, Australia, Canada, Germany, UAE" },
  ],
  updated: UPDATED,
  formTitle: "Get your free Australian market breakdown",
};

export const sydney: LandingDoc = {
  slug: "sydney",
  path: "/au/sydney",
  title: "Roofing Leads Sydney: Leads for Sydney Roofers",
  description:
    "Roofing leads in Sydney for roofers: tile roof restorations, metal re-roofs and hail and storm repairs, from Facebook ads under your own name.",
  eyebrow: "Roofing leads Sydney",
  h1: "Roofing Leads in Sydney for Roofing Businesses",
  intro:
    "Sydney's suburbs are full of terracotta and concrete tile roofs, and the city has a long history of severe hailstorms, including the April 1999 storm that remains one of the most costly insured events in Australian history. We build ads and follow-up around restorations, re-roofs and storm repairs in the suburbs you service.",
  heroPoints: ["Restoration and re-roof offers", "Suburb-level targeting across Greater Sydney", "Storm-ready campaigns"],
  market: "Sydney, Australia",
  country: "Australia",
  areaCity: { name: "Sydney", state: "New South Wales" },
  serviceType: "Roofing lead generation, Sydney",
  breadcrumb: "Sydney",
  breadcrumbs: [IN_HUB, AU, { name: "Sydney", path: "/au/sydney" }],
  stats: US_STATS,
  answer: {
    q: "How do Sydney roofers get more roofing leads?",
    a: "Sydney roofers get more leads by running Facebook and Instagram ads under their own brand to the suburbs they service, with offers for tile roof restorations, tile-to-metal re-roofs and storm repairs, and by replying within minutes. Keeping a storm campaign ready means it can launch in affected suburbs the same day.",
  },
  problems: {
    title: "What shapes roofing demand in Sydney",
    intro: "Tile roofs, hail and a very spread-out city.",
    cards: [
      { icon: "storm", title: "Hail and storms", text: "Severe storms and hail can damage thousands of roofs in a few suburbs at once." },
      { icon: "building", title: "Ageing tile roofs", text: "Older terracotta and concrete tile roofs need restoration or replacement." },
      { icon: "map", title: "Sprawling suburbs", text: "From the Northern Beaches to the Hills and the west, travel time matters." },
      { icon: "users", title: "Shared quote requests", text: "Homeowners often post the same job on several lead sites." },
    ],
  },
  features: {
    eyebrow: "Sydney targeting",
    title: "Built around the suburbs you service",
    intro: "Greater Sydney split into the areas your crews reach.",
    cards: [
      { icon: "layers", title: "Tile restorations", text: "Cleaning, rebedding, repointing and coating offers with before and after photos." },
      { icon: "building", title: "Tile-to-metal re-roofs", text: "Replacement offers for older tile roofs, with your finished jobs." },
      { icon: "storm", title: "Storm campaigns", text: "A ready campaign that launches in affected suburbs after a storm." },
      { icon: "shield", title: "Licence on the page", text: "Your NSW licence details shown on the landing page to build trust." },
    ],
  },
  proofTitle: "Published results (US campaigns)",
  proofIntro: PROOF_NOTE,
  proofSlugs: US_PROOF,
  process: auProcess,
  compare: auCompare,
  guide: [
    {
      id: "sydney-work",
      title: "The roofing work Sydney homeowners ask for",
      body: [
        "Many Sydney homes, especially in established suburbs, have terracotta or concrete tile roofs. As they age, owners choose between a restoration (cleaning, rebedding, repointing and coating) and a full replacement, often switching to pre-painted steel. Both are strong offers with clear before and after photos.",
        "Sydney also gets severe hailstorms. The April 1999 hailstorm remains one of the costliest insured events in Australian history, and big storms still bring waves of repair and replacement work. Residential building work in NSW is licensed through NSW Fair Trading, so showing your licence on the page builds trust.",
      ],
    },
    {
      id: "sydney-storm",
      title: "A storm-ready campaign for Sydney",
      body: ["Most roofers lose storm work because they start advertising days later. Have it ready."],
      steps: [
        "**Build the storm ad and page in advance** with real repair photos.",
        "**Check the Bureau of Meteorology warnings** when severe storms are forecast.",
        "**Launch in the affected suburbs** as soon as the storm passes.",
        "**Triage by urgency** on the form: active leaks first, then inspections.",
        "**Follow up for weeks**, because many owners wait for insurance first.",
      ],
    },
    {
      id: "sydney-proof",
      title: "Our results so far",
      body: ["Our published case studies are US campaigns, including [365 phone-verified leads across 4 locations in Florida](/case-studies/florida-365-otp-verified-leads-4-locations). We do not quote US numbers for Sydney. The Australian approach and consent rules are on [roofing marketing Australia](/au)."],
    },
  ],
  faqs: [
    { q: "Which Sydney suburbs can you target?", a: "Any suburbs or postcodes your crews service, from the Northern Beaches and the Hills to the south and west. Each area can run as its own ad set, so you can see which ones bring inspections and move budget toward them." },
    { q: "Do roof restoration ads work in Sydney?", a: "Restoration is a strong offer in Sydney because so many homes have older tile roofs, and before and after photos show the result clearly. Many roofers run a restoration offer alongside a re-roof offer and compare results." },
    { q: "Can you run ads after a hailstorm?", a: "Yes. The storm campaign is built in advance, then launched in the affected suburbs as soon as the storm passes, with a form that sorts active leaks from inspection requests so urgent jobs reach your team first." },
    { q: "Do you have Sydney case studies?", a: "Not yet. All of our published case studies are US campaigns. They show what the system has done in the US but are not a Sydney forecast, and we will add Australian results as we publish them." },
    { q: "Should my licence be on the landing page?", a: "Showing your NSW licence details on the landing page builds trust with homeowners, who can check licences through NSW Fair Trading. Please confirm with Fair Trading what your licence covers and how it should be displayed." },
  ],
  related: [
    { href: "/au", label: "Roofing marketing Australia", text: "The Australian approach and consent" },
    { href: "/au/melbourne", label: "Roofing leads Melbourne", text: "Re-roofs and leak repairs" },
    { href: "/au/brisbane", label: "Roofing leads Brisbane", text: "Storm season" },
    { href: "/storm-damage-leads", label: "Storm damage leads", text: "How storm campaigns work" },
  ],
  updated: UPDATED,
  formTitle: "Get your free Sydney breakdown",
};

export const melbourne: LandingDoc = {
  slug: "melbourne",
  path: "/au/melbourne",
  title: "Roofing Leads Melbourne: Leads for Melbourne Roofers",
  description:
    "Roofing leads in Melbourne for roofers: tile and metal re-roofs, restorations and leak repairs, from Facebook ads under your own name with fast follow-up.",
  eyebrow: "Roofing leads Melbourne",
  h1: "Roofing Leads in Melbourne for Roofing Businesses",
  intro:
    "Melbourne's weather is famously changeable, and its suburbs mix Victorian and Edwardian homes, post-war brick houses with tile roofs and new estates on the city's edge. We build ads and follow-up around re-roofs, restorations and leak repairs in the suburbs you service.",
  heroPoints: ["Re-roof and restoration offers", "Targeting across Greater Melbourne", "Fast replies when the weather turns"],
  market: "Melbourne, Australia",
  country: "Australia",
  areaCity: { name: "Melbourne", state: "Victoria" },
  serviceType: "Roofing lead generation, Melbourne",
  breadcrumb: "Melbourne",
  breadcrumbs: [IN_HUB, AU, { name: "Melbourne", path: "/au/melbourne" }],
  stats: US_STATS,
  answer: {
    q: "How do Melbourne roofers get more roofing leads?",
    a: "Melbourne roofers get more leads by running ads under their own brand to the suburbs they service, with offers for tile and metal re-roofs, restorations and leak repairs, and by answering within minutes. Because Melbourne weather changes fast, keeping a leak repair offer ready for wet spells brings urgent work in.",
  },
  problems: {
    title: "What shapes roofing demand in Melbourne",
    intro: "Changeable weather, older homes and fast-growing outer suburbs.",
    cards: [
      { icon: "storm", title: "Changeable weather", text: "Sudden storms and rain expose cracked tiles, rusted sheets and failed valleys." },
      { icon: "building", title: "Older housing", text: "Victorian, Edwardian and post-war homes have roofs at replacement age." },
      { icon: "map", title: "Growing outer suburbs", text: "New estates on the city edge bring a different kind of work and travel time." },
      { icon: "clock", title: "Urgent leak calls", text: "Homeowners with a leak book the first roofer who answers." },
    ],
  },
  features: {
    eyebrow: "Melbourne targeting",
    title: "Built around the suburbs you service",
    intro: "Greater Melbourne split by the areas your crews reach.",
    cards: [
      { icon: "building", title: "Re-roofs", text: "Tile and metal replacements on older homes, with your local finished jobs." },
      { icon: "layers", title: "Restorations", text: "Tile roof restoration offers with before and after photos." },
      { icon: "storm", title: "Leak repair offer", text: "A repair campaign that gets more budget in wet spells." },
      { icon: "shield", title: "Registration on the page", text: "Your Victorian registration or licence details shown to build trust." },
    ],
  },
  proofTitle: "Published results (US campaigns)",
  proofIntro: PROOF_NOTE,
  proofSlugs: US_PROOF,
  process: auProcess,
  compare: auCompare,
  guide: [
    {
      id: "melbourne-work",
      title: "The roofing work Melbourne homeowners ask for",
      body: [
        "Melbourne has a large stock of older homes, Victorian and Edwardian houses in the inner suburbs and post-war brick homes with concrete or terracotta tile roofs further out, plus new estates growing on the city's edge. Re-roofs, restorations and leak repairs are the steady work.",
        "In Victoria, roof plumbing (gutters, flashings and roof drainage) is regulated plumbing work, so showing the right registration or licence details on your landing page helps homeowners trust you. The weather can change quickly, which is why a leak repair offer ready for wet spells is worth having.",
      ],
    },
    {
      id: "melbourne-areas",
      title: "How we split Greater Melbourne",
      body: ["We group suburbs into the areas your crews can reach and run each as its own ad set."],
      table: {
        head: ["Area", "Typical homes", "Offer that fits"],
        rows: [
          ["Inner suburbs", "Victorian and Edwardian houses", "Repairs, slate and tile re-roofs"],
          ["Middle suburbs", "Post-war brick homes with tile roofs", "Restorations and tile-to-metal re-roofs"],
          ["Outer growth areas", "Newer estates", "Repairs, gutters and maintenance"],
        ],
      },
    },
    {
      id: "melbourne-proof",
      title: "Our results so far",
      body: ["Our published case studies are US campaigns, including [1,865 leads from October to January](/case-studies/1865-roofing-leads-5-24-cpl-oct-jan). We do not quote US numbers for Melbourne. See [roofing marketing Australia](/au) for the Australian approach and consent rules."],
    },
  ],
  faqs: [
    { q: "Which Melbourne suburbs can you target?", a: "Any suburbs or postcodes your crews service, from the inner suburbs to the outer growth areas. Each group of suburbs can run as its own ad set, so you can compare which areas bring inspections and signed jobs." },
    { q: "What roofing offers work in Melbourne?", a: "Re-roofs and restorations on older tile roofs, and fast leak repairs during wet spells, are the steady offers. The right mix depends on the work your team wants more of and the suburbs you service." },
    { q: "Do I need to show a licence in Victoria?", a: "Roof plumbing work in Victoria is regulated, so showing your registration or licence on the landing page builds trust. Please check with the Victorian regulator what applies to your work and how to display it." },
    { q: "Do you have Melbourne case studies?", a: "Not yet. Our published case studies are US campaigns. They show what the system has done in the US, but they are not a forecast for Melbourne, and we will add Australian results as we publish them." },
    { q: "How fast should I reply to a leak enquiry?", a: "Within minutes if you can. A homeowner with water coming in usually calls several roofers, and the first one to answer and book a visit tends to win. An automatic text holds the enquiry until your team calls." },
  ],
  related: [
    { href: "/au", label: "Roofing marketing Australia", text: "The Australian approach and consent" },
    { href: "/au/sydney", label: "Roofing leads Sydney", text: "Restorations and hail repairs" },
    { href: "/au/brisbane", label: "Roofing leads Brisbane", text: "Storm season" },
    { href: "/roof-repair-leads", label: "Roof repair leads", text: "How repair campaigns work" },
  ],
  updated: UPDATED,
  formTitle: "Get your free Melbourne breakdown",
};

export const brisbane: LandingDoc = {
  slug: "brisbane",
  path: "/au/brisbane",
  title: "Roofing Leads Brisbane: Leads for Brisbane Roofers",
  description:
    "Roofing leads in Brisbane for roofers: storm season repairs, metal re-roofs and Queenslander roofs, from Facebook ads under your own name.",
  eyebrow: "Roofing leads Brisbane",
  h1: "Roofing Leads in Brisbane for Roofing Businesses",
  intro:
    "Brisbane's storm season runs through the warmer months, roughly October to March, and severe storms and hail can damage whole suburbs in an afternoon. Add the city's Queenslanders and other homes with metal roofs, and storm repairs and metal re-roofs become the core work.",
  heroPoints: ["Storm-season repair campaigns", "Metal re-roof offers", "Targeting across Brisbane and South East Queensland"],
  market: "Brisbane, Australia",
  country: "Australia",
  areaCity: { name: "Brisbane", state: "Queensland" },
  serviceType: "Roofing lead generation, Brisbane",
  breadcrumb: "Brisbane",
  breadcrumbs: [IN_HUB, AU, { name: "Brisbane", path: "/au/brisbane" }],
  stats: US_STATS,
  answer: {
    q: "How do Brisbane roofers get more roofing leads?",
    a: "Brisbane roofers get more leads by running ads under their own brand to the suburbs they service, with storm repair campaigns ready for the October to March storm season and metal re-roof offers year round, then replying within minutes. Showing your QBCC licence on the page builds trust with homeowners.",
  },
  problems: {
    title: "What shapes roofing demand in Brisbane",
    intro: "Storm season decides the year.",
    cards: [
      { icon: "storm", title: "Storm season", text: "Severe storms and hail between spring and autumn bring waves of urgent work." },
      { icon: "building", title: "Metal roofs", text: "Queenslanders and many other homes have metal roofs that rust or lift with age." },
      { icon: "clock", title: "Storm-day rush", text: "After a storm, homeowners call whoever answers first." },
      { icon: "map", title: "Wide region", text: "Brisbane joins Logan, Ipswich, Moreton Bay and beyond, so targeting must follow your crews." },
    ],
  },
  features: {
    eyebrow: "Brisbane targeting",
    title: "Built for storm season and metal roofs",
    intro: "Ready before the storm, focused on the suburbs it hits.",
    cards: [
      { icon: "storm", title: "Storm campaigns", text: "Built in advance and launched in affected suburbs after a storm." },
      { icon: "building", title: "Metal re-roofs", text: "Replacement offers for rusted or tired metal roofs, with your finished jobs." },
      { icon: "layers", title: "Tile-to-metal", text: "Conversion offers for older tile roofs." },
      { icon: "shield", title: "QBCC licence shown", text: "Your licence details on the landing page to build trust." },
    ],
  },
  proofTitle: "Published results (US campaigns)",
  proofIntro: PROOF_NOTE,
  proofSlugs: US_PROOF,
  process: auProcess,
  compare: auCompare,
  guide: [
    {
      id: "brisbane-work",
      title: "The roofing work Brisbane homeowners ask for",
      body: [
        "Brisbane's storm season runs through the warmer months, roughly October to March, when severe thunderstorms and hail can strike. Many homes, including the city's traditional Queenslanders, have metal roofs, so storm repairs, roof replacements and tile-to-metal conversions are the core work.",
        "Building work in Queensland, including roofing above a set value, is licensed by the Queensland Building and Construction Commission (QBCC). Homeowners can check a licence online, so showing yours on the landing page builds trust before the first call.",
      ],
    },
    {
      id: "brisbane-season",
      title: "A storm-season plan for Brisbane",
      body: ["Budgets and offers should follow the season."],
      table: {
        head: ["Period", "Main offer", "Why"],
        rows: [
          ["Before storm season (winter and early spring)", "Roof checks and metal re-roofs", "Owners prepare before storms"],
          ["Storm season (about October to March)", "Storm repairs and inspections", "Severe storms and hail"],
          ["After storm season", "Replacements for storm-damaged roofs", "Insurance decisions and planned jobs"],
        ],
      },
    },
    {
      id: "brisbane-proof",
      title: "Our results so far",
      body: ["Our published case studies are US campaigns, including [686 homeowner leads in 8 days with a $0-down offer in Texas](/case-studies/texas-roofer-686-leads-8-days-0-down-offer). We do not quote US numbers for Brisbane. See [roofing marketing Australia](/au) for the Australian approach and consent rules."],
    },
  ],
  faqs: [
    { q: "When is storm season in Brisbane?", a: "Brisbane's storm season runs through the warmer months, roughly October to March, when severe thunderstorms and hail are most likely. That is when storm repair campaigns should be ready to launch in affected suburbs." },
    { q: "Which areas around Brisbane can you target?", a: "Any suburbs your crews service, in Brisbane itself or nearby areas such as Logan, Ipswich, Moreton Bay and further across South East Queensland. Each area can run as its own ad set so you can compare results." },
    { q: "Do metal re-roof ads work in Brisbane?", a: "Metal re-roofs are a strong offer because so many Brisbane homes have metal roofs, including Queenslanders, and older tile roofs are often converted to metal. Photos of finished local jobs make the offer believable." },
    { q: "Do you have Brisbane case studies?", a: "Not yet. Our published case studies are US campaigns. They show what the system has done in the US, but they are not a Brisbane forecast, and we will add Australian results as we publish them." },
    { q: "Should my QBCC licence be on the landing page?", a: "Showing your QBCC licence number on the landing page builds trust, because Queensland homeowners can check licences online. Please confirm with the QBCC what your licence covers and how it should be displayed." },
  ],
  related: [
    { href: "/au", label: "Roofing marketing Australia", text: "The Australian approach and consent" },
    { href: "/au/sydney", label: "Roofing leads Sydney", text: "Restorations and hail repairs" },
    { href: "/au/melbourne", label: "Roofing leads Melbourne", text: "Re-roofs and leak repairs" },
    { href: "/storm-damage-leads", label: "Storm damage leads", text: "How storm campaigns work" },
  ],
  updated: UPDATED,
  formTitle: "Get your free Brisbane breakdown",
};

/* ------------------------------------------------------------------ */
/* Canada                                                               */
/* ------------------------------------------------------------------ */
const CA = { name: "Canada", path: "/ca" };
const caProcess = process("Canada's Anti-Spam Legislation (CASL)", "Canadian dollars");
const caCompare = compare("HomeStars and other directories");

export const caHub: LandingDoc = {
  slug: "ca",
  path: "/ca",
  title: "Roofing Marketing Canada: Leads for Canadian Roofers",
  description:
    "Roofing marketing for Canadian roofers: digital marketing, Facebook ads and owned lead systems for shingle, hail and snow work, with CASL-ready follow-up.",
  eyebrow: "Roofing marketing Canada",
  h1: "Roofing Marketing Canada: Digital Marketing for Roofing Companies",
  intro:
    "Canadian roofing has a short, busy season in much of the country, asphalt shingles on most homes, ice dams and snow in winter, and hail in the Prairies. We build an acquisition system the roofer owns, with consent for follow-up collected the way CASL expects.",
  heroPoints: ["Replacement and hail repair offers", "Consent built for CASL", "Ads, pages and data in your own accounts"],
  market: "Canada",
  country: "Canada",
  serviceType: "Roofing marketing and lead generation, Canada",
  breadcrumb: "Canada",
  breadcrumbs: [IN_HUB, CA],
  stats: US_STATS,
  answer: {
    q: "What is the best digital marketing for roofing companies in Canada?",
    a: "For most Canadian roofing companies, the best mix is Facebook and Instagram ads under their own name for replacements and hail repairs, a landing page that collects consent under CASL and checks phone numbers, and follow-up within minutes, with budgets timed to the local roofing season and the spring rush.",
  },
  problems: {
    title: "Why Canadian roofers struggle to fill the season",
    intro: "The season is short in much of the country, so every week counts.",
    cards: [
      { icon: "clock", title: "Short season", text: "In much of Canada, most replacements happen between spring and late fall." },
      { icon: "storm", title: "Hail and ice", text: "Prairie hail and winter ice dams bring sudden repair demand." },
      { icon: "shield", title: "CASL consent", text: "Commercial texts and emails need consent, so forms must be built right." },
      { icon: "users", title: "Directory leads", text: "Directories send the same homeowner to several roofers." },
    ],
  },
  features: {
    eyebrow: "How we target Canadian work",
    title: "Built for the Canadian roofing season",
    intro: "Book the season early, then keep the calendar full.",
    cards: [
      { icon: "building", title: "Shingle replacements", text: "Replacement offers with your finished roofs, launched before the season starts." },
      { icon: "storm", title: "Hail repair campaigns", text: "Ready to launch in neighbourhoods a hailstorm hits." },
      { icon: "shield", title: "CASL-ready forms", text: "Clear consent wording and records for follow-up messages." },
      { icon: "map", title: "City and region targeting", text: "Ads reach only the cities and neighbourhoods your crews cover." },
    ],
  },
  proofTitle: "Published results (US campaigns)",
  proofIntro: PROOF_NOTE,
  proofSlugs: US_PROOF,
  process: caProcess,
  compare: caCompare,
  guide: [
    {
      id: "ca-market",
      title: "The Canadian roofing market in short",
      body: [
        "Most Canadian homes have asphalt shingle roofs, with metal growing in popularity. Winter brings snow loads and ice dams, while the Prairies, and Calgary in particular, see frequent summer hail. In much of the country, roofing season runs from spring to late fall, so booking replacements early matters.",
        "Many homeowners look for membership of a recognized association such as the [Canadian Roofing Contractors Association](https://www.roofingcanada.com/), and for reviews. In Quebec, commercial advertising generally has to be in French, so campaigns there run in French.",
      ],
    },
    {
      id: "ca-cities",
      title: "Canadian city pages",
      body: ["Each city page covers the local roofs, weather and neighbourhoods we target."],
      table: {
        head: ["City", "Page", "Typical work"],
        rows: [
          ["Toronto", "[Roofing leads Toronto](/ca/toronto)", "Shingle replacements across the GTA, ice dam and leak repairs"],
          ["Calgary", "[Roofing leads Calgary](/ca/calgary)", "Hail damage repairs and impact-resistant replacements"],
          ["Vancouver", "[Roofing leads Vancouver](/ca/vancouver)", "Rain and moss, cedar and asphalt replacements"],
        ],
      },
    },
    {
      id: "ca-casl",
      title: "CASL: what your lead form needs",
      body: [
        "Canada's Anti-Spam Legislation covers commercial electronic messages, including texts and emails. In general they need consent, must identify the sender and must include an unsubscribe option. The [CRTC](https://crtc.gc.ca/eng/internet/anti.htm) publishes guidance.",
      ],
      steps: [
        "**Identify your company** on the form and in every message.",
        "**Ask for consent** for follow-up texts and emails, with an unticked box.",
        "**Reply about the quote they asked for** quickly.",
        "**Include an unsubscribe option** in every commercial message.",
        "**Keep consent records** with the date and form in your CRM.",
      ],
    },
    {
      id: "ca-proof",
      title: "Our results so far",
      body: ["All of our published case studies are US campaigns, such as a Dallas roofer who closed [$127,500 and 34 installs in about 60 days](/case-studies/dallas-roofer-127500-closed-34-installs). We do not quote US costs as a Canadian forecast. The method is the same one behind [digital marketing for roofing companies](/blog/digital-marketing-for-roofing-companies)."],
    },
  ],
  faqs: [
    { q: "Do Facebook ads work for roofing companies in Canada?", a: "They can, when the ad makes a specific offer, shows real finished roofs and sends people to a matching page, and when someone calls back quickly. Our published results are US campaigns, so we do not quote a Canadian cost per lead, but the method is the same." },
    { q: "Do I need consent to text roofing leads in Canada?", a: "Commercial texts and emails are generally covered by CASL, which requires consent, sender identification and an unsubscribe option. Our forms ask for consent clearly and record it, but please confirm your process with CRTC guidance or your adviser." },
    { q: "When should Canadian roofers start advertising?", a: "Before the season starts. Replacement campaigns launched in late winter and early spring help book the calendar before the rush, and hail repair campaigns should be ready for summer storms in the Prairies." },
    { q: "Can you run ads in French for Quebec?", a: "Yes. In Quebec, commercial advertising generally has to be in French, so campaigns, landing pages and follow-up messages there are written in French. Please confirm the language requirements that apply to your business." },
    { q: "Which Canadian cities do you have pages for?", a: "Toronto, Calgary and Vancouver have their own pages, and campaigns can run anywhere in Canada. More city and provincial pages, such as Edmonton, Ottawa and Montreal, will follow as the Canadian work grows." },
  ],
  related: [
    { href: "/ca/toronto", label: "Roofing leads Toronto", text: "GTA replacements and ice dams" },
    { href: "/ca/calgary", label: "Roofing leads Calgary", text: "Hail damage work" },
    { href: "/ca/vancouver", label: "Roofing leads Vancouver", text: "Rain, moss and replacements" },
    { href: "/international", label: "All international markets", text: "UK, Australia, Canada, Germany, UAE" },
  ],
  updated: UPDATED,
  formTitle: "Get your free Canadian market breakdown",
};

export const toronto: LandingDoc = {
  slug: "toronto",
  path: "/ca/toronto",
  title: "Roofing Leads Toronto: Leads for GTA Roofers",
  description:
    "Roofing leads in Toronto and the GTA for roofers: shingle replacements, ice dam and leak repairs, from ads under your own name with CASL-ready follow-up.",
  eyebrow: "Roofing leads Toronto",
  h1: "Roofing Leads in Toronto and the GTA for Roofing Companies",
  intro:
    "The Greater Toronto Area combines older homes in the city with large suburbs across Peel, York, Durham and Halton. Freeze-thaw winters, ice dams and an asphalt shingle roof on most homes make replacements and leak repairs the core work.",
  heroPoints: ["Shingle replacement offers", "Targeting across Toronto and the GTA", "CASL-ready follow-up"],
  market: "Toronto, Canada",
  country: "Canada",
  areaCity: { name: "Toronto", state: "Ontario" },
  serviceType: "Roofing lead generation, Toronto",
  breadcrumb: "Toronto",
  breadcrumbs: [IN_HUB, CA, { name: "Toronto", path: "/ca/toronto" }],
  stats: US_STATS,
  answer: {
    q: "How do Toronto roofers get more roofing leads?",
    a: "Toronto roofers get more leads by running ads under their own name to the parts of the GTA they cover, with a shingle replacement offer launched before the spring rush and a leak and ice dam repair offer in winter, then replying within minutes and collecting consent for follow-up under CASL.",
  },
  problems: {
    title: "What shapes roofing demand in Toronto",
    intro: "Winter damage, a spring rush and a very large region.",
    cards: [
      { icon: "storm", title: "Freeze-thaw winters", text: "Ice dams and freeze-thaw cycles cause leaks that show up in winter and spring." },
      { icon: "clock", title: "Spring rush", text: "Many homeowners wait until spring, then everyone calls at once." },
      { icon: "map", title: "A huge region", text: "The GTA spans Toronto, Peel, York, Durham and Halton; targeting must follow your crews." },
      { icon: "users", title: "Many competitors", text: "Homeowners compare several quotes, so speed and proof matter." },
    ],
  },
  features: {
    eyebrow: "Toronto targeting",
    title: "Built around the GTA",
    intro: "Split the region by the areas your crews reach.",
    cards: [
      { icon: "building", title: "Shingle replacements", text: "Replacement offers launched early to book the season." },
      { icon: "storm", title: "Ice dam and leak repairs", text: "A winter repair offer for urgent calls." },
      { icon: "map", title: "Region ad sets", text: "Separate ad sets for Toronto, Peel, York, Durham or Halton." },
      { icon: "shield", title: "CASL consent", text: "Consent for follow-up recorded with every lead." },
    ],
  },
  proofTitle: "Published results (US campaigns)",
  proofIntro: PROOF_NOTE,
  proofSlugs: US_PROOF,
  process: caProcess,
  compare: caCompare,
  guide: [
    {
      id: "toronto-work",
      title: "The roofing work Toronto homeowners ask for",
      body: [
        "Most homes across the GTA have asphalt shingle roofs. Freeze-thaw cycles and ice dams cause many of the leaks, which show up in winter and early spring, and many homeowners plan replacements for the warmer months. That makes two offers: a winter repair offer and a replacement offer launched before the spring rush.",
        "Ontario does not have a provincial licence for roofers, so homeowners lean on reviews, warranties and proof of insurance and WSIB coverage. Putting those on your landing page answers their questions before the call.",
      ],
    },
    {
      id: "toronto-areas",
      title: "How we split the GTA",
      body: ["The GTA is too big for one campaign. Each region runs as its own ad set."],
      table: {
        head: ["Area", "Includes", "Notes"],
        rows: [
          ["City of Toronto", "Old Toronto, Etobicoke, North York, Scarborough, East York, York", "Older homes, tight access"],
          ["Peel", "Mississauga, Brampton, Caledon", "Large suburbs"],
          ["York", "Vaughan, Markham, Richmond Hill and more", "Newer suburbs"],
          ["Durham and Halton", "Pickering, Ajax, Oshawa; Oakville, Burlington, Milton", "Travel time from your yard matters"],
        ],
      },
    },
    {
      id: "toronto-proof",
      title: "Our results so far",
      body: ["Our published case studies are US campaigns, including [1,480 leads over five months](/case-studies/1480-roofing-leads-4-77-cpl). We do not quote US numbers for Toronto. See [roofing marketing Canada](/ca) for the Canadian approach and CASL."],
    },
  ],
  faqs: [
    { q: "Which parts of the GTA can you target?", a: "Any of them: the City of Toronto, Peel, York, Durham, Halton or just the neighbourhoods your crews cover. Each area can run as its own ad set so you can compare which ones bring inspections and signed jobs." },
    { q: "When should Toronto roofers advertise replacements?", a: "Before the spring rush. Launching a replacement offer in late winter helps fill the calendar before competitors get busy, while a leak and ice dam repair offer brings in urgent work through the winter." },
    { q: "Do roofers need a licence in Ontario?", a: "Ontario does not have a provincial licence for roofers, so homeowners rely on reviews, warranties and proof of insurance and WSIB coverage. Showing those on your landing page builds trust. Please check any local requirements that apply to you." },
    { q: "Do you have Toronto case studies?", a: "Not yet. All of our published case studies are US campaigns. They show what the system has done in the US but are not a Toronto forecast, and we will add Canadian results as we publish them." },
    { q: "How do you handle CASL for texts?", a: "The form asks for consent to follow-up texts and emails in plain words and records it in your CRM, and every message identifies your company and includes an unsubscribe option. Please confirm your process against CRTC guidance." },
  ],
  related: [
    { href: "/ca", label: "Roofing marketing Canada", text: "The Canadian approach and CASL" },
    { href: "/ca/calgary", label: "Roofing leads Calgary", text: "Hail damage work" },
    { href: "/ca/vancouver", label: "Roofing leads Vancouver", text: "Rain and moss" },
    { href: "/roof-replacement-leads", label: "Roof replacement leads", text: "How replacement campaigns work" },
  ],
  updated: UPDATED,
  formTitle: "Get your free Toronto breakdown",
};

export const calgary: LandingDoc = {
  slug: "calgary",
  path: "/ca/calgary",
  title: "Roofing Leads Calgary: Hail Damage Leads for Roofers",
  description:
    "Roofing leads in Calgary for roofers: hail damage repairs and impact-resistant roof replacements, from ads under your own name with CASL-ready follow-up.",
  eyebrow: "Roofing leads Calgary",
  h1: "Roofing Leads in Calgary for Roofing Companies",
  intro:
    "Calgary sits in one of the most hail-prone parts of Canada, and summer hailstorms there have caused some of the largest insured losses in Canadian history. That makes hail damage repairs and impact-resistant replacements the core of a Calgary roofing campaign.",
  heroPoints: ["Hail damage campaigns ready to launch", "Impact-resistant replacement offers", "Neighbourhood-level targeting"],
  market: "Calgary, Canada",
  country: "Canada",
  areaCity: { name: "Calgary", state: "Alberta" },
  serviceType: "Roofing lead generation, Calgary",
  breadcrumb: "Calgary",
  breadcrumbs: [IN_HUB, CA, { name: "Calgary", path: "/ca/calgary" }],
  stats: US_STATS,
  answer: {
    q: "How do Calgary roofers get more roofing leads?",
    a: "Calgary roofers get more leads by having a hail damage campaign ready before summer, launching it in the neighbourhoods a storm hits, and running impact-resistant replacement offers the rest of the season, all under their own name with follow-up within minutes and consent collected under CASL.",
  },
  problems: {
    title: "What shapes roofing demand in Calgary",
    intro: "Hail decides the year.",
    cards: [
      { icon: "storm", title: "Summer hail", text: "Severe hailstorms can damage roofs across whole neighbourhoods in minutes." },
      { icon: "clock", title: "Post-storm rush", text: "After a storm, every roofer in the city is chasing the same homeowners." },
      { icon: "users", title: "Out-of-town crews", text: "Big storms attract crews from elsewhere, so local trust matters." },
      { icon: "wallet", title: "Insurance decisions", text: "Many homeowners wait on their insurer before signing." },
    ],
  },
  features: {
    eyebrow: "Calgary targeting",
    title: "Built for hail",
    intro: "Ready before the storm, focused on the neighbourhoods it hits.",
    cards: [
      { icon: "storm", title: "Hail campaigns", text: "Built in advance and launched in affected neighbourhoods after a storm." },
      { icon: "building", title: "Impact-resistant roofs", text: "Replacement offers for impact-resistant shingles and metal." },
      { icon: "shield", title: "Local proof", text: "Your local reviews and finished roofs, to stand out from out-of-town crews." },
      { icon: "repeat", title: "Long follow-up", text: "Weeks of follow-up while homeowners deal with insurance." },
    ],
  },
  proofTitle: "Published results (US campaigns)",
  proofIntro: PROOF_NOTE,
  proofSlugs: US_PROOF,
  process: caProcess,
  compare: caCompare,
  guide: [
    {
      id: "calgary-work",
      title: "Hail and roofing in Calgary",
      body: [
        "Calgary and the surrounding area see frequent summer hailstorms, and several of them rank among the most costly insured weather events in Canada. After a big storm, roofs across whole neighbourhoods need inspection, repair or replacement, often through an insurance claim.",
        "Many homeowners now ask about impact-resistant roofing when they replace, and the City of Calgary has run a rebate program for impact-resistant roofing. Check the City's current programs before mentioning any rebate in your ads.",
      ],
    },
    {
      id: "calgary-storm",
      title: "A hail-ready campaign for Calgary",
      body: ["Most roofers lose hail work because they start advertising days after the storm."],
      steps: [
        "**Build the hail ad and page before summer**, with photos of your own hail repairs.",
        "**Watch Environment Canada warnings** when storms are forecast.",
        "**Launch in the affected neighbourhoods** as soon as the storm passes.",
        "**Sort urgent leaks from inspection requests** on the form.",
        "**Follow up for weeks**, because insurance decisions take time.",
      ],
    },
    {
      id: "calgary-proof",
      title: "Our results so far",
      body: ["Our published case studies are US campaigns, including [storm and hail campaigns](/storm-damage-leads) in Texas. We do not quote US numbers for Calgary. See [roofing marketing Canada](/ca) for the Canadian approach and CASL."],
    },
  ],
  faqs: [
    { q: "When is hail season in Calgary?", a: "Calgary's hail season is in the summer months, when severe thunderstorms are most common. Hail campaigns should be built before then so they can launch in affected neighbourhoods as soon as a storm passes." },
    { q: "Can you target only the neighbourhoods a storm hit?", a: "Yes. After a storm, the campaign can focus on the communities and postcodes that were hit, so the budget goes to homeowners who are most likely to need an inspection or repair." },
    { q: "Should I advertise impact-resistant roofing?", a: "Many Calgary homeowners ask about impact-resistant shingles or metal when they replace after hail, so it is a strong offer. If you mention a City of Calgary rebate, check the current program details first." },
    { q: "Do you have Calgary case studies?", a: "Not yet. All of our published case studies are US campaigns, including storm work in Texas. They are not a Calgary forecast, and we will add Canadian results as we publish them." },
    { q: "How do I compete with out-of-town storm crews?", a: "Lead with local proof: your reviews, your finished roofs in Calgary neighbourhoods and your warranty. Homeowners worried about out-of-town crews respond to a company that will still be there next year." },
  ],
  related: [
    { href: "/ca", label: "Roofing marketing Canada", text: "The Canadian approach and CASL" },
    { href: "/ca/toronto", label: "Roofing leads Toronto", text: "GTA replacements" },
    { href: "/ca/vancouver", label: "Roofing leads Vancouver", text: "Rain and moss" },
    { href: "/storm-damage-leads", label: "Storm damage leads", text: "How storm campaigns work" },
  ],
  updated: UPDATED,
  formTitle: "Get your free Calgary breakdown",
};

export const vancouver: LandingDoc = {
  slug: "vancouver",
  path: "/ca/vancouver",
  title: "Roofing Leads Vancouver: Leads for Vancouver Roofers",
  description:
    "Roofing leads in Vancouver and the Lower Mainland for roofers: rain and moss repairs, cedar and asphalt replacements, from ads under your own name.",
  eyebrow: "Roofing leads Vancouver",
  h1: "Roofing Leads in Vancouver for Roofing Companies",
  intro:
    "Vancouver's wet coastal climate is hard on roofs. Long rainy seasons, moss and constant moisture wear out asphalt shingles and cedar shakes, so leak repairs, moss treatment and full replacements are the steady work across the Lower Mainland.",
  heroPoints: ["Rainy-season repair offers", "Replacement offers for cedar and asphalt", "Targeting across the Lower Mainland"],
  market: "Vancouver, Canada",
  country: "Canada",
  areaCity: { name: "Vancouver", state: "British Columbia" },
  serviceType: "Roofing lead generation, Vancouver",
  breadcrumb: "Vancouver",
  breadcrumbs: [IN_HUB, CA, { name: "Vancouver", path: "/ca/vancouver" }],
  stats: US_STATS,
  answer: {
    q: "How do Vancouver roofers get more roofing leads?",
    a: "Vancouver roofers get more leads by running ads under their own name across the parts of the Lower Mainland they cover, with leak repair and moss offers for the rainy season and replacement offers for the drier months, then replying within minutes and collecting consent for follow-up under CASL.",
  },
  problems: {
    title: "What shapes roofing demand in Vancouver",
    intro: "Rain, moss and a spread-out region.",
    cards: [
      { icon: "storm", title: "Long rainy season", text: "Months of rain turn small faults into leaks." },
      { icon: "layers", title: "Moss and moisture", text: "Moss and damp shorten the life of shingles and cedar shakes." },
      { icon: "map", title: "Spread-out region", text: "The Lower Mainland runs from the North Shore to the Fraser Valley." },
      { icon: "clock", title: "Short dry season", text: "Replacements cluster in the drier months, so booking early matters." },
    ],
  },
  features: {
    eyebrow: "Vancouver targeting",
    title: "Built for a wet climate",
    intro: "Repairs in the rain, replacements in the dry months.",
    cards: [
      { icon: "storm", title: "Leak repair offer", text: "A rainy-season repair campaign for urgent calls." },
      { icon: "layers", title: "Moss treatment", text: "Moss removal and treatment offers with before and after photos." },
      { icon: "building", title: "Replacements", text: "Asphalt and cedar replacements booked for the drier months." },
      { icon: "shield", title: "Trust signals", text: "Show memberships, warranties and reviews on the landing page." },
    ],
  },
  proofTitle: "Published results (US campaigns)",
  proofIntro: PROOF_NOTE,
  proofSlugs: US_PROOF,
  process: caProcess,
  compare: caCompare,
  guide: [
    {
      id: "vancouver-work",
      title: "The roofing work Vancouver homeowners ask for",
      body: [
        "Vancouver and the Lower Mainland have a wet coastal climate, with most rain falling from fall to spring. Moss, damp and long wet spells shorten the life of asphalt shingle and cedar shake roofs, so leak repairs, moss treatment and replacements are the core work.",
        "In British Columbia, the [Roofing Contractors Association of British Columbia](https://www.rcabc.org/) runs the RoofStar guarantee program, and many homeowners look for membership and warranties. Showing them on the landing page answers trust questions early.",
      ],
    },
    {
      id: "vancouver-plan",
      title: "A simple year-round plan for Vancouver",
      body: ["Match the offer to the weather."],
      table: {
        head: ["Season", "Main offer", "Why"],
        rows: [
          ["Fall and winter", "Leak repairs and inspections", "The rainy season exposes faults"],
          ["Late winter and spring", "Replacement quotes and moss treatment", "Book the dry-season calendar early"],
          ["Summer", "Full replacements", "The driest months for replacements"],
        ],
      },
    },
    {
      id: "vancouver-proof",
      title: "Our results so far",
      body: ["Our published case studies are US campaigns, including [825 verified leads in five weeks](/case-studies/825-verified-roofing-leads-4-95-cpl). We do not quote US numbers for Vancouver. See [roofing marketing Canada](/ca) for the Canadian approach and CASL."],
    },
  ],
  faqs: [
    { q: "Which areas of the Lower Mainland can you target?", a: "Any areas your crews cover, such as Vancouver, Burnaby, Richmond, Surrey, the North Shore or further into the Fraser Valley. Each area can run as its own ad set so you can see which ones bring inspections and signed jobs." },
    { q: "When should Vancouver roofers advertise replacements?", a: "Start in late winter and spring, so replacements are booked for the drier summer months. In the rainy season, a leak repair offer brings urgent work and new customers who may need a replacement later." },
    { q: "Do moss treatment ads work?", a: "Moss is a common problem on Vancouver roofs, and before and after photos make the result easy to see, so moss treatment can be a good entry offer that leads to repairs or replacements." },
    { q: "Do you have Vancouver case studies?", a: "Not yet. Our published case studies are US campaigns. They show what the system has done in the US, but they are not a Vancouver forecast, and we will add Canadian results as we publish them." },
    { q: "Should I mention RoofStar on my landing page?", a: "If your company offers RoofStar-guaranteed work through the RCABC, mentioning it on the landing page builds trust. Please confirm with the RCABC how the guarantee and membership can be described." },
  ],
  related: [
    { href: "/ca", label: "Roofing marketing Canada", text: "The Canadian approach and CASL" },
    { href: "/ca/toronto", label: "Roofing leads Toronto", text: "GTA replacements" },
    { href: "/ca/calgary", label: "Roofing leads Calgary", text: "Hail damage work" },
    { href: "/roof-repair-leads", label: "Roof repair leads", text: "How repair campaigns work" },
  ],
  updated: UPDATED,
  formTitle: "Get your free Vancouver breakdown",
};

/* ------------------------------------------------------------------ */
/* United Arab Emirates                                                 */
/* ------------------------------------------------------------------ */
const AE = { name: "UAE", path: "/ae" };
const aeProcess = process("the UAE PDPL (Federal Decree-Law No. 45 of 2021)", "UAE dirhams");
const aeCompare = compare("online directories and classified sites");

export const aeHub: LandingDoc = {
  slug: "ae",
  path: "/ae",
  title: "Roofing Marketing UAE: Leads for Roofing Contractors",
  description:
    "Roofing marketing in the UAE for roofing and waterproofing contractors: Facebook and Instagram ads and owned lead systems for villa and commercial roofs.",
  eyebrow: "Roofing marketing UAE",
  h1: "Roofing Marketing UAE: Leads for Roofing and Waterproofing Contractors",
  intro:
    "Roofing in the UAE is mostly flat concrete roofs, where the work is waterproofing, insulation against extreme heat and roof membranes, plus pitched and metal roofs on some villas and industrial buildings. We build an acquisition system the contractor owns, for villa owners, property managers and businesses.",
  heroPoints: ["Offers for waterproofing, insulation and roof repairs", "Ads in English and Arabic", "Leads that go to your company only"],
  market: "United Arab Emirates",
  country: "United Arab Emirates",
  serviceType: "Roofing marketing and lead generation, UAE",
  breadcrumb: "UAE",
  breadcrumbs: [IN_HUB, AE],
  stats: US_STATS,
  answer: {
    q: "How do roofing contractors in the UAE get more leads?",
    a: "Roofing and waterproofing contractors in the UAE get more leads by running Facebook and Instagram ads under their own name to villa owners and property managers in the areas they serve, with offers for roof waterproofing, heat insulation and leak repairs, in English and Arabic, then replying within minutes.",
  },
  problems: {
    title: "Why roofing contractors in the UAE struggle to get steady leads",
    intro: "Most demand is quiet until heat or rain exposes a problem.",
    cards: [
      { icon: "storm", title: "Rare but heavy rain", text: "Most of the year is dry, so leaks show up all at once when heavy rain comes." },
      { icon: "zap", title: "Extreme heat", text: "Heat breaks down membranes and coatings, and owners want cooler homes." },
      { icon: "users", title: "Many small contractors", text: "Homeowners compare many quotes, often on price." },
      { icon: "building", title: "Different buyers", text: "Villa owners, property managers and businesses each need a different offer." },
    ],
  },
  features: {
    eyebrow: "How we target UAE work",
    title: "Built for flat roofs and extreme heat",
    intro: "Waterproofing, insulation and repairs, aimed at the right buyer.",
    cards: [
      { icon: "layers", title: "Roof waterproofing", text: "Membrane and coating offers for villa and building roofs." },
      { icon: "zap", title: "Heat insulation", text: "Insulation and reflective coating offers for cooler homes." },
      { icon: "storm", title: "Rain-ready campaigns", text: "Leak repair ads ready to launch when heavy rain is forecast." },
      { icon: "map", title: "Community targeting", text: "Ads aimed at the communities and areas you serve." },
    ],
  },
  proofTitle: "Published results (US campaigns)",
  proofIntro: PROOF_NOTE,
  proofSlugs: US_PROOF,
  process: aeProcess,
  compare: aeCompare,
  guide: [
    {
      id: "ae-market",
      title: "The UAE roofing market in short",
      body: [
        "Most buildings in the UAE have flat concrete roofs. The main roofing work is waterproofing with membranes and coatings, thermal insulation against extreme summer heat, and repairs, with sandwich panel and metal roofs common on warehouses and some villas. Heat breaks down roof coatings over time, which creates steady maintenance demand.",
        "Rain is rare but can be intense. In April 2024 the UAE recorded its heaviest rainfall in 75 years, according to the National Center of Meteorology, and many roofs leaked at once. A leak repair campaign that is ready to launch when heavy rain is forecast is worth having.",
      ],
    },
    {
      id: "ae-cities",
      title: "UAE city pages",
      body: ["Each city page covers the local buildings and the areas we target."],
      table: {
        head: ["City", "Page", "Typical work"],
        rows: [
          ["Dubai", "[Roofing contractors leads Dubai](/ae/dubai)", "Villa roof waterproofing, insulation and leak repairs"],
          ["Abu Dhabi", "[Roofing contractors leads Abu Dhabi](/ae/abu-dhabi)", "Waterproofing and insulation for villas and buildings"],
        ],
      },
    },
    {
      id: "ae-data",
      title: "Personal data rules for UAE lead forms",
      body: [
        "Federal Decree-Law No. 45 of 2021 on the Protection of Personal Data (PDPL) sets out how businesses collect and use personal data in the UAE, outside financial free zones that have their own rules. A clear notice on the form about who you are and how you will contact the person is a good start. This is a summary, not legal advice.",
      ],
      steps: [
        "**Name your company and trade licence** on the landing page.",
        "**Explain how you will contact them**, by call, WhatsApp, text or email.",
        "**Ask for consent** for follow-up messages in plain words.",
        "**Reply quickly** about the inspection or quote they asked for.",
        "**Keep records** of consent in your CRM.",
      ],
    },
    {
      id: "ae-proof",
      title: "Our results so far",
      body: ["All of our published case studies are US campaigns, such as [850 leads in 8 days for a Texas roofer](/case-studies/texas-850-roofing-leads-8-days-7-60). We do not quote US costs as a UAE forecast. The method is the same one behind [Facebook ads for roofers](/facebook-ads-for-roofers)."],
    },
  ],
  faqs: [
    { q: "Do Facebook and Instagram ads work for roofing contractors in the UAE?", a: "They can, because villa owners and property managers use both platforms. The ad needs a specific offer such as waterproofing or insulation, real finished jobs and a matching page. Our published results are US campaigns, so we do not quote a UAE cost per lead." },
    { q: "Can ads run in Arabic and English?", a: "Yes. Campaigns, landing pages and follow-up messages can run in English, Arabic or both, depending on who you serve. Separate ad versions let you see which language brings more inspection requests." },
    { q: "When is the best time to advertise roof waterproofing?", a: "Before and during the cooler months, so work is done before heavy rain, and right away when heavy rain is forecast. Heat insulation and coating offers suit the run-up to summer, when owners want cooler homes." },
    { q: "Can follow-up use WhatsApp?", a: "Many UAE homeowners prefer WhatsApp. Follow-up can include WhatsApp messages alongside calls, texts and email, as long as the form explains how you will contact them and you have their agreement." },
    { q: "Which UAE cities do you have pages for?", a: "Dubai and Abu Dhabi have their own pages, and campaigns can run anywhere in the UAE, including Sharjah and the other emirates. More pages will follow as the UAE work grows." },
  ],
  related: [
    { href: "/ae/dubai", label: "Roofing leads Dubai", text: "Villa waterproofing and insulation" },
    { href: "/ae/abu-dhabi", label: "Roofing leads Abu Dhabi", text: "Waterproofing and insulation" },
    { href: "/international", label: "All international markets", text: "UK, Australia, Canada, Germany, UAE" },
    { href: "/facebook-ads-for-roofers", label: "Facebook ads for roofers", text: "The ad system we use" },
  ],
  updated: UPDATED,
  formTitle: "Get your free UAE market breakdown",
};

export const dubai: LandingDoc = {
  slug: "dubai",
  path: "/ae/dubai",
  title: "Roofing Leads Dubai: Leads for Roofing Contractors",
  description:
    "Leads for roofing and waterproofing contractors in Dubai: villa roof waterproofing, heat insulation and leak repairs, from ads under your own name.",
  eyebrow: "Roofing leads Dubai",
  h1: "Roofing and Waterproofing Leads in Dubai for Contractors",
  intro:
    "Dubai's villa communities and buildings mostly have flat concrete roofs, exposed to some of the hottest summers anywhere and to rare but heavy rain. Roof waterproofing, heat insulation and leak repairs are the work villa owners and property managers ask for.",
  heroPoints: ["Waterproofing and insulation offers", "Targeting by community and area", "Ads in English and Arabic"],
  market: "Dubai, UAE",
  country: "United Arab Emirates",
  areaCity: { name: "Dubai", state: "Emirate of Dubai" },
  serviceType: "Roofing and waterproofing lead generation, Dubai",
  breadcrumb: "Dubai",
  breadcrumbs: [IN_HUB, AE, { name: "Dubai", path: "/ae/dubai" }],
  stats: US_STATS,
  answer: {
    q: "How do roofing contractors in Dubai get more leads?",
    a: "Roofing and waterproofing contractors in Dubai get more leads by running ads under their own name to villa owners and property managers in the communities they serve, with offers for roof waterproofing, heat insulation and leak repairs, in English and Arabic, and by replying within minutes by call or WhatsApp.",
  },
  problems: {
    title: "What shapes roofing demand in Dubai",
    intro: "Heat all summer, then sudden rain.",
    cards: [
      { icon: "zap", title: "Extreme summer heat", text: "Heat breaks down membranes and coatings and pushes up cooling bills." },
      { icon: "storm", title: "Sudden heavy rain", text: "Leaks appear all at once when heavy rain comes, as in April 2024." },
      { icon: "building", title: "Villa communities", text: "Large villa communities each have their own owners and managers." },
      { icon: "users", title: "Many small contractors", text: "Owners compare many quotes, so trust and speed decide." },
    ],
  },
  features: {
    eyebrow: "Dubai targeting",
    title: "Built for Dubai villas and buildings",
    intro: "Offers for owners and for property managers.",
    cards: [
      { icon: "layers", title: "Roof waterproofing", text: "Membrane and coating offers with photos of finished villa roofs." },
      { icon: "zap", title: "Heat insulation", text: "Insulation and reflective coating offers before summer." },
      { icon: "storm", title: "Rain-ready leak repairs", text: "A campaign ready to launch when heavy rain is forecast." },
      { icon: "repeat", title: "WhatsApp follow-up", text: "Replies by call, WhatsApp or text within minutes." },
    ],
  },
  proofTitle: "Published results (US campaigns)",
  proofIntro: PROOF_NOTE,
  proofSlugs: US_PROOF,
  process: aeProcess,
  compare: aeCompare,
  guide: [
    {
      id: "dubai-work",
      title: "The roofing work Dubai owners ask for",
      body: [
        "Most villas and buildings in Dubai have flat concrete roofs. Over the years, heat breaks down waterproofing membranes and coatings, so the steady work is re-waterproofing, thermal insulation and repairs. After the heavy rain of April 2024, many owners also learned where their roofs leaked.",
        "Villa owners and property managers buy differently. Owners respond to clear offers with photos of finished villa roofs, while property managers want reliability, documentation and the ability to handle several units. Separate campaigns work better than one generic ad.",
      ],
    },
    {
      id: "dubai-buyers",
      title: "Two buyers, two campaigns",
      body: ["Run separate offers for villa owners and for property managers."],
      table: {
        head: ["Buyer", "What they want", "Offer that fits"],
        rows: [
          ["Villa owners", "A dry, cooler home and a fair price", "Roof waterproofing or insulation for one villa"],
          ["Property managers and owners' associations", "Reliable work across several units, with documentation", "Inspection and maintenance plans"],
          ["Businesses and warehouses", "Minimal downtime", "Roof repair and waterproofing scheduled around operations"],
        ],
      },
    },
    {
      id: "dubai-proof",
      title: "Our results so far",
      body: ["Our published case studies are US campaigns, including a [Dallas roofer who closed $127,500 in about 60 days](/case-studies/dallas-roofer-127500-closed-34-installs). We do not quote US numbers for Dubai. See [roofing marketing UAE](/ae) for the UAE approach and data rules."],
    },
  ],
  faqs: [
    { q: "Which Dubai areas can you target?", a: "Any communities and areas you serve, from established villa communities to newer developments. Each group of areas can run as its own ad set, so you can see which ones bring inspection requests and signed jobs." },
    { q: "What roofing offers work in Dubai?", a: "Roof waterproofing, heat insulation and reflective coatings, and leak repairs are the main offers, because most roofs are flat concrete exposed to extreme heat and occasional heavy rain. The best mix depends on the work your team wants." },
    { q: "Should ads be in English or Arabic?", a: "Often both. Dubai has a mix of residents, so running English and Arabic versions and comparing results is the practical approach. Landing pages and follow-up messages can match the language of the ad." },
    { q: "Do you have Dubai case studies?", a: "Not yet. All of our published case studies are US campaigns. They show what the system has done in the US but are not a Dubai forecast, and we will add UAE results as we publish them." },
    { q: "Can follow-up happen on WhatsApp?", a: "Yes. Many owners in Dubai prefer WhatsApp, so follow-up can include it alongside calls and email, as long as the form explains how you will contact them and records their agreement." },
  ],
  related: [
    { href: "/ae", label: "Roofing marketing UAE", text: "The UAE approach and data rules" },
    { href: "/ae/abu-dhabi", label: "Roofing leads Abu Dhabi", text: "Waterproofing and insulation" },
    { href: "/international", label: "All international markets", text: "UK, Australia, Canada, Germany, UAE" },
    { href: "/roofing-landing-pages", label: "Roofing landing pages", text: "Pages built for one offer" },
  ],
  updated: UPDATED,
  formTitle: "Get your free Dubai breakdown",
};

export const abuDhabi: LandingDoc = {
  slug: "abu-dhabi",
  path: "/ae/abu-dhabi",
  title: "Roofing Leads Abu Dhabi: Leads for Roofing Contractors",
  description:
    "Leads for roofing and waterproofing contractors in Abu Dhabi: villa and building waterproofing, heat insulation and repairs, from ads under your own name.",
  eyebrow: "Roofing leads Abu Dhabi",
  h1: "Roofing and Waterproofing Leads in Abu Dhabi for Contractors",
  intro:
    "Abu Dhabi's villas and buildings face the same extreme heat and occasional heavy rain as the rest of the UAE, and the emirate's Estidama program puts weight on energy-efficient buildings. Waterproofing, insulation and repairs are the core work for roofing contractors here.",
  heroPoints: ["Waterproofing and insulation offers", "Targeting across Abu Dhabi and Al Ain", "Ads in English and Arabic"],
  market: "Abu Dhabi, UAE",
  country: "United Arab Emirates",
  areaCity: { name: "Abu Dhabi", state: "Emirate of Abu Dhabi" },
  serviceType: "Roofing and waterproofing lead generation, Abu Dhabi",
  breadcrumb: "Abu Dhabi",
  breadcrumbs: [IN_HUB, AE, { name: "Abu Dhabi", path: "/ae/abu-dhabi" }],
  stats: US_STATS,
  answer: {
    q: "How do roofing contractors in Abu Dhabi get more leads?",
    a: "Roofing and waterproofing contractors in Abu Dhabi get more leads by running ads under their own name to villa owners, property managers and businesses in the areas they serve, with offers for waterproofing, heat insulation and repairs, in English and Arabic, then replying within minutes by call or WhatsApp.",
  },
  problems: {
    title: "What shapes roofing demand in Abu Dhabi",
    intro: "Heat, rare rain and a focus on efficient buildings.",
    cards: [
      { icon: "zap", title: "Extreme heat", text: "Heat breaks down roof coatings and pushes up cooling costs." },
      { icon: "storm", title: "Occasional heavy rain", text: "Leaks surface all at once when heavy rain comes." },
      { icon: "building", title: "Efficiency focus", text: "Estidama puts weight on energy-efficient buildings, which supports insulation work." },
      { icon: "map", title: "A large emirate", text: "Abu Dhabi city, Al Ain and beyond need targeting that follows your crews." },
    ],
  },
  features: {
    eyebrow: "Abu Dhabi targeting",
    title: "Built for heat and efficiency",
    intro: "Offers for villa owners, managers and businesses.",
    cards: [
      { icon: "layers", title: "Waterproofing", text: "Membrane and coating offers with photos of finished roofs." },
      { icon: "zap", title: "Insulation and cool roofs", text: "Insulation and reflective coating offers for cooler buildings." },
      { icon: "storm", title: "Rain-ready repairs", text: "A leak repair campaign ready when heavy rain is forecast." },
      { icon: "map", title: "Area targeting", text: "Separate ad sets for Abu Dhabi city, Al Ain or other areas you serve." },
    ],
  },
  proofTitle: "Published results (US campaigns)",
  proofIntro: PROOF_NOTE,
  proofSlugs: US_PROOF,
  process: aeProcess,
  compare: aeCompare,
  guide: [
    {
      id: "abudhabi-work",
      title: "The roofing work Abu Dhabi owners ask for",
      body: [
        "Most villas and buildings in Abu Dhabi have flat concrete roofs, where the work is waterproofing, thermal insulation and repairs. Extreme summer heat breaks down membranes and coatings over time, and occasional heavy rain shows where roofs leak.",
        "Abu Dhabi's Estidama program, with its Pearl Rating System, encourages sustainable and energy-efficient buildings. For roofing contractors, that supports offers built around insulation and reflective roof coatings that keep buildings cooler.",
      ],
    },
    {
      id: "abudhabi-plan",
      title: "A simple year-round plan for Abu Dhabi",
      body: ["Match the offer to the season."],
      table: {
        head: ["Period", "Main offer", "Why"],
        rows: [
          ["Spring, before summer", "Insulation and reflective coatings", "Owners want cooler buildings before the heat"],
          ["Summer", "Repairs and inspection bookings", "Plan work for the cooler months"],
          ["Cooler months", "Roof waterproofing", "Best working conditions and ready before rain"],
          ["When heavy rain is forecast", "Leak repairs", "Leaks surface all at once"],
        ],
      },
    },
    {
      id: "abudhabi-proof",
      title: "Our results so far",
      body: ["Our published case studies are US campaigns, including [365 phone-verified leads across 4 locations](/case-studies/florida-365-otp-verified-leads-4-locations). We do not quote US numbers for Abu Dhabi. See [roofing marketing UAE](/ae) for the UAE approach and data rules."],
    },
  ],
  faqs: [
    { q: "Which areas of Abu Dhabi can you target?", a: "Any areas you serve, such as Abu Dhabi city, nearby villa communities or Al Ain. Each area can run as its own ad set, so you can see which ones bring inspection requests and move the budget toward them." },
    { q: "Does Estidama matter for roofing contractors?", a: "Estidama encourages energy-efficient buildings in Abu Dhabi, which supports demand for roof insulation and reflective coatings. If you mention it in your ads, describe your own products and certifications accurately." },
    { q: "Should ads be in English or Arabic?", a: "Often both. Running English and Arabic versions and comparing results shows which language brings more inspection requests in the areas you serve. Landing pages and follow-up can match the ad." },
    { q: "Do you have Abu Dhabi case studies?", a: "Not yet. All of our published case studies are US campaigns. They show what the system has done in the US but are not an Abu Dhabi forecast, and we will add UAE results as we publish them." },
    { q: "Can you also target Dubai and Sharjah?", a: "Yes. Campaigns can run across the UAE, with separate ad sets for each emirate or area you serve, so results can be compared. Dubai has its own page with more detail on that market." },
  ],
  related: [
    { href: "/ae", label: "Roofing marketing UAE", text: "The UAE approach and data rules" },
    { href: "/ae/dubai", label: "Roofing leads Dubai", text: "Villa waterproofing and insulation" },
    { href: "/international", label: "All international markets", text: "UK, Australia, Canada, Germany, UAE" },
    { href: "/roofing-crm-automation", label: "Roofing CRM automation", text: "Follow-up within minutes" },
  ],
  updated: UPDATED,
  formTitle: "Get your free Abu Dhabi breakdown",
};

/** Country hubs and their city pages, by URL folder. */
export const intlCountries = {
  uk: { hub: ukHub, cities: [london, manchester, birmingham] },
  au: { hub: auHub, cities: [sydney, melbourne, brisbane] },
  ca: { hub: caHub, cities: [toronto, calgary, vancouver] },
  ae: { hub: aeHub, cities: [dubai, abuDhabi] },
} as const;

/** Every international page (English and German), for the sitemap and llms files. */
import { deCountry } from "./internationalDe";
export const intlPages: LandingDoc[] = [
  internationalHub,
  ...Object.values(intlCountries).flatMap((c) => [c.hub, ...c.cities]),
  deCountry.hub,
  ...deCountry.cities,
];
