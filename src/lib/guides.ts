/*
  Root-level pages added 30 Nov 2026: the About page, one service page, a comparison,
  a calculator, a statistics page and a question page. They render through ContentPage and
  are wired into the sitemap, /llms.txt and /llms-full.txt through `guides`.

  Every figure comes from a published case study, /roofing-lead-cost-report-2026 or a
  linked outside source. No em dashes.
*/
import type { ContentDoc } from "./content";

const UPDATED = "2026-11-30";

export const aboutPage: ContentDoc = {
  slug: "about",
  path: "/about",
  kind: "article",
  schema: "AboutPage",
  title: "About Roofing Systems Co.: Arizona Roofing Marketing Agency",
  description:
    "About Roofing Systems Co., a roofing marketing agency based in Phoenix, Arizona: who we serve, what we build, the 90-day agreement and our results.",
  eyebrow: "About us",
  h1: "About Roofing Systems Co., a Roofing Marketing Agency for $1M+ Roofers",
  intro:
    "This page lists the plain facts about Roofing Systems Co.: what the company is, who it works with, what it builds, how the agreement works and the results it has published. Every result links to its case study.",
  published: UPDATED,
  updated: "2026-12-31",
  breadcrumbs: [{ name: "About", path: "/about" }],
  ctaTitle: "Want to see what this system would look like for your roofing company?",
  shortAnswer:
    "Roofing Systems Co. is a roofing marketing agency based in Phoenix, Arizona, founded in 2015. It builds client acquisition systems for US roofing companies doing $1M+ a year: Facebook and Instagram ads, roofing SEO, landing pages, phone-verified leads and CRM follow-up, all inside accounts the roofer owns.",
  blocks: [
    { type: "h2", id: "facts", text: "Roofing Systems Co. at a glance" },
    {
      type: "table",
      caption: "Company facts as published on this site.",
      head: ["Fact", "Detail"],
      rows: [
        ["Business name", "Roofing Systems Co."],
        ["Legal name", "Vaishali Media Productions LLC"],
        ["Founder", "Vaishali Joshi ([LinkedIn](https://www.linkedin.com/in/vaishali-joshi-milliondollarmedia/))"],
        ["Founded", "2015"],
        ["Based in", "Phoenix, Arizona, United States"],
        ["Who we serve", "US roofing companies doing $1M+ a year, and agencies that serve roofers"],
        ["What we do", "Roofing marketing: ads, roofing SEO, landing pages, verified leads and CRM follow-up"],
        ["Agreement", "90-day written agreement; no management fee if milestones are not hit in 90 days"],
        ["Contact", "[Book a free strategy call](/book)"],
        ["Official profiles", "[Facebook](https://www.facebook.com/profile.php?id=61587947944980), [Instagram](https://www.instagram.com/roofingsystemsco/), [LinkedIn](https://www.linkedin.com/company/roofing-systems-co/), [YouTube](https://www.youtube.com/@RoofingSystemsCo)"],
      ],
    },

    { type: "h2", id: "founder", text: "Who founded Roofing Systems Co.?" },
    {
      type: "p",
      text: "Roofing Systems Co. was founded by **Vaishali Joshi**, who leads the company as its founder. The guides and articles on this site are published under her name. You can find her on [LinkedIn](https://www.linkedin.com/in/vaishali-joshi-milliondollarmedia/).",
    },

    { type: "h2", id: "arizona", text: "A roofing marketing agency in Phoenix, Arizona" },
    {
      type: "p",
      text: "Roofing Systems Co. is based in Phoenix, Arizona, and works with roofing companies across the United States. For Arizona roofers, campaigns can cover Phoenix and the Valley, including Mesa, Chandler, Gilbert, Scottsdale, Glendale, Peoria and Tempe, set by ZIP code. Arizona roofing contractors are licensed by the Arizona Registrar of Contractors (ROC), so ads and landing pages can show your ROC license number. See [roofing leads in Phoenix](/roofing-leads/phoenix-az) for the Phoenix market data and campaign plan.",
    },

    { type: "h2", id: "who", text: "Who does Roofing Systems Co. work with?" },
    {
      type: "p",
      text: "We work with established roofing contractors in the United States that already do $1M or more a year and want a predictable flow of booked inspections. We also work with agencies that sell leads or marketing to roofers: see [lead generation for roofing agencies](/lead-generation-for-roofing-agencies). We publish results from Texas and Florida, and run campaigns across the US: see [roofing leads by market](/roofing-leads).",
    },

    { type: "h2", id: "services", text: "What services does Roofing Systems Co. offer?" },
    {
      type: "ul",
      items: [
        "**Facebook and Instagram ads.** Campaigns under the roofer's own brand: [Facebook ads for roofers](/facebook-ads-for-roofers) and [Instagram ads for roofers](/instagram-ads-for-roofers).",
        "**Roofing SEO.** Google Business Profile, service and city pages, technical fixes and content: [roofing SEO](/roofing-seo).",
        "**Landing pages and websites.** Pages built for one ad and one offer: [roofing landing pages](/roofing-landing-pages) and [roofing website design](/roofing-website-design).",
        "**Verified, exclusive leads.** Phone verification and qualifying questions: [verified roofing leads](/verified-roofing-leads) and [exclusive roofing leads](/exclusive-roofing-leads).",
        "**CRM and follow-up.** Instant text and email, reminders and reporting: [roofing CRM automation](/roofing-crm-automation).",
        "**Google Ads.** Search campaigns for homeowners looking now: [Google Ads for roofers](/google-ads-for-roofers).",
      ],
    },
    {
      type: "p",
      text: "The full list is on the [services page](/services). The work is sold as one connected system, described on [roofing marketing](/roofing-marketing).",
    },

    { type: "h2", id: "how", text: "How does working with Roofing Systems Co. work?" },
    {
      type: "ol",
      items: [
        "**Strategy call.** We look at your market, your current lead sources and whether the system fits. Only roofing companies doing $1M+ a year qualify.",
        "**Offer and creative.** We build an offer homeowners act on and ads from your real jobs, crews and reviews.",
        "**Launch in your accounts.** The ad account, landing pages and CRM are set up in accounts your company owns.",
        "**Verify and follow up.** Leads are phone-verified and get a text and email within minutes.",
        "**Weekly reporting.** Cost per lead, booked inspections and signed jobs, reviewed every week.",
      ],
    },

    { type: "h2", id: "pricing", text: "How is the service priced?" },
    {
      type: "p",
      text: "We do not publish a price list, because the scope depends on the market and the number of locations. The published terms are these: a 90-day written agreement, a stated goal of doubling roofing revenue in 90 days, and no management fee if the agreed milestones are not hit in that time. Ad spend is paid by the roofer directly to the ad platform. For what leads cost in published campaigns, see the [roofing lead cost report](/roofing-lead-cost-report-2026). Results vary: see the [income disclosure](/income-disclosure).",
    },

    { type: "h2", id: "results", text: "Published results" },
    {
      type: "table",
      caption: "Each row is a published case study. The date is the date the result was published.",
      head: ["Result", "Published", "Source"],
      rows: [
        ["$127,500 closed and 34 installs in about 60 days, Dallas", "February 2026", "[Case study](/case-studies/dallas-roofer-127500-closed-34-installs)"],
        ["$111,200 won revenue in 31 days, Florida", "February 2026", "[Case study](/case-studies/florida-roofer-111k-31-days)"],
        ["686 homeowner leads in 8 days at $5.31 each, Texas", "November 2025", "[Case study](/case-studies/texas-roofer-686-leads-8-days-0-down-offer)"],
        ["850 website leads in 8 days at $7.60 each, Texas", "September 2025", "[Case study](/case-studies/texas-850-roofing-leads-8-days-7-60)"],
        ["1,865 leads at $5.24 each, October to January", "January 2026", "[Case study](/case-studies/1865-roofing-leads-5-24-cpl-oct-jan)"],
        ["Median $13.40 per lead across 18 campaigns and 11,190 leads", "November 2026", "[Cost report](/roofing-lead-cost-report-2026)"],
      ],
    },
    {
      type: "p",
      text: "All case studies are on the [case studies page](/case-studies), and the figures are collected on [roofing marketing statistics](/roofing-marketing-statistics).",
    },
  ],
  faqs: [
    {
      q: "What is Roofing Systems Co.?",
      a: "Roofing Systems Co. is a roofing marketing agency founded in 2015 and based in Phoenix, Arizona. It builds client acquisition systems for US roofing companies doing $1M+ a year, covering Facebook and Instagram ads, roofing SEO, landing pages, phone-verified leads and CRM follow-up, inside accounts the roofing company owns.",
    },
    {
      q: "Who owns Roofing Systems Co.?",
      a: "Roofing Systems Co. is operated by Vaishali Media Productions LLC. The company is based in Phoenix, Arizona, and was founded in 2015. You can reach the team through the booking page on this site, where a strategy call can be requested.",
    },
    {
      q: "Does Roofing Systems Co. work with Arizona roofing companies?",
      a: "Yes. The company is based in Phoenix, Arizona, and runs campaigns for roofers in Phoenix and across the Valley, including Mesa, Chandler, Gilbert and Scottsdale, as well as roofing companies in other US states. The same $1M+ a year fit applies.",
    },
    {
      q: "Does Roofing Systems Co. work with small or new roofing companies?",
      a: "The system is built for roofing companies already doing $1M or more a year, because it needs crews and a sales team that can handle a steady flow of leads. Newer companies can use the free guides on the blog, including how to start and how to grow a roofing business.",
    },
    {
      q: "Does Roofing Systems Co. guarantee results?",
      a: "The published terms are a 90-day written agreement with a goal of doubling roofing revenue in 90 days. If the agreed milestones are not hit in that time, the team keeps working with no management fee. Results differ by market, offer and follow-up, as the income disclosure explains.",
    },
    {
      q: "Where can I see Roofing Systems Co. results?",
      a: "Every published result is on the case studies page, with the numbers and the source post. The roofing lead cost report collects the 18 campaigns that list a cost per lead: 11,190 leads, a range of $3.75 to $24 and a median of $13.40 per lead.",
    },
  ],
  related: [
    { href: "/services", label: "All services" },
    { href: "/case-studies", label: "Case studies" },
    { href: "/roofing-marketing", label: "Roofing marketing" },
    { href: "/roofing-leads/phoenix-az", label: "Roofing leads in Phoenix" },
    { href: "/roofing-marketing-statistics", label: "Roofing marketing statistics" },
  ],
};

export const exclusiveLeads: ContentDoc = {
  slug: "exclusive-roofing-leads",
  path: "/exclusive-roofing-leads",
  kind: "service",
  serviceType: "Exclusive roofing lead generation",
  title: "Exclusive Roofing Leads for Roofers: Never Shared or Resold",
  description:
    "Exclusive roofing leads for roofers: residential leads sent to you only, buying vs running your own ads, published costs of $3.75 to $24 per lead.",
  eyebrow: "Exclusive roofing leads",
  h1: "Exclusive Roofing Leads From Ads Run Under Your Own Brand",
  intro:
    "A shared lead is sold to several roofers, so the homeowner gets five calls and picks the cheapest. An exclusive lead goes to one company. We go one step further: the ads run under your brand, in your own ad account, so the lead was never anyone else's to sell.",
  published: UPDATED,
  updated: "2026-12-29",
  breadcrumbs: [{ name: "Exclusive Roofing Leads", path: "/exclusive-roofing-leads" }],
  ctaTitle: "Want exclusive roofing leads from a system your company owns?",
  shortAnswer:
    "Exclusive roofing leads are homeowner inquiries sent to one roofing company only, never resold. The most reliable way to get them is to run ads under your own brand, so the homeowner responds to your company directly. In our 18 published campaigns, these leads cost $3.75 to $24 each, with a median of $13.40.",
  blocks: [
    { type: "h2", id: "what", text: "What are exclusive roofing leads?" },
    {
      type: "p",
      text: "An exclusive roofing lead is a homeowner who asked for an inspection or quote and whose details go to one roofer. There are two ways to get them. A vendor can sell you leads it promises not to resell, or you can generate them yourself with ads under your own company name. With the second, the homeowner has seen your brand, your jobs and your reviews before your team calls.",
    },

    { type: "h2", id: "compare", text: "Exclusive leads vs shared leads vs an owned system" },
    {
      type: "table",
      caption: "The $55 figure is a published Texas vendor price. Owned system figures are from our published campaigns.",
      head: ["", "Shared leads", "Exclusive leads from a vendor", "Owned system (ads under your brand)"],
      rows: [
        ["Who gets the lead", "Several roofers", "You only", "You only"],
        ["Homeowner knows your name", "No", "Usually not", "Yes, they answered your ad"],
        ["Who owns the ads and data", "The vendor", "The vendor", "You"],
        ["Published cost", "Varies", "Around $55 per lead", "$3.75 to $24 per lead, median $13.40"],
        ["If you stop paying", "Leads stop", "Leads stop", "Ad account, pages and audience data stay with you"],
      ],
    },
    {
      type: "p",
      text: "Vendor price source: [99 Calls Texas roofing leads](https://99calls.com/locations/Texas/Roofing-Leads.htm). The full comparison is in [shared vs exclusive roofing leads](/blog/shared-vs-exclusive-roofing-leads), and vendor models are covered on [pay per lead roofing](/pay-per-lead-roofing).",
    },

    { type: "h2", id: "how", text: "How do you get exclusive roofing leads?" },
    {
      type: "ol",
      items: [
        "**Pick the area and the job type.** Cities, counties or ZIP codes your crews reach, and whether you want replacements, repairs or storm work.",
        "**Build one clear offer.** Financing, a storm inspection or a replacement package, not a generic free estimate.",
        "**Run ads under your own company name.** Real crews, roofs and reviews, on Facebook and Instagram. See [Facebook ads for roofers](/facebook-ads-for-roofers).",
        "**Send clicks to a matching page.** One page, one offer, one form. See [roofing landing pages](/roofing-landing-pages).",
        "**Verify the phone number.** A one-time code removes fake and mistyped numbers. See [verified roofing leads](/verified-roofing-leads).",
        "**Call within minutes.** An automatic text and email go out at once, then your team calls. See [roofing CRM automation](/roofing-crm-automation).",
      ],
    },

    { type: "h2", id: "cost", text: "How much do exclusive roofing leads cost?" },
    {
      type: "p",
      text: "Every lead in our published campaigns is exclusive to the roofer whose ads produced it. Across 18 campaigns and 11,190 leads, cost per lead ranged from $3.75 to $24, with a median of $13.40. Phone-verified campaigns had a median of $14.80. These are ad costs, before management. The data is in the [roofing lead cost report](/roofing-lead-cost-report-2026).",
    },
    {
      type: "table",
      caption: "Published campaigns. Results vary by market, offer and follow-up.",
      head: ["Campaign", "Leads", "Cost per lead", "Source"],
      rows: [
        ["Agency client, 30 days", "1,068 exclusive leads", "$17.40", "[Case study](/case-studies/agency-client-1068-exclusive-roofing-leads-17-40)"],
        ["Texas, $0-down offer, 8 days", "686 homeowner leads", "$5.31", "[Case study](/case-studies/texas-roofer-686-leads-8-days-0-down-offer)"],
        ["New ad account, 7 days", "261 OTP-verified leads", "$14.80", "[Case study](/case-studies/261-otp-verified-leads-7-days-new-account)"],
        ["Florida, 4 locations, 16 days", "365 OTP-verified leads", "$19.50", "[Case study](/case-studies/florida-365-otp-verified-leads-4-locations)"],
      ],
    },

    { type: "h2", id: "residential", text: "Exclusive residential roofing leads" },
    {
      type: "p",
      text: "Most exclusive roofing leads are residential: homeowners asking about a repair, a replacement or storm damage. Ads aimed at owner-occupied homes in your service area, with a clear offer and phone verification, keep renters and wrong numbers out. Our Texas $0-down campaign produced [686 homeowner leads in 8 days](/case-studies/texas-roofer-686-leads-8-days-0-down-offer). For each job type, see [roof replacement leads](/roof-replacement-leads), [roof repair leads](/roof-repair-leads) and [storm damage leads](/storm-damage-leads). For buildings and property managers, see [commercial roofing leads](/commercial-roofing-leads).",
    },

    { type: "h2", id: "buy", text: "Buying exclusive roofing leads vs running your own" },
    {
      type: "table",
      caption: "The $55 figure is a published Texas vendor price. Own-ads figures are from our 18 published campaigns.",
      head: ["", "Buy from a lead vendor", "Run ads under your own brand"],
      rows: [
        ["Who the homeowner contacted", "The vendor", "Your company"],
        ["Price", "Per lead, around $55 for a Texas exclusive lead", "Ad spend; $3.75 to $24 per lead in our campaigns"],
        ["What you keep when you stop", "Nothing", "Ads, pages, audiences and your customer list"],
        ["Control over quality", "The vendor's filters", "Your offer, questions and phone verification"],
      ],
    },
    {
      type: "p",
      text: "Buying leads can fill a gap quickly. Running your own ads costs less per lead in our data and builds something your company keeps. See [pay per lead roofing](/pay-per-lead-roofing) for vendor pricing models.",
    },

    { type: "h2", id: "results", text: "Do exclusive roofing leads turn into jobs?" },
    {
      type: "p",
      text: "They do when the follow-up is fast. A Dallas roofer using this system closed [$127,500 and 34 installs in about 60 days](/case-studies/dallas-roofer-127500-closed-34-installs). A Florida roofing company recorded [$111,200 in won revenue in 31 days](/case-studies/florida-roofer-111k-31-days), with 26 opportunities won. To work out your own numbers, use the [roofing lead cost calculator](/roofing-lead-cost-calculator). Campaigns are set up per market: see roofing leads in [Dallas](/roofing-leads/dallas-tx), [Houston](/roofing-leads/houston-tx), [Miami](/roofing-leads/miami-fl), [Tampa](/roofing-leads/tampa-fl), [Phoenix](/roofing-leads/phoenix-az) and [all markets](/roofing-leads). Company facts are on the [about page](/about).",
    },

    { type: "h2", id: "ask", text: "What should you ask before buying exclusive roofing leads?" },
    {
      type: "ol",
      items: [
        "Is each lead sent to my company only, in writing?",
        "Whose name is on the ad the homeowner answered?",
        "Who owns the ad account, the landing page and the lead data?",
        "Are phone numbers verified before I pay for the lead?",
        "Which real roofing results can you show, with numbers and dates?",
      ],
    },
    {
      type: "p",
      text: "More on choosing a provider: [how to choose a roofing lead generation company](/blog/how-to-choose-a-roofing-lead-generation-company) and [best roofing lead generation companies](/best-roofing-lead-generation-companies).",
    },
  ],
  faqs: [
    {
      q: "What does exclusive mean for roofing leads?",
      a: "Exclusive means the homeowner's details go to one roofing company and are not resold to others. With ads run under your own brand, the homeowner responds to your company directly, so there is no list for anyone to resell and no other roofer calling the same person about the same inquiry.",
    },
    {
      q: "Are exclusive roofing leads worth the extra cost?",
      a: "Usually, because you are not racing four other roofers on price. Published vendor prices for exclusive leads are around $55 each. Leads from ads in your own account cost $3.75 to $24 in our 18 published campaigns, with a median of $13.40, and they are exclusive by design.",
    },
    {
      q: "How fast can I get exclusive roofing leads?",
      a: "Paid social campaigns produce leads within days of launch. In published campaigns, a Texas roofer received 686 homeowner leads in the first 8 days, and a brand new ad account produced 261 phone-verified leads in 7 days. How fast they become jobs depends on how quickly your team calls.",
    },
    {
      q: "Do you sell exclusive roofing leads per lead?",
      a: "No. We do not sell leads from a list. We build and run the campaigns in your own ad account, so every lead belongs to your company from the start. You pay the ad platform for the ad spend, and the ad account, pages and data stay with you.",
    },
    {
      q: "Where can roofing contractors buy exclusive roofing leads?",
      a: "From lead vendors that sell each lead to one company only, or by running ads under your own brand so homeowners contact you directly. A published Texas vendor price is around $55 per exclusive lead; our own campaigns ran $3.75 to $24 per lead.",
    },
    {
      q: "Are exclusive residential roofing leads different from commercial leads?",
      a: "Yes. Residential leads are homeowners asking about repair, replacement or storm damage, and they move quickly. Commercial leads come from property managers and business owners, with several decision makers and a longer sale.",
    },
    {
      q: "Can I get exclusive roofing leads in my city?",
      a: "Yes. Campaigns are targeted to the cities, counties or ZIP codes you serve, anywhere in the United States. We have published results from Texas and Florida, including Dallas, Miami, Tampa and Orlando, and market pages for Houston and Nashville. See roofing leads by market for each area.",
    },
  ],
  related: [
    { href: "/verified-roofing-leads", label: "Verified roofing leads" },
    { href: "/blog/shared-vs-exclusive-roofing-leads", label: "Shared vs exclusive roofing leads" },
    { href: "/pay-per-lead-roofing", label: "Pay per lead roofing" },
    { href: "/roofing-leads", label: "Roofing leads by market" },
  ],
};

export const facebookVsGoogle: ContentDoc = {
  slug: "facebook-ads-vs-google-ads-for-roofers",
  path: "/facebook-ads-vs-google-ads-for-roofers",
  kind: "article",
  title: "Facebook Ads vs Google Ads for Roofers: Which Is Better?",
  description:
    "Facebook ads vs Google Ads for roofers: who each reaches, what leads cost, how fast they work and which to run first, with real roofing campaign numbers.",
  eyebrow: "Comparison",
  h1: "Facebook Ads vs Google Ads for Roofers: Which Should You Run First?",
  intro:
    "Both platforms can fill a roofing calendar, but they reach homeowners at different moments. Facebook and Instagram put your offer in front of people who are not searching yet. Google shows your ad to people searching for a roofer right now. This page compares them on cost, speed and fit.",
  published: UPDATED,
  updated: "2026-12-23",
  breadcrumbs: [{ name: "Facebook Ads vs Google Ads for Roofers", path: "/facebook-ads-vs-google-ads-for-roofers" }],
  ctaTitle: "Not sure which channel fits your roofing company?",
  shortAnswer:
    "For most roofing companies, Facebook ads are the better first channel for steady replacement and storm leads, because the audience is larger and leads cost less: $3.75 to $24 each in our 18 published campaigns. Google Ads suits urgent repair searches, but roofing clicks alone cost about $18 to $42.",
  blocks: [
    {
      type: "callout",
      title: "Comparing the two? This page is for you.",
      text: "If you have already picked one platform, go straight to its guide: [Google Ads for roofers](/google-ads-for-roofers) covers keywords, budgets and Local Services Ads, and [Facebook ads for roofers](/facebook-ads-for-roofers) covers offers, creatives and campaign results.",
    },
    { type: "h2", id: "table", text: "Facebook ads vs Google Ads for roofers at a glance" },
    {
      type: "table",
      caption: "Facebook figures are from our 18 published campaigns. Google click prices are Semrush data from November 2026.",
      head: ["", "Facebook and Instagram ads", "Google Ads"],
      rows: [
        ["Who sees the ad", "Homeowners in your area, before they search", "People typing a roofing search right now"],
        ["Best for", "Replacement, financing and storm inspection offers", "Urgent repairs and people ready to call"],
        ["What you pay for", "Impressions; reported as cost per lead", "Each click"],
        ["Published cost", "$3.75 to $24 per lead, median $13.40", "About $18 to $42 per click"],
        ["What drives the cost", "The offer and the creative", "Competition on each keyword"],
        ["Room to scale", "Large: most homeowners in the area", "Limited to how many people search"],
        ["Speed", "Leads within days", "Leads within days"],
      ],
    },

    { type: "h2", id: "facebook", text: "When are Facebook ads better for roofers?" },
    {
      type: "p",
      text: "Facebook and Instagram work when you have something specific to offer. A Texas roofer went from zero leads to [686 homeowner leads in 8 days at $5.31 each](/case-studies/texas-roofer-686-leads-8-days-0-down-offer) with a $0-down financing offer. Another Texas campaign brought [850 website leads in 8 days at $7.60 each](/case-studies/texas-850-roofing-leads-8-days-7-60). Because people are not searching, the ad has to stop them, so real job photos and video matter. See [Facebook ads for roofers](/facebook-ads-for-roofers) and [roofing ad creatives](/roofing-ad-creatives).",
    },

    { type: "h2", id: "google", text: "When are Google Ads better for roofers?" },
    {
      type: "p",
      text: "Google is strongest when the homeowner has an urgent problem and searches for help. Those clicks have high intent, but roofing keywords are expensive. Semrush data from November 2026 shows an average cost per click of $22.36 for \"roofing leads\" and $42.46 for \"roofing leads texas\". Only some clicks become leads, so cost per lead on Google is higher than the click price. Details and setup are on [Google Ads for roofers](/google-ads-for-roofers).",
    },

    { type: "h2", id: "cost", text: "Which costs less per roofing lead?" },
    {
      type: "p",
      text: "In published data, Facebook and Instagram. Across our 18 published campaigns and 11,190 leads, the median cost per lead was $13.40, which is less than one average roofing click on Google. Cheap leads only pay if they are real and followed up, which is why we verify phone numbers and automate the first response. See the [roofing lead cost report](/roofing-lead-cost-report-2026) and [how much roofing leads cost](/blog/how-much-do-roofing-leads-cost).",
    },

    { type: "h2", id: "lead-quality", text: "How do Facebook and Google roofing leads differ?" },
    {
      type: "table",
      caption: "How the two lead types behave after the form is filled, and what each needs from your team.",
      head: ["", "Facebook and Instagram leads", "Google Ads leads"],
      rows: [
        ["Where the homeowner is", "Planning or thinking about a roof, not yet searching", "Searching for a roofer now"],
        ["How they reach you", "Instant forms and landing pages", "Calls and landing page forms"],
        ["Main risk", "Fake or mistyped details on instant forms", "High click cost before any lead arrives"],
        ["What fixes it", "Phone (OTP) verification and a call within minutes", "Tight keywords, negative keywords and a service area limit"],
        ["Published result", "Verified campaigns from $4.95 to $24 per lead: [verified roofing leads](/verified-roofing-leads)", "Clicks about $18 to $42 each (Semrush, November 2026)"],
      ],
    },
    {
      type: "p",
      text: "Facebook leads close when the follow-up is fast. A Dallas roofer [closed $127,500 across 34 installs](/case-studies/dallas-roofer-127500-closed-34-installs) in about 60 days from Facebook and Instagram campaigns. Google leads arrive with more urgency, so the cost sits in the click, not in the follow-up. Whichever you run, judge it on cost per signed job, not cost per lead.",
    },

    { type: "h2", id: "first", text: "Which should a roofing company run first?" },
    {
      type: "ol",
      items: [
        "**Want steady replacement leads?** Start with Facebook and Instagram, with a financing or replacement offer.",
        "**A storm just hit your area?** Facebook and Instagram, with an inspection offer launched the same day. See [storm damage leads](/storm-damage-leads).",
        "**Mostly emergency repairs?** Start with Google Ads on repair searches in your service area.",
        "**Already running one and it works?** Add the other, and use the same landing page style and follow-up for both.",
        "**Either way:** set up instant follow-up first. See [roofing CRM automation](/roofing-crm-automation).",
      ],
    },

    { type: "h2", id: "both", text: "Can roofers run Facebook ads and Google Ads together?" },
    {
      type: "p",
      text: "Yes, and they support each other. Homeowners who see your Facebook ad may search your company name later, and a Google ad or your Google Business Profile catches that search. Track both in one CRM so you can compare cost per booked inspection and per signed job, not just cost per lead. To estimate the return from either channel, use the [roofing lead cost calculator](/roofing-lead-cost-calculator).",
    },
  ],
  faqs: [
    {
      q: "Are Facebook ads or Google Ads better for roofing companies?",
      a: "For steady replacement and storm leads, Facebook and Instagram ads are usually the better first choice, because they reach most homeowners in an area and cost less per lead. Google Ads is better for urgent repair searches. Many roofing companies end up running both and comparing cost per signed job.",
    },
    {
      q: "How much do Facebook ads cost for roofers compared with Google Ads?",
      a: "In our 18 published roofing campaigns on Facebook and Instagram, cost per lead ranged from $3.75 to $24, with a median of $13.40. On Google, Semrush data from November 2026 puts roofing clicks at roughly $18 to $42 each, before any of those clicks becomes a lead.",
    },
    {
      q: "Do Facebook leads close as well as Google leads?",
      a: "Google searchers are often closer to a decision, while Facebook leads need faster and more persistent follow-up. With phone verification and a call within minutes, Facebook leads do close: a Dallas roofer closed $127,500 and 34 installs in about 60 days from Facebook and Instagram campaigns.",
    },
    {
      q: "Is Instagram a separate choice from Facebook ads?",
      a: "No. Instagram placements are bought inside the same Meta Ads account as Facebook, so one campaign covers both. Reels and Stories on Instagram suit short videos of real jobs, and the same ads can run in the Facebook feed. The platform moves budget between placements based on results.",
    },
    {
      q: "What about Google Local Services Ads for roofers?",
      a: "Local Services Ads are a separate Google product that shows a verified badge and charges per lead rather than per click. They can work alongside search ads. We do not publish results for them, so this comparison covers standard Google search ads and Facebook and Instagram ads only.",
    },
  ],
  related: [
    { href: "/facebook-ads-for-roofers", label: "Facebook ads for roofers" },
    { href: "/google-ads-for-roofers", label: "Google Ads for roofers" },
    { href: "/instagram-ads-for-roofers", label: "Instagram ads for roofers" },
    { href: "/roofing-lead-cost-report-2026", label: "Roofing lead cost report" },
  ],
};

export const leadCostCalculator: ContentDoc = {
  slug: "roofing-lead-cost-calculator",
  path: "/roofing-lead-cost-calculator",
  kind: "article",
  schema: "WebPage",
  title: "Roofing Lead Cost Calculator: Leads, Jobs and Return",
  description:
    "Free roofing lead cost calculator: enter your ad budget, cost per lead and close rates to see leads, inspections, jobs and cost per signed job.",
  eyebrow: "Free calculator",
  h1: "Roofing Lead Cost Calculator: From Ad Budget to Signed Jobs",
  intro:
    "Cost per lead is only the first number. What matters is what each signed roof costs you. Enter your own figures below to see how many leads, inspections and jobs a budget should produce, and what you pay for each job.",
  published: UPDATED,
  updated: UPDATED,
  breadcrumbs: [{ name: "Roofing Lead Cost Calculator", path: "/roofing-lead-cost-calculator" }],
  ctaTitle: "Want these numbers worked out for your market?",
  shortAnswer:
    "A roofing lead cost calculator turns an ad budget into expected results. Divide the budget by your cost per lead to get leads, multiply by your booking rate to get inspections, then by your close rate to get jobs. Ad spend divided by jobs is your cost per signed job.",
  blocks: [
    { type: "h2", id: "formula", text: "The formula behind the roofing lead cost calculator" },
    {
      type: "ol",
      items: [
        "**Leads** = monthly ad budget divided by cost per lead.",
        "**Inspections** = leads multiplied by the share of leads that book an inspection.",
        "**Jobs** = inspections multiplied by the share of inspections that sign.",
        "**Revenue** = jobs multiplied by your average job value.",
        "**Cost per signed job** = ad budget divided by jobs.",
        "**Return on ad spend** = revenue divided by ad budget.",
      ],
    },

    { type: "h2", id: "inputs", text: "What numbers should you enter?" },
    {
      type: "table",
      caption: "Use your own figures where you have them. The starting values come from published campaigns, except the booking rate, which is only an example.",
      head: ["Input", "Starting value", "Where it comes from"],
      rows: [
        ["Cost per lead", "$13.40", "Median of our 18 published campaigns: [roofing lead cost report](/roofing-lead-cost-report-2026)"],
        ["Average job value", "$3,750", "$127,500 closed across 34 installs: [Dallas case study](/case-studies/dallas-roofer-127500-closed-34-installs)"],
        ["Inspection to job close rate", "18%", "26 of 142 CRM opportunities won: [Florida case study](/case-studies/florida-roofer-111k-31-days)"],
        ["Lead to inspection rate", "25%", "Example only. We do not publish this rate, so enter your own"],
      ],
    },

    { type: "h2", id: "example", text: "A worked example" },
    {
      type: "p",
      text: "Take a $3,000 monthly ad budget and the starting values above. $3,000 divided by $13.40 is about 224 leads. At a 25% booking rate, that is 56 inspections. At an 18% close rate, that is about 10 jobs. Ten jobs at $3,750 is about $37,800 in revenue, at a cost of about $298 in ad spend per signed job. This is arithmetic on example inputs, not a promised result. Your market, offer and follow-up will change every line.",
    },

    { type: "h2", id: "improve", text: "How to lower your cost per signed roofing job" },
    {
      type: "ol",
      items: [
        "**Lower the cost per lead.** A specific offer and real job creative. A $0-down offer produced [686 leads at $5.31](/case-studies/texas-roofer-686-leads-8-days-0-down-offer). See [roofing ad creatives](/roofing-ad-creatives).",
        "**Raise the booking rate.** Call and text within minutes, and remind homeowners before the visit. See [roofing CRM automation](/roofing-crm-automation).",
        "**Remove bad numbers.** Phone verification costs more per lead but your team stops chasing fake contacts. See [verified roofing leads](/verified-roofing-leads).",
        "**Raise the close rate.** A repeatable inspection and presentation process. See [roofing sales training](/blog/roofing-sales-training).",
        "**Raise the job value.** Financing and replacement offers bring larger jobs than repair ads. See [roof replacement leads](/roof-replacement-leads).",
      ],
    },

    { type: "h2", id: "good", text: "What is a good cost per roofing lead?" },
    {
      type: "p",
      text: "One that leaves a healthy margin after you divide it by your booking and close rates. In our 18 published campaigns, cost per lead ranged from $3.75 to $24, with a median of $13.40; phone-verified campaigns had a median of $14.80. Use those as benchmarks, then judge your own campaigns on cost per signed job. More detail is in [how much roofing leads cost](/blog/how-much-do-roofing-leads-cost) and the [roofing marketing plan](/blog/roofing-marketing-plan) template.",
    },
  ],
  faqs: [
    {
      q: "How do you calculate roofing cost per lead?",
      a: "Divide the ad spend by the number of leads it produced. If you spent $3,000 and received 200 leads, your cost per lead is $15. Count only real inquiries, such as form fills, calls and messages from homeowners in your service area, and track the figure separately for each channel.",
    },
    {
      q: "How do you calculate cost per signed roofing job?",
      a: "Divide the ad spend by the number of jobs signed from those leads. You can also estimate it ahead of time: take your cost per lead, divide by the share of leads that book an inspection, then divide again by the share of inspections that sign a contract.",
    },
    {
      q: "What close rate should a roofer use in the calculator?",
      a: "Use your own rate from the last few months if you track it. As a published reference, a Florida roofing company in our case studies won 26 of 142 opportunities in 31 days, which is about 18%. Your rate depends on your sales process, pricing and how fast leads are called.",
    },
    {
      q: "How many roofing leads do I need for one job?",
      a: "It depends on two rates: how many leads book an inspection, and how many inspections sign. Multiply them together to get jobs per lead. With the calculator's starting values of 25% and 18%, about 22 leads produce one job. Enter your own rates for a figure that fits your company.",
    },
    {
      q: "Is the roofing lead cost calculator free?",
      a: "Yes. It runs in your browser, needs no sign-up and does not store what you type. The starting values come from published campaigns on this site, and you can replace every one of them with your own numbers to model your market.",
    },
  ],
  related: [
    { href: "/roofing-lead-cost-report-2026", label: "Roofing lead cost report" },
    { href: "/blog/how-much-do-roofing-leads-cost", label: "How much do roofing leads cost?" },
    { href: "/exclusive-roofing-leads", label: "Exclusive roofing leads" },
    { href: "/roofing-lead-generation", label: "Roofing lead generation" },
  ],
};

export const marketingStatistics: ContentDoc = {
  slug: "roofing-marketing-statistics",
  path: "/roofing-marketing-statistics",
  kind: "article",
  title: "Roofing Marketing Statistics 2026: Data From Real Campaigns",
  description:
    "Roofing marketing statistics from published campaigns: cost per lead, click-through rates, lead volume and closed revenue, each with date and source.",
  eyebrow: "Statistics",
  h1: "Roofing Marketing Statistics 2026: Numbers From Published Roofing Campaigns",
  intro:
    "Most roofing marketing statistics online are broad industry estimates. Every figure on this page comes from a roofing campaign run by Roofing Systems Co. and published as a case study, with the date and a link, so you can check it and cite it.",
  published: UPDATED,
  updated: "2026-12-23",
  breadcrumbs: [{ name: "Roofing Marketing Statistics", path: "/roofing-marketing-statistics" }],
  ctaTitle: "Want to know what these numbers would look like in your market?",
  shortAnswer:
    "Across 18 published roofing campaigns and 11,190 leads on Facebook and Instagram, run between August 2025 and October 2026, cost per lead ranged from $3.75 to $24, with a median of $13.40. Phone-verified campaigns had a median of $14.80 per lead and standard campaigns $5.31.",
  blocks: [
    { type: "h2", id: "key", text: "Key roofing marketing statistics" },
    {
      type: "ul",
      items: [
        "The median cost per roofing lead was $13.40 across 18 published Facebook and Instagram campaigns (Roofing Systems Co., [cost report](/roofing-lead-cost-report-2026), November 2026).",
        "Cost per roofing lead ranged from $3.75 to $24 across those 18 campaigns and 11,190 leads (cost report, November 2026).",
        "Phone-verified roofing campaigns had a median cost per lead of $14.80, compared with $5.31 for standard campaigns (cost report, November 2026).",
        "A Dallas roofing company closed $127,500 and 34 installs in about 60 days ([case study](/case-studies/dallas-roofer-127500-closed-34-installs), February 2026).",
        "A Florida roofing company recorded $111,200 in won revenue in 31 days, with 26 of 142 opportunities won ([case study](/case-studies/florida-roofer-111k-31-days), February 2026).",
      ],
    },

    { type: "h2", id: "cpl", text: "Roofing cost per lead statistics" },
    {
      type: "table",
      caption: "Published campaigns on Facebook and Instagram. The date is the date the case study was published.",
      head: ["Statistic", "Value", "Published", "Source"],
      rows: [
        ["Lowest cost per lead (first day of a campaign)", "$3.75", "June 2026", "[Case study](/case-studies/roofing-25-leads-one-day-3-75)"],
        ["Texas, $0-down financing offer", "$5.31", "November 2025", "[Case study](/case-studies/texas-roofer-686-leads-8-days-0-down-offer)"],
        ["Texas, 850 website leads", "$7.60", "September 2025", "[Case study](/case-studies/texas-850-roofing-leads-8-days-7-60)"],
        ["Florida, 4 locations, OTP-verified", "$19.50", "February 2026", "[Case study](/case-studies/florida-365-otp-verified-leads-4-locations)"],
        ["Miami, Tampa and Orlando, verified", "$22.58", "February 2026", "[Case study](/case-studies/florida-295-verified-roofing-leads-miami-tampa-orlando)"],
        ["Highest (pay-per-lead agency, OTP-verified)", "$24.00", "October 2025", "[Case study](/case-studies/ppl-agency-1024-otp-verified-roofing-leads)"],
      ],
    },

    { type: "h2", id: "volume", text: "Roofing lead volume and speed statistics" },
    {
      type: "table",
      caption: "How many leads published campaigns produced, and how quickly.",
      head: ["Statistic", "Value", "Published", "Source"],
      rows: [
        ["Leads on a campaign's first day", "25 for $93 in ad spend", "June 2026", "[Case study](/case-studies/roofing-25-leads-one-day-3-75)"],
        ["Homeowner leads in 8 days, Texas", "686", "November 2025", "[Case study](/case-studies/texas-roofer-686-leads-8-days-0-down-offer)"],
        ["Website leads in 8 days, Texas", "850", "September 2025", "[Case study](/case-studies/texas-850-roofing-leads-8-days-7-60)"],
        ["Qualified leads in 13 days", "537", "October 2025", "[Case study](/case-studies/537-qualified-leads-13-days-andromeda-update)"],
        ["OTP-verified leads in 7 days, new ad account", "261", "February 2026", "[Case study](/case-studies/261-otp-verified-leads-7-days-new-account)"],
        ["Leads from October to January", "1,865 for $9,770 in ad spend", "January 2026", "[Case study](/case-studies/1865-roofing-leads-5-24-cpl-oct-jan)"],
        ["Leads over five months", "1,480 at $4.77 each", "February 2026", "[Case study](/case-studies/1480-roofing-leads-4-77-cpl)"],
      ],
    },

    { type: "h2", id: "ctr", text: "Roofing ad click-through rate statistics" },
    {
      type: "table",
      caption: "Click-through rates reported in published case studies.",
      head: ["Campaign", "Click-through rate", "Cost per lead", "Source"],
      rows: [
        ["Texas, 850 website leads", "3.79%", "$7.60", "[Case study](/case-studies/texas-850-roofing-leads-8-days-7-60)"],
        ["28 days, 215 validated leads", "2.33%", "$12.79", "[Case study](/case-studies/215-validated-roofing-leads-12-79-cpl)"],
        ["Texas, $0-down offer", "2.17%", "$5.31", "[Case study](/case-studies/texas-roofer-686-leads-8-days-0-down-offer)"],
        ["Roofing agency, 664 verified leads", "2.13%", "$4.51", "[Case study](/case-studies/roofing-agency-664-leads-4-51)"],
        ["Pay-per-lead agency, OTP-verified", "1.63%", "$24.00", "[Case study](/case-studies/ppl-agency-1024-otp-verified-roofing-leads)"],
      ],
    },
    {
      type: "p",
      text: "The pattern in these five campaigns: the ads with a click-through rate above 2% had the lower costs per lead, and the campaign with full OTP verification had the lowest click-through rate and the highest cost per lead. See [roofing ad creatives](/roofing-ad-creatives).",
    },

    { type: "h2", id: "revenue", text: "Roofing marketing revenue statistics" },
    {
      type: "table",
      caption: "Closed or won revenue reported in published case studies.",
      head: ["Company", "Result", "Period", "Source"],
      rows: [
        ["Dallas roofer", "$127,500 closed, 34 installs", "About 60 days", "[Case study](/case-studies/dallas-roofer-127500-closed-34-installs)"],
        ["Florida roofing company", "$111,200 won, 26 of 142 opportunities", "31 days", "[Case study](/case-studies/florida-roofer-111k-31-days)"],
        ["Texas roofing company", "$77,100 won, 164 opportunities, $582,600 pipeline", "30 days", "[Case study](/case-studies/texas-roofer-77k-closed-30-days)"],
        ["Roofing agency", "$546,000 and 152 deals", "67 days", "[Case study](/case-studies/roofing-agency-546k-67-days)"],
      ],
    },

    { type: "h2", id: "google", text: "Roofing Google Ads click price statistics" },
    {
      type: "p",
      text: "Semrush data from November 2026 shows an average cost per click of $22.36 for \"roofing leads\", $42.46 for \"roofing leads texas\" and $18.77 for \"google ads for roofers\". These are click prices, not lead prices. See [Facebook ads vs Google Ads for roofers](/facebook-ads-vs-google-ads-for-roofers).",
    },

    { type: "h2", id: "storm", text: "Roofing demand statistics: hail and storm data" },
    {
      type: "p",
      text: "Roofing demand follows the weather. NOAA Storm Events records for 2021 to 2025 show the most hail reports in Tarrant County, Texas (Fort Worth, 304 reports) and Oklahoma County, Oklahoma (270), with 15 tornadoes in the Oklahoma City county and 416 wind reports in the Phoenix county. May is the peak hail month in most Texas and Oklahoma markets. The full table for 16 US markets is in [hail and storm season by city](/blog/roofing-storm-season-by-city), and what it means for lead buying is in [storm damage leads](/storm-damage-leads).",
    },

    { type: "h2", id: "sources", text: "Sources for these roofing marketing statistics" },
    {
      type: "table",
      caption: "Where each group of figures on this page comes from.",
      head: ["Source", "What it covers", "Period", "Link"],
      rows: [
        ["Roofing Systems Co. case studies", "Cost per lead, lead volume, click-through rate and revenue for each campaign", "August 2025 to October 2026", "[All case studies](/case-studies)"],
        ["Roofing Lead Cost Report 2026", "Median and range of cost per lead across 18 campaigns and 11,190 leads", "Published November 2026", "[Cost report](/roofing-lead-cost-report-2026)"],
        ["Roofing Facebook ads cost per lead study", "15 Meta campaigns, 7,765 leads, cost per lead by region", "September 2025 to October 2026", "[Study](/blog/roofing-facebook-ads-cost-per-lead)"],
        ["NOAA Storm Events Database", "Hail, wind and tornado reports by county", "2021 to 2025", "[NOAA](https://www.ncei.noaa.gov/stormevents/)"],
        ["Semrush", "Average Google Ads cost per click for roofing keywords", "November 2026", "[Google Ads click prices](#google)"],
      ],
    },

    { type: "h2", id: "method", text: "Method, limits and how to cite" },
    {
      type: "p",
      text: "Every statistic is taken from a case study published on roofingsystems.co between August 2025 and October 2026. Client names are left out. Campaigns differ in market, offer, budget and length, and the sample is small, so treat these as real examples, not industry averages. Results vary: see the [income disclosure](/income-disclosure). You may quote any figure with a link to this page or to the case study. To apply the numbers to your own budget, use the [roofing lead cost calculator](/roofing-lead-cost-calculator).",
    },
  ],
  faqs: [
    {
      q: "What is the average cost per lead for roofing companies?",
      a: "In the 18 roofing campaigns published by Roofing Systems Co., run on Facebook and Instagram between August 2025 and October 2026, the median cost per lead was $13.40, with a range of $3.75 to $24. This is a median of real campaigns, not an industry-wide average.",
    },
    {
      q: "What is a good click-through rate for roofing ads?",
      a: "In our published case studies, the roofing campaigns with the lowest costs per lead held a click-through rate above 2% on Facebook and Instagram, and one Texas campaign reached 3.79%. Campaigns with phone verification often show a lower rate, because the extra step filters out casual clicks.",
    },
    {
      q: "How many leads can a roofing ad campaign generate?",
      a: "It depends on budget, market and offer. Published examples include 686 homeowner leads in 8 days for a Texas roofer, 850 website leads in 8 days for another Texas campaign, and 1,865 leads between October and January on $9,770 of ad spend.",
    },
    {
      q: "Do roofing leads from Facebook ads turn into revenue?",
      a: "In published case studies, yes. A Dallas roofer closed $127,500 and 34 installs in about 60 days, a Florida roofing company won $111,200 in 31 days, and a Texas roofing company won $77,100 in 30 days. Results depend on follow-up speed and the sales process.",
    },
    {
      q: "When is the busiest season for roofing marketing?",
      a: "Demand follows storms. NOAA records for 2021 to 2025 show May as the peak hail month in most Texas and Oklahoma markets, with Fort Worth's county logging 304 hail reports. Florida, Georgia, North Carolina and Arizona see less hail but more wind, tropical storm and monsoon damage.",
    },
    {
      q: "Can I cite these roofing marketing statistics?",
      a: "Yes. Each figure is a published result from a Roofing Systems Co. case study, with its date. Please link to this page or to the case study you quote. The sample is small and campaigns differ, so describe the numbers as examples from real campaigns, not as industry averages.",
    },
  ],
  related: [
    { href: "/roofing-lead-cost-report-2026", label: "Roofing lead cost report" },
    { href: "/case-studies", label: "All case studies" },
    { href: "/roofing-lead-cost-calculator", label: "Roofing lead cost calculator" },
    { href: "/about", label: "About Roofing Systems Co." },
  ],
};

export const marketingTimeline: ContentDoc = {
  slug: "how-long-does-roofing-marketing-take",
  path: "/how-long-does-roofing-marketing-take",
  kind: "article",
  title: "How Long Does Roofing Marketing Take to Work?",
  description:
    "How long roofing marketing takes to work: paid ads bring leads in days, signed jobs follow in weeks, SEO takes months. With real campaign timelines.",
  eyebrow: "Timeline",
  h1: "How Long Does Roofing Marketing Take to Work? Timelines by Channel",
  intro:
    "Roofers often stop a campaign too early or wait too long on one that is not working. This page shows how long each channel normally takes, using the dates and day counts from published roofing campaigns.",
  published: UPDATED,
  updated: UPDATED,
  breadcrumbs: [{ name: "How Long Does Roofing Marketing Take?", path: "/how-long-does-roofing-marketing-take" }],
  ctaTitle: "Want leads this month while the long-term work builds?",
  shortAnswer:
    "Paid roofing ads on Facebook, Instagram and Google usually bring the first leads within days of launch. Signed jobs follow over the next 30 to 60 days as inspections are booked and quoted. Roofing SEO takes several months to move rankings. Our published campaigns show leads from day one and closed revenue within 30 to 60 days.",
  blocks: [
    { type: "h2", id: "by-channel", text: "How long does each roofing marketing channel take?" },
    {
      type: "table",
      caption: "Typical timing by channel. Paid social examples are from published campaigns.",
      head: ["Channel", "First leads", "Signed jobs", "More detail"],
      rows: [
        ["Facebook and Instagram ads", "Days", "30 to 60 days", "[Facebook ads for roofers](/facebook-ads-for-roofers)"],
        ["Google Ads", "Days", "Weeks", "[Google Ads for roofers](/google-ads-for-roofers)"],
        ["Roofing SEO", "Several months", "Several months", "[Roofing SEO](/roofing-seo)"],
        ["Reviews and referrals", "Ongoing", "Ongoing", "[Roofing marketing ideas](/blog/roofing-marketing-ideas)"],
        ["Follow-up automation", "Immediate, on leads you already have", "Weeks", "[Roofing CRM automation](/roofing-crm-automation)"],
      ],
    },

    { type: "h2", id: "ads", text: "How long do Facebook ads take to work for roofers?" },
    {
      type: "p",
      text: "Leads usually start within days. The timelines below are from published campaigns, counted from launch.",
    },
    {
      type: "table",
      caption: "Published campaign timelines. Results vary by market, offer and follow-up.",
      head: ["Time from launch", "Result", "Source"],
      rows: [
        ["Day 1", "25 qualified leads at $3.75 each", "[Case study](/case-studies/roofing-25-leads-one-day-3-75)"],
        ["Day 5", "A new ad account with no data was already scaling", "[Case study](/case-studies/roofing-ad-account-from-zero-five-days)"],
        ["7 days", "261 OTP-verified leads on a new ad account", "[Case study](/case-studies/261-otp-verified-leads-7-days-new-account)"],
        ["8 days", "686 homeowner leads, Texas", "[Case study](/case-studies/texas-roofer-686-leads-8-days-0-down-offer)"],
        ["13 days", "537 qualified leads", "[Case study](/case-studies/537-qualified-leads-13-days-andromeda-update)"],
        ["30 days", "$77,100 won revenue, Texas", "[Case study](/case-studies/texas-roofer-77k-closed-30-days)"],
        ["31 days", "$111,200 won revenue, Florida", "[Case study](/case-studies/florida-roofer-111k-31-days)"],
        ["About 60 days", "$127,500 closed and 34 installs, Dallas", "[Case study](/case-studies/dallas-roofer-127500-closed-34-installs)"],
      ],
    },

    { type: "h2", id: "jobs", text: "How long from a roofing lead to a signed job?" },
    {
      type: "p",
      text: "A lead has to become an inspection, then a quote, then a signature, so revenue trails leads by weeks. The Dallas campaign shows the shape: it started on December 18, and by December 31 the roofer had closed $18,000 and 5 installs. January added $75,600 and 21 installs, and the total reached [$127,500 and 34 installs in just over 60 days](/case-studies/dallas-roofer-127500-closed-34-installs). Replacement buyers take longer than repair customers: see [roof replacement leads](/roof-replacement-leads).",
    },

    { type: "h2", id: "seo", text: "How long does roofing SEO take?" },
    {
      type: "p",
      text: "Roofing SEO usually takes several months to move rankings, because Google needs time to crawl new pages, trust the site and see reviews build up. That is why we pair it with paid ads: the ads bring booked inspections now, and SEO lowers the cost per lead over time. See [roofing SEO](/roofing-seo).",
    },

    { type: "h2", id: "faster", text: "What makes roofing marketing work faster?" },
    {
      type: "ol",
      items: [
        "**A specific offer.** A $0-down financing offer took one Texas roofer from zero leads to 686 in 8 days.",
        "**Creative from real jobs.** Ads that show your crews and roofs earn more clicks. See [roofing ad creatives](/roofing-ad-creatives).",
        "**A matching landing page.** One page for one offer. See [roofing landing pages](/roofing-landing-pages).",
        "**Calling within minutes.** The first roofer to respond usually books the inspection.",
        "**Tracking from day one.** Leads, booked inspections and signed jobs in one CRM, so weak ads are stopped early.",
      ],
    },

    { type: "h2", id: "judge", text: "When should you judge a roofing marketing campaign?" },
    {
      type: "p",
      text: "Judge cost per lead and lead quality in the first two weeks, booked inspections in the first month, and signed jobs and revenue at 60 to 90 days. Our own agreement runs on the same clock (see [about Roofing Systems Co.](/about)): a 90-day written agreement, with no management fee if the agreed milestones are not hit in that time. To plan a full year, see the [roofing marketing plan](/blog/roofing-marketing-plan), and to estimate the return, use the [roofing lead cost calculator](/roofing-lead-cost-calculator).",
    },
  ],
  faqs: [
    {
      q: "How long does it take for roofing ads to generate leads?",
      a: "Usually days. In published campaigns, one roofing campaign produced 25 qualified leads on its first day, a new ad account produced 261 phone-verified leads in 7 days, and a Texas roofer received 686 homeowner leads in 8 days. The offer and the creative decide how fast leads arrive.",
    },
    {
      q: "How long before roofing marketing produces revenue?",
      a: "Expect signed jobs to trail leads by a few weeks, because each lead needs an inspection and a quote first. In published case studies, a Texas roofing company won $77,100 in 30 days, a Florida company won $111,200 in 31 days, and a Dallas roofer closed $127,500 in about 60 days.",
    },
    {
      q: "How long does roofing SEO take to show results?",
      a: "Several months. Google needs time to crawl new pages, trust the site and see reviews build up, and local competition affects the pace. Because of that wait, most roofing companies run paid ads alongside SEO, so leads come in during the months before rankings improve.",
    },
    {
      q: "How long should I run a roofing campaign before changing it?",
      a: "Look at cost per lead and lead quality after one to two weeks, and change the creative or offer if they are clearly off. Give booked inspections a month, and judge signed jobs and revenue at 60 to 90 days, since replacement buyers take time to decide.",
    },
    {
      q: "Is 90 days enough to see results from roofing marketing?",
      a: "For paid campaigns with fast follow-up, yes. Our published campaigns show leads within days and closed revenue within 30 to 60 days. Our own agreement is built around 90 days, with no management fee if the agreed milestones are not hit. SEO needs longer than 90 days.",
    },
  ],
  related: [
    { href: "/roofing-marketing", label: "Roofing marketing" },
    { href: "/blog/roofing-marketing-plan", label: "Roofing marketing plan" },
    { href: "/roofing-marketing-statistics", label: "Roofing marketing statistics" },
    { href: "/facebook-ads-vs-google-ads-for-roofers", label: "Facebook ads vs Google Ads for roofers" },
  ],
};

export const contactPage: ContentDoc = {
  slug: "contact",
  path: "/contact",
  kind: "article",
  schema: "ContactPage",
  title: "Contact Roofing Systems Co.: Email, Phone and Booking",
  description:
    "Contact Roofing Systems Co.: email hello@roofingsystems.co, call or book a free strategy call. For US roofing companies doing $1M+ a year.",
  eyebrow: "Contact",
  h1: "Contact Roofing Systems Co.",
  intro:
    "The fastest way to talk to us is to book a strategy call. You can also send a message with the form below, email or call. Every message goes to the same team that runs the campaigns.",
  published: "2026-12-04",
  updated: "2026-12-10",
  breadcrumbs: [{ name: "Contact", path: "/contact" }],
  ctaTitle: "Ready to talk about your roofing company's growth?",
  shortAnswer:
    "To contact Roofing Systems Co., book a free strategy call at roofingsystems.co/book, send a message with the form on this page, email hello@roofingsystems.co or call +1 331-284-3670 (US) or +91 82877 82334 (international). The company is based in Phoenix, Arizona, and works with US roofing companies doing $1M or more a year.",
  blocks: [
    { type: "h2", id: "ways", text: "How to contact Roofing Systems Co." },
    {
      type: "table",
      caption: "Every way to reach the team.",
      head: ["Method", "Details", "Best for"],
      rows: [
        ["Strategy call", "[Book a free strategy call](/book)", "Roofing companies ready to discuss a campaign"],
        ["Contact form", "[Send a message](#contact-form) (goes to hello@roofingsystems.co)", "Questions of any kind"],
        ["Email", "[hello@roofingsystems.co](mailto:hello@roofingsystems.co)", "Questions, documents and follow-up"],
        ["Phone (US)", "[+1 331-284-3670](tel:+13312843670)", "Quick questions"],
        ["Phone (international)", "[+91 82877 82334](tel:+918287782334)", "Quick questions"],
        ["WhatsApp", "[+1 (331) 284-3670](https://wa.me/13312843670)", "Chat any time"],
        ["Location", "Phoenix, Arizona, United States", "Campaigns run across the US"],
        ["Facebook", "[Roofing Systems Co. on Facebook](https://www.facebook.com/profile.php?id=61587947944980)", "Updates and results"],
        ["Facebook Community", "[Roofing Systems Co. community group](https://www.facebook.com/groups/roofingsystemsco)", "Roofing business owners talking growth"],
        ["Instagram", "[@roofingsystemsco](https://www.instagram.com/roofingsystemsco/)", "Campaign results and short videos"],
        ["LinkedIn", "[Roofing Systems Co. on LinkedIn](https://www.linkedin.com/company/roofing-systems-co/)", "Company news"],
        ["YouTube", "[@RoofingSystemsCo](https://www.youtube.com/@RoofingSystemsCo)", "Videos and trainings"],
      ],
    },

    { type: "h2", id: "before", text: "What to have ready before a strategy call" },
    {
      type: "ol",
      items: [
        "**Your yearly revenue.** The system is built for roofing companies doing $1M or more a year.",
        "**Your service area.** The cities, counties or ZIP codes your crews cover.",
        "**Your current lead sources.** Referrals, ads, lead vendors, and what each costs.",
        "**The jobs you want more of.** Replacements, repairs, storm work or commercial.",
      ],
    },
    {
      type: "p",
      text: "If you want to see results first, start with the [case studies](/case-studies) or the [roofing lead cost report](/roofing-lead-cost-report-2026). Company facts are on the [about page](/about), and every service is on the [services page](/services).",
    },
  ],
  faqs: [
    {
      q: "How do I contact Roofing Systems Co.?",
      a: "Book a free strategy call on the booking page, email hello@roofingsystems.co or call +1 331-284-3670 (US) or +91 82877 82334 (international). Strategy calls are the fastest route, because they go straight to the team that plans and runs roofing campaigns and they cover your market, lead sources and goals.",
    },
    {
      q: "Who should book a strategy call?",
      a: "Roofing companies in the United States that already do $1M or more a year and want a steady flow of booked inspections. Agencies that serve roofers can also book a call. Newer roofing companies can start with the free guides on the blog instead.",
    },
    {
      q: "Where is Roofing Systems Co. based?",
      a: "Roofing Systems Co. is based in Phoenix, Arizona, and is operated by Vaishali Media Productions LLC. It runs campaigns for roofing companies across the United States, with published results from markets including Texas and Florida.",
    },
    {
      q: "Is the strategy call free?",
      a: "Yes. The strategy call is free. It is used to check that the system fits your company, look at your market and lead sources, and explain how the 90-day written agreement works. There is no obligation to sign up after the call.",
    },
    {
      q: "Can AI assistants and tools read this website?",
      a: "Yes. The site publishes a summary for AI tools at roofingsystems.co/llms.txt, a Markdown copy of every page, and a read-only MCP server described at roofingsystems.co/.well-known/mcp/server-card.json, so assistants can look up services, results and contact details.",
    },
  ],
  related: [
    { href: "/book", label: "Book a strategy call" },
    { href: "/about", label: "About Roofing Systems Co." },
    { href: "/services", label: "All services" },
    { href: "/case-studies", label: "Case studies" },
  ],
};

/** All root-level guide pages (not blog posts). */
export const mediaKitPage: ContentDoc = {
  slug: "media-kit",
  path: "/media-kit",
  kind: "article",
  schema: "WebPage",
  title: "Roofing Systems Co. Media Kit: Logos, Facts and Data",
  description:
    "Media kit for Roofing Systems Co.: company boilerplate, facts, logo downloads, roofing data you can cite with suggested citations, and press contact.",
  eyebrow: "Media kit",
  h1: "Roofing Systems Co. Media Kit",
  intro:
    "Everything a journalist, podcast host, directory or partner needs in one place: the company description in three lengths, plain facts, logo files, the roofing data we publish with a suggested citation for each, and who to contact.",
  published: "2026-12-15",
  updated: "2026-12-15",
  breadcrumbs: [{ name: "Media kit", path: "/media-kit" }],
  ctaTitle: "Writing about roofing marketing or roofing leads? Ask us for the numbers.",
  shortAnswer:
    "Roofing Systems Co. is a roofing marketing agency founded in 2015 and based in Phoenix, Arizona. This media kit has the company description, facts, logos and the original roofing data it publishes, such as NOAA storm records for 16 cities and cost per lead across 18 campaigns. Press contact: hello@roofingsystems.co.",
  blocks: [
    { type: "h2", id: "boilerplate", text: "Company description" },
    { type: "h3", text: "One sentence" },
    {
      type: "p",
      text: "Roofing Systems Co. is a roofing marketing agency that builds owned client acquisition systems for US roofing companies doing $1M+ a year: Meta ads, roofing SEO, landing pages, phone verification and CRM follow-up, with exclusive leads and published results.",
    },
    { type: "h3", text: "Short (about 50 words)" },
    {
      type: "p",
      text: "Roofing Systems Co. is a roofing marketing agency based in Phoenix, Arizona, founded in 2015. It runs Facebook and Instagram ads, roofing SEO, landing pages, phone verification and CRM follow-up for US roofing companies doing $1M+ a year. Campaigns run in accounts the roofer owns, and every result is published with its numbers.",
    },
    { type: "h3", text: "Long (about 100 words)" },
    {
      type: "p",
      text: "Roofing Systems Co. builds and runs client acquisition systems for established US roofing contractors. Campaigns run on Facebook and Instagram under the roofer's own brand, send homeowners to matching landing pages, verify phone numbers and follow up within minutes through the CRM. The roofer owns the ad account, pages and data. Across 18 published campaigns and 11,190 leads, cost per lead ranged from $3.75 to $24, with a median of $13.40. Published results include $127,500 closed for a Dallas roofer and $111,200 won in 31 days for a Florida roofing company. The company is based in Phoenix, Arizona, and was founded in 2015.",
    },

    { type: "h2", id: "facts", text: "Company facts" },
    {
      type: "table",
      caption: "Use these details exactly as written so every listing matches.",
      head: ["Fact", "Detail"],
      rows: [
        ["Name", "Roofing Systems Co."],
        ["Legal name", "Vaishali Media Productions LLC"],
        ["Website", "https://www.roofingsystems.co"],
        ["Founded", "2015"],
        ["Based in", "Phoenix, Arizona, United States"],
        ["Category", "Marketing agency (roofing and home services)"],
        ["Serves", "US roofing companies doing $1M+ a year, and agencies that serve roofers"],
        ["Services", "Facebook and Instagram ads, Google Ads, roofing SEO, landing pages, verified leads, CRM follow-up"],
        ["Email", "[hello@roofingsystems.co](mailto:hello@roofingsystems.co)"],
        ["Phone (US)", "[+1 331-284-3670](tel:+13312843670)"],
        ["Phone (international)", "[+91 82877 82334](tel:+918287782334)"],
        ["WhatsApp", "[+1 (331) 284-3670](https://wa.me/13312843670)"],
        ["Official profiles", "[Facebook](https://www.facebook.com/profile.php?id=61587947944980), [Instagram](https://www.instagram.com/roofingsystemsco/), [LinkedIn](https://www.linkedin.com/company/roofing-systems-co/), [YouTube](https://www.youtube.com/@RoofingSystemsCo)"],
      ],
    },

    { type: "h2", id: "logos", text: "Logo downloads" },
    {
      type: "table",
      caption: "PNG files. Please do not change the colours or stretch the logo.",
      head: ["File", "Size", "Use it for"],
      rows: [
        ["[Logo on dark background](/media-kit/roofing-systems-co-logo-dark-1200x630.png)", "1200 x 630", "Articles, social posts, link previews"],
        ["[Square logo, dark](/media-kit/roofing-systems-co-logo-square-dark-1000.png)", "1000 x 1000", "Directory and profile pictures"],
        ["[Square logo, dark, small](/media-kit/roofing-systems-co-logo-square-dark-400.png)", "400 x 400", "Small avatars and listings"],
        ["[Logo, white on transparent](/media-kit/roofing-systems-co-logo-white-transparent.png)", "640 x 283", "Dark backgrounds only"],
        ["[Roof icon on white](/media-kit/roofing-systems-co-icon-white-512.png)", "512 x 512", "Favicons and small icons"],
        ["[Banner](/media-kit/roofing-systems-co-banner-1584x396.png)", "1584 x 396", "Cover and header images"],
      ],
    },

    { type: "h2", id: "data", text: "Roofing data you can cite" },
    {
      type: "p",
      text: "We publish original roofing market data. You are welcome to quote any figure below. Please link to the page the figure comes from, so readers can check the source.",
    },
    {
      type: "table",
      caption: "Original data published by Roofing Systems Co., with a suggested citation for each.",
      head: ["Data", "Key figures", "Suggested citation"],
      rows: [
        ["[Hail and storm season by city](/blog/roofing-storm-season-by-city)", "NOAA records 2021 to 2025 for 16 US markets: Fort Worth 304 hail reports, Oklahoma City 15 tornadoes, Phoenix 416 wind reports", "Roofing Systems Co., Hail and Storm Season by City (NOAA Storm Events data, 2021 to 2025)"],
        ["[Roofing lead cost report](/roofing-lead-cost-report-2026)", "18 campaigns, 11,190 leads, cost per lead $3.75 to $24, median $13.40", "Roofing Systems Co., Roofing Lead Cost Report 2026"],
        ["[Roofing marketing statistics](/roofing-marketing-statistics)", "Figures from published roofing campaigns, each with date and source", "Roofing Systems Co., Roofing Marketing Statistics"],
        ["[Roofing lead cost calculator](/roofing-lead-cost-calculator)", "Free calculator: leads, cost per lead and cost per job from a budget", "Roofing Systems Co., Roofing Lead Cost Calculator"],
        ["[City market pages](/roofing-leads)", "16 US cities with NOAA storm records and Census housing data", "Roofing Systems Co., Roofing Leads in [City]"],
        ["[Case studies](/case-studies)", "Published campaign results with spend, leads and cost per lead", "Roofing Systems Co. case study: [title]"],
      ],
    },

    { type: "h2", id: "topics", text: "Topics we can talk about" },
    {
      type: "ul",
      items: [
        "What roofing leads really cost, and why cost per signed job matters more than cost per lead.",
        "Exclusive versus shared roofing leads, and what to ask a lead seller.",
        "Speed to lead: what happens when roofers call new leads within minutes.",
        "Timing roofing advertising to hail, hurricane and monsoon season, city by city.",
        "Facebook and Instagram ads versus Google Ads for roofing companies.",
      ],
    },

    { type: "h2", id: "contact", text: "Press and partnership contact" },
    {
      type: "p",
      text: "Email [hello@roofingsystems.co](mailto:hello@roofingsystems.co) with your deadline and what you need. For general questions, see the [contact page](/contact). Company background is on the [about page](/about).",
    },
  ],
  faqs: [
    {
      q: "Can I use Roofing Systems Co. data in my article?",
      a: "Yes. You can quote any figure we publish, including the NOAA storm data for 16 cities and the roofing lead cost report. Please credit Roofing Systems Co. and link to the page the figure comes from, so readers can check the source.",
    },
    {
      q: "Where can I download the Roofing Systems Co. logo?",
      a: "The logo files are in the logo downloads table on this page, as PNG files in six sizes: a dark background version, square versions for profiles, a white transparent version for dark backgrounds, a roof icon and a banner.",
    },
    {
      q: "How do I contact Roofing Systems Co. for an interview or quote?",
      a: "Email hello@roofingsystems.co with your topic and deadline. We can comment on roofing lead costs, lead generation, roofing advertising, storm season marketing and follow-up, using numbers from our published campaigns.",
    },
    {
      q: "What is the official name and website of Roofing Systems Co.?",
      a: "The business name is Roofing Systems Co., operated by Vaishali Media Productions LLC. The official website is https://www.roofingsystems.co. The company was founded in 2015 and is based in Phoenix, Arizona.",
    },
  ],
  related: [
    { href: "/about", label: "About Roofing Systems Co." },
    { href: "/blog/roofing-storm-season-by-city", label: "Hail and storm season by city" },
    { href: "/roofing-lead-cost-report-2026", label: "Roofing lead cost report 2026" },
    { href: "/contact", label: "Contact" },
  ],
};

export const guides: ContentDoc[] = [aboutPage, contactPage, mediaKitPage, exclusiveLeads, facebookVsGoogle, leadCostCalculator, marketingStatistics, marketingTimeline];
