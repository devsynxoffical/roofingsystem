/*
  City pages, batch 2 (11 Dec 2026): Tampa, Orlando, Fort Lauderdale, Jacksonville,
  San Antonio, Austin, Fort Worth, Oklahoma City, Denver, Atlanta, Charlotte and Phoenix.
  Same standard as cities.ts:
  - Storm figures: NOAA Storm Events Database, county records 2021 to 2025
    (tropical storm years from NOAA forecast zone records for that county).
  - Housing figures: US Census Bureau ACS 5-year estimates 2019 to 2023, table DP04, city level.
  - Proof: only the site's own case studies. Where there is no local result, the page says so.
*/
import type { LandingDoc } from "./landings";

const NOAA = "https://www.ncei.noaa.gov/stormevents/";
const acs = (geo: string) => `https://data.census.gov/table/ACSDP5Y2023.DP04?g=160XX00US${geo}`;
const noaaLink = `[NOAA Storm Events Database](${NOAA})`;
const acsLink = (geo: string) => `[US Census Bureau, ACS 2019 to 2023](${acs(geo)})`;

type CityInput = {
  slug: string;
  city: string;
  st: string;
  state: string;
  stateHub?: { name: string; path: string };
  county: string;
  geo: string;
  title: string;
  description: string;
  intro: string;
  heroPoints: string[];
  stats: LandingDoc["stats"];
  problems: LandingDoc["problems"];
  features: LandingDoc["features"];
  proofTitle: string;
  proofIntro: string;
  proofSlugs: string[];
  process: LandingDoc["process"];
  answer: { q: string; a: string };
  guide: LandingDoc["guide"];
  faqs: LandingDoc["faqs"];
  related: LandingDoc["related"];
};

function city(c: CityInput): LandingDoc {
  const path = `/roofing-leads/${c.slug}`;
  return {
    slug: c.slug,
    path,
    title: c.title,
    description: c.description,
    eyebrow: `Roofing leads · ${c.city}, ${c.st}`,
    h1: `Exclusive Roofing Leads for ${c.city} Roofers`,
    intro: c.intro,
    heroPoints: c.heroPoints,
    market: c.stateHub ? c.state : undefined,
    areaServed: c.stateHub ? c.state : undefined,
    areaCity: { name: c.city, state: c.state },
    serviceType: `Roofing lead generation in ${c.city}, ${c.state}`,
    breadcrumb: c.city,
    breadcrumbs: [
      { name: "Roofing Leads", path: "/roofing-leads" },
      ...(c.stateHub ? [c.stateHub] : []),
      { name: c.city, path },
    ],
    stats: c.stats,
    problems: c.problems,
    features: c.features,
    proofTitle: c.proofTitle,
    proofIntro: c.proofIntro,
    proofSlugs: c.proofSlugs,
    process: c.process,
    compare: {
      title: `Bought ${c.city} leads vs your own ${c.city} campaign`,
      intro: "Owning the campaign is what keeps leads exclusive and the cost per lead under your control.",
      bad: { title: `Bought ${c.city} leads`, points: ["Often sold to several roofers", "Wide areas, not your ZIP codes", "A generic offer", "Nothing you keep when you stop"] },
      good: { title: `Your ${c.city} campaign`, points: ["Exclusive to your company", "Only the ZIP codes you serve", "Built on your reviews and jobs", "You keep the ads, pages and data"] },
    },
    answer: c.answer,
    guide: c.guide,
    faqs: c.faqs,
    related: c.related,
    updated: "2026-12-11",
    formTitle: `Get your free ${c.city} market breakdown`,
  };
}

const FL = { name: "Florida", path: "/roofing-leads-florida" };
const TX = { name: "Texas", path: "/roofing-leads-texas" };

/* ─────────────────────────── FLORIDA ─────────────────────────── */

export const tampa = city({
  slug: "tampa-fl",
  city: "Tampa",
  st: "FL",
  state: "Florida",
  stateHub: FL,
  county: "Hillsborough",
  geo: "1271000",
  title: "Roofing Leads in Tampa, FL: Verified Leads for Roofers",
  description:
    "Verified roofing leads for Tampa roofers from a campaign that ran in Tampa, Miami and Orlando: 295 verified leads. Storm, housing and lead cost data.",
  intro:
    "Tampa roofers get exclusive homeowner leads from Meta ads run under their own name, with every phone number confirmed by a one-time code. Tampa was one of the three cities in our published Florida campaign that produced 295 verified leads at $22.58 each, alongside Miami and Orlando.",
  heroPoints: ["Tampa was part of a 295 verified lead campaign", "Built for tropical storm and summer storm seasons", "One-time code verification on every lead"],
  stats: [
    { value: "295", label: "Verified leads across Tampa, Miami and Orlando", slug: "florida-295-verified-roofing-leads-miami-tampa-orlando" },
    { value: "4 of 5", label: "Years with tropical storm conditions in Hillsborough County, 2021 to 2025 (NOAA)", href: "#market", source: "See data" },
    { value: "45.5%", label: "Tampa homes built before 1980 (Census ACS)", href: "#market", source: "See data" },
    { value: "50.2%", label: "Owner-occupied homes in Tampa (Census ACS)", href: "#market", source: "See data" },
  ],
  problems: {
    title: "What makes Tampa a hard roofing market",
    intro: "Tampa Bay roofers sell into a market shaped by storms, insurance and a lot of competition.",
    cards: [
      { icon: "storm", title: "Storm years bring crowds", text: "After a tropical storm, local roofers and out-of-state crews work the same Tampa Bay neighborhoods at the same time." },
      { icon: "shield", title: "Insurance shapes every job", text: "Homeowners want to know what their policy covers before they sign, so the first call has to answer that question." },
      { icon: "users", title: "Shared lead lists", text: "Bought Tampa leads are often sold to several roofers, and the homeowner books whoever calls first." },
      { icon: "clock", title: "Fake numbers waste days", text: "Without verification, a share of every lead list is wrong numbers. In a storm month that costs jobs." },
    ],
  },
  features: {
    eyebrow: "Built for Tampa",
    title: "How we run roofing campaigns in Tampa",
    intro: "These are the parts that ran in the Tampa campaign behind the Florida results below.",
    cards: [
      { icon: "map", title: "A Tampa-only funnel", text: "A page and campaign for Tampa alone, run side by side with Miami and Orlando in the published campaign.", slug: "florida-295-verified-roofing-leads-miami-tampa-orlando" },
      { icon: "shield", title: "One-time code verification", text: "Every lead confirms a code sent to their phone before it reaches your team.", slug: "florida-365-otp-verified-leads-4-locations" },
      { icon: "storm", title: "Storm-ready offers", text: "Inspection offers ready to launch when a tropical storm or severe thunderstorm moves through Tampa Bay." },
      { icon: "repeat", title: "Follow-up that closes", text: "A text and email within minutes, then a structured follow-up sequence until the inspection is booked." },
    ],
  },
  proofTitle: "Tampa and Florida results",
  proofIntro: "Tampa ran inside the first campaign below. The other two are Florida campaigns from the same system.",
  proofSlugs: ["florida-295-verified-roofing-leads-miami-tampa-orlando", "florida-365-otp-verified-leads-4-locations", "florida-roofer-111k-31-days"],
  process: [
    { title: "Map your Tampa Bay areas", text: "We set the ZIP codes your crews cover across Tampa, Brandon, Riverview, Town 'n' Country and the rest of Hillsborough County." },
    { title: "Build the Tampa offer", text: "Your reviews, local jobs and a clear inspection offer, written for Tampa homeowners." },
    { title: "Launch on Meta", text: "Facebook and Instagram campaigns under your company name, with a page built for Tampa only." },
    { title: "Verify every lead", text: "A one-time code confirms each phone number before the lead reaches you." },
    { title: "Follow up in minutes", text: "Automatic text and email, then your team calls while the homeowner is still interested." },
    { title: "Scale around storms", text: "Budget rises ahead of the summer storm months and after tropical systems, and drops when demand drops." },
  ],
  answer: {
    q: "How do roofers get verified roofing leads in Tampa?",
    a: "Tampa roofers get verified roofing leads from Meta ads run under their own brand to homeowners in the ZIP codes they serve, with each phone number confirmed by a one-time code. A published campaign across Tampa, Miami and Orlando produced 295 verified roofing leads at $22.58 each.",
  },
  guide: [
    {
      id: "market",
      title: "The Tampa roofing market in numbers",
      body: [
        `**Tropical storms most years.** NOAA forecast zone records for Hillsborough County show tropical storm conditions in 2021, 2022, 2023 and 2024, plus storm surge in July 2021 and October 2024. The Atlantic hurricane season runs from 1 June to 30 November (${noaaLink}).`,
        `**Hail is rare but large.** The same county records list only 7 hail reports from 2021 to 2025, but all 7 were one inch or larger, and the largest was 3 inches. There were 14 thunderstorm wind reports and 3 tornadoes (${noaaLink}).`,
        `**An older, owner-heavy housing stock.** About 45.5% of homes in the city of Tampa were built before 1980, 50.2% of occupied homes are owner-occupied, about half of housing units are single-family detached, and the median home value is $375,300 (${acsLink("1271000")}).`,
      ],
    },
    {
      id: "results",
      title: "What the Tampa campaign produced",
      body: [
        "We built hyper-local funnels for Miami, Tampa and Orlando and added one-time code verification to every form. The Ads Manager report from 1 to 13 February 2026 shows $6,662 spent and [295 verified leads at $22.58 each](/case-studies/florida-295-verified-roofing-leads-miami-tampa-orlando) across the three cities. The report shows the combined total, so we do not publish a Tampa-only figure.",
      ],
    },
    {
      id: "florida-rules",
      title: "What Florida roofing rules mean for Tampa campaigns",
      body: [
        "Florida licenses roofing contractors at state level through the Department of Business and Professional Regulation, and homeowners can check a license online before they sign. Ads that show your license number and local reviews answer the trust question early.",
        "Since 2022, Florida law has let roofs built to the 2007 Florida Building Code or later be repaired, rather than fully replaced, when less than 25% of the roof is damaged. That makes repair offers a real product in Tampa, not only replacement.",
      ],
    },
    {
      id: "lead-types",
      title: "Roofing lead types for Tampa roofers",
      body: [
        "**Storm inspections.** Tropical storm and summer thunderstorm damage across Tampa Bay: [storm damage leads](/storm-damage-leads). **Replacement.** With 45.5% of Tampa homes built before 1980, many roofs are due whatever the weather: [roof replacement leads](/roof-replacement-leads). **Repair.** Leaks after heavy summer rain, and partial repairs on newer roofs: [roof repair leads](/roof-repair-leads). **Commercial.** Condo associations and property managers: [commercial roofing leads](/commercial-roofing-leads). To rank in Google Maps in Tampa as well, see [roofing SEO](/roofing-seo).",
      ],
    },
    {
      id: "nearby",
      title: "Areas near Tampa we target",
      body: [
        "Campaigns can cover Tampa and nearby areas such as Brandon, Riverview, Plant City, Wesley Chapel, Clearwater and St. Petersburg, set by ZIP code so leads only come from where your crews work. For the rest of the state, see [roofing leads in Florida](/roofing-leads-florida), [Orlando](/roofing-leads/orlando-fl) and [Miami](/roofing-leads/miami-fl).",
      ],
    },
  ],
  faqs: [
    { q: "Do you have Tampa results?", a: "Yes. Tampa was one of three cities in a published Florida campaign that produced 295 verified roofing leads at $22.58 each from 1 to 13 February 2026. The report shows the three cities combined, so there is no separate Tampa figure." },
    { q: "How much do roofing leads cost in Tampa?", a: "The published campaign that included Tampa produced verified leads at $22.58 each. Verified leads cost more than unverified ones because every phone number is confirmed. Across all our published campaigns, cost per lead ranged from $3.75 to $24." },
    { q: "When is storm season in Tampa?", a: "The Atlantic hurricane season runs from 1 June to 30 November. NOAA zone records show tropical storm conditions in Hillsborough County in 2021, 2022, 2023 and 2024, and county hail reports were most common in June and April." },
    { q: "Are Tampa roofing leads exclusive?", a: "Yes. The campaign runs under your company name, so every Tampa homeowner who responds is contacting your company only, not a list sold to other roofers." },
    { q: "Can you target only part of Tampa Bay?", a: "Yes. We target by ZIP code, city or radius, so you can run Tampa and Brandon only, or add Pinellas and Pasco County areas if your crews cover them." },
  ],
  related: [
    { href: "/roofing-leads/fort-lauderdale-fl", label: "Roofing leads in Fort Lauderdale", text: "Broward County" },
    { href: "/roofing-leads-florida", label: "Roofing leads in Florida", text: "The Florida hub" },
    { href: "/roofing-leads/orlando-fl", label: "Roofing leads in Orlando", text: "Central Florida" },
    { href: "/verified-roofing-leads", label: "Verified roofing leads", text: "How verification works" },
    { href: "/storm-damage-leads", label: "Storm damage leads", text: "After storms" },
  ],
});

export const orlando = city({
  slug: "orlando-fl",
  city: "Orlando",
  st: "FL",
  state: "Florida",
  stateHub: FL,
  county: "Orange",
  geo: "1253000",
  title: "Roofing Leads in Orlando, FL: Verified Leads for Roofers",
  description:
    "Verified roofing leads for Orlando roofers. Orlando ran in our Florida campaign of 295 verified leads. Orange County storm data and lead costs.",
  intro:
    "Orlando roofers get exclusive homeowner leads from ads run under their own company name, verified by a one-time code and followed up within minutes. Orlando was one of the three cities in our published Florida campaign that produced 295 verified leads at $22.58 each.",
  heroPoints: ["Orlando was part of a 295 verified lead campaign", "Inland, but not out of the storm path", "Targeted to the ZIP codes your crews serve"],
  stats: [
    { value: "295", label: "Verified leads across Orlando, Miami and Tampa", slug: "florida-295-verified-roofing-leads-miami-tampa-orlando" },
    { value: "$220M+", label: "Storm property damage in Orange County records, 2021 to 2025 (NOAA)", href: "#market", source: "See data" },
    { value: "38.4%", label: "Orlando homes built in 2000 or later (Census ACS)", href: "#market", source: "See data" },
    { value: "$19.50", label: "Per verified lead across 4 Florida locations", slug: "florida-365-otp-verified-leads-4-locations" },
  ],
  problems: {
    title: "What makes Orlando a hard roofing market",
    intro: "Orlando is inland, but storms still reach it, and its housing is newer and more rental-heavy than most Florida cities.",
    cards: [
      { icon: "storm", title: "Storms cross inland", text: "Tropical systems that make landfall on either coast can still bring wind and flooding to Orange County." },
      { icon: "building", title: "Many renters", text: "Fewer than 40% of Orlando homes are owner-occupied, so ads that reach renters waste budget." },
      { icon: "users", title: "Out-of-town crews", text: "After a storm, crews from other states arrive and compete for the same inspections." },
      { icon: "clock", title: "Slow callbacks lose jobs", text: "Homeowners ask several roofers at once. The first one to call back usually books the inspection." },
    ],
  },
  features: {
    eyebrow: "Built for Orlando",
    title: "How we run roofing campaigns in Orlando",
    intro: "Orlando ran as its own campaign inside the published Florida results below.",
    cards: [
      { icon: "map", title: "An Orlando-only funnel", text: "Its own page and campaign, run next to Tampa and Miami in the published campaign.", slug: "florida-295-verified-roofing-leads-miami-tampa-orlando" },
      { icon: "target", title: "Owner-focused targeting", text: "With many renters in the city, targeting and questions focus on homeowners and the suburbs where most owners live." },
      { icon: "shield", title: "Verified numbers only", text: "A one-time code confirms every phone number before the lead reaches you.", slug: "florida-365-otp-verified-leads-4-locations" },
      { icon: "repeat", title: "Instant follow-up", text: "A text and email go out within minutes of every lead, then your team calls." },
    ],
  },
  proofTitle: "Orlando and Florida results",
  proofIntro: "Orlando ran inside the first campaign below. The others are Florida campaigns from the same system.",
  proofSlugs: ["florida-295-verified-roofing-leads-miami-tampa-orlando", "florida-365-otp-verified-leads-4-locations", "florida-home-services-280-leads-15-days"],
  process: [
    { title: "Pick your Orlando areas", text: "We map the ZIP codes your crews serve across Orlando, Kissimmee, Winter Park, Apopka and Sanford." },
    { title: "Focus on owners", text: "Targeting and form questions filter out renters before they reach your team." },
    { title: "Launch on Meta", text: "Facebook and Instagram campaigns under your company name, with a page for Orlando only." },
    { title: "Verify every number", text: "One-time code verification on every lead." },
    { title: "Follow up in minutes", text: "Automatic text and email, then a call from your team." },
    { title: "Track to inspections", text: "We report cost per lead, cost per inspection and signed jobs every week." },
  ],
  answer: {
    q: "How do roofers get verified roofing leads in Orlando?",
    a: "Orlando roofers get verified roofing leads from ads run under their own company name to homeowners in the Orlando areas they serve, with each phone number confirmed by a one-time code. A published campaign across Orlando, Miami and Tampa produced 295 verified leads at $22.58 each.",
  },
  guide: [
    {
      id: "market",
      title: "The Orlando roofing market in numbers",
      body: [
        `**Flooding drove the biggest losses.** NOAA county records for Orange County list more than $220 million in reported property damage from storm events from 2021 to 2025. Most of it, $206 million, was one flood event in September 2022, the month Hurricane Ian crossed Central Florida (${noaaLink}).`,
        `**Tropical storms reach inland.** NOAA forecast zone records show tropical storm conditions in Orange County in 2022, 2023 and 2024. County records also list 30 thunderstorm wind reports and 19 hail reports, 17 of them one inch or larger, most often in April, May and February (${noaaLink}).`,
        `**Newer homes, more renters.** About 38.4% of Orlando homes were built in 2000 or later and 33.5% before 1980. Only 39.7% of occupied homes are owner-occupied, about a third of housing units are single-family detached, and the median home value is $359,000 (${acsLink("1253000")}).`,
      ],
    },
    {
      id: "results",
      title: "What the Orlando campaign produced",
      body: [
        "Orlando had its own funnel in the campaign that also covered Miami and Tampa. The Ads Manager report from 1 to 13 February 2026 shows $6,662 spent and [295 verified leads at $22.58 each](/case-studies/florida-295-verified-roofing-leads-miami-tampa-orlando) across the three cities combined. A separate Florida campaign across 4 locations produced [365 verified leads at $19.50](/case-studies/florida-365-otp-verified-leads-4-locations) in 16 days.",
      ],
    },
    {
      id: "owners",
      title: "Reaching owners in a city of renters",
      body: [
        "Because most homes inside Orlando city limits are rented, the campaign concentrates on owner-heavy suburbs and asks qualifying questions on the form, such as whether the person owns the home. That keeps your team's time for people who can sign a roofing contract.",
        "Newer homes, built in 2000 or later, can often be repaired after storm damage instead of replaced under Florida's 2022 rule for roofs built to the 2007 Florida Building Code or later, so repair offers work well in the newer subdivisions.",
      ],
    },
    {
      id: "lead-types",
      title: "Roofing lead types for Orlando roofers",
      body: [
        "**Storm and wind.** Inspections after tropical systems and summer storms: [storm damage leads](/storm-damage-leads). **Repair.** Leaks and partial repairs on newer roofs: [roof repair leads](/roof-repair-leads). **Replacement.** Older homes and roofs near the end of their life: [roof replacement leads](/roof-replacement-leads). **Commercial.** Property managers and HOAs across the metro: [commercial roofing leads](/commercial-roofing-leads).",
      ],
    },
    {
      id: "nearby",
      title: "Areas near Orlando we target",
      body: [
        "Campaigns can cover Orlando and nearby cities such as Kissimmee, Winter Park, Apopka, Sanford, Oviedo and Clermont, set by ZIP code. For other Florida markets, see [roofing leads in Florida](/roofing-leads-florida), [Tampa](/roofing-leads/tampa-fl) and [Jacksonville](/roofing-leads/jacksonville-fl).",
      ],
    },
  ],
  faqs: [
    { q: "Do you have Orlando results?", a: "Yes. Orlando was one of three cities in a published Florida campaign that produced 295 verified roofing leads at $22.58 each from 1 to 13 February 2026. The report shows the three cities combined." },
    { q: "Does Orlando get hurricanes?", a: "Orlando is inland, but storms still reach it. NOAA zone records show tropical storm conditions in Orange County in 2022, 2023 and 2024, and a September 2022 flood event, the month Hurricane Ian crossed Central Florida, recorded $206 million in property damage." },
    { q: "How do you avoid renter leads in Orlando?", a: "Fewer than 40% of Orlando homes are owner-occupied, so we focus targeting on owner-heavy areas and ask on the form whether the person owns the home before the lead reaches your team." },
    { q: "How much do roofing leads cost in Orlando?", a: "The published campaign that included Orlando produced verified leads at $22.58 each, and a 4-location Florida campaign produced them at $19.50. Cost depends on the offer, the season and how strictly leads are verified." },
    { q: "Are Orlando roofing leads exclusive?", a: "Yes. The ads run under your company name, so every lead is a homeowner contacting your company only." },
  ],
  related: [
    { href: "/roofing-leads/fort-lauderdale-fl", label: "Roofing leads in Fort Lauderdale", text: "Broward County" },
    { href: "/roofing-leads-florida", label: "Roofing leads in Florida", text: "The Florida hub" },
    { href: "/roofing-leads/tampa-fl", label: "Roofing leads in Tampa", text: "Tampa Bay" },
    { href: "/roof-repair-leads", label: "Roof repair leads", text: "Repair offers" },
    { href: "/verified-roofing-leads", label: "Verified roofing leads", text: "One-time code verification" },
  ],
});

export const fortLauderdale = city({
  slug: "fort-lauderdale-fl",
  city: "Fort Lauderdale",
  st: "FL",
  state: "Florida",
  stateHub: FL,
  county: "Broward",
  geo: "1224000",
  title: "Roofing Leads in Fort Lauderdale and Broward County, FL",
  description:
    "Roofing lead generation for Fort Lauderdale and Broward County roofers: exclusive verified leads, hurricane season timing, storm data and Florida results.",
  intro:
    "Fort Lauderdale roofers get exclusive homeowner leads from ads under their own brand, verified by a one-time code and followed up within minutes. We have not published a Fort Lauderdale-only campaign yet, so this page uses our Florida results, including 295 verified leads across Miami, Tampa and Orlando, plus Broward County storm and housing data.",
  heroPoints: ["Two in three homes built before 1980", "Built for the High Velocity Hurricane Zone", "Honest proof: Florida results, clearly labeled"],
  stats: [
    { value: "66.3%", label: "Fort Lauderdale homes built before 1980 (Census ACS)", href: "#market", source: "See data" },
    { value: "47", label: "Thunderstorm wind reports, Broward County 2021 to 2025 (NOAA)", href: "#market", source: "See data" },
    { value: "12", label: "Tornadoes in Broward County records, 2021 to 2025 (NOAA)", href: "#market", source: "See data" },
    { value: "295", label: "Verified leads in our Miami, Tampa and Orlando campaign", slug: "florida-295-verified-roofing-leads-miami-tampa-orlando" },
  ],
  problems: {
    title: "What makes Fort Lauderdale a hard roofing market",
    intro: "Fort Lauderdale has old roofs, strict building rules and high home values, which makes each job large and each homeowner careful.",
    cards: [
      { icon: "building", title: "Old housing stock", text: "About two in three homes were built before 1980, so many roofs are near or past the end of their life." },
      { icon: "shield", title: "Hurricane code rules", text: "Broward County is in the Florida Building Code's High Velocity Hurricane Zone, which sets stricter rules for roofing products and installation." },
      { icon: "storm", title: "Wind, flood and tornadoes", text: "Thunderstorm wind, flash flooding and even tornadoes appear in Broward County storm records." },
      { icon: "users", title: "Careful buyers", text: "With a median home value of $455,600, homeowners compare several roofers before they sign." },
    ],
  },
  features: {
    eyebrow: "Built for Fort Lauderdale",
    title: "How we would run a Fort Lauderdale campaign",
    intro: "The same parts that produced our published Florida results, set up for Broward County.",
    cards: [
      { icon: "map", title: "A Fort Lauderdale funnel", text: "Its own page and campaign, as we ran for Miami, Tampa and Orlando.", slug: "florida-295-verified-roofing-leads-miami-tampa-orlando" },
      { icon: "wallet", title: "Replacement and financing", text: "With so many older roofs and high home values, replacement offers with financing answer the cost question early." },
      { icon: "shield", title: "Verified numbers", text: "One-time code verification on every lead.", slug: "florida-365-otp-verified-leads-4-locations" },
      { icon: "building", title: "Proof of local work", text: "Ads show your license, your local jobs and your reviews, because careful buyers check all three." },
    ],
  },
  proofTitle: "Florida results",
  proofIntro: "No Fort Lauderdale-only campaign is published yet. These are Florida campaigns from the same system.",
  proofSlugs: ["florida-295-verified-roofing-leads-miami-tampa-orlando", "florida-365-otp-verified-leads-4-locations", "florida-roofer-111k-31-days"],
  process: [
    { title: "Map your Broward areas", text: "We set the ZIP codes your crews serve across Fort Lauderdale and nearby Broward cities." },
    { title: "Lead with replacement", text: "An offer built for older roofs, with financing where your lender allows it." },
    { title: "Show your credentials", text: "License, local jobs and reviews in the ads, so homeowners trust you before they call." },
    { title: "Launch on Meta", text: "Facebook and Instagram campaigns under your company name." },
    { title: "Verify and follow up", text: "One-time code verification, then a text and email within minutes." },
    { title: "Report every week", text: "Cost per lead, inspections booked and signed jobs, reviewed weekly." },
  ],
  answer: {
    q: "How does roofing lead generation work in Fort Lauderdale?",
    a: "Roofing lead generation in Fort Lauderdale means running Facebook and Instagram ads under your own company name to homeowners in the Broward ZIP codes you serve, verifying each phone number with a one-time code and calling within minutes. Every lead is yours alone. Our closest published proof is 295 verified Florida leads across Miami, Tampa and Orlando.",
  },
  guide: [
    {
      id: "market",
      title: "The Fort Lauderdale roofing market in numbers",
      body: [
        `**Very old homes.** About 66.3% of homes in the city of Fort Lauderdale were built before 1980, one of the highest shares among large Florida cities. 53.8% of occupied homes are owner-occupied and the median home value is $455,600 (${acsLink("1224000")}).`,
        `**Wind, flooding and tornadoes.** NOAA county records for Broward County list 47 thunderstorm wind reports, 33 flood reports, 17 hail reports and 12 tornadoes from 2021 to 2025. The costliest single event was an April 2023 flash flood with $28 million in reported property damage (${noaaLink}).`,
        `**Tropical systems.** NOAA forecast zone records show tropical storm conditions in coastal Broward County in 2022 and 2024, and the Atlantic hurricane season runs from 1 June to 30 November (${noaaLink}).`,
      ],
    },
    {
      id: "hvhz",
      title: "What the High Velocity Hurricane Zone means for roofers",
      body: [
        "The Florida Building Code has a High Velocity Hurricane Zone that covers Broward and Miami-Dade counties. Roofing products and installation there must meet stricter requirements than in the rest of the state. For marketing, that is an advantage for licensed local companies: ads and landing pages that explain the rules, and show your experience with them, separate you from crews who rarely work in Broward.",
        "Florida also licenses roofing contractors at state level, and homeowners can check a license online. Put your license number in your ads.",
      ],
    },
    {
      id: "lead-types",
      title: "Roofing lead types for Fort Lauderdale roofers",
      body: [
        "**Replacement.** With two in three homes built before 1980, replacement is the biggest opportunity: [roof replacement leads](/roof-replacement-leads). **Storm and wind.** Inspections after severe storms and tropical systems: [storm damage leads](/storm-damage-leads). **Repair.** Leaks after heavy rain: [roof repair leads](/roof-repair-leads). **Commercial and condo.** Associations and property managers along the coast: [commercial roofing leads](/commercial-roofing-leads).",
      ],
    },
    {
      id: "season",
      title: "When to run roofing ads in Fort Lauderdale",
      body: [
        "Demand in Broward follows the weather. The Atlantic hurricane season runs from 1 June to 30 November, and NOAA records show tropical storm conditions in coastal Broward County in 2022 and 2024. That gives three windows for a campaign:",
        "**Before the season (spring).** Pre-season inspection and replacement offers for homeowners who want an older roof sorted before June. **After a storm.** Inspection offers launched within a day of a named storm or severe wind, while homeowners are checking for damage: [storm damage leads](/storm-damage-leads). **The rest of the year.** Replacement and financing offers for the many homes built before 1980, which do not depend on a storm at all: [winter and off-season roofing marketing](/blog/roofing-marketing-off-season).",
      ],
    },
    {
      id: "nearby",
      title: "Areas near Fort Lauderdale we target",
      body: [
        "Campaigns can cover Fort Lauderdale and nearby cities such as Hollywood, Pompano Beach, Plantation, Davie, Coral Springs and Pembroke Pines, set by ZIP code. For Miami-Dade, see [roofing leads in Miami](/roofing-leads/miami-fl), and for the state, [roofing leads in Florida](/roofing-leads-florida).",
      ],
    },
  ],
  faqs: [
    { q: "Do you offer lead generation for roofers in Broward County?", a: "Yes. We run lead generation for Fort Lauderdale and Broward County roofers through ads under your own company name, so every homeowner lead is exclusive to you, verified by a one-time code and sent to your team for follow-up within minutes." },
    { q: "Do you have Fort Lauderdale results?", a: "Not yet as a separate campaign. This page uses our published Florida results, clearly labeled, including 295 verified leads across Miami, Tampa and Orlando and 365 verified leads across 4 Florida locations." },
    { q: "Why do so many Fort Lauderdale homes need new roofs?", a: "About 66.3% of homes in Fort Lauderdale were built before 1980, according to the Census Bureau's 2019 to 2023 American Community Survey, so many roofs are old or have already been replaced once." },
    { q: "What is the High Velocity Hurricane Zone?", a: "It is the part of the Florida Building Code that covers Broward and Miami-Dade counties, with stricter requirements for roofing products and installation than the rest of Florida." },
    { q: "How much do roofing leads cost in Fort Lauderdale?", a: "We have no Fort Lauderdale figure yet. Our published Florida campaigns produced verified leads at $19.50 and $22.58 each." },
    { q: "When is the best time to run roofing ads in Fort Lauderdale?", a: "Spring, before the hurricane season starts on 1 June, suits inspection and replacement offers. Right after a storm suits inspection offers. Replacement and financing offers work all year because so many Fort Lauderdale homes were built before 1980." },
    { q: "Are Fort Lauderdale roofing leads exclusive?", a: "Yes. The campaign runs under your company name, so every lead is contacting your company only." },
  ],
  related: [
    { href: "/roofing-leads/miami-fl", label: "Roofing leads in Miami", text: "Miami-Dade" },
    { href: "/roofing-leads-florida", label: "Roofing leads in Florida", text: "The Florida hub" },
    { href: "/roof-replacement-leads", label: "Roof replacement leads", text: "For older roofs" },
    { href: "/roofing-lead-cost-report-2026", label: "Cost report 2026", text: "What leads cost" },
  ],
});

export const jacksonville = city({
  slug: "jacksonville-fl",
  city: "Jacksonville",
  st: "FL",
  state: "Florida",
  stateHub: FL,
  county: "Duval",
  geo: "1235000",
  title: "Roofing Leads in Jacksonville, FL: Exclusive Leads",
  description:
    "Exclusive roofing leads for Jacksonville roofers: Duval County wind and rain data, a large owner-occupied market and published Florida campaign results.",
  intro:
    "Jacksonville roofers get exclusive homeowner leads from ads run under their own name, verified and followed up within minutes. We have not published a Jacksonville campaign yet, so this page uses our Florida results and Duval County storm and housing data, labeled as such.",
  heroPoints: ["57.4% of homes owner-occupied", "Thunderstorm wind is the main storm risk", "Targeted across a very large city by ZIP code"],
  stats: [
    { value: "137", label: "Thunderstorm wind reports, Duval County 2021 to 2025 (NOAA)", href: "#market", source: "See data" },
    { value: "57.4%", label: "Owner-occupied homes in Jacksonville (Census ACS)", href: "#market", source: "See data" },
    { value: "422,355", label: "Housing units in Jacksonville (Census ACS)", href: "#market", source: "See data" },
    { value: "$19.50", label: "Per verified lead across 4 Florida locations", slug: "florida-365-otp-verified-leads-4-locations" },
  ],
  problems: {
    title: "What Jacksonville roofers deal with",
    intro: "Jacksonville is huge, owner-heavy and hit more by wind and rain than by hail.",
    cards: [
      { icon: "map", title: "A very large city", text: "The city and Duval County are consolidated, so leads from across the city can mean long drives unless targeting follows your crews." },
      { icon: "storm", title: "Wind and heavy rain", text: "Duval County records show far more thunderstorm wind and heavy rain reports than hail." },
      { icon: "users", title: "Shared leads", text: "Bought leads are often sold to several roofers at once." },
      { icon: "clock", title: "Summer storm peaks", text: "Thunderstorms and tropical systems cluster in summer and early fall, when every roofer is busy." },
    ],
  },
  features: {
    eyebrow: "Built for Jacksonville",
    title: "How we would run a Jacksonville campaign",
    intro: "The same system behind our published Florida results, set up for Duval County.",
    cards: [
      { icon: "map", title: "Zone-by-zone targeting", text: "Separate targeting for the Northside, Westside, Southside, Arlington and the Beaches, matched to where your crews work." },
      { icon: "wallet", title: "Replacement for owners", text: "With most homes owner-occupied, replacement and financing offers reach a large audience." },
      { icon: "storm", title: "Wind damage offers", text: "Inspection offers ready for severe thunderstorms and tropical systems." },
      { icon: "shield", title: "Verified numbers", text: "One-time code verification on every lead.", slug: "florida-365-otp-verified-leads-4-locations" },
    ],
  },
  proofTitle: "Florida results",
  proofIntro: "No Jacksonville campaign is published yet. These are Florida campaigns from the same system.",
  proofSlugs: ["florida-365-otp-verified-leads-4-locations", "florida-roofer-111k-31-days", "florida-295-verified-roofing-leads-miami-tampa-orlando"],
  process: [
    { title: "Split the city", text: "We map the parts of Jacksonville and nearby counties your crews actually serve." },
    { title: "Pick the offer", text: "Replacement with financing for owners, plus wind damage inspections after storms." },
    { title: "Launch on Meta", text: "Facebook and Instagram campaigns under your company name." },
    { title: "Verify every lead", text: "One-time code verification removes wrong numbers." },
    { title: "Follow up in minutes", text: "Automatic text and email, then a call from your team." },
    { title: "Scale what works", text: "Budget moves to the areas and offers with the lowest cost per inspection." },
  ],
  answer: {
    q: "How do roofers get exclusive roofing leads in Jacksonville?",
    a: "Jacksonville roofers get exclusive roofing leads by running ads under their own brand to homeowners in the parts of Duval County they serve, verifying each number and calling within minutes. We have no Jacksonville case study yet. Our published Florida campaigns produced 365 verified leads at $19.50 and 295 at $22.58.",
  },
  guide: [
    {
      id: "market",
      title: "The Jacksonville roofing market in numbers",
      body: [
        `**Wind and rain, more than hail.** NOAA county records for Duval County list 137 thunderstorm wind reports, 112 heavy rain reports, 46 flood reports, 15 hail reports and 6 tornadoes from 2021 to 2025. Only 4 of the hail reports were one inch or larger (${noaaLink}).`,
        `**Tropical storms in recent years.** NOAA forecast zone records show tropical storm conditions in Duval County in 2022, 2023 and 2024, with the most activity in 2024 (${noaaLink}).`,
        `**A big, owner-heavy market.** Jacksonville has 422,355 housing units. 57.4% of occupied homes are owner-occupied, about 60% of units are single-family detached, 40.6% were built before 1980, and the median home value is $266,100 (${acsLink("1235000")}).`,
      ],
    },
    {
      id: "offers",
      title: "Offers that fit Jacksonville",
      body: [
        "With most homes owner-occupied and many single-family houses, replacement offers with financing reach a large audience all year. After severe thunderstorms and tropical systems, wind damage inspections take over. See [roof replacement leads](/roof-replacement-leads) and [storm damage leads](/storm-damage-leads).",
        "Florida licenses roofing contractors at state level, and homeowners can check a license online. Showing your license and local reviews in the ads helps after storms, when unlicensed crews arrive.",
      ],
    },
    {
      id: "lead-types",
      title: "Roofing lead types for Jacksonville roofers",
      body: [
        "**Replacement.** The largest opportunity in an owner-heavy city: [roof replacement leads](/roof-replacement-leads). **Wind and storm.** Inspections after severe weather: [storm damage leads](/storm-damage-leads). **Repair.** Leaks after heavy rain, which Duval County sees often: [roof repair leads](/roof-repair-leads). **Commercial.** Property managers and businesses across Northeast Florida: [commercial roofing leads](/commercial-roofing-leads).",
      ],
    },
    {
      id: "nearby",
      title: "Areas near Jacksonville we target",
      body: [
        "Campaigns can cover Jacksonville and nearby areas such as Orange Park, St. Augustine, Fernandina Beach, Fleming Island and the Beaches, set by ZIP code. For other Florida markets, see [roofing leads in Florida](/roofing-leads-florida) and [roofing leads in Orlando](/roofing-leads/orlando-fl).",
      ],
    },
  ],
  faqs: [
    { q: "Do you have Jacksonville results?", a: "Not yet. This page uses our published Florida results, clearly labeled, and we will publish Jacksonville results when a campaign there completes reporting." },
    { q: "What causes most roof damage in Jacksonville?", a: "In NOAA's 2021 to 2025 records for Duval County, thunderstorm wind and heavy rain reports far outnumber hail. Tropical storm conditions were recorded in 2022, 2023 and 2024." },
    { q: "How much do roofing leads cost in Jacksonville?", a: "We have no Jacksonville figure yet. Our published Florida campaigns produced verified leads at $19.50 and $22.58 each." },
    { q: "Can you target only part of Jacksonville?", a: "Yes. Jacksonville covers a very large area, so we target by ZIP code or radius to match the parts of the city your crews serve." },
    { q: "Are Jacksonville roofing leads exclusive?", a: "Yes. Campaigns run under your company name, so every lead is contacting your company only." },
  ],
  related: [
    { href: "/roofing-leads/fort-lauderdale-fl", label: "Roofing leads in Fort Lauderdale", text: "Broward County" },
    { href: "/roofing-leads-florida", label: "Roofing leads in Florida", text: "The Florida hub" },
    { href: "/roofing-leads/orlando-fl", label: "Roofing leads in Orlando", text: "Central Florida" },
    { href: "/roof-replacement-leads", label: "Roof replacement leads", text: "Offers for owners" },
    { href: "/storm-damage-leads", label: "Storm damage leads", text: "Wind and storm" },
  ],
});

/* ─────────────────────────── TEXAS ─────────────────────────── */

export const sanAntonio = city({
  slug: "san-antonio-tx",
  city: "San Antonio",
  st: "TX",
  state: "Texas",
  stateHub: TX,
  county: "Bexar",
  geo: "4865000",
  title: "Roofing Leads in San Antonio, TX: Exclusive Hail Leads",
  description:
    "Exclusive roofing leads for San Antonio roofers: 168 hail reports in Bexar County since 2021, hail up to 5.5 inches, and Texas leads from $5.31 each.",
  intro:
    "San Antonio roofers get exclusive homeowner leads from Meta ads run under their own name, timed to Bexar County's spring hail season and followed up within minutes. Our published Texas campaigns produced 850 leads in 8 days at $7.60 each and 686 leads in 8 days at $5.31 each.",
  heroPoints: ["168 hail reports in Bexar County, 2021 to 2025", "Hail season peaks in April", "Texas campaigns from $5.31 per lead"],
  stats: [
    { value: "168", label: "Hail reports in Bexar County, 2021 to 2025 (NOAA)", href: "#market", source: "See data" },
    { value: "5.5 in", label: "Largest hail reported in Bexar County in that period (NOAA)", href: "#market", source: "See data" },
    { value: "52.4%", label: "Owner-occupied homes in San Antonio (Census ACS)", href: "#market", source: "See data" },
    { value: "$5.31 to $7.60", label: "Per lead on our Texas campaigns", slug: "texas-roofer-686-leads-8-days-0-down-offer" },
  ],
  problems: {
    title: "What makes San Antonio a hard roofing market",
    intro: "San Antonio has frequent, large hail and a lot of homeowners, which brings a lot of roofers.",
    cards: [
      { icon: "storm", title: "Spring hail brings crowds", text: "After an April hail event, local roofers and storm crews from across Texas target the same neighborhoods." },
      { icon: "wallet", title: "Price-sensitive owners", text: "With a median home value of $219,700, many owners need financing or a clear insurance path to say yes." },
      { icon: "users", title: "Shared lead lists", text: "Bought Bexar County leads are often sold to several roofers." },
      { icon: "clock", title: "Short windows", text: "The busiest hail months are close together, so slow follow-up loses most of the season." },
    ],
  },
  features: {
    eyebrow: "Built for San Antonio",
    title: "How we run roofing campaigns in San Antonio",
    intro: "These are the parts that produced our published Texas results.",
    cards: [
      { icon: "storm", title: "Hail-timed budgets", text: "Budget rises from March to May and right after hail events in Bexar County." },
      { icon: "wallet", title: "Financing offers", text: "A $0-down, 0%-for-12-months offer produced 686 leads in 8 days for a Texas roofer. Lender terms required.", slug: "texas-roofer-686-leads-8-days-0-down-offer" },
      { icon: "zap", title: "Texas-tested creative", text: "Creative that held a 3.79% click-through rate on a Texas campaign of 850 leads.", slug: "texas-850-roofing-leads-8-days-7-60" },
      { icon: "users", title: "English and Spanish", text: "Ads and forms in both languages where your team can serve both." },
    ],
  },
  proofTitle: "Texas results",
  proofIntro: "No San Antonio-only case study is published yet. These are Texas campaigns from the same system.",
  proofSlugs: ["texas-roofer-686-leads-8-days-0-down-offer", "texas-850-roofing-leads-8-days-7-60", "texas-roofer-77k-closed-30-days"],
  process: [
    { title: "Map your Bexar County areas", text: "We set the ZIP codes your crews serve across San Antonio and nearby cities." },
    { title: "Prepare for hail season", text: "Creative and pages ready before March, so campaigns launch the day hail hits." },
    { title: "Pick the offer", text: "Hail inspections in season, financing offers the rest of the year." },
    { title: "Launch on Meta", text: "Facebook and Instagram campaigns under your company name, in English and Spanish if needed." },
    { title: "Verify and follow up", text: "Phone verification, then a text and email within minutes." },
    { title: "Track to signed jobs", text: "Cost per lead, inspections and closed revenue reviewed weekly." },
  ],
  answer: {
    q: "How do roofers get exclusive roofing leads in San Antonio?",
    a: "San Antonio roofers get exclusive roofing leads by running ads under their own company name to homeowners in Bexar County, timing budgets to spring hail season and calling each lead within minutes. Our published Texas campaigns produced 686 leads in 8 days at $5.31 each and 850 leads in 8 days at $7.60 each.",
  },
  guide: [
    {
      id: "market",
      title: "The San Antonio roofing market in numbers",
      body: [
        `**Frequent, large hail.** NOAA's Storm Events Database lists 168 hail reports in Bexar County from 2021 to 2025, 133 of them one inch or larger, with the largest at 5.5 inches. April had the most reports (66), followed by March (49) and May (43) (${noaaLink}).`,
        `**Flooding too.** The same county records list 86 flash flood reports and 50 thunderstorm wind reports in those five years (${noaaLink}).`,
        `**A large, owner-heavy market.** San Antonio has 603,213 housing units. 52.4% of occupied homes are owner-occupied, 59.2% of units are single-family detached, 43.8% were built before 1980, and the median home value is $219,700 (${acsLink("4865000")}).`,
      ],
    },
    {
      id: "season",
      title: "When is hail season in San Antonio?",
      body: [
        "In Bexar County, hail reports cluster from March through May, with April the busiest month in the 2021 to 2025 NOAA data. Only 7 reports came in June. We prepare creative before March, raise budgets through April and May, and switch to [roof replacement](/roof-replacement-leads) and financing offers for the rest of the year.",
      ],
    },
    {
      id: "texas",
      title: "Texas rules that shape San Antonio campaigns",
      body: [
        "Texas has no state roofing contractor license, so homeowners cannot check one the way they can in Florida. That makes local proof matter more: years in business, local addresses, manufacturer certifications and Google reviews. We build ads around those, not around a generic free inspection. See [Texas roofing leads](/roofing-leads-texas) for the full state picture.",
      ],
    },
    {
      id: "lead-types",
      title: "Roofing lead types for San Antonio roofers",
      body: [
        "**Hail and storm.** The biggest spring opportunity: [storm damage leads](/storm-damage-leads). **Replacement.** Older homes and roofs worn by repeated hail: [roof replacement leads](/roof-replacement-leads). **Repair.** Leaks after heavy rain and flash floods: [roof repair leads](/roof-repair-leads). **Commercial.** Businesses and property managers across the metro: [commercial roofing leads](/commercial-roofing-leads).",
      ],
    },
    {
      id: "nearby",
      title: "Areas near San Antonio we target",
      body: [
        "Campaigns can cover San Antonio and nearby cities such as New Braunfels, Schertz, Converse, Boerne and Seguin, set by ZIP code. For other Texas markets, see [Austin](/roofing-leads/austin-tx), [Houston](/roofing-leads/houston-tx) and [Dallas](/roofing-leads/dallas-tx).",
      ],
    },
  ],
  faqs: [
    { q: "When is hail season in San Antonio?", a: "In NOAA's 2021 to 2025 records for Bexar County, hail reports cluster from March through May, with April the busiest month. The largest reported hail in that period was 5.5 inches." },
    { q: "Do you have San Antonio results?", a: "Not a San Antonio-only case study yet. This page uses our published Texas results, including 686 leads in 8 days at $5.31 and 850 leads in 8 days at $7.60." },
    { q: "How much do roofing leads cost in San Antonio?", a: "Our published Texas campaigns produced leads at $5.31 and $7.60 each. Cost in San Antonio depends on the season, the offer and how strictly leads are verified." },
    { q: "Do you run ads in Spanish?", a: "Yes, where your team can serve Spanish-speaking homeowners. Ads, pages and forms can run in English and Spanish." },
    { q: "Are San Antonio roofing leads exclusive?", a: "Yes. Campaigns run under your company name, so every lead is contacting your company only." },
  ],
  related: [
    { href: "/roofing-leads-texas", label: "Roofing leads in Texas", text: "The Texas hub" },
    { href: "/roofing-leads/austin-tx", label: "Roofing leads in Austin", text: "Central Texas" },
    { href: "/storm-damage-leads", label: "Storm damage leads", text: "After hail" },
    { href: "/roof-replacement-leads", label: "Roof replacement leads", text: "Year-round offers" },
  ],
});

export const austin = city({
  slug: "austin-tx",
  city: "Austin",
  st: "TX",
  state: "Texas",
  stateHub: TX,
  county: "Travis",
  geo: "4805000",
  title: "Roofing Leads in Austin, TX: Exclusive Leads for Roofers",
  description:
    "Exclusive roofing leads for Austin roofers: one Travis County hail storm caused $300 million in damage, high home values and Texas leads from $5.31.",
  intro:
    "Austin roofers get exclusive homeowner leads from ads run under their own company name, targeted to the Travis County ZIP codes they serve and followed up within minutes. Our published Texas campaigns produced 850 leads in 8 days at $7.60 each and $77,100 in won revenue in 30 days for a Texas roofer.",
  heroPoints: ["120 hail reports in Travis County, 2021 to 2025", "Median home value $512,700", "Texas campaigns from $5.31 per lead"],
  stats: [
    { value: "$300M", label: "Property damage from one Travis County hail storm, September 2023 (NOAA)", href: "#market", source: "See data" },
    { value: "120", label: "Hail reports in Travis County, 2021 to 2025 (NOAA)", href: "#market", source: "See data" },
    { value: "$512,700", label: "Median home value in Austin (Census ACS)", href: "#market", source: "See data" },
    { value: "$77.1K", label: "Won in 30 days by a Texas roofing company", slug: "texas-roofer-77k-closed-30-days" },
  ],
  problems: {
    title: "What makes Austin a hard roofing market",
    intro: "Austin has high home values, fast growth and hail that does not always follow the spring calendar.",
    cards: [
      { icon: "storm", title: "Hail outside the usual season", text: "One September 2023 hail storm caused $300 million in reported damage in Travis County." },
      { icon: "building", title: "Newer homes, high values", text: "About 40% of Austin homes were built in 2000 or later and the median value is over $500,000, so homeowners expect a premium experience." },
      { icon: "users", title: "Many renters", text: "Only 44.4% of occupied homes are owner-occupied, so targeting has to find owners." },
      { icon: "clock", title: "Busy homeowners", text: "Fast callbacks and easy online booking win the job." },
    ],
  },
  features: {
    eyebrow: "Built for Austin",
    title: "How we run roofing campaigns in Austin",
    intro: "These are the parts behind our published Texas results, set up for Travis County.",
    cards: [
      { icon: "storm", title: "Storm-ready all year", text: "Hail creative and pages kept ready from March to October, not only in spring." },
      { icon: "target", title: "Owner targeting", text: "Targeting and form questions focus on homeowners in the suburbs and neighborhoods your crews serve." },
      { icon: "building", title: "Premium positioning", text: "Ads built around your reviews, warranties and finished roofs, for buyers who compare carefully.", slug: "texas-roofer-77k-closed-30-days" },
      { icon: "repeat", title: "Follow-up that books", text: "A text and email within minutes, with an online booking link." },
    ],
  },
  proofTitle: "Texas results",
  proofIntro: "No Austin-only case study is published yet. These are Texas campaigns from the same system.",
  proofSlugs: ["texas-roofer-77k-closed-30-days", "texas-850-roofing-leads-8-days-7-60", "texas-roofer-686-leads-8-days-0-down-offer"],
  process: [
    { title: "Pick your Austin areas", text: "We map the ZIP codes your crews serve across Austin, Round Rock, Cedar Park, Pflugerville and nearby cities." },
    { title: "Position the company", text: "Reviews, warranties and local jobs at the center of the ads." },
    { title: "Stay ready for hail", text: "Storm campaigns ready to launch within hours of a hail event, in any month." },
    { title: "Launch on Meta", text: "Facebook and Instagram campaigns under your company name." },
    { title: "Verify and follow up", text: "Phone verification, then a text, email and booking link within minutes." },
    { title: "Track to signed jobs", text: "Weekly reporting on cost per lead, inspections and closed revenue." },
  ],
  answer: {
    q: "How do roofers get exclusive roofing leads in Austin?",
    a: "Austin roofers get exclusive roofing leads by running ads under their own brand to homeowners in the Travis County areas they serve, keeping storm campaigns ready all year and calling each lead within minutes. Our published Texas campaigns produced 850 leads in 8 days at $7.60 and $77,100 in won revenue in 30 days.",
  },
  guide: [
    {
      id: "market",
      title: "The Austin roofing market in numbers",
      body: [
        `**One storm, $300 million.** NOAA's Storm Events Database lists a single September 2023 hail event in Travis County, with hail up to 3 inches, that recorded $300 million in property damage. Across 2021 to 2025 the county had 120 hail reports, 101 of them one inch or larger (${noaaLink}).`,
        `**Hail in spring and late summer.** April had the most Travis County hail reports (39), followed by September (32), March (22) and May (19). The same records list 35 thunderstorm wind reports and 3 tornadoes (${noaaLink}).`,
        `**Newer, high-value homes.** About 40.4% of Austin homes were built in 2000 or later and 29.3% before 1980. 44.4% of occupied homes are owner-occupied and the median home value is $512,700 (${acsLink("4805000")}).`,
      ],
    },
    {
      id: "results",
      title: "What our Texas campaigns produced",
      body: [
        "A Texas roofing company recorded [$77,100 in won revenue and 164 opportunities in 30 days](/case-studies/texas-roofer-77k-closed-30-days) from Meta ads, a roofing funnel and booked jobs. Another Texas campaign produced [850 website leads in 8 days at $7.60 each](/case-studies/texas-850-roofing-leads-8-days-7-60) with a 3.79% click-through rate. Neither was an Austin-only campaign.",
      ],
    },
    {
      id: "season",
      title: "When is hail season in Austin?",
      body: [
        "Travis County hail is most frequent in April and March, but the 2021 to 2025 NOAA records show a large September peak, driven by the September 2023 storm. We keep storm creative ready from March to October and use [roof replacement](/roof-replacement-leads) and repair offers in between. See [storm damage leads](/storm-damage-leads).",
      ],
    },
    {
      id: "lead-types",
      title: "Roofing lead types for Austin roofers",
      body: [
        "**Hail and storm.** Inspections after hail events: [storm damage leads](/storm-damage-leads). **Replacement.** Premium replacements for high-value homes: [roof replacement leads](/roof-replacement-leads). **Repair.** Fast repairs for newer roofs: [roof repair leads](/roof-repair-leads). **Commercial.** Offices and property managers in a fast-growing metro: [commercial roofing leads](/commercial-roofing-leads). To rank in Austin search results, see [roofing SEO](/roofing-seo).",
      ],
    },
    {
      id: "nearby",
      title: "Areas near Austin we target",
      body: [
        "Campaigns can cover Austin and nearby cities such as Round Rock, Cedar Park, Pflugerville, Georgetown, Leander and Kyle, set by ZIP code. For other Texas markets, see [San Antonio](/roofing-leads/san-antonio-tx), [Dallas](/roofing-leads/dallas-tx) and the [Texas hub](/roofing-leads-texas).",
      ],
    },
  ],
  faqs: [
    { q: "When is hail season in Austin?", a: "In NOAA's 2021 to 2025 records for Travis County, hail was most frequent in April and March, with a second peak in September caused by a single storm in September 2023 that recorded $300 million in damage." },
    { q: "Do you have Austin results?", a: "Not an Austin-only case study yet. This page uses our published Texas results, including $77,100 won in 30 days and 850 leads in 8 days at $7.60." },
    { q: "How much do roofing leads cost in Austin?", a: "Our published Texas campaigns produced leads at $5.31 and $7.60 each. Austin costs depend on the season, the offer and how leads are verified." },
    { q: "How do you reach homeowners in Austin?", a: "Fewer than half of Austin homes are owner-occupied, so we focus on owner-heavy areas and ask on the form whether the person owns the home." },
    { q: "Are Austin roofing leads exclusive?", a: "Yes. Campaigns run under your company name, so every lead is contacting your company only." },
  ],
  related: [
    { href: "/roofing-leads-texas", label: "Roofing leads in Texas", text: "The Texas hub" },
    { href: "/roofing-leads/san-antonio-tx", label: "Roofing leads in San Antonio", text: "South Texas" },
    { href: "/storm-damage-leads", label: "Storm damage leads", text: "After hail" },
    { href: "/roofing-seo", label: "Roofing SEO", text: "Rank in Austin" },
  ],
});

export const fortWorth = city({
  slug: "fort-worth-tx",
  city: "Fort Worth",
  st: "TX",
  state: "Texas",
  stateHub: TX,
  county: "Tarrant",
  geo: "4827000",
  title: "Roofing Leads in Fort Worth, TX: Exclusive Hail Leads",
  description:
    "Exclusive roofing leads for Fort Worth roofers: 304 hail reports and over $820M of hail damage in Tarrant County since 2021, plus proof from nearby Dallas.",
  intro:
    "Fort Worth roofers get exclusive homeowner leads from ads under their own name, timed to Tarrant County's hail season and followed up within minutes. Next door in Dallas, a roofing company using our system closed $127,500 and 34 installs in about 60 days.",
  heroPoints: ["304 hail reports in Tarrant County, 2021 to 2025", "Over $820M in reported hail damage", "Proven next door in Dallas: $127,500 closed"],
  stats: [
    { value: "304", label: "Hail reports in Tarrant County, 2021 to 2025 (NOAA)", href: "#market", source: "See data" },
    { value: "$820M+", label: "Reported hail damage in Tarrant County records (NOAA)", href: "#market", source: "See data" },
    { value: "56.7%", label: "Owner-occupied homes in Fort Worth (Census ACS)", href: "#market", source: "See data" },
    { value: "$127.5K", label: "Closed by a Dallas roofer, 34 installs", slug: "dallas-roofer-127500-closed-34-installs" },
  ],
  problems: {
    title: "What makes Fort Worth a hard roofing market",
    intro: "Tarrant County has more hail than almost anywhere we track, and the competition that comes with it.",
    cards: [
      { icon: "storm", title: "Hail every spring", text: "With hundreds of hail reports in five years, storm crews from across the country work Fort Worth every season." },
      { icon: "users", title: "Shared Metroplex leads", text: "Bought leads are often sold across the whole Dallas to Fort Worth area, to several roofers at once." },
      { icon: "building", title: "Trust decides the job", text: "Homeowners have seen storm chasers. They want a local company with reviews and a track record." },
      { icon: "clock", title: "Speed decides the inspection", text: "After a hail event, the first roofer to call back usually gets on the roof first." },
    ],
  },
  features: {
    eyebrow: "Built for Fort Worth",
    title: "How we run roofing campaigns in Fort Worth",
    intro: "These are the parts that produced the Dallas and Texas results below.",
    cards: [
      { icon: "building", title: "Local authority", text: "Ads built around your reviews and reputation in Tarrant County, as in the Dallas campaign.", slug: "dallas-roofer-127500-closed-34-installs" },
      { icon: "storm", title: "Hail-timed budgets", text: "Budget rises from March to June and right after each hail event." },
      { icon: "map", title: "West of the Metroplex only", text: "Targeting set to the Fort Worth side of the Metroplex your crews serve, not the whole region." },
      { icon: "wallet", title: "Financing offers", text: "A $0-down offer produced 686 leads in 8 days for a Texas roofer. Lender terms required.", slug: "texas-roofer-686-leads-8-days-0-down-offer" },
    ],
  },
  proofTitle: "Dallas and Texas results",
  proofIntro: "No Fort Worth-only case study is published yet. The first result is from Dallas, about 30 miles east.",
  proofSlugs: ["dallas-roofer-127500-closed-34-installs", "texas-850-roofing-leads-8-days-7-60", "texas-roofer-686-leads-8-days-0-down-offer"],
  process: [
    { title: "Pick your Tarrant County areas", text: "We map the ZIP codes your crews serve across Fort Worth, Arlington, Keller, Mansfield and nearby cities." },
    { title: "Position the company", text: "Reviews, years in business and local jobs at the center of the ads." },
    { title: "Prepare for hail", text: "Creative and pages ready before March, launched within hours of a hail event." },
    { title: "Launch on Meta", text: "Facebook and Instagram campaigns under your company name." },
    { title: "Verify and follow up", text: "Phone verification, then a text and email within minutes." },
    { title: "Track to signed jobs", text: "Cost per inspection and closed revenue, as in the Dallas case study." },
  ],
  answer: {
    q: "How do roofers get exclusive roofing leads in Fort Worth?",
    a: "Fort Worth roofers get exclusive roofing leads by running ads under their own brand to homeowners in the Tarrant County areas they serve, timing budgets to hail season and calling each lead within minutes. In nearby Dallas, a roofing company using our system closed $127,500 and 34 installs in about 60 days.",
  },
  guide: [
    {
      id: "market",
      title: "The Fort Worth roofing market in numbers",
      body: [
        `**More hail than anywhere we track.** NOAA's Storm Events Database lists 304 hail reports in Tarrant County from 2021 to 2025, 255 of them one inch or larger, with the largest at 5 inches. May had the most reports (108), followed by June (64), April (58) and March (55) (${noaaLink}).`,
        `**Hail drives the losses.** The same county records list more than $820 million in reported hail damage in those five years, almost all of it from storms in March and April 2021, plus 96 thunderstorm wind reports and 9 tornadoes (${noaaLink}).`,
        `**Owner-heavy and newer.** 56.7% of occupied homes in Fort Worth are owner-occupied, 64.6% of housing units are single-family detached, 40.9% were built in 2000 or later, and the median home value is $277,300 (${acsLink("4827000")}).`,
      ],
    },
    {
      id: "results",
      title: "What the nearby Dallas campaign produced",
      body: [
        "A Dallas roofing company closed [$127,500 and 34 installs in just over 60 days](/case-studies/dallas-roofer-127500-closed-34-installs), with ads that positioned it as one of the most trusted roofers in the area. Fort Worth shares the same hail season and the same storm crews, so we use the same approach. Full detail is on the [Dallas page](/roofing-leads/dallas-tx).",
      ],
    },
    {
      id: "season",
      title: "When is hail season in Fort Worth?",
      body: [
        "In Tarrant County, hail reports run from March through June, with May the busiest month in the 2021 to 2025 NOAA data. Budgets rise ahead of that window and right after hail events. The rest of the year, [roof replacement](/roof-replacement-leads) and financing offers lead.",
      ],
    },
    {
      id: "lead-types",
      title: "Roofing lead types for Fort Worth roofers",
      body: [
        "**Hail and storm.** The biggest opportunity in Tarrant County: [storm damage leads](/storm-damage-leads). **Replacement.** Roofs worn down by repeated hail: [roof replacement leads](/roof-replacement-leads). **Repair.** Between storms: [roof repair leads](/roof-repair-leads). **Commercial.** Warehouses and businesses along the west side of the Metroplex: [commercial roofing leads](/commercial-roofing-leads).",
      ],
    },
    {
      id: "nearby",
      title: "Areas near Fort Worth we target",
      body: [
        "Campaigns can cover Fort Worth and nearby cities such as Arlington, Keller, Mansfield, Burleson, North Richland Hills and Weatherford, set by ZIP code. For the east side of the Metroplex, see [roofing leads in Dallas](/roofing-leads/dallas-tx), and for the state, the [Texas hub](/roofing-leads-texas).",
      ],
    },
  ],
  faqs: [
    { q: "When is hail season in Fort Worth?", a: "In NOAA's 2021 to 2025 records for Tarrant County, hail reports run from March through June, with May the busiest month. The county had 304 hail reports in those five years." },
    { q: "Do you have Fort Worth results?", a: "Not a Fort Worth-only case study yet. In nearby Dallas, a roofing company closed $127,500 and 34 installs in about 60 days with our system." },
    { q: "How much do roofing leads cost in Fort Worth?", a: "Our published Texas campaigns produced leads at $5.31 and $7.60 each. Cost in Fort Worth depends on the season, the offer and verification." },
    { q: "Can you target only the Fort Worth side of the Metroplex?", a: "Yes. We target by ZIP code, so you can run Fort Worth and Tarrant County only, or add Dallas County areas if your crews cover them." },
    { q: "Are Fort Worth roofing leads exclusive?", a: "Yes. Campaigns run under your company name, so every lead is contacting your company only." },
  ],
  related: [
    { href: "/roofing-leads/dallas-tx", label: "Roofing leads in Dallas", text: "$127,500 closed" },
    { href: "/roofing-leads-texas", label: "Roofing leads in Texas", text: "The Texas hub" },
    { href: "/storm-damage-leads", label: "Storm damage leads", text: "After hail" },
    { href: "/case-studies/dallas-roofer-127500-closed-34-installs", label: "Dallas case study", text: "34 installs" },
  ],
});

/* ─────────────────────────── OTHER STATES ─────────────────────────── */

export const oklahomaCity = city({
  slug: "oklahoma-city-ok",
  city: "Oklahoma City",
  st: "OK",
  state: "Oklahoma",
  county: "Oklahoma",
  geo: "4055000",
  title: "Roofing Leads in Oklahoma City, OK: Exclusive Leads",
  description:
    "Exclusive roofing leads for Oklahoma City roofers: 270 hail reports and 15 tornadoes in Oklahoma County since 2021, owner-heavy housing and US results.",
  intro:
    "Oklahoma City roofers get exclusive homeowner leads from ads run under their own company name, timed to hail and tornado season and followed up within minutes. We have not published an Oklahoma campaign yet, so this page uses our national results, including 1,480 leads at $4.77 each, plus Oklahoma County storm and housing data.",
  heroPoints: ["270 hail reports in Oklahoma County, 2021 to 2025", "59.1% of homes owner-occupied", "Honest proof: national results, clearly labeled"],
  stats: [
    { value: "270", label: "Hail reports in Oklahoma County, 2021 to 2025 (NOAA)", href: "#market", source: "See data" },
    { value: "15", label: "Tornadoes in Oklahoma County records, 2021 to 2025 (NOAA)", href: "#market", source: "See data" },
    { value: "59.1%", label: "Owner-occupied homes in Oklahoma City (Census ACS)", href: "#market", source: "See data" },
    { value: "1,480", label: "Leads at $4.77 on a national campaign", slug: "1480-roofing-leads-4-77-cpl" },
  ],
  problems: {
    title: "What Oklahoma City roofers deal with",
    intro: "Oklahoma City has hail, wind and tornadoes, and a large market of homeowners, which brings plenty of competition.",
    cards: [
      { icon: "storm", title: "Hail and tornado season", text: "Spring storms bring hail and tornadoes, and storm crews follow them." },
      { icon: "map", title: "A city across four counties", text: "Oklahoma City spreads across Oklahoma, Canadian, Cleveland and Pottawatomie counties, so targeting has to follow your crews." },
      { icon: "users", title: "Shared leads", text: "Bought leads are often sold to several roofers at once." },
      { icon: "clock", title: "Two hail peaks", text: "Hail peaks in spring and again in September, so a spring-only plan misses part of the year." },
    ],
  },
  features: {
    eyebrow: "Built for Oklahoma City",
    title: "How we would run an Oklahoma City campaign",
    intro: "The same system behind our published national results, set up for central Oklahoma.",
    cards: [
      { icon: "storm", title: "Storm-timed budgets", text: "Budget rises from April to June and again in September, and right after hail and tornado events." },
      { icon: "wallet", title: "Replacement for owners", text: "With most homes owner-occupied and single-family, replacement offers reach a large audience." },
      { icon: "target", title: "Steady volume", text: "Clear rules for launching, pausing and scaling ads held $4.77 per lead across 1,480 leads.", slug: "1480-roofing-leads-4-77-cpl" },
      { icon: "shield", title: "Registered and visible", text: "Ads that show your Oklahoma registration and local reviews, which homeowners check after storms." },
    ],
  },
  proofTitle: "National results",
  proofIntro: "No Oklahoma campaign is published yet. These are national results from the same system.",
  proofSlugs: ["1480-roofing-leads-4-77-cpl", "825-verified-roofing-leads-4-95-cpl", "1865-roofing-leads-5-24-cpl-oct-jan"],
  process: [
    { title: "Pick your metro areas", text: "We map the ZIP codes your crews serve across Oklahoma City, Edmond, Norman, Moore and Yukon." },
    { title: "Prepare for storms", text: "Hail and wind creative ready before spring, launched within hours of an event." },
    { title: "Pick the offer", text: "Storm inspections in season, replacement with financing the rest of the year." },
    { title: "Launch on Meta", text: "Facebook and Instagram campaigns under your company name." },
    { title: "Verify and follow up", text: "Phone verification, then a text and email within minutes." },
    { title: "Report every week", text: "Cost per lead, inspections and signed jobs." },
  ],
  answer: {
    q: "How do roofers get exclusive roofing leads in Oklahoma City?",
    a: "Oklahoma City roofers get exclusive roofing leads by running ads under their own company name to homeowners in the metro areas they serve, timing budgets to hail and tornado season and calling each lead within minutes. We have no Oklahoma case study yet. A national campaign produced 1,480 leads at $4.77 each.",
  },
  guide: [
    {
      id: "market",
      title: "The Oklahoma City roofing market in numbers",
      body: [
        `**Frequent hail.** NOAA's Storm Events Database lists 270 hail reports in Oklahoma County from 2021 to 2025, 221 of them one inch or larger, with the largest at 4 inches. May had the most reports (86), then April (61), September (39) and June (28) (${noaaLink}).`,
        `**Wind and tornadoes.** The same county records list 128 thunderstorm wind reports and 15 tornadoes. Tornadoes caused most of the reported property damage, including a November 2024 tornado with $40 million in damage (${noaaLink}).`,
        `**A large owner market.** 59.1% of occupied homes in Oklahoma City are owner-occupied, 67.6% of housing units are single-family detached, 48.5% were built before 1980, and the median home value is $215,100 (${acsLink("4055000")}).`,
      ],
    },
    {
      id: "rules",
      title: "Oklahoma rules that shape roofing campaigns",
      body: [
        "Oklahoma requires roofing contractors to register with the Construction Industries Board. Homeowners who have dealt with storm chasers often check, so showing your registration, local address and reviews in the ads builds trust before the first call.",
      ],
    },
    {
      id: "season",
      title: "When is hail season in Oklahoma City?",
      body: [
        "In Oklahoma County, hail is most frequent from April to June, with May the busiest month, and there is a second, smaller peak in September in the 2021 to 2025 NOAA data. We keep storm campaigns ready through both and run [roof replacement](/roof-replacement-leads) offers in between. See [storm damage leads](/storm-damage-leads).",
      ],
    },
    {
      id: "lead-types",
      title: "Roofing lead types for Oklahoma City roofers",
      body: [
        "**Hail, wind and tornado.** Storm inspections after each event: [storm damage leads](/storm-damage-leads). **Replacement.** Older single-family homes and roofs worn by repeated hail: [roof replacement leads](/roof-replacement-leads). **Repair.** Between storms: [roof repair leads](/roof-repair-leads). **Commercial.** Businesses and property managers: [commercial roofing leads](/commercial-roofing-leads).",
      ],
    },
    {
      id: "nearby",
      title: "Areas near Oklahoma City we target",
      body: [
        "Campaigns can cover Oklahoma City and nearby cities such as Edmond, Norman, Moore, Midwest City, Yukon and Mustang, set by ZIP code. Other hail markets we cover include [Fort Worth](/roofing-leads/fort-worth-tx) and [Dallas](/roofing-leads/dallas-tx).",
      ],
    },
  ],
  faqs: [
    { q: "When is hail season in Oklahoma City?", a: "In NOAA's 2021 to 2025 records for Oklahoma County, hail is most frequent from April to June, with May the busiest month, and a second peak in September." },
    { q: "Do you have Oklahoma City results?", a: "Not yet. This page uses our national results, clearly labeled, and we will publish Oklahoma results when a campaign completes reporting." },
    { q: "How much do roofing leads cost in Oklahoma City?", a: "We have no Oklahoma figure yet. Across our published campaigns, cost per lead ranged from $3.75 to $24, with a median of $13.40." },
    { q: "Do roofers need a license in Oklahoma?", a: "Oklahoma requires roofing contractors to register with the Construction Industries Board. Showing your registration in ads helps homeowners trust you after storms." },
    { q: "Are Oklahoma City roofing leads exclusive?", a: "Yes. Campaigns run under your company name, so every lead is contacting your company only." },
  ],
  related: [
    { href: "/roofing-leads/fort-worth-tx", label: "Roofing leads in Fort Worth", text: "Another hail market" },
    { href: "/storm-damage-leads", label: "Storm damage leads", text: "Hail, wind and tornado" },
    { href: "/roofing-lead-cost-report-2026", label: "Cost report 2026", text: "What leads cost" },
    { href: "/roofing-leads", label: "All markets", text: "Roofing leads by market" },
  ],
});

export const denver = city({
  slug: "denver-co",
  city: "Denver",
  st: "CO",
  state: "Colorado",
  county: "Denver",
  geo: "0820000",
  title: "Roofing Leads in Denver, CO: Exclusive Hail Leads",
  description:
    "Exclusive roofing leads for Denver roofers: a short, intense May to June hail season, older high-value homes and published national campaign results.",
  intro:
    "Denver roofers get exclusive homeowner leads from ads under their own company name, built for a hail season that is short and intense. We have not published a Colorado campaign yet, so this page uses our national results, including 825 verified leads at $4.95 each, plus Denver storm and housing data.",
  heroPoints: ["Almost all hail falls in May and June", "57.3% of homes built before 1980", "Honest proof: national results, clearly labeled"],
  stats: [
    { value: "73 of 80", label: "Denver County hail reports in May or June, 2021 to 2025 (NOAA)", href: "#market", source: "See data" },
    { value: "57.3%", label: "Denver homes built before 1980 (Census ACS)", href: "#market", source: "See data" },
    { value: "$586,700", label: "Median home value in Denver (Census ACS)", href: "#market", source: "See data" },
    { value: "825", label: "Verified leads at $4.95 on a national campaign", slug: "825-verified-roofing-leads-4-95-cpl" },
  ],
  problems: {
    title: "What Denver roofers deal with",
    intro: "Denver's hail season is short, so most of the year's storm work is won or lost in a few weeks.",
    cards: [
      { icon: "storm", title: "A two-month hail season", text: "Almost every Denver County hail report from 2021 to 2025 came in May or June." },
      { icon: "clock", title: "Everyone launches at once", text: "When hail hits, every roofer in the Front Range runs ads in the same week." },
      { icon: "building", title: "Old, valuable homes", text: "Most homes are older and expensive, so owners compare roofers carefully." },
      { icon: "users", title: "Shared leads", text: "Bought leads are often sold to several roofers at once." },
    ],
  },
  features: {
    eyebrow: "Built for Denver",
    title: "How we would run a Denver campaign",
    intro: "The same system behind our published national results, set up for a short hail season.",
    cards: [
      { icon: "storm", title: "Ready before May", text: "Creative, pages and audiences built in April, so campaigns launch the day hail hits." },
      { icon: "shield", title: "Verified leads", text: "Phone verification on every lead. A national campaign produced 825 verified leads at $4.95 each.", slug: "825-verified-roofing-leads-4-95-cpl" },
      { icon: "wallet", title: "Replacement the rest of the year", text: "With most homes built before 1980, replacement offers carry the other ten months." },
      { icon: "repeat", title: "Fast follow-up", text: "A text and email within minutes, because the first roofer to call usually books the inspection." },
    ],
  },
  proofTitle: "National results",
  proofIntro: "No Colorado campaign is published yet. These are national results from the same system.",
  proofSlugs: ["825-verified-roofing-leads-4-95-cpl", "1480-roofing-leads-4-77-cpl", "537-qualified-leads-13-days-andromeda-update"],
  process: [
    { title: "Pick your Denver areas", text: "We map the ZIP codes your crews serve across Denver, Aurora, Lakewood, Arvada and Littleton." },
    { title: "Build before the season", text: "Hail creative and pages ready in April." },
    { title: "Launch on hail days", text: "Campaigns go live within hours of a hail event in your areas." },
    { title: "Run replacement off-season", text: "Replacement and financing offers from July to April." },
    { title: "Verify and follow up", text: "Phone verification, then a text and email within minutes." },
    { title: "Report every week", text: "Cost per lead, inspections and signed jobs." },
  ],
  answer: {
    q: "How do roofers get exclusive roofing leads in Denver?",
    a: "Denver roofers get exclusive roofing leads by running ads under their own company name to homeowners in the areas they serve, with hail campaigns ready before May and replacement offers the rest of the year. We have no Colorado case study yet. A national campaign produced 825 verified leads at $4.95 each.",
  },
  guide: [
    {
      id: "market",
      title: "The Denver roofing market in numbers",
      body: [
        `**A short, intense hail season.** NOAA's Storm Events Database lists 80 hail reports in Denver County from 2021 to 2025, 69 of them one inch or larger, with the largest at 2.75 inches. 40 came in May and 33 in June, so 73 of the 80 fell in those two months (${noaaLink}).`,
        `**Little else.** The same county records list only 18 thunderstorm wind reports and 2 tornadoes, so hail is by far the main storm risk for Denver roofs (${noaaLink}).`,
        `**Older, high-value homes.** About 57.3% of homes in Denver were built before 1980. 49.1% of occupied homes are owner-occupied and the median home value is $586,700 (${acsLink("0820000")}).`,
      ],
    },
    {
      id: "season",
      title: "When is hail season in Denver?",
      body: [
        "In Denver County, hail season is May and June, according to the 2021 to 2025 NOAA records. That means campaigns have to be built before May. We prepare creative and landing pages in April, launch within hours of a hail event, and switch to [roof replacement](/roof-replacement-leads) offers from July. See [storm damage leads](/storm-damage-leads).",
      ],
    },
    {
      id: "offers",
      title: "Offers that fit Denver",
      body: [
        "Older homes with high values mean large replacement jobs and careful buyers. Ads built around your reviews, warranties and finished roofs in Denver neighborhoods work better than a generic free inspection. Outside hail season, replacement with financing carries the campaign.",
      ],
    },
    {
      id: "lead-types",
      title: "Roofing lead types for Denver roofers",
      body: [
        "**Hail.** The main storm opportunity, concentrated in May and June: [storm damage leads](/storm-damage-leads). **Replacement.** Older homes, all year: [roof replacement leads](/roof-replacement-leads). **Repair.** Between storms: [roof repair leads](/roof-repair-leads). **Commercial.** Property managers and businesses across the metro: [commercial roofing leads](/commercial-roofing-leads).",
      ],
    },
    {
      id: "nearby",
      title: "Areas near Denver we target",
      body: [
        "Campaigns can cover Denver and nearby cities such as Aurora, Lakewood, Arvada, Westminster, Littleton and Centennial, set by ZIP code. Other hail markets we cover include [Oklahoma City](/roofing-leads/oklahoma-city-ok) and [Fort Worth](/roofing-leads/fort-worth-tx).",
      ],
    },
  ],
  faqs: [
    { q: "When is hail season in Denver?", a: "In NOAA's 2021 to 2025 records for Denver County, 73 of 80 hail reports came in May or June, so hail season is short and concentrated in those two months." },
    { q: "Do you have Denver results?", a: "Not yet. This page uses our national results, clearly labeled, and we will publish Colorado results when a campaign completes reporting." },
    { q: "How much do roofing leads cost in Denver?", a: "We have no Colorado figure yet. Across our published campaigns, cost per lead ranged from $3.75 to $24, with a median of $13.40." },
    { q: "What should Denver roofers do outside hail season?", a: "Run replacement offers. About 57.3% of Denver homes were built before 1980, so many roofs need replacing whether or not hail hits." },
    { q: "Are Denver roofing leads exclusive?", a: "Yes. Campaigns run under your company name, so every lead is contacting your company only." },
  ],
  related: [
    { href: "/storm-damage-leads", label: "Storm damage leads", text: "Hail campaigns" },
    { href: "/roof-replacement-leads", label: "Roof replacement leads", text: "Off-season offers" },
    { href: "/roofing-leads/oklahoma-city-ok", label: "Roofing leads in Oklahoma City", text: "Another hail market" },
    { href: "/roofing-leads", label: "All markets", text: "Roofing leads by market" },
  ],
});

export const atlanta = city({
  slug: "atlanta-ga",
  city: "Atlanta",
  st: "GA",
  state: "Georgia",
  county: "Fulton",
  geo: "1304000",
  title: "Roofing Leads in Atlanta, GA: Exclusive Leads for Roofers",
  description:
    "Exclusive roofing leads for Atlanta roofers: 122 thunderstorm wind reports in Fulton County since 2021, high home values and published US results.",
  intro:
    "Atlanta roofers get exclusive homeowner leads from ads run under their own company name, targeted to the metro areas they serve and followed up within minutes. We have not published a Georgia campaign yet, so this page uses our national results plus Fulton County storm and housing data, labeled as such.",
  heroPoints: ["Wind is the main storm risk", "Median home value $420,600", "Honest proof: national results, clearly labeled"],
  stats: [
    { value: "122", label: "Thunderstorm wind reports, Fulton County 2021 to 2025 (NOAA)", href: "#market", source: "See data" },
    { value: "23", label: "Hail reports in Fulton County, all one inch or larger (NOAA)", href: "#market", source: "See data" },
    { value: "$420,600", label: "Median home value in Atlanta (Census ACS)", href: "#market", source: "See data" },
    { value: "537", label: "Leads at $4.27 in 13 days on a national campaign", slug: "537-qualified-leads-13-days-andromeda-update" },
  ],
  problems: {
    title: "What Atlanta roofers deal with",
    intro: "Atlanta is a large, spread-out metro where wind does more roof damage than hail.",
    cards: [
      { icon: "storm", title: "Wind more than hail", text: "Thunderstorm wind reports outnumber hail reports more than five to one in Fulton County." },
      { icon: "map", title: "A sprawling metro", text: "Atlanta spans Fulton and DeKalb counties and the suburbs run much further, so targeting has to follow your crews." },
      { icon: "users", title: "Many renters in the city", text: "Fewer than half of homes in the city are owner-occupied, so ads need to find owners." },
      { icon: "clock", title: "Slow callbacks lose jobs", text: "Homeowners contact several roofers. The first to call back usually wins." },
    ],
  },
  features: {
    eyebrow: "Built for Atlanta",
    title: "How we would run an Atlanta campaign",
    intro: "The same system behind our published national results, set up for metro Atlanta.",
    cards: [
      { icon: "storm", title: "Wind damage offers", text: "Inspection offers ready for severe thunderstorms, which cause most storm damage in Fulton County." },
      { icon: "target", title: "Owner targeting", text: "Focus on owner-heavy suburbs and neighborhoods, with a homeowner question on the form." },
      { icon: "zap", title: "Fast starts", text: "A national campaign produced 537 qualified leads at $4.27 in its first 13 days.", slug: "537-qualified-leads-13-days-andromeda-update" },
      { icon: "repeat", title: "Instant follow-up", text: "A text and email within minutes of every lead." },
    ],
  },
  proofTitle: "National results",
  proofIntro: "No Georgia campaign is published yet. These are national results from the same system.",
  proofSlugs: ["537-qualified-leads-13-days-andromeda-update", "1480-roofing-leads-4-77-cpl", "825-verified-roofing-leads-4-95-cpl"],
  process: [
    { title: "Pick your metro areas", text: "We map the ZIP codes your crews serve across Atlanta, Marietta, Alpharetta, Roswell and Decatur." },
    { title: "Focus on owners", text: "Targeting and form questions filter out renters." },
    { title: "Pick the offer", text: "Wind damage inspections after storms, replacement with financing the rest of the year." },
    { title: "Launch on Meta", text: "Facebook and Instagram campaigns under your company name." },
    { title: "Verify and follow up", text: "Phone verification, then a text and email within minutes." },
    { title: "Report every week", text: "Cost per lead, inspections and signed jobs." },
  ],
  answer: {
    q: "How do roofers get exclusive roofing leads in Atlanta?",
    a: "Atlanta roofers get exclusive roofing leads by running ads under their own company name to homeowners in the metro areas they serve, focusing on owners and calling each lead within minutes. We have no Georgia case study yet. A national campaign produced 537 qualified leads at $4.27 each in 13 days.",
  },
  guide: [
    {
      id: "market",
      title: "The Atlanta roofing market in numbers",
      body: [
        `**Wind is the main storm risk.** NOAA's Storm Events Database lists 122 thunderstorm wind reports in Fulton County from 2021 to 2025, compared with 23 hail reports, 19 flash flood reports and 2 tornadoes (${noaaLink}).`,
        `**Hail is rare but large.** All 23 hail reports were one inch or larger, with the largest at 1.75 inches. Most came in June (12) and March (8) (${noaaLink}).`,
        `**High values, many renters.** 46.3% of occupied homes in the city of Atlanta are owner-occupied and the median home value is $420,600. About 39.1% of homes were built in 2000 or later and 44.2% before 1980 (${acsLink("1304000")}).`,
      ],
    },
    {
      id: "offers",
      title: "Offers that fit Atlanta",
      body: [
        "Because wind causes more storm damage than hail in Fulton County, wind damage inspection offers lead after severe weather. The rest of the year, replacement with financing reaches owners in the suburbs, where owner-occupancy is higher than inside city limits. See [storm damage leads](/storm-damage-leads) and [roof replacement leads](/roof-replacement-leads).",
      ],
    },
    {
      id: "lead-types",
      title: "Roofing lead types for Atlanta roofers",
      body: [
        "**Wind and storm.** Inspections after severe thunderstorms: [storm damage leads](/storm-damage-leads). **Replacement.** Older homes and high-value properties: [roof replacement leads](/roof-replacement-leads). **Repair.** Leaks and wind damage between storms: [roof repair leads](/roof-repair-leads). **Commercial.** Offices and property managers across the metro: [commercial roofing leads](/commercial-roofing-leads). To rank in Atlanta search results, see [roofing SEO](/roofing-seo).",
      ],
    },
    {
      id: "nearby",
      title: "Areas near Atlanta we target",
      body: [
        "Campaigns can cover Atlanta and nearby cities such as Marietta, Alpharetta, Roswell, Sandy Springs, Decatur and Smyrna, set by ZIP code. Other southeastern markets we cover include [Charlotte](/roofing-leads/charlotte-nc), [Nashville](/roofing-leads/nashville-tn) and [Jacksonville](/roofing-leads/jacksonville-fl).",
      ],
    },
  ],
  faqs: [
    { q: "What causes most roof damage in Atlanta?", a: "In NOAA's 2021 to 2025 records for Fulton County, thunderstorm wind reports outnumber hail reports more than five to one, so wind is the main storm risk." },
    { q: "Do you have Atlanta results?", a: "Not yet. This page uses our national results, clearly labeled, and we will publish Georgia results when a campaign completes reporting." },
    { q: "How much do roofing leads cost in Atlanta?", a: "We have no Georgia figure yet. Across our published campaigns, cost per lead ranged from $3.75 to $24, with a median of $13.40." },
    { q: "Can you cover the Atlanta suburbs?", a: "Yes. We target by ZIP code or radius, so campaigns can cover Marietta, Alpharetta, Roswell and other suburbs your crews serve." },
    { q: "Are Atlanta roofing leads exclusive?", a: "Yes. Campaigns run under your company name, so every lead is contacting your company only." },
  ],
  related: [
    { href: "/roofing-leads/charlotte-nc", label: "Roofing leads in Charlotte", text: "The Carolinas" },
    { href: "/roofing-leads/nashville-tn", label: "Roofing leads in Nashville", text: "Middle Tennessee" },
    { href: "/storm-damage-leads", label: "Storm damage leads", text: "Wind damage" },
    { href: "/roofing-leads", label: "All markets", text: "Roofing leads by market" },
  ],
});

export const charlotte = city({
  slug: "charlotte-nc",
  city: "Charlotte",
  st: "NC",
  state: "North Carolina",
  county: "Mecklenburg",
  geo: "3712000",
  title: "Roofing Leads in Charlotte, NC: Exclusive Leads for Roofers",
  description:
    "Exclusive roofing leads for Charlotte roofers: Mecklenburg County wind and flood data, a growing owner market and published national campaign results.",
  intro:
    "Charlotte roofers get exclusive homeowner leads from ads under their own company name, targeted to the Mecklenburg County areas they serve and followed up within minutes. We have not published a North Carolina campaign yet, so this page uses our national results plus local storm and housing data, labeled as such.",
  heroPoints: ["A fast-growing, owner-heavy market", "Wind and flooding over hail", "Honest proof: national results, clearly labeled"],
  stats: [
    { value: "39.6%", label: "Charlotte homes built in 2000 or later (Census ACS)", href: "#market", source: "See data" },
    { value: "43", label: "Thunderstorm wind reports, Mecklenburg County 2021 to 2025 (NOAA)", href: "#market", source: "See data" },
    { value: "51.5%", label: "Owner-occupied homes in Charlotte (Census ACS)", href: "#market", source: "See data" },
    { value: "1,865", label: "Leads at $5.24 on a national campaign", slug: "1865-roofing-leads-5-24-cpl-oct-jan" },
  ],
  problems: {
    title: "What Charlotte roofers deal with",
    intro: "Charlotte has grown fast, so much of its housing is newer, and storm damage comes mostly from wind and water.",
    cards: [
      { icon: "building", title: "Newer homes", text: "About 40% of Charlotte homes were built in 2000 or later, so many roofs are now reaching their first replacement." },
      { icon: "storm", title: "Wind and water", text: "Thunderstorm wind and flash flooding appear far more often than hail in Mecklenburg County records." },
      { icon: "users", title: "Shared leads", text: "Bought leads are often sold to several roofers at once." },
      { icon: "map", title: "Growth across county lines", text: "The metro reaches into South Carolina, so targeting has to follow where your crews are licensed and work." },
    ],
  },
  features: {
    eyebrow: "Built for Charlotte",
    title: "How we would run a Charlotte campaign",
    intro: "The same system behind our published national results, set up for the Charlotte metro.",
    cards: [
      { icon: "wallet", title: "First-replacement offers", text: "Homes built in the 2000s are reaching roof age, so replacement with financing has a growing audience." },
      { icon: "storm", title: "Wind damage offers", text: "Inspection offers ready for severe thunderstorms and the remnants of tropical systems." },
      { icon: "target", title: "Steady volume", text: "A national campaign produced 1,865 leads at $5.24 each from October to January.", slug: "1865-roofing-leads-5-24-cpl-oct-jan" },
      { icon: "repeat", title: "Instant follow-up", text: "A text and email within minutes of every lead." },
    ],
  },
  proofTitle: "National results",
  proofIntro: "No North Carolina campaign is published yet. These are national results from the same system.",
  proofSlugs: ["1865-roofing-leads-5-24-cpl-oct-jan", "1480-roofing-leads-4-77-cpl", "825-verified-roofing-leads-4-95-cpl"],
  process: [
    { title: "Pick your metro areas", text: "We map the ZIP codes your crews serve across Charlotte, Matthews, Huntersville, Concord and Gastonia." },
    { title: "Pick the offer", text: "Replacement for homes reaching roof age, wind damage inspections after storms." },
    { title: "Launch on Meta", text: "Facebook and Instagram campaigns under your company name." },
    { title: "Verify every lead", text: "Phone verification removes wrong numbers." },
    { title: "Follow up in minutes", text: "Automatic text and email, then a call from your team." },
    { title: "Report every week", text: "Cost per lead, inspections and signed jobs." },
  ],
  answer: {
    q: "How do roofers get exclusive roofing leads in Charlotte?",
    a: "Charlotte roofers get exclusive roofing leads by running ads under their own company name to homeowners in the Mecklenburg County areas they serve, with replacement and wind damage offers, then calling each lead within minutes. We have no North Carolina case study yet. A national campaign produced 1,865 leads at $5.24 each.",
  },
  guide: [
    {
      id: "market",
      title: "The Charlotte roofing market in numbers",
      body: [
        `**A newer, growing city.** About 39.6% of homes in Charlotte were built in 2000 or later and only 29.2% before 1980. 51.5% of occupied homes are owner-occupied, about half of units are single-family detached, and the median home value is $351,500 (${acsLink("3712000")}).`,
        `**Wind and water.** NOAA's Storm Events Database lists 43 thunderstorm wind reports, 9 flash flood reports, 8 hail reports and 3 tornadoes in Mecklenburg County from 2021 to 2025. The costliest event was a September 2024 flash flood with $25 million in reported property damage (${noaaLink}).`,
        `**Hail is rare.** Only 8 hail reports in five years, most in June, with the largest at 1.75 inches (${noaaLink}).`,
      ],
    },
    {
      id: "offers",
      title: "Offers that fit Charlotte",
      body: [
        "Charlotte's growth means many roofs installed in the 2000s are now due for their first replacement. Replacement offers with financing, built around your reviews and finished roofs in nearby neighborhoods, lead the campaign most of the year. After severe storms, wind damage inspections take over. See [roof replacement leads](/roof-replacement-leads) and [storm damage leads](/storm-damage-leads).",
      ],
    },
    {
      id: "lead-types",
      title: "Roofing lead types for Charlotte roofers",
      body: [
        "**Replacement.** Homes reaching their first roof replacement: [roof replacement leads](/roof-replacement-leads). **Wind and storm.** Inspections after severe weather: [storm damage leads](/storm-damage-leads). **Repair.** Leaks after heavy rain: [roof repair leads](/roof-repair-leads). **Commercial.** Offices and property managers in a growing business center: [commercial roofing leads](/commercial-roofing-leads).",
      ],
    },
    {
      id: "nearby",
      title: "Areas near Charlotte we target",
      body: [
        "Campaigns can cover Charlotte and nearby cities such as Matthews, Huntersville, Concord, Mooresville, Gastonia and Fort Mill, set by ZIP code. Other southeastern markets we cover include [Atlanta](/roofing-leads/atlanta-ga) and [Nashville](/roofing-leads/nashville-tn).",
      ],
    },
  ],
  faqs: [
    { q: "What causes most roof damage in Charlotte?", a: "In NOAA's 2021 to 2025 records for Mecklenburg County, thunderstorm wind reports outnumber hail reports more than five to one, and the costliest event was a September 2024 flash flood." },
    { q: "Do you have Charlotte results?", a: "Not yet. This page uses our national results, clearly labeled, and we will publish North Carolina results when a campaign completes reporting." },
    { q: "How much do roofing leads cost in Charlotte?", a: "We have no North Carolina figure yet. Across our published campaigns, cost per lead ranged from $3.75 to $24, with a median of $13.40." },
    { q: "Why are replacement offers strong in Charlotte?", a: "About 39.6% of Charlotte homes were built in 2000 or later, so many roofs installed in that period are now reaching replacement age." },
    { q: "Are Charlotte roofing leads exclusive?", a: "Yes. Campaigns run under your company name, so every lead is contacting your company only." },
  ],
  related: [
    { href: "/roofing-leads/atlanta-ga", label: "Roofing leads in Atlanta", text: "Metro Atlanta" },
    { href: "/roof-replacement-leads", label: "Roof replacement leads", text: "First replacements" },
    { href: "/roofing-lead-cost-report-2026", label: "Cost report 2026", text: "What leads cost" },
    { href: "/roofing-leads", label: "All markets", text: "Roofing leads by market" },
  ],
});

export const phoenix = city({
  slug: "phoenix-az",
  city: "Phoenix",
  st: "AZ",
  state: "Arizona",
  county: "Maricopa",
  geo: "0455000",
  title: "Roofing Leads in Phoenix, AZ: Exclusive Monsoon Leads",
  description:
    "Exclusive roofing leads for Phoenix roofers from a Phoenix-based team: 416 thunderstorm wind reports in Maricopa County since 2021 and monsoon season data.",
  intro:
    "Phoenix roofers get exclusive homeowner leads from ads under their own company name, timed to monsoon season and followed up within minutes. Roofing Systems Co. is based in Phoenix. We have not published an Arizona campaign yet, so this page uses our national results plus Maricopa County storm and housing data.",
  heroPoints: ["Our team is based in Phoenix", "Monsoon wind is the main storm risk", "Honest proof: national results, clearly labeled"],
  stats: [
    { value: "416", label: "Thunderstorm wind reports, Maricopa County 2021 to 2025 (NOAA)", href: "#market", source: "See data" },
    { value: "Sep to Oct", label: "Peak hail months in Maricopa County (NOAA)", href: "#market", source: "See data" },
    { value: "57.1%", label: "Owner-occupied homes in Phoenix (Census ACS)", href: "#market", source: "See data" },
    { value: "1,480", label: "Leads at $4.77 on a national campaign", slug: "1480-roofing-leads-4-77-cpl" },
  ],
  problems: {
    title: "What Phoenix roofers deal with",
    intro: "Phoenix roofs face monsoon wind, sudden flooding and years of desert sun.",
    cards: [
      { icon: "storm", title: "Monsoon wind", text: "Thunderstorm wind reports in Maricopa County far outnumber every other storm type." },
      { icon: "clock", title: "A late storm season", text: "Hail and storms peak in late summer and fall, not spring, so spring-only plans miss them." },
      { icon: "map", title: "A huge metro", text: "The Valley stretches across dozens of cities, so targeting has to follow your crews." },
      { icon: "users", title: "Shared leads", text: "Bought leads are often sold to several roofers at once." },
    ],
  },
  features: {
    eyebrow: "Built for Phoenix",
    title: "How we would run a Phoenix campaign",
    intro: "The same system behind our published national results, run by a team based in Phoenix.",
    cards: [
      { icon: "storm", title: "Monsoon-timed budgets", text: "Budget rises from late June through October and right after monsoon storms." },
      { icon: "building", title: "Roof types that fit the Valley", text: "Separate ads and pages for tile, shingle and flat foam roofs, so homeowners see their own roof type." },
      { icon: "target", title: "Steady volume", text: "Clear rules for launching, pausing and scaling ads held $4.77 per lead across 1,480 leads.", slug: "1480-roofing-leads-4-77-cpl" },
      { icon: "shield", title: "Licensed and visible", text: "Ads that show your Arizona Registrar of Contractors license and local reviews." },
    ],
  },
  proofTitle: "National results",
  proofIntro: "No Arizona campaign is published yet. These are national results from the same system.",
  proofSlugs: ["1480-roofing-leads-4-77-cpl", "1865-roofing-leads-5-24-cpl-oct-jan", "537-qualified-leads-13-days-andromeda-update"],
  process: [
    { title: "Pick your Valley areas", text: "We map the ZIP codes your crews serve across Phoenix, Mesa, Chandler, Gilbert, Scottsdale and Glendale." },
    { title: "Match the roof type", text: "Tile, shingle and foam roofs each get their own ads and pages." },
    { title: "Time it to monsoon season", text: "Budget rises from late June and after each storm." },
    { title: "Launch on Meta", text: "Facebook and Instagram campaigns under your company name, in English and Spanish if you serve both." },
    { title: "Verify and follow up", text: "Phone verification, then a text and email within minutes." },
    { title: "Report every week", text: "Cost per lead, inspections and signed jobs." },
  ],
  answer: {
    q: "How do roofers get exclusive roofing leads in Phoenix?",
    a: "Phoenix roofers get exclusive roofing leads by running ads under their own company name to homeowners in the Valley cities they serve, timing budgets to monsoon season and calling each lead within minutes. We have no Arizona case study yet. A national campaign produced 1,480 leads at $4.77 each.",
  },
  guide: [
    {
      id: "market",
      title: "The Phoenix roofing market in numbers",
      body: [
        `**Wind is the main storm risk.** NOAA's Storm Events Database lists 416 thunderstorm wind reports in Maricopa County from 2021 to 2025, along with 276 flash flood reports and 66 hail reports. Thunderstorm wind accounted for about $22.6 million in reported property damage (${noaaLink}).`,
        `**Storms come late.** Maricopa County hail reports peaked in October (24) and September (21), not in spring. The largest hail in that period was 2 inches, and 41 of the 66 reports were one inch or larger (${noaaLink}).`,
        `**A large owner market.** Phoenix has 642,867 housing units. 57.1% of occupied homes are owner-occupied, 59.9% of units are single-family detached, 42.3% were built before 1980, and the median home value is $381,900 (${acsLink("0455000")}).`,
      ],
    },
    {
      id: "season",
      title: "When is storm season in Phoenix?",
      body: [
        "The National Weather Service defines the Arizona monsoon season as 15 June to 30 September. In Maricopa County's 2021 to 2025 NOAA records, hail peaked in September and October, at the end of the monsoon and just after it. We raise budgets from late June, launch storm offers after each event, and run [roof replacement](/roof-replacement-leads) offers in the cooler months. See [storm damage leads](/storm-damage-leads).",
      ],
    },
    {
      id: "rules",
      title: "Arizona rules that shape roofing campaigns",
      body: [
        "Arizona licenses roofing contractors through the Registrar of Contractors, and homeowners can look up a license online. Showing your license number and local reviews in the ads answers the trust question early, especially after monsoon storms, when unlicensed crews appear.",
      ],
    },
    {
      id: "lead-types",
      title: "Roofing lead types for Phoenix roofers",
      body: [
        "**Monsoon and wind.** Inspections after storms: [storm damage leads](/storm-damage-leads). **Replacement.** Older homes and sun-worn roofs: [roof replacement leads](/roof-replacement-leads). **Repair.** Tile, underlayment and flat roof repairs: [roof repair leads](/roof-repair-leads). **Commercial.** Flat roofs on businesses and multifamily buildings: [commercial roofing leads](/commercial-roofing-leads).",
      ],
    },
    {
      id: "nearby",
      title: "Areas near Phoenix we target",
      body: [
        "Campaigns can cover Phoenix and nearby cities such as Mesa, Chandler, Gilbert, Scottsdale, Glendale, Peoria and Tempe, set by ZIP code. Company facts, including our Phoenix location, are on the [about page](/about).",
      ],
    },
  ],
  faqs: [
    { q: "When is storm season in Phoenix?", a: "The National Weather Service defines the Arizona monsoon season as 15 June to 30 September. In NOAA's 2021 to 2025 records for Maricopa County, hail peaked in September and October." },
    { q: "Do you have Phoenix results?", a: "Not yet. Our team is based in Phoenix, but we have not published an Arizona campaign. This page uses our national results, clearly labeled." },
    { q: "How much do roofing leads cost in Phoenix?", a: "We have no Arizona figure yet. Across our published campaigns, cost per lead ranged from $3.75 to $24, with a median of $13.40." },
    { q: "Do you run separate ads for tile and foam roofs?", a: "Yes. Tile, shingle and flat foam roofs each get their own ads and pages, so homeowners see their own roof type." },
    { q: "Are Phoenix roofing leads exclusive?", a: "Yes. Campaigns run under your company name, so every lead is contacting your company only." },
  ],
  related: [
    { href: "/about", label: "About Roofing Systems Co.", text: "Based in Phoenix" },
    { href: "/storm-damage-leads", label: "Storm damage leads", text: "Monsoon damage" },
    { href: "/commercial-roofing-leads", label: "Commercial roofing leads", text: "Flat roofs" },
    { href: "/roofing-leads", label: "All markets", text: "Roofing leads by market" },
  ],
});

export const moreCityPages = [tampa, orlando, fortLauderdale, jacksonville, sanAntonio, austin, fortWorth, oklahomaCity, denver, atlanta, charlotte, phoenix];
