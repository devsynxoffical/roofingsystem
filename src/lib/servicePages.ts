/*
  Service pages from the 9 Dec 2026 SEO fix plan: /digital-marketing-for-roofers and /roofing-ads.
  Figures come only from published case studies, the cost report or the Semrush click prices
  already cited on the site. SEO, website and management prices are not published, so the
  pages say they are quoted per company instead of showing invented ranges.
*/
import type { ContentDoc } from "./content";

const UPDATED = "2026-12-09";

export const digitalMarketingRoofers: ContentDoc = {
  slug: "digital-marketing-for-roofers",
  path: "/digital-marketing-for-roofers",
  kind: "service",
  serviceType: "Digital marketing for roofers",
  offerDescription: "Done-for-you digital marketing for roofing companies doing $1M+ a year: Facebook and Instagram ads, Google Ads, roofing SEO, website and landing pages, review growth and CRM follow-up, reported by booked inspections and signed jobs.",
  title: "Digital Marketing Agency for Roofers: Services and Results",
  description:
    "Digital marketing services for roofers, done for you: Facebook ads, Google Ads, roofing SEO, websites and reviews as one system, with real results.",
  eyebrow: "Digital marketing agency for roofers",
  h1: "Digital Marketing Services for Roofers, Done for You",
  intro:
    "Our digital marketing services for roofers cover every online channel that brings a roofing company new jobs. This page shows what each channel does, which one to start with, what our published roofing campaigns cost and produced, and the 90-day plan we use to launch it as one system.",
  published: UPDATED,
  updated: UPDATED,
  breadcrumbs: [{ name: "Digital Marketing Services", path: "/digital-marketing-for-roofers" }],
  ctaTitle: "Want a digital marketing plan for your roofing company?",
  shortAnswer:
    "Digital marketing for roofers combines paid ads on Facebook, Instagram and Google, roofing SEO and a Google Business Profile, a website that converts, reviews and fast CRM follow-up. Across our 18 published roofing campaigns, Facebook and Instagram leads cost $3.75 to $24 each, with a median of $13.40.",
  blocks: [
    { type: "h2", id: "includes", text: "What our digital marketing services for roofers include" },
    {
      type: "p",
      text: "A roofing company does not need every channel at once. It needs the channels that bring booked inspections in its market, connected so that no lead is lost. These are the five that matter for most roofing companies doing $1M+ a year.",
    },
    {
      type: "table",
      caption: "What each channel does for a roofing company.",
      head: ["Channel", "What it does", "How fast", "More detail"],
      rows: [
        ["Facebook and Instagram ads", "Reaches homeowners in your area before they search, with an offer", "Leads within days", "[Facebook ads for roofers](/facebook-ads-for-roofers)"],
        ["Google Ads", "Shows your company to people searching for a roofer now", "Leads within days", "[Google Ads for roofers](/google-ads-for-roofers)"],
        ["Roofing SEO and Google Business Profile", "Free visibility in search and the map pack", "Several months", "[Roofing SEO](/roofing-seo)"],
        ["Website and landing pages", "Turns visitors into calls and quote requests", "Weeks to build", "[Roofing website design](/roofing-website-design)"],
        ["Reviews and follow-up", "Builds trust and turns leads into inspections", "Immediate", "[Roofing CRM automation](/roofing-crm-automation)"],
      ],
    },
    {
      type: "p",
      text: "The channels work best as one system: every ad goes to a matching page, every lead lands in one CRM, and every homeowner hears back within minutes. That is the [roofing marketing agency](/) model we run, and it is why we report on signed jobs rather than clicks.",
    },

    { type: "h2", id: "where-to-start", text: "Which digital marketing channel should a roofer start with?" },
    {
      type: "p",
      text: "Start with what you can measure fastest and what your crews can handle. The table below is how we decide with a new roofing client.",
    },
    {
      type: "table",
      caption: "A starting point. Your market, offer and capacity change the order.",
      head: ["Your situation", "Start with", "Then add"],
      rows: [
        ["You need booked inspections this month", "Facebook and Instagram ads with one clear offer", "Google Ads on repair searches"],
        ["Most of your work is urgent repairs", "Google Ads in your service area", "Google Business Profile and reviews"],
        ["You want lower lead costs over time", "Ads now, roofing SEO alongside", "City and service pages"],
        ["Your website gets visits but few calls", "A landing page for one offer", "Instant follow-up in a CRM"],
        ["A storm just hit your area", "A storm inspection offer on Facebook and Instagram", "[Storm damage leads](/storm-damage-leads) campaign"],
      ],
    },
    {
      type: "p",
      text: "Whatever comes first, set up follow-up before the first ad runs. A lead that waits an hour for a call often books another roofer, so the same budget produces fewer jobs. For a side-by-side of the two ad platforms, see [Facebook ads vs Google Ads for roofers](/facebook-ads-vs-google-ads-for-roofers).",
    },

    { type: "h2", id: "cost", text: "How much does digital marketing for roofers cost?" },
    {
      type: "p",
      text: "There are two parts to the cost: the ad spend you pay the platforms, and the work to build and run the system. We publish real ad costs from our campaigns. Management, SEO and website work are quoted per company after a strategy call, because scope depends on your market and number of locations.",
    },
    {
      type: "table",
      caption: "Published figures only. Facebook and Instagram from our 18 roofing campaigns; Google click prices from Semrush, November 2026.",
      head: ["Channel", "Published cost", "Source"],
      rows: [
        ["Facebook and Instagram ads", "$3.75 to $24 per lead, median $13.40", "[Roofing lead cost report](/roofing-lead-cost-report-2026)"],
        ["Google Ads", "About $18 to $42 per click, before any lead", "[Google Ads for roofers](/google-ads-for-roofers)"],
        ["Phone-verified leads", "Median $14.80 per lead", "[Verified roofing leads](/verified-roofing-leads)"],
        ["Roofing SEO, website, management", "Quoted per company", "[Book a strategy call](/book)"],
      ],
    },
    {
      type: "p",
      text: "Real ad budgets from published campaigns: $2,292 produced [537 qualified leads in 13 days](/case-studies/537-qualified-leads-13-days-andromeda-update), $3,215 produced [227 verified leads in 28 days](/case-studies/roofing-227-leads-14-cpl-28-days), and $9,770 produced [1,865 leads from October to January](/case-studies/1865-roofing-leads-5-24-cpl-oct-jan). To turn a budget into expected jobs for your own numbers, use the [roofing lead cost calculator](/roofing-lead-cost-calculator).",
    },

    { type: "h2", id: "results", text: "Real roofing digital marketing results" },
    {
      type: "table",
      caption: "Published case studies. Results vary by market, offer and follow-up.",
      head: ["Roofing company", "Result", "Period", "Case study"],
      rows: [
        ["Dallas roofer", "$127,500 closed, 34 installs", "About 60 days", "[Read it](/case-studies/dallas-roofer-127500-closed-34-installs)"],
        ["Florida roofing company", "$111,200 won revenue, 26 jobs won", "31 days", "[Read it](/case-studies/florida-roofer-111k-31-days)"],
        ["Texas roofer, $0-down offer", "686 homeowner leads at $5.31 each", "8 days", "[Read it](/case-studies/texas-roofer-686-leads-8-days-0-down-offer)"],
      ],
    },
    {
      type: "p",
      text: "All three came from Facebook and Instagram campaigns connected to a landing page, phone verification and fast follow-up. Every other published result is on the [case studies](/case-studies) page.",
    },

    { type: "h2", id: "90-days", text: "A 90-day digital marketing launch plan for a roofing company" },
    {
      type: "ol",
      items: [
        "**Days 1 to 7: market and offer.** Map your service area, current lead sources and the jobs you want more of, then choose one offer homeowners act on.",
        "**Days 8 to 14: build.** Ad creative from your real jobs, a landing page for the offer, phone verification and CRM follow-up texts and emails.",
        "**Days 15 to 30: launch paid ads.** Facebook and Instagram first, Google Ads on urgent searches if they fit. Every lead gets a reply within minutes.",
        "**Days 31 to 60: fix the funnel.** Weekly reviews of cost per lead, booked inspections and close rate. Weak ads are cut and budget moves to what books.",
        "**Days 31 to 90: build the free channels.** Google Business Profile, review requests after every job, and roofing SEO pages for your main services and cities.",
        "**Day 90: review.** Revenue and signed jobs against the goal, then the plan for the next quarter. Our agreement runs on the same 90-day clock.",
      ],
    },
    {
      type: "p",
      text: "For a full year, use the [roofing marketing plan](/blog/roofing-marketing-plan) template. For how long each channel takes, see [how long roofing marketing takes](/how-long-does-roofing-marketing-take).",
    },

    { type: "h2", id: "reporting", text: "How we report leads and booked inspections" },
    {
      type: "p",
      text: "Clicks and likes do not pay crews. Every week you see four numbers by channel, taken from the CRM rather than the ad platform alone:",
    },
    {
      type: "ol",
      items: [
        "**Leads**, with source, area and job type.",
        "**Cost per lead**, ad spend divided by leads.",
        "**Booked inspections**, and the share of leads that booked.",
        "**Signed jobs and revenue**, matched back to the lead that produced them.",
      ],
    },
    {
      type: "p",
      text: "The ad account, landing pages, CRM and data stay in your own accounts. More on the guides behind this page: [digital marketing for roofing companies](/blog/digital-marketing-for-roofing-companies), [roofing marketing ideas](/blog/roofing-marketing-ideas) and [how to get roofing leads](/blog/how-to-get-roofing-leads). Market pages are on [roofing leads by state and city](/roofing-leads).",
    },
  ],
  faqs: [
    {
      q: "How much should a roofing company spend on marketing?",
      a: "Work it out from your goal. Divide the jobs you want by your close rates to get the leads you need, then multiply by cost per lead. In our 18 published roofing campaigns, Facebook and Instagram leads cost $3.75 to $24, with a median of $13.40, before management fees.",
    },
    {
      q: "What is the best marketing for roofers?",
      a: "The best marketing for roofers is the mix that produces signed jobs at a profit in their market. For most companies doing $1M+ a year, that means paid social for steady homeowner leads, Google for urgent searches, a strong Google Business Profile, and follow-up within minutes.",
    },
    {
      q: "Do Facebook ads work for roofing companies?",
      a: "Yes, when the ad makes a specific offer, shows real jobs, sends people to a matching page and the team calls back fast. In our published campaigns, a Dallas roofer closed $127,500 and 34 installs in about 60 days, and a Texas roofer got 686 leads in 8 days.",
    },
    {
      q: "How long does roofing SEO take?",
      a: "Roofing SEO usually takes several months to move rankings, because Google needs time to crawl new pages, trust the site and see reviews build. That is why we pair it with paid ads: the ads bring booked inspections now, while SEO lowers the cost per lead over time.",
    },
    {
      q: "How do I get roofing leads without HomeAdvisor?",
      a: "Build your own lead source. Run Facebook, Instagram or Google ads under your own company name to a landing page, verify phone numbers and follow up within minutes. Every lead is then yours alone, and the ad account and data stay with you instead of a lead seller.",
    },
  ],
  related: [
    { href: "/roofing-seo", label: "Roofing SEO" },
    { href: "/roofing-ads", label: "Roofing advertising" },
    { href: "/roofing-leads", label: "Roofing leads by state and city" },
    { href: "/roofing-website-design", label: "Roofing website design" },
  ],
};

export const roofingAds: ContentDoc = {
  slug: "roofing-ads",
  path: "/roofing-ads",
  kind: "service",
  serviceType: "Roofing advertising",
  offerDescription: "Roofing advertising for roofing companies doing $1M+ a year: Facebook, Instagram and Google ads under the roofer's own brand, landing pages, phone-verified leads and CRM follow-up.",
  title: "Roofing Advertising: Facebook, Instagram and Google Ads",
  description:
    "Roofing advertising that books inspections: Facebook, Instagram and Google ads under your own name, with real campaign costs and fast follow-up.",
  eyebrow: "Roofing advertising",
  h1: "Roofing Advertising That Books Inspections, Not Just Clicks",
  intro:
    "Roofing advertising is paid ads that put your company in front of homeowners who need a roof: on Facebook and Instagram before they search, and on Google when they do. We run both under your own brand, send every click to a page built for one offer, and call every lead back within minutes.",
  published: UPDATED,
  updated: UPDATED,
  breadcrumbs: [{ name: "Roofing Advertising", path: "/roofing-ads" }],
  ctaTitle: "Want to see what roofing advertising would look like in your market?",
  shortAnswer:
    "Roofing advertising works when one specific offer, real job creative, a matching landing page and fast follow-up run together. In our 18 published roofing campaigns on Facebook and Instagram, leads cost $3.75 to $24 each, with a median of $13.40. Google roofing clicks cost about $18 to $42 each.",
  blocks: [
    { type: "h2", id: "platforms", text: "Where roofing advertising works" },
    {
      type: "table",
      caption: "Facebook and Instagram figures from our 18 published campaigns; Google click prices from Semrush, November 2026.",
      head: ["Platform", "Best for", "Published cost", "More detail"],
      rows: [
        ["Facebook ads", "Replacement, financing and storm offers to homeowners in your area", "$3.75 to $24 per lead", "[Facebook ads for roofers](/facebook-ads-for-roofers)"],
        ["Instagram ads", "Reels and Stories from real jobs, in the same Meta account", "Same campaigns as Facebook", "[Instagram ads for roofers](/instagram-ads-for-roofers)"],
        ["Google Ads", "Homeowners searching for a roofer now, urgent repairs", "About $18 to $42 per click", "[Google Ads for roofers](/google-ads-for-roofers)"],
        ["Retargeting", "Reminding visitors who did not call", "Included in the campaigns above", "[Roofing advertising ideas](/blog/roofing-advertising-ideas)"],
      ],
    },

    { type: "h2", id: "offers", text: "Roofing ad offers that work" },
    {
      type: "p",
      text: "The offer decides more than the targeting. A generic \"free inspection\" competes with every other roofer. These offers come from published campaigns:",
    },
    {
      type: "ol",
      items: [
        "**Financing.** A $0-down, 0%-for-12-months offer took a Texas roofer from zero leads to [686 homeowner leads in 8 days](/case-studies/texas-roofer-686-leads-8-days-0-down-offer) at $5.31 each (lender terms apply).",
        "**Local authority.** Ads built around a Dallas company's reviews and reputation led to [$127,500 closed and 34 installs](/case-studies/dallas-roofer-127500-closed-34-installs).",
        "**Storm inspections.** Launched in the neighborhoods a storm hits, the same day. See [storm damage leads](/storm-damage-leads).",
        "**Replacement packages.** Clear replacement offers attract owners planning a new roof, not just small repairs. See [roof replacement leads](/roof-replacement-leads).",
      ],
    },

    { type: "h2", id: "creative", text: "What a roofing ad should show" },
    {
      type: "p",
      text: "Real crews, real roofs and real customers beat stock photos. The first seconds of a video, or the first glance at an image, decide whether a homeowner stops scrolling. In a published Texas campaign, creative built this way held a 3.79% click-through rate and produced [850 leads in 8 days](/case-studies/texas-850-roofing-leads-8-days-7-60). How we build the ads themselves is on [roofing ad creatives](/roofing-ad-creatives).",
    },

    { type: "h2", id: "setup", text: "How we set up roofing advertising" },
    {
      type: "ol",
      items: [
        "**Service area.** ZIP codes, counties or radius your crews cover.",
        "**One offer.** Financing, replacement, storm inspection or repair, chosen for your market.",
        "**Ads from your jobs.** Video and images of your crews and finished roofs.",
        "**A matching landing page.** One offer, one form, proof from your area. See [roofing landing pages](/roofing-landing-pages).",
        "**Verified leads.** Phone verification removes fake numbers. See [verified roofing leads](/verified-roofing-leads).",
        "**Instant follow-up.** Text and email within minutes, then a call. See [roofing CRM automation](/roofing-crm-automation).",
        "**Weekly optimization.** Cut weak ads, raise what books inspections.",
      ],
    },

    { type: "h2", id: "cost", text: "How much does roofing advertising cost?" },
    {
      type: "p",
      text: "You set the ad budget and pay the platforms directly. Real budgets from published campaigns: $93 brought [25 leads on a campaign's first day](/case-studies/roofing-25-leads-one-day-3-75), $2,292 brought [537 qualified leads in 13 days](/case-studies/537-qualified-leads-13-days-andromeda-update), and $18,583 brought [1,068 exclusive leads in 30 days](/case-studies/agency-client-1068-exclusive-roofing-leads-17-40) for an agency client. Management is quoted per company. The full data is in the [roofing lead cost report](/roofing-lead-cost-report-2026).",
    },
  ],
  faqs: [
    {
      q: "What is the best advertising for roofing companies?",
      a: "For most roofing companies doing $1M+ a year, Facebook and Instagram ads with a specific offer bring the steadiest homeowner leads, and Google Ads catch urgent searches. Both work only when each ad goes to a matching landing page and every lead is called back within minutes.",
    },
    {
      q: "How much do roofing ads cost?",
      a: "In our 18 published roofing campaigns on Facebook and Instagram, leads cost $3.75 to $24 each, with a median of $13.40. Google roofing clicks cost about $18 to $42 each, before any click becomes a lead. You set the budget and pay the platforms directly.",
    },
    {
      q: "Do roofing ads work in winter?",
      a: "Yes, with the right offer. Fewer roofers advertise in the quiet months, and homeowners still plan replacements. One of our published campaigns produced 1,865 leads at $5.24 each from October to January, using replacement and financing offers rather than storm offers.",
    },
    {
      q: "Who owns the ad account?",
      a: "You do. Campaigns run in your own Meta and Google ad accounts under your company name, so the ads, audiences, landing pages and lead data stay with your company whether or not you keep working with us. Every lead is yours alone and never shared.",
    },
    {
      q: "What should a roofing ad say?",
      a: "One clear offer, such as financing, a replacement package or a storm inspection, the area you serve, and proof such as reviews or finished roofs nearby. Show real crews and roofs, not stock photos, and make the next step obvious: book an inspection or request a quote.",
    },
  ],
  related: [
    { href: "/facebook-ads-for-roofers", label: "Facebook ads for roofers" },
    { href: "/google-ads-for-roofers", label: "Google Ads for roofers" },
    { href: "/roofing-ad-creatives", label: "Roofing ad creatives" },
    { href: "/digital-marketing-for-roofers", label: "Digital marketing for roofers" },
  ],
};

export const servicePages: ContentDoc[] = [digitalMarketingRoofers, roofingAds];
