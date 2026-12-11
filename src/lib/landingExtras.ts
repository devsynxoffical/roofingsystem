/*
  AEO and GEO additions for the landing pages (29 Nov 2026):
  - `answers`: a quick answer per page. The H2 repeats the question a searcher or an AI
    assistant asks, followed by a 40 to 60 word plain-text answer. Rendered under the stats
    and added to the page's FAQ schema.
  - `extraGuide`: extra guide sections with result tables and numbered steps.
  Every figure comes from a published case study in caseStudies.ts or from
  /roofing-lead-cost-report-2026. Where there is no local result, the text says so.
*/
import type { LandingDoc } from "./landings";

type Answer = NonNullable<LandingDoc["answer"]>;
type Guide = LandingDoc["guide"];

export const answers: Record<string, Answer> = {
  "/instagram-ads-for-roofers": {
    q: "Are Instagram ads worth it for roofers?",
    a: "Yes. Instagram ads work for roofers when Reels, Stories and Feed ads built from real jobs send homeowners to a matching landing page with phone verification and fast follow-up. Instagram runs inside Meta Ads, next to Facebook. One of our published campaigns produced 537 qualified leads at $4.27 each in 13 days.",
  },
  "/roofing-leads-texas": {
    q: "How do Texas roofers get exclusive roofing leads?",
    a: "Texas roofers get exclusive roofing leads by running ads under their own company name to homeowners in their service area, then verifying and calling each lead within minutes. Our published Texas campaigns produced 850 leads in 8 days at $7.60 each and 686 leads in 8 days at $5.31 each.",
  },
  "/roofing-leads-florida": {
    q: "How do Florida roofers get verified roofing leads?",
    a: "Florida roofers get verified roofing leads from ads run under their own brand, with each phone number confirmed by a one-time passcode before the lead reaches the sales team. Our published Florida campaigns produced 295 verified leads across Miami, Tampa and Orlando and 365 OTP-verified leads across four locations.",
  },
  "/lead-generation-for-roofing-agencies": {
    q: "What is lead generation for roofing agencies?",
    a: "Lead generation for roofing agencies means running campaigns for an agency or pay-per-lead company: homeowner leads for its roofing clients, or leads from roofing business owners for the agency itself. Published results include 664 verified leads from roofing business owners at $4.51 each and 1,024 OTP-verified homeowner leads for a pay-per-lead agency.",
  },
  "/verified-roofing-leads": {
    q: "What are verified roofing leads?",
    a: "Verified roofing leads are homeowner inquiries whose phone number has been confirmed with a one-time passcode before the lead reaches your team, so reps do not waste calls on fake or mistyped numbers. In our published campaigns, OTP-verified leads cost between $14.80 and $24 each, more per lead than unverified leads but with far fewer dead numbers.",
  },
  "/roofing-crm-automation": {
    q: "What does a roofing CRM with follow-up automation do?",
    a: "A roofing CRM with follow-up automation stores every lead with its source, texts and emails the homeowner within minutes, reminds them of the inspection and shows which leads became estimates and signed jobs. It turns ad leads into booked inspections without relying on someone remembering to call back.",
  },
  "/roof-replacement-leads": {
    q: "What are roof replacement leads?",
    a: "Roof replacement leads are homeowners who have asked for a quote on a full new roof, not a small repair. The best ones come from offers such as financing or $0 down, shown to owners of older homes. A published Texas campaign with a $0-down offer produced 686 homeowner leads in 8 days at $5.31 each.",
  },
  "/roofing-ad-creatives": {
    q: "What makes a good roofing ad?",
    a: "A good roofing ad shows a real crew, roof or customer in the first seconds, makes one clear offer and matches the landing page it sends people to. Click-through rate shows whether the creative is working. A published Texas campaign reached a 3.79% click-through rate and 850 leads in 8 days.",
  },
  "/roofing-landing-pages": {
    q: "What is a roofing landing page?",
    a: "A roofing landing page is a single page built for one ad and one offer, with a headline that matches the ad, proof from real jobs and a short form or call button. Unlike a full website, it has no menu to wander into, so more of the visitors you pay for become inspection requests.",
  },
  "/roofing-marketing": {
    q: "What is roofing marketing?",
    a: "Roofing marketing is everything a roofing company does to win new jobs: ads, search visibility, a website that converts, reviews and follow-up. It works best as one system measured by booked inspections and signed roofs, not clicks. Across 18 published campaigns, our cost per lead ranged from $3.75 to $24, with a median of $13.40.",
  },
  "/google-ads-for-roofers": {
    q: "Are Google Ads worth it for roofers?",
    a: "Yes, for most roofers. Google Ads reach homeowners who are already searching for a roofer, which usually means higher intent and a higher cost per click than social ads. They work best with tight local targeting, a matching landing page, call tracking and follow-up within minutes, alongside Facebook ads that create new demand.",
  },
  "/commercial-roofing-leads": {
    q: "What are commercial roofing leads?",
    a: "Commercial roofing leads are inquiries from property managers, building owners and facility managers who need a roof repaired, coated or replaced on a commercial building. They are fewer than residential leads, take longer to close and are worth more per job, so targeting by role and fast, professional follow-up matter most.",
  },
  "/storm-damage-leads": {
    q: "What are storm damage roofing leads?",
    a: "Storm damage roofing leads are homeowners who ask for a roof inspection after hail, wind or a hurricane has hit their area. Campaigns target the affected ZIP codes, start soon after the storm and pause when crews are full. Each lead is exclusive to your company and followed up within minutes.",
  },
  "/roofing-seo": {
    q: "How does roofing SEO work?",
    a: "Roofing SEO makes a roofing company appear when homeowners search for a roofer nearby. It combines a complete Google Business Profile, a page for each service and city, a fast site that Google can index and a steady flow of reviews. Results usually take several months, so most roofers run SEO alongside paid ads.",
  },
  "/roofing-website-design": {
    q: "What should a roofing website include?",
    a: "A roofing website should include a clear headline with the service and area, photos and reviews from real jobs, a page for each service and city, a short quote form, click-to-call on mobile and fast loading. Its job is to turn visitors from search and ads into booked inspections.",
  },
  "/best-roofing-lead-generation-companies": {
    q: "Which type of roofing lead generation company is best?",
    a: "It depends on the model you want. Shared marketplaces sell the same lead to several roofers, exclusive vendors sell each lead once, and owned systems run ads in your own account so the leads and data stay yours. Compare companies on exclusivity, phone verification, who owns the ads and published results.",
  },
  "/roof-repair-leads": {
    q: "Are roof repair leads worth it?",
    a: "Yes, when they are exclusive and followed up fast. Roof repair leads are homeowners who need a leak, missing shingles or storm damage fixed soon, and the first roofer to call usually wins. Repair jobs are smaller than replacements, but the inspection often shows the roof needs replacing, which turns the repair into a larger quote.",
  },
  "/pay-per-lead-roofing": {
    q: "Is pay per lead roofing worth it?",
    a: "Pay per lead roofing can work for a roofer who wants leads without managing ads, but ask whether each lead is shared or exclusive and who keeps the ads, pages and data. With an owned system, campaigns run in the roofer's own account, so the leads, the audience data and the results stay with the company.",
  },
  "/roofing-leads": {
    q: "Where can roofers get roofing leads near them?",
    a: "Roofers can get roofing leads near them by running ads to homeowners in the exact cities, counties or ZIP codes they serve. Roofing Systems Co. runs these campaigns across the US, with published results in Texas and Florida, including 850 leads in 8 days for a Texas roofer and 295 verified leads across Miami, Tampa and Orlando.",
  },
  "/roofing-leads/dallas-tx": {
    q: "How do roofers get exclusive roofing leads in Dallas?",
    a: "Dallas roofers get exclusive roofing leads by running ads under their own brand to homeowners across the Dallas area, then calling each lead within minutes. A Dallas roofing company using our system closed $127,500 in roofing deals and 34 installs in about 60 days.",
  },
  "/roofing-leads/houston-tx": {
    q: "How do roofers get exclusive roofing leads in Houston?",
    a: "Houston roofers get exclusive roofing leads by running ads under their own company name to homeowners in the Houston area and following up within minutes. We have no Houston-only case study yet. Our published Texas campaigns produced 850 leads in 8 days at $7.60 each and 686 leads in 8 days at $5.31 each.",
  },
  "/roofing-leads/miami-fl": {
    q: "How do roofers get exclusive roofing leads in Miami?",
    a: "Miami roofers get exclusive roofing leads from ads run under their own brand to homeowners in the Miami area, with each phone number confirmed by a one-time passcode. A published campaign across Miami, Tampa and Orlando produced 295 verified roofing leads at $22.58 each.",
  },
  "/roofing-leads/nashville-tn": {
    q: "How do roofers get exclusive roofing leads in Nashville?",
    a: "Nashville roofers get exclusive roofing leads by running ads under their own company name to homeowners in the Nashville area, verifying each number and calling within minutes. We have no Nashville case study yet. Across 18 published campaigns elsewhere, cost per lead ranged from $3.75 to $24, with a median of $13.40.",
  },
};

const cs = (slug: string, label = "Case study") => `[${label}](/case-studies/${slug})`;

export const extraGuide: Record<string, Guide> = {
  "/roofing-leads-texas": [
    {
      id: "texas-results",
      title: "Texas roofing lead results at a glance",
      body: [
        "These are the published Texas results behind this page. Each row links to the full case study with its screenshots. For city detail, see roofing leads in [Dallas](/roofing-leads/dallas-tx), [Fort Worth](/roofing-leads/fort-worth-tx), [Houston](/roofing-leads/houston-tx), [Austin](/roofing-leads/austin-tx) and [San Antonio](/roofing-leads/san-antonio-tx).",
      ],
      table: {
        caption: "Published Texas campaigns. Results vary by market, offer and follow-up.",
        head: ["Result", "Time", "Cost per lead", "Source"],
        rows: [
          ["850 website leads", "8 days", "$7.60", cs("texas-850-roofing-leads-8-days-7-60")],
          ["686 homeowner leads ($0-down offer)", "8 days", "$5.31", cs("texas-roofer-686-leads-8-days-0-down-offer")],
          ["$127,500 closed, 34 installs (Dallas)", "About 60 days", "Not published", cs("dallas-roofer-127500-closed-34-installs")],
          ["$77,100 won revenue, 164 opportunities", "30 days", "Not published", cs("texas-roofer-77k-closed-30-days")],
        ],
      },
    },
  ],
  "/roofing-leads-florida": [
    {
      id: "florida-results",
      title: "Florida roofing lead results at a glance",
      body: [
        "These are the published Florida results behind this page. Each row links to the full case study. For city detail, see roofing leads in [Miami](/roofing-leads/miami-fl), [Tampa](/roofing-leads/tampa-fl), [Orlando](/roofing-leads/orlando-fl), [Fort Lauderdale](/roofing-leads/fort-lauderdale-fl) and [Jacksonville](/roofing-leads/jacksonville-fl).",
      ],
      table: {
        caption: "Published Florida campaigns. Results vary by market, offer and follow-up.",
        head: ["Result", "Scope", "Cost per lead", "Source"],
        rows: [
          ["295 verified leads", "Miami, Tampa and Orlando", "$22.58", cs("florida-295-verified-roofing-leads-miami-tampa-orlando")],
          ["365 OTP-verified leads", "4 locations, 16 days", "$19.50", cs("florida-365-otp-verified-leads-4-locations")],
          ["$111,200 won revenue, 26 jobs won", "31 days", "Not published", cs("florida-roofer-111k-31-days")],
          ["280 qualified leads", "15 days", "Not published", cs("florida-home-services-280-leads-15-days")],
        ],
      },
    },
  ],
  "/roofing-leads": [
    {
      id: "markets-table",
      title: "Roofing lead markets and published proof",
      body: ["Each market page covers the local roofing market, the lead types that fit it and the results we can show. Where we have no local case study, the page says so. To compare hail, wind and tornado risk across these markets, see our [hail and storm season by city](/blog/roofing-storm-season-by-city) data."],
      table: {
        head: ["Market", "Page", "Published proof"],
        rows: [
          ["Texas", "[Roofing leads in Texas](/roofing-leads-texas)", "850 leads in 8 days at $7.60; 686 leads in 8 days at $5.31"],
          ["Dallas, TX", "[Roofing leads in Dallas](/roofing-leads/dallas-tx)", "$127,500 closed and 34 installs in about 60 days"],
          ["Houston, TX", "[Roofing leads in Houston](/roofing-leads/houston-tx)", "No Houston-only case study yet; Texas results apply"],
          ["Florida", "[Roofing leads in Florida](/roofing-leads-florida)", "365 OTP-verified leads across 4 locations; $111,200 won in 31 days"],
          ["Miami, FL", "[Roofing leads in Miami](/roofing-leads/miami-fl)", "295 verified leads across Miami, Tampa and Orlando"],
          ["Fort Worth, TX", "[Roofing leads in Fort Worth](/roofing-leads/fort-worth-tx)", "No Fort Worth-only case study yet; Dallas result is 30 miles away"],
          ["Austin, TX", "[Roofing leads in Austin](/roofing-leads/austin-tx)", "No Austin-only case study yet; Texas results apply"],
          ["San Antonio, TX", "[Roofing leads in San Antonio](/roofing-leads/san-antonio-tx)", "No San Antonio-only case study yet; Texas results apply"],
          ["Tampa, FL", "[Roofing leads in Tampa](/roofing-leads/tampa-fl)", "Part of 295 verified leads across Miami, Tampa and Orlando"],
          ["Orlando, FL", "[Roofing leads in Orlando](/roofing-leads/orlando-fl)", "Part of 295 verified leads across Miami, Tampa and Orlando"],
          ["Fort Lauderdale, FL", "[Roofing leads in Fort Lauderdale](/roofing-leads/fort-lauderdale-fl)", "No Fort Lauderdale-only case study yet; Florida results apply"],
          ["Jacksonville, FL", "[Roofing leads in Jacksonville](/roofing-leads/jacksonville-fl)", "No Jacksonville case study yet; Florida results apply"],
          ["Nashville, TN", "[Roofing leads in Nashville](/roofing-leads/nashville-tn)", "No Nashville case study yet"],
          ["Oklahoma City, OK", "[Roofing leads in Oklahoma City](/roofing-leads/oklahoma-city-ok)", "No Oklahoma case study yet"],
          ["Denver, CO", "[Roofing leads in Denver](/roofing-leads/denver-co)", "No Colorado case study yet"],
          ["Atlanta, GA", "[Roofing leads in Atlanta](/roofing-leads/atlanta-ga)", "No Georgia case study yet"],
          ["Charlotte, NC", "[Roofing leads in Charlotte](/roofing-leads/charlotte-nc)", "No North Carolina case study yet"],
          ["Phoenix, AZ", "[Roofing leads in Phoenix](/roofing-leads/phoenix-az)", "No Arizona case study yet; our team is based in Phoenix"],
          ["Outside the US", "[International roofing marketing](/international): UK, Australia, Canada, Germany, UAE", "No case study outside the US yet"],
        ],
      },
    },
  ],
  "/verified-roofing-leads": [
    {
      id: "verified-costs",
      title: "What verified roofing leads cost in published campaigns",
      body: [
        "Verification adds a step, so fewer people finish the form and each lead costs more. What you get in return is a phone number that works. These are our published verified campaigns; the full comparison is in the [roofing lead cost report](/roofing-lead-cost-report-2026).",
      ],
      table: {
        caption: "OTP means the homeowner confirmed their phone number with a one-time passcode.",
        head: ["Campaign", "Leads", "Cost per lead", "Source"],
        rows: [
          ["New ad account, 7 days", "261 OTP-verified", "$14.80", cs("261-otp-verified-leads-7-days-new-account")],
          ["Florida, 4 locations, 16 days", "365 OTP-verified", "$19.50", cs("florida-365-otp-verified-leads-4-locations")],
          ["14 days", "448 OTP-verified", "$20.10", cs("448-otp-verified-roofing-leads-20-10-cpl")],
          ["Miami, Tampa and Orlando", "295 verified", "$22.58", cs("florida-295-verified-roofing-leads-miami-tampa-orlando")],
          ["Pay-per-lead agency", "1,024 OTP-verified", "$24", cs("ppl-agency-1024-otp-verified-roofing-leads")],
        ],
      },
    },
  ],
  "/pay-per-lead-roofing": [
    {
      id: "models-compared",
      title: "Shared, exclusive and owned roofing leads compared",
      body: ["The price per lead is only one part of the decision. This table compares the three ways roofers buy or build lead flow. See also the [best roofing lead generation companies](/best-roofing-lead-generation-companies) compared."],
      table: {
        head: ["", "Shared pay per lead", "Exclusive pay per lead", "Owned system"],
        rows: [
          ["Who gets the lead", "Several roofers", "One roofer", "Only you, under your brand"],
          ["Who owns the ads and data", "The lead seller", "The lead seller", "You"],
          ["What you pay for", "Each lead", "Each lead, at a higher price", "Ad spend in your account plus management"],
          ["Phone verification", "Varies by seller", "Varies by seller", "One-time passcode where needed"],
          ["If you stop", "Leads stop", "Leads stop", "Ads, pages and audience data stay with you"],
        ],
      },
    },
  ],
  "/commercial-roofing-leads": [
    {
      id: "commercial-setup",
      title: "How a commercial roofing lead campaign is set up",
      body: ["Commercial campaigns are built around the building and the decision maker, not the homeowner. We have not published a commercial-only result yet, so this is the process, not a promise of numbers."],
      steps: [
        "**Pick the buildings.** Decide which property types you want: warehouses, retail, offices, multi-family or churches, and the roof systems you install.",
        "**Name the decision maker.** Property managers, facility managers and owners each respond to different messages.",
        "**Make a professional offer.** A roof assessment, a coating quote or a maintenance plan works better than a discount.",
        "**Send clicks to a matching page.** The page asks for building type, roof size and timeline, so your team can prioritise.",
        "**Qualify before the visit.** Confirm who signs off on the work and when the budget is available.",
        "**Follow up for weeks, not days.** Commercial jobs take longer to close, so the CRM keeps each proposal moving.",
      ],
    },
  ],
  "/roof-replacement-leads": [
    {
      id: "replacement-results",
      title: "Roof replacement leads: published results at a glance",
      body: [
        "These are the published campaigns behind this page. The first three rows are measured in signed work, which is the number that matters for roof replacement leads. Each row links to the full case study.",
      ],
      table: {
        caption: "Published Facebook and Instagram campaigns. Results vary by market, offer and follow-up.",
        head: ["Market", "Result", "Period", "Source"],
        rows: [
          ["Dallas, Texas", "$127,500 closed and 34 installs", "About 60 days", cs("dallas-roofer-127500-closed-34-installs")],
          ["Florida", "$111,200 won revenue, 26 jobs won", "31 days", cs("florida-roofer-111k-31-days")],
          ["Texas", "$77,100 won revenue", "30 days", cs("texas-roofer-77k-closed-30-days")],
          ["Texas, $0-down offer", "686 homeowner leads at $5.31 each", "8 days", cs("texas-roofer-686-leads-8-days-0-down-offer")],
          ["US", "1,480 leads at $4.77 each", "Five months", cs("1480-roofing-leads-4-77-cpl")],
        ],
      },
    },
    {
      id: "replacement-vs-repair",
      title: "Roof replacement leads vs roof repair leads",
      body: [
        "The two lead types need different offers and different follow-up. A campaign built for one will pull in the other, so decide which you want before the ads go live. If you want both, run them as separate campaigns: see [roof repair leads](/roof-repair-leads).",
      ],
      table: {
        head: ["", "Roof replacement leads", "Roof repair leads"],
        rows: [
          ["Who they are", "Homeowners planning a full new roof", "Homeowners with a leak or damage right now"],
          ["Offer that attracts them", "Financing, $0 down, warranty, a replacement package", "Fast inspection and repair"],
          ["Decision time", "Weeks, while they compare quotes", "Hours or days"],
          ["Follow-up", "Text and email for several weeks", "A call within five minutes"],
          ["Qualifying questions", "Homeownership, roof age, timeline", "The problem, urgency, roof age"],
          ["Measured by", "Installs and revenue", "Booked repairs, and replacements found on inspection"],
        ],
      },
    },
  ],
  "/roof-repair-leads": [
    {
      id: "repair-to-job",
      title: "How to turn a roof repair lead into a booked job",
      body: [
        "Repair leads go to whoever responds first. These six steps are the routine we set up in the CRM for repair campaigns. If you want homeowners planning a full new roof instead, that is a different campaign: see [roof replacement leads](/roof-replacement-leads).",
      ],
      steps: [
        "**Call within five minutes.** A homeowner with a leak is calling other roofers too.",
        "**Confirm the problem.** Ask what happened, when, and for photos if they have them.",
        "**Book the inspection for the same or next day.** Send a text confirmation and a reminder.",
        "**Inspect the whole roof, not just the leak.** Note the roof's age and any wider damage.",
        "**Quote the repair and, where it is needed, the replacement.** Offer financing for the larger job.",
        "**Follow up on open quotes.** Many repair customers replace the roof within the year.",
      ],
    },
  ],
  "/roofing-landing-pages": [
    {
      id: "landing-page-checklist",
      title: "Roofing landing page checklist",
      body: ["Before any ad goes live, we check the landing page against this list. See [roofing website design](/roofing-website-design) for full sites."],
      steps: [
        "**The headline matches the ad.** Same offer, same words, so the visitor knows they are in the right place.",
        "**Real proof sits near the top.** Photos of your jobs, reviews and the areas you serve.",
        "**The form is short.** Name, phone, address and two or three qualifying questions.",
        "**The phone number is tappable.** Most visitors are on a phone.",
        "**The page loads fast.** Compressed images and no heavy scripts.",
        "**Every lead is tracked.** Form fills and calls reach the CRM with the ad that produced them.",
      ],
    },
  ],
  "/roofing-seo": [
    {
      id: "seo-pricing",
      title: "How much does roofing SEO cost?",
      body: [
        "We do not publish a fixed price for roofing SEO, because the work depends on how many services and cities you want to rank for, how strong your current site and Google Business Profile are, and how competitive your markets are. We quote it after an audit on a strategy call.",
        "What we can say is what drives the cost, so you can compare quotes fairly:",
      ],
      table: {
        caption: "Questions to ask any roofing SEO company before you sign.",
        head: ["Cost driver", "Why it matters", "What to ask"],
        rows: [
          ["Number of service and city pages", "Each page needs real local detail, not copied text", "How many pages per month, and who writes them?"],
          ["Google Business Profile work", "The map pack drives most local roofing calls", "Is the profile managed weekly, with review requests after every job?"],
          ["Technical fixes", "Google has to crawl and index the site first", "Will you fix speed, indexing and structured data?"],
          ["Links", "Real local and industry links build trust; paid link packages do not", "Where will links come from? (Avoid anyone selling link packages.)"],
          ["Reporting", "You should see calls and leads, not just rankings", "Is it reported from my own Search Console and analytics?"],
        ],
      },
    },
    {
      id: "map-pack",
      title: "Map pack checklist for roofers",
      body: ["Most roofing searches show a map with three companies before the regular results. These are the steps that decide whether yours is one of them. Your distance from the searcher also matters and cannot be changed, which is why every other step counts."],
      steps: [
        "**Choose the right primary category**, Roofing contractor, and add secondary categories only for work you really do.",
        "**List every service** you offer, with a short description, and set the service areas you actually cover.",
        "**Use the same business name, address and phone number** on your website, profile and every directory listing.",
        "**Add real photos every week:** crews, finished roofs and before and after shots from jobs in your area.",
        "**Ask for a review after every job** and reply to every review, good or bad.",
        "**Post updates** about recent jobs, offers and storm inspections.",
        "**Link the profile to a matching page** on your site for each main service and city.",
        "**Answer the questions** homeowners ask on the profile before competitors do.",
      ],
    },
    {
      id: "storm-pages",
      title: "Storm and insurance-claim keyword pages",
      body: [
        "After a storm, homeowners search for help with the damage and with the claim. A roofing site that has a page for each of those searches is the one Google can show. Each page should describe your real process and the areas you serve, and should never promise what an insurer will pay.",
      ],
      table: {
        caption: "Page types we build for storm and claim searches. Each needs real local detail.",
        head: ["Page", "Searches it answers", "Links to"],
        rows: [
          ["Storm damage roof repair in [your city]", "storm damage roof repair, roof leak after storm", "[Storm damage leads](/storm-damage-leads)"],
          ["Hail damage roof inspection", "hail damage roof, hail roof inspection near me", "Your booking page"],
          ["Wind damage roof repair", "wind damage roof, missing shingles after storm", "Repair service page"],
          ["Roof insurance claim help", "roof insurance claim, how to file a roof claim", "Your inspection process page"],
          ["Emergency roof tarping", "emergency roof repair, roof tarp service", "Your phone number and form"],
        ],
      },
    },
  ],
  "/roofing-website-design": [
    {
      id: "website-checklist",
      title: "Roofing website checklist before launch",
      body: ["A roofing website has to work for visitors and for Google. This is the list we check before a site goes live. For single-offer pages, see [roofing landing pages](/roofing-landing-pages)."],
      steps: [
        "**One page per service.** Repair, replacement, storm damage and commercial each get their own page.",
        "**One page per city you serve,** with real local detail, never copied text.",
        "**Reviews and job photos on every key page.**",
        "**A quote form and a click-to-call button** visible without scrolling.",
        "**Fast on a phone,** with compressed images and clean code.",
        "**Set up to be indexed:** a sitemap, structured data, unique titles and descriptions, and [roofing SEO](/roofing-seo) basics in place.",
      ],
    },
    {
      id: "website-pages",
      title: "The pages every roofing website needs, with examples",
      body: ["Website pricing depends on the number of pages and services, so we quote it after a call. The page types below are what a roofing site needs to rank and convert. Each example links to a live page on this site built the same way."],
      table: {
        head: ["Page type", "What it does", "Live example"],
        rows: [
          ["Home page", "Says what you do, where, and why to trust you, with one clear next step", "[Our home page](/)"],
          ["Service page", "One page per service, such as repair, replacement or storm work", "[Roof replacement leads](/roof-replacement-leads)"],
          ["City page", "One page per city you serve, with real local detail", "[Roofing leads in Dallas](/roofing-leads/dallas-tx)"],
          ["Offer landing page", "One ad, one offer, one form, no menu to wander into", "[Roofing landing pages](/roofing-landing-pages)"],
          ["Proof page", "Real jobs, reviews and results with numbers", "[Case studies](/case-studies)"],
          ["Tool or calculator", "Helps homeowners or owners work out a number and earns links", "[Roofing lead cost calculator](/roofing-lead-cost-calculator)"],
        ],
      },
    },
  ],
};

/** A landing doc with its quick answer and extra guide sections applied. */
export function withExtras(doc: LandingDoc): LandingDoc {
  const answer = doc.answer ?? answers[doc.path];
  const extra = extraGuide[doc.path];
  if (!answer && !extra) return doc;
  return { ...doc, answer, guide: extra ? [...doc.guide, ...extra] : doc.guide };
}
