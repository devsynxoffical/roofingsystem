/*
  Long-form content for service pages and blog articles.
  Written from what Roofing Systems Co. actually offers. No invented statistics:
  where a number appears, it is the company's own published commitment.
*/

import { dailyPosts } from "./posts";
import { servicePages } from "./servicePages";

export type Block =
  | { type: "h2"; text: string; id: string }
  | { type: "h3"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "callout"; title: string; text: string }
  | { type: "table"; caption: string; head: string[]; rows: string[][] };

export type ContentDoc = {
  slug: string;
  path: string;
  kind: "service" | "article";
  serviceType?: string;
  title: string; // <title>
  description: string; // meta description
  eyebrow: string;
  h1: string;
  intro: string;
  published: string;
  updated: string;
  blocks: Block[];
  faqs: { q: string; a: string }[];
  related: { href: string; label: string }[];
  breadcrumbs: { name: string; path: string }[];
  ctaTitle: string;
  /** 1-3 sentence direct answer shown at the top (answer engines quote this) */
  shortAnswer?: string;
  /** Page schema type for non-blog pages (About page, tools). Defaults to BlogPosting or Service by kind. */
  schema?: "AboutPage" | "ContactPage" | "WebPage";
  /** Service pages: what the Offer in the Service schema covers (no price is published). */
  offerDescription?: string;
};


export const facebookAdsForRoofers: ContentDoc = {
  slug: "facebook-ads-for-roofers",
  path: "/facebook-ads-for-roofers",
  kind: "service",
  serviceType: "Facebook and Instagram advertising for roofing companies",
  title: "Facebook Ads for Roofers and Roofing Companies (Meta Ads)",
  description:
    "Facebook and Instagram ads for roofing companies, built into a full system: offer, creatives, landing page, CRM and AI follow-up that book inspections.",
  eyebrow: "Roofing Facebook ads",
  h1: "Facebook Ads for Roofers That Book Inspections, Not Just Clicks",
  intro:
    "Most roofers who say Facebook ads \"don't work\" ran ads without the rest of the system behind them. We build and run Meta (Facebook and Instagram) ads for $1M+ roofing companies as one part of a complete client acquisition system, so every click has an offer, a page, a follow-up sequence and a qualification step waiting for it.",
  published: "2026-11-16",
  updated: "2026-12-18",
  breadcrumbs: [{ name: "Facebook Ads for Roofers", path: "/facebook-ads-for-roofers" }],
  ctaTitle: "See what a Meta ads system would look like for your roofing company",
  shortAnswer:
    "Facebook and Instagram ads work for roofers when they are one part of a full system: a specific offer, a matching landing page, instant follow-up and lead qualification. Ads sent to a bare quote form tend to produce low-intent leads; ads backed by that system book inspections.",
  blocks: [
    { type: "h2", id: "why-ads-fail", text: "Why Facebook ads fail for most roofing companies" },
    {
      type: "p",
      text: "People scrolling Facebook or Instagram are not searching for a roofer at that moment. That is the core difference from Google search ads, and it is why sending cold social traffic straight to a generic \"get a quote\" form usually produces a pile of cheap but low-intent leads that never pick up the phone.",
    },
    {
      type: "p",
      text: "The ads themselves are rarely the only problem. In almost every account we review, the breakdown happens somewhere between the click and the inspection:",
    },
    {
      type: "ul",
      items: [
        "**No real offer.** \"Free roof inspection\" is what every competitor already says. Without a reason to act now, homeowners scroll on.",
        "**One vendor runs the ads, another built the page.** Nobody owns the full journey, so the message on the ad and the message on the page do not match.",
        "**Slow or no follow-up.** A lead that waits hours for a call has usually already spoken to someone else, or forgotten they filled in the form.",
        "**No qualification.** Your sales team spends its week chasing renters, tire-kickers and jobs outside your service area.",
      ],
    },
    {
      type: "p",
      text: "This is what we mean on our homepage by roofing companies not having a lead problem but a [client acquisition system problem](/roofing-lead-generation).",
    },
    {
      type: "callout",
      title: "What it looks like with the system in place",
      text: "On a brand-new ad account with no pixel history, the same structure produced [261 OTP-verified roofing leads in 7 days at $14.80 each](/case-studies/261-otp-verified-leads-7-days-new-account). For a Dallas roofer with strong reviews, it turned into [$127,500 in closed deals and 34 installs](/case-studies/dallas-roofer-127500-closed-34-installs).",
    },

    { type: "h2", id: "what-we-build", text: "What we build around your Meta ads" },
    {
      type: "p",
      text: "Ads are one layer. We install every layer as one system, so each part is designed for the others:",
    },
    {
      type: "ol",
      items: [
        "**Offer positioning.** We work out an offer that is specific to your market and services, so the ad gives a homeowner a concrete reason to respond.",
        "**Ad creatives and copy.** Video, image and short-form creatives built for roofing, refreshed as performance data comes in.",
        "**Audience setup and segmentation.** Targeting built around intent, home value and service type rather than one broad audience. We walk through this in our free [audience segmentation training](/privatemastermind).",
        "**Landing page and funnel.** A page that matches the ad's promise and pre-sells the inspection, instead of a bare quote form.",
        "**CRM and AI follow-up.** Every lead lands in a CRM and gets an immediate response, followed by email and SMS sequences so nobody goes cold.",
        "**Lead qualification.** Leads are filtered before they reach your team, so your crew spends its time on homeowners who are ready to move forward.",
      ],
    },
    {
      type: "callout",
      title: "You own everything",
      text: "The ad account assets, landing pages, funnel, CRM, automations, creatives, copy and your customer data are yours, permanently. If we ever part ways, the system stays with your business.",
    },

    { type: "h2", id: "how-it-works", text: "How a roofing Meta ads campaign works with us" },
    { type: "h3", text: "1. Strategy call and fit check" },
    {
      type: "p",
      text: "We work with roofing companies already doing $1M+ a year. On a free strategy call we look at your market, services, current lead sources and capacity to take on more jobs, and decide together whether the system is a fit.",
    },
    { type: "h3", text: "2. Build and launch" },
    {
      type: "p",
      text: "We build the offer, creatives, landing page, CRM pipeline and follow-up sequences, then launch the campaigns. You do not need to write copy, design pages or set up software.",
    },
    { type: "h3", text: "3. Optimize toward booked appointments" },
    {
      type: "p",
      text: "We judge campaigns on qualified appointments and closed roofing projects, not on clicks or cost per lead alone. (For reference, here is [what cost per lead looked like across our 18 published roofing campaigns](/roofing-lead-cost-report-2026).) Creatives, audiences and follow-up are adjusted as the data shows what is working in your market.",
    },
    { type: "h3", text: "4. You run the appointments and close" },
    {
      type: "p",
      text: "Your team does what it does best: inspections, estimates and closing. Everything before the appointment is handled by the system.",
    },

    { type: "h2", id: "results", text: "Roofing Facebook ads results" },
    {
      type: "ul",
      items: [
        "[1,480 roofing leads at $4.77 per lead](/case-studies/1480-roofing-leads-4-77-cpl) over five months, with clear rules for launching, killing and scaling ads.",
        "[1,865 roofing leads at $5.24 per lead](/case-studies/1865-roofing-leads-5-24-cpl-oct-jan) from October to January.",
        "[686 homeowner leads in 8 days at $5.31](/case-studies/texas-roofer-686-leads-8-days-0-down-offer) for a Texas roofer, after switching to a $0-down financing offer.",
        "[850 leads in 8 days at $7.60](/case-studies/texas-850-roofing-leads-8-days-7-60) with a 3.79% click-through rate in a saturated Texas market.",
        "[$127,500 closed and 34 installs](/case-studies/dallas-roofer-127500-closed-34-installs) in about 60 days for a Dallas roofer, and [$111,200 won in 31 days](/case-studies/florida-roofer-111k-31-days) for a Florida roofing company.",
      ],
    },
    {
      type: "p",
      text: "Market by market detail is on [roofing leads in Texas](/roofing-leads-texas) and [roofing leads in Florida](/roofing-leads-florida), and the after-storm version of the system is on [storm damage leads](/storm-damage-leads).",
    },

    { type: "h2", id: "cost", text: "How much do Facebook ads cost for roofers?" },
    {
      type: "p",
      text: "You set the budget, and the offer, creative and follow-up decide what each lead costs. Across our 18 published roofing campaigns on Meta, cost per lead ranged from $3.75 to $24, with a median of $13.40. Budgets in our case studies ran from $93 for a single day to $24,902 for a pay-per-lead agency.",
    },
    {
      type: "p",
      text: "The full data is in our [roofing Facebook ads cost per lead study](/blog/roofing-facebook-ads-cost-per-lead), and [how much roofing leads cost](/blog/how-much-do-roofing-leads-cost) compares it with shared and exclusive leads you can buy. Judge every campaign on cost per booked inspection and cost per signed job, not cost per lead alone.",
    },

    { type: "h2", id: "guarantee", text: "Backed by a written agreement" },
    {
      type: "p",
      text: "Every engagement comes with growth milestones we agree on in writing for the first 90 days. If we do not hit them, we keep working with no management fee until we do. There is no long-term contract lock-in. See our [income disclosure](/income-disclosure) for how to read results: outcomes vary by market and effort.",
    },

    { type: "h2", id: "who-its-for", text: "Who this is for, and who it is not for" },
    {
      type: "ul",
      items: [
        "**A fit:** roofing companies doing $1M+ a year that can handle more inspections and want predictable lead flow they own.",
        "**A fit:** owners tired of shared lead lists and agencies that report clicks instead of booked jobs.",
        "**Not a fit:** brand-new roofing companies still setting up crews and operations.",
        "**Not a fit:** anyone looking for the cheapest possible lead rather than a system that books qualified appointments.",
      ],
    },
    {
      type: "p",
      text: "Want to understand the difference between running your own campaigns and buying leads? Read [shared vs exclusive roofing leads](/blog/shared-vs-exclusive-roofing-leads).",
    },
  ],
  faqs: [
    {
      q: "Do Facebook ads work for roofing companies?",
      a: "They can, when they are part of a full system. Facebook and Instagram reach homeowners who are not actively searching, so the ad needs a strong offer, a matching landing page, fast follow-up and qualification behind it. Ads sent to a bare quote form usually produce low-intent leads.",
    },
    {
      q: "Are Facebook ads or Google ads better for roofers?",
      a: "They do different jobs. Google search ads catch homeowners already searching for a roofer; Meta ads create demand and stay in front of homeowners before they search. Many roofing companies use both. We specialize in the Meta side and the system that converts that traffic into appointments.",
    },
    {
      q: "What does the system include besides the ads?",
      a: "Offer positioning, ad creatives and copy, audience setup, landing pages and the sales funnel, CRM setup, AI follow-up, email and SMS sequences, and lead qualification, installed and managed for you.",
    },
    {
      q: "How much do Facebook ads cost for roofers?",
      a: "Across our 18 published roofing campaigns on Meta, cost per lead ranged from $3.75 to $24, with a median of $13.40. The budget is yours to set; the offer, creative and follow-up decide the cost per lead.",
    },
    {
      q: "How fast do Facebook ads produce roofing leads?",
      a: "Usually in the first days. In our case studies, one campaign produced 25 leads on its first day, a Texas campaign produced 686 leads in its first 8 days, and a brand-new ad account produced 261 phone-verified leads in its first 7 days.",
    },
    {
      q: "Do Facebook ads still work for roofers after Meta's Andromeda update?",
      a: "Yes. After the update, one of our roofing campaigns produced 537 qualified leads at $4.27 per lead in 13 days. Strong creative and a clear offer matter more than ever.",
    },
    {
      q: "Who owns the ad assets and leads?",
      a: "You do. Landing pages, funnel, CRM, automations, creatives, copy, follow-up sequences and your customer data are 100% yours, permanently.",
    },
    {
      q: "Is there a long-term contract?",
      a: "No. There is no long-term lock-in. Growth milestones for the first 90 days are agreed in writing, and if they are not hit we keep working with no management fee until they are.",
    },
  ],
  related: [
    { href: "/facebook-ads-vs-google-ads-for-roofers", label: "Facebook ads vs Google Ads for roofers" },
    { href: "/roofing-lead-generation", label: "Roofing lead generation system" },
    { href: "/instagram-ads-for-roofers", label: "Instagram ads for roofers" },
    { href: "/roofing-ad-creatives", label: "Roofing ad creatives and offers" },
    { href: "/privatemastermind", label: "Free training: audience segmentation for roofing ads" },
    { href: "/blog/roofing-lead-follow-up", label: "How to follow up on roofing leads" },
    { href: "/blog/shared-vs-exclusive-roofing-leads", label: "Shared vs exclusive roofing leads" },
  ],
};

export const roofingLeadGeneration: ContentDoc = {
  slug: "roofing-lead-generation",
  path: "/roofing-lead-generation",
  kind: "service",
  serviceType: "Lead generation and client acquisition for roofing companies",
  title: "Roofing Lead Generation Company: Exclusive Leads",
  description:
    "Stop renting shared roofing leads. We install a lead generation system you own: Meta ads, landing pages, CRM, AI follow-up and lead qualification.",
  eyebrow: "Roofing lead generation",
  h1: "A Roofing Lead Generation System You Own, Not Leads You Rent",
  intro:
    "Buying leads keeps you dependent on someone else's pipeline. We install a complete roofing lead generation system for $1M+ roofing companies (ads, pages, CRM, follow-up and qualification) that produces exclusive opportunities for your company and stays yours.",
  published: "2026-11-16",
  updated: "2026-11-23",
  breadcrumbs: [{ name: "Roofing Lead Generation", path: "/roofing-lead-generation" }],
  ctaTitle: "Find out what an owned lead generation system would produce in your market",
  shortAnswer:
    "A roofing lead generation system is the combination of ads, landing pages, a CRM, automated follow-up and lead qualification that a roofing company owns, instead of buying shared leads. The leads are exclusive to your company and the assets keep working after setup.",
  blocks: [
    { type: "h2", id: "rented-vs-owned", text: "Rented leads vs. an owned lead generation system" },
    {
      type: "p",
      text: "Most roofing companies get leads in one of three ways: referrals, buying leads from a lead seller, or running their own marketing. Referrals are great but hard to scale on demand. Bought leads are fast but often shared with other contractors, and the moment you stop paying, the flow stops. An owned system takes more setup, but every asset it builds (the ads, the pages, the audiences, the CRM and the customer list) keeps working for your company.",
    },
    {
      type: "p",
      text: "We break down the trade-offs in detail in [shared vs exclusive roofing leads](/blog/shared-vs-exclusive-roofing-leads).",
    },

    { type: "h2", id: "the-system", text: "The six parts of the system" },
    {
      type: "ol",
      items: [
        "**Offer positioning**: a specific, market-relevant reason for a homeowner to contact you instead of the next roofer, built into [roofing ad creatives](/roofing-ad-creatives) from your real jobs.",
        "**Paid traffic**: [Facebook and Instagram ads for roofers](/facebook-ads-for-roofers), with creatives and audiences built for roofing.",
        "**Landing pages and funnel**: [roofing landing pages](/roofing-landing-pages) that match each ad and pre-sell the inspection.",
        "**CRM**: every lead captured, tagged and tracked from first click to signed contract, with [roofing CRM automation](/roofing-crm-automation) doing the routine work.",
        "**AI follow-up**: an instant first response plus email and SMS sequences, so no lead is left waiting. See [how to follow up on roofing leads](/blog/roofing-lead-follow-up).",
        "**Qualification**: leads are screened and phone-verified before your sales team sees them, so time goes to homeowners who are ready. See [verified roofing leads](/verified-roofing-leads).",
      ],
    },
    {
      type: "p",
      text: "Each piece is built to work with the others. That is the difference from hiring one agency for ads, a freelancer for the website and a separate tool for follow-up, where hand-offs break and leads fall through the cracks.",
    },

    { type: "h2", id: "exclusive", text: "Exclusive to your company" },
    {
      type: "p",
      text: "Because the campaigns run under your brand, to your landing pages, into your CRM, the homeowners who respond are responding to you. They are not a list that is also being sold to the roofer down the road.",
    },
    {
      type: "p",
      text: "You can see what that looks like in practice in our [case studies](/case-studies), for example [1,480 roofing leads at $4.77 per lead over five months](/case-studies/1480-roofing-leads-4-77-cpl) and [1,024 OTP-verified leads for a pay-per-lead agency](/case-studies/ppl-agency-1024-otp-verified-roofing-leads).",
    },
    {
      type: "callout",
      title: "Ownership",
      text: "Landing pages, funnel, CRM, automations, ad creatives, copy, follow-up sequences and customer data are 100% yours, permanently. It becomes a business asset, not a monthly rental.",
    },

    { type: "h2", id: "results", text: "Roofing lead generation results" },
    {
      type: "ul",
      items: [
        "[1,865 roofing leads at $5.24 per lead](/case-studies/1865-roofing-leads-5-24-cpl-oct-jan) from October to January, by fixing what happens after the click.",
        "[$127,500 closed and 34 installs](/case-studies/dallas-roofer-127500-closed-34-installs) in about 60 days for a Dallas roofer.",
        "[$111,200 won in 31 days](/case-studies/florida-roofer-111k-31-days) for a Florida roofing company, after rebuilding its system before any ads ran.",
        "[$77,100 won in 30 days](/case-studies/texas-roofer-77k-closed-30-days) for a Texas roofing company, with 164 opportunities in the CRM.",
        "[1,068 exclusive roofing leads in 30 days at $17.40 per lead](/case-studies/agency-client-1068-exclusive-roofing-leads-17-40) for an agency client.",
      ],
    },
    {
      type: "p",
      text: "Across our published roofing campaigns, cost per lead ranges from $3.75 to $24, depending on the market, the offer and how strictly leads are verified. See the market detail for [roofing leads in Texas](/roofing-leads-texas) and [roofing leads in Florida](/roofing-leads-florida), and what to budget in [how much roofing leads cost](/blog/how-much-do-roofing-leads-cost).",
    },

    { type: "h2", id: "compare-companies", text: "How to compare roofing lead generation companies" },
    {
      type: "p",
      text: "Most roofing lead generation companies fall into two groups: lead sellers that sell you contacts, and agencies or partners that build marketing under your brand. Before you sign with either, ask who owns the ad account and the data, whether leads are shared, how leads are verified, how fast they are contacted, and whether reporting goes past lead counts to booked inspections and signed jobs. Our checklist is in [how to choose a roofing lead generation company](/blog/how-to-choose-a-roofing-lead-generation-company).",
    },

    { type: "h2", id: "agencies", text: "Lead generation for roofing agencies" },
    {
      type: "p",
      text: "Some of our clients are agencies that sell marketing or leads to roofers. The same system works for them, from B2B campaigns that reach roofing business owners to OTP-verified homeowner leads they deliver to their own clients. See [lead generation for roofing agencies](/lead-generation-for-roofing-agencies), or browse [all our roofing services](/services).",
    },

    { type: "h2", id: "what-you-do", text: "What your team does" },
    {
      type: "p",
      text: "You run the appointments and close. We build and operate everything before the appointment: the offer, ads, pages, CRM, follow-up and qualification. You get qualified homeowners on your calendar instead of a spreadsheet of names to chase.",
    },

    { type: "h2", id: "guarantee", text: "Results backed in writing" },
    {
      type: "p",
      text: "We agree on growth milestones in writing for the first 90 days. If they are not hit, we continue working with no management fee until they are, and there is no long-term contract. Results vary by market, capacity and follow-through. See our [income disclosure](/income-disclosure).",
    },

    { type: "h2", id: "fit", text: "Is it a fit?" },
    {
      type: "ul",
      items: [
        "You are a roofing company doing $1M+ a year.",
        "You have the crew capacity to take on more inspections and jobs.",
        "You want a predictable pipeline you own instead of depending on lead sellers.",
      ],
    },
    {
      type: "p",
      text: "If that sounds like you, [book a free strategy call](/book). If you want to see how we think about targeting first, watch the free [audience segmentation training](/privatemastermind).",
    },
  ],
  faqs: [
    {
      q: "How is this different from buying roofing leads?",
      a: "Bought leads are often shared with several contractors and stop the moment you stop paying. We build a system that runs under your brand and into your CRM, so the opportunities are exclusive to you and the assets stay yours.",
    },
    {
      q: "What does a roofing lead generation system include?",
      a: "Offer positioning, Meta ads and creatives, landing pages and the sales funnel, CRM setup, AI follow-up with email and SMS sequences, and lead qualification.",
    },
    {
      q: "How fast will I see leads?",
      a: "Most clients see measurable lead growth within 30 to 45 days of launch, and every engagement includes growth milestones agreed in writing for the first 90 days.",
    },
    {
      q: "How much does roofing lead generation cost?",
      a: "It depends on your market, offer and how strictly leads are verified. Across our published roofing campaigns, cost per lead ranges from $3.75 to $24. The number that matters most is your cost per signed job.",
    },
    {
      q: "What is the best lead generation for roofing companies?",
      a: "For most $1M+ roofing companies, a system they own: ads under their brand, landing pages that match each ad, phone verification, instant follow-up and a CRM that tracks leads to signed jobs. Referrals and local search add to it but grow slowly.",
    },
    {
      q: "Do you work with roofing marketing agencies?",
      a: "Yes. We run campaigns for agencies that serve roofers, including B2B campaigns that reach roofing business owners and OTP-verified homeowner leads for pay-per-lead agencies.",
    },
    {
      q: "Who is Roofing Systems Co.?",
      a: "Roofing Systems Co. is a roofing lead generation and marketing company for US roofing contractors doing $1M+ a year. It builds an owned system of Meta ads, landing pages, phone verification and CRM follow-up. Across 18 published campaigns and 11,190 leads, cost per lead ranged from $3.75 to $24.",
    },
    {
      q: "Do I keep the system if we stop working together?",
      a: "Yes. The landing pages, funnel, CRM, automations, creatives, copy, sequences and customer data are yours permanently.",
    },
  ],
  related: [
    { href: "/exclusive-roofing-leads", label: "Exclusive roofing leads" },
    { href: "/facebook-ads-for-roofers", label: "Facebook ads for roofers" },
    { href: "/roofing-leads-texas", label: "Roofing leads in Texas" },
    { href: "/roofing-leads-florida", label: "Roofing leads in Florida" },
    { href: "/verified-roofing-leads", label: "Verified roofing leads" },
    { href: "/roofing-crm-automation", label: "Roofing CRM and follow-up automation" },
    { href: "/blog/shared-vs-exclusive-roofing-leads", label: "Shared vs exclusive roofing leads" },
    { href: "/blog/roofing-lead-follow-up", label: "How to follow up on roofing leads" },
  ],
};

export const sharedVsExclusive: ContentDoc = {
  slug: "shared-vs-exclusive-roofing-leads",
  path: "/blog/shared-vs-exclusive-roofing-leads",
  kind: "article",
  title: "Shared vs Exclusive Roofing Leads: What You Really Pay For",
  description:
    "Shared roofing leads, exclusive leads or your own lead system? A plain comparison of cost, quality, speed and ownership to help $1M+ roofers choose.",
  eyebrow: "Roofing lead generation",
  h1: "Shared vs. Exclusive Roofing Leads: What You're Really Paying For",
  intro:
    "Every roofing company that grows past referrals ends up asking the same question: should we buy leads, or build our own way of getting them? Here is a plain comparison of shared leads, exclusive leads and an owned lead generation system: what each one actually gives you, and where each one breaks.",
  published: "2026-11-16",
  updated: "2026-11-29",
  breadcrumbs: [
    { name: "Blog", path: "/blog" },
    { name: "Shared vs Exclusive Roofing Leads", path: "/blog/shared-vs-exclusive-roofing-leads" },
  ],
  ctaTitle: "Thinking about moving off bought leads?",
  shortAnswer:
    "Shared leads are sold to several roofers at once; exclusive leads are sold to one. Both are rented from a lead seller. An owned lead generation system is the third option: homeowners respond to your brand directly and the pages, CRM and data stay with you.",
  blocks: [
    {
      type: "p",
      text: "Looking for the service itself? See [exclusive roofing leads](/exclusive-roofing-leads), generated from ads run under your own brand.",
    },
    { type: "h2", id: "definitions", text: "The three options, defined" },
    {
      type: "ul",
      items: [
        "**Shared leads**: a lead seller captures a homeowner's request and sells the same contact to several roofing companies. Whoever calls first usually has the advantage.",
        "**Exclusive leads**: the lead seller sells each contact to one company only. You pay more per lead, but you are not racing other roofers for the same homeowner.",
        "**An owned system**: you (or a partner working under your brand) run the ads, landing pages, CRM and follow-up. Homeowners respond directly to your company, and the assets stay with you.",
      ],
    },

    { type: "h2", id: "shared", text: "Shared leads: fast, cheap per lead, crowded" },
    {
      type: "p",
      text: "Shared leads are easy to start: sign up, set a service area, and contacts arrive. The trade-off is competition. The homeowner often hears from several roofers within minutes, so the conversation tends to become about who answered first and who is cheapest, not who is the best fit.",
    },
    {
      type: "ul",
      items: [
        "**Good for:** filling gaps quickly, testing a new service area.",
        "**Watch out for:** paying for contacts who never answer, price-driven buyers, and a pipeline that disappears when you stop paying.",
      ],
    },

    { type: "h2", id: "exclusive", text: "Exclusive leads: less competition, still rented" },
    {
      type: "p",
      text: "Exclusive leads remove the race against other contractors for that contact, which usually makes conversations easier. But you still do not control how the lead was generated, what the homeowner was promised, or how qualified they are, and the flow still belongs to the seller.",
    },
    {
      type: "ul",
      items: [
        "**Good for:** roofers who want more predictable conversations without building marketing in-house.",
        "**Watch out for:** vague definitions of \"exclusive\" and \"qualified\". Read the contract terms on refunds and replacements before you sign.",
      ],
    },

    { type: "h2", id: "owned", text: "An owned system: slower to set up, compounds over time" },
    {
      type: "p",
      text: "With your own system, the ads run under your name, the landing pages make your offer, and every lead goes into your CRM with your follow-up. It takes setup (offer, creatives, pages, automations), but each piece keeps working and improving, and the customer data is yours.",
    },
    {
      type: "p",
      text: "For a sense of scale: one Texas roofer went from zero leads to [686 homeowner inquiries in 8 days](/case-studies/texas-roofer-686-leads-8-days-0-down-offer) once an owned system with a clear offer was running, and another generated [825 verified leads at $4.95 each](/case-studies/825-verified-roofing-leads-4-95-cpl) in five weeks.",
    },
    {
      type: "ul",
      items: [
        "**Good for:** established roofing companies (we work with $1M+ roofers) that want predictable growth they control.",
        "**Watch out for:** doing it in pieces. Ads from one vendor, a website from another and follow-up in a third tool is where most owned setups break down.",
      ],
    },

    { type: "h2", id: "compare", text: "Side-by-side comparison" },
    {
      type: "ul",
      items: [
        "**Competition for the homeowner:** high for shared leads, low for exclusive leads, none for an owned system (they responded to your brand).",
        "**Control over the message and offer:** none with shared or exclusive leads, full with an owned system.",
        "**Qualification:** with shared and exclusive leads it depends on the seller; with an owned system you set the rules.",
        "**What you keep if you stop paying:** nothing with shared or exclusive leads; with an owned system you keep the pages, CRM, audiences, creatives and customer data.",
        "**Setup effort:** minimal for shared and exclusive leads, significant for an owned system unless a partner installs it.",
      ],
    },

    { type: "h2", id: "choose", text: "How to choose" },
    {
      type: "p",
      text: "If you need appointments next week and have no marketing in place, bought leads can bridge the gap. If you are an established roofing company planning for the next few years, the question is less \"what does a lead cost\" and more \"what does a booked, qualified inspection cost, and do I own the machine that produces it?\"",
    },
    {
      type: "p",
      text: "Whichever route you take, speed matters: a lead that waits is a lead someone else answers. Read [how to follow up on roofing leads](/blog/roofing-lead-follow-up) for a follow-up process you can apply to any lead source.",
    },
    {
      type: "callout",
      title: "How we approach it",
      text: "We install the owned option for $1M+ roofing companies: offer, [Facebook and Instagram ads](/facebook-ads-for-roofers), landing pages, CRM, AI follow-up and qualification, as one system. More on the [roofing lead generation system](/roofing-lead-generation).",
    },
    {
      type: "p",
      text: "For prices by source, with links to every number, see [how much do roofing leads cost](/blog/how-much-do-roofing-leads-cost) and the [roofing lead cost report](/roofing-lead-cost-report-2026).",
    },
  ],
  faqs: [
    {
      q: "What is the difference between shared and exclusive roofing leads?",
      a: "A shared lead is sold to several roofing companies at once, so you compete for the same homeowner. An exclusive lead is sold to only one company. Both are bought from a lead seller, so neither gives you ownership of the marketing that produced them.",
    },
    {
      q: "Are exclusive roofing leads worth the higher price?",
      a: "They can be, because you are not racing other contractors for the same contact. Check how the seller defines exclusive and qualified, and what happens with bad or unreachable leads, before signing.",
    },
    {
      q: "What is the alternative to buying roofing leads?",
      a: "Running your own lead generation: ads under your brand, your own landing pages, a CRM and a follow-up process. It takes more setup, but the homeowners respond directly to you and the assets stay with your company.",
    },
  ],
  related: [
    { href: "/exclusive-roofing-leads", label: "Exclusive roofing leads" },
    { href: "/roofing-lead-generation", label: "Roofing lead generation system" },
    { href: "/blog/roofing-lead-follow-up", label: "How to follow up on roofing leads" },
    { href: "/facebook-ads-for-roofers", label: "Facebook ads for roofers" },
    { href: "/blog/how-much-do-roofing-leads-cost", label: "How much do roofing leads cost?" },
    { href: "/blog", label: "All articles" },
  ],
};

export const leadFollowUp: ContentDoc = {
  slug: "roofing-lead-follow-up",
  path: "/blog/roofing-lead-follow-up",
  kind: "article",
  title: "Roofing Lead Follow-Up: Best Practices to Book More Jobs",
  description:
    "Roofing lead follow-up best practices: reply in minutes, qualify, book the inspection, text and email examples, and following up on commercial proposals.",
  eyebrow: "Roofing sales follow-up",
  h1: "How to Follow Up on Roofing Leads (and Book More Inspections)",
  intro:
    "Most roofing leads are not lost to a competitor's better price. They are lost to silence. The homeowner fills in a form, waits, gets busy, and books with whoever reached them first. Here is a follow-up process you can run on every lead, whatever the source.",
  published: "2026-11-16",
  updated: "2026-12-26",
  breadcrumbs: [
    { name: "Blog", path: "/blog" },
    { name: "Roofing Lead Follow-Up", path: "/blog/roofing-lead-follow-up" },
  ],
  ctaTitle: "Want this follow-up running automatically on every lead?",
  shortAnswer:
    "Good roofing lead follow-up means answering every lead within minutes with an automatic text and email, calling right away, qualifying before you drive out and booking the inspection on the first call. Then keep following up by call, text and email, after the estimate too, until the homeowner books or says no.",
  blocks: [
    { type: "h2", id: "best-practices", text: "Roofing lead follow-up best practices" },
    {
      type: "ul",
      items: [
        "**Answer first.** The roofer who reaches the homeowner first usually gets the inspection, so the first reply should be automatic and the first call should follow within minutes.",
        "**Use every channel.** Call, text and email. Many homeowners will not answer an unknown number but will reply to a text.",
        "**Give each message a purpose.** A time slot, a photo of a similar job, how insurance inspections work. Not just \"checking in\".",
        "**Follow up after the estimate.** Homeowners often compare several quotes. Clear answers after the estimate win jobs.",
        "**Verify phone numbers.** Leads that confirm their number with a one-time code save your team calls to fake numbers. See [verified roofing leads](/verified-roofing-leads).",
        "**Track it in a CRM.** Every lead, every contact and the next step, so nothing depends on memory in a busy week.",
      ],
    },

    { type: "h2", id: "speed", text: "1. Respond immediately, every time" },
    {
      type: "p",
      text: "The first response should happen within minutes, not at the end of the day. A homeowner who just asked about a roof is thinking about it right now; an hour later they are back at work, and the next roofer who calls gets the conversation.",
    },
    {
      type: "ul",
      items: [
        "Send an automatic text and email the moment a lead arrives, confirming you received the request and saying when someone will call.",
        "Call as soon as possible after that. If nobody answers, leave a short voicemail and follow with a text.",
        "Route new leads to whoever is available, rather than to one person's inbox.",
      ],
    },

    { type: "h2", id: "qualify", text: "2. Qualify before you drive out" },
    {
      type: "p",
      text: "An inspection costs your team time and fuel. A few questions up front protect that time and make the appointment more useful for the homeowner:",
    },
    {
      type: "ul",
      items: [
        "Do they own the home, and is the property inside your service area?",
        "What prompted the request: a leak, storm damage, an older roof, selling the home?",
        "Is there an insurance claim involved, or is it a retail job?",
        "Who else needs to be at the appointment to make a decision?",
        "What timeline are they working to?",
      ],
    },

    { type: "h2", id: "book", text: "3. Book the inspection on the first conversation" },
    {
      type: "p",
      text: "Offer two or three specific time slots instead of asking \"when works for you?\". Confirm by text straight away, and send a reminder the day before and on the morning of the appointment. Make rescheduling easy: a homeowner who can move the appointment is less likely to simply not show up.",
    },

    { type: "h2", id: "persist", text: "4. Keep following up after no answer" },
    {
      type: "p",
      text: "Many leads go quiet rather than say no. One unanswered call is not a decision. Set up a sequence that mixes calls, texts and emails over the following days and weeks, and stop only when the homeowner books, says no, or asks you to stop.",
    },
    {
      type: "ol",
      items: [
        "**Day 1:** instant text and email, first call, voicemail and follow-up text if unanswered.",
        "**Days 2 and 3:** another call at a different time of day, plus a short helpful text (for example, what to expect at an inspection).",
        "**First week:** an email with useful information: photos of common roof issues, how insurance inspections work in your area, your warranty.",
        "**Following weeks:** a lighter-touch check-in by text or email until the homeowner responds.",
      ],
    },
    {
      type: "callout",
      title: "Keep it helpful",
      text: "Follow-up works when each message gives the homeowner something useful or makes the next step easier. Ten messages of \"just checking in\" will be ignored; a reminder about a storm-damage inspection window will not.",
    },

    { type: "h2", id: "examples", text: "Roofing follow-up text and email examples" },
    {
      type: "ul",
      items: [
        "**Instant text:** \"Hi [name], this is [your name] from [company]. Thanks for your roof request. I will call you in the next few minutes. Is now a good time?\"",
        "**After a missed call:** \"Sorry I missed you, [name]. I have inspection times on [day] at [time] or [time]. Which works better?\"",
        "**Appointment reminder:** \"Reminder: [inspector] will be at [address] tomorrow at [time]. Reply here if you need to change the time.\"",
        "**After the estimate (email):** a short note that sums up the scope, the warranty and the next step, and invites questions.",
        "**Quiet lead, a week later:** \"Still thinking about your roof, [name]? If it helps, I can send photos of a similar job we finished nearby.\"",
      ],
    },

    { type: "h2", id: "estimate", text: "5. Follow up after the estimate, too" },
    {
      type: "p",
      text: "Homeowners often collect several estimates before choosing. The roofer who follows up clearly (answering questions, explaining the scope, making it easy to say yes) is often the one who wins, even without the lowest price. Put post-estimate follow-up in the same system so it never depends on someone remembering.",
    },

    { type: "h2", id: "track", text: "6. Track everything in a CRM" },
    {
      type: "p",
      text: "If follow-up lives in someone's head or a notebook, it will slip in busy weeks, exactly when you have the most leads. A CRM shows every lead's status, who contacted them and when, and which leads need action today. It also tells you which lead sources produce booked jobs, not just form fills.",
    },
    {
      type: "callout",
      title: "Real example",
      text: "In a 16-day Florida campaign across 4 locations, every one of [365 OTP-verified leads](/case-studies/florida-365-otp-verified-leads-4-locations) was synced instantly to the CRM, nurtured by SMS and email, and routed to sales: follow-up running automatically, not from memory.",
    },

    { type: "h2", id: "commercial", text: "Following up on commercial roofing proposals" },
    {
      type: "p",
      text: "Commercial jobs take longer. Several people often decide, such as an owner, a property manager and a board, and budgets follow their own calendar. Ask who decides and when during the first meeting, send the proposal with a clear summary, follow up a few days later to answer questions, and then keep in touch on a set schedule until the decision date. See [commercial roofing leads](/commercial-roofing-leads).",
    },

    { type: "h2", id: "automate", text: "Automating the process" },
    {
      type: "p",
      text: "Most of the steps above can run automatically: instant replies, reminders, follow-up sequences and pipeline updates. Your team then spends its time on the conversations that need a person. In the system we install for $1M+ roofers, every lead from our [Facebook and Instagram ads](/facebook-ads-for-roofers) goes into a CRM with AI follow-up, email and SMS sequences and qualification. See the full [roofing lead generation system](/roofing-lead-generation).",
    },
  ],
  faqs: [
    {
      q: "How fast should I respond to a roofing lead?",
      a: "Within minutes. Send an automatic text and email immediately, then call as soon as possible. The longer a lead waits, the more likely the homeowner has spoken to another roofer or moved on.",
    },
    {
      q: "How many times should I follow up with a roofing lead?",
      a: "Keep following up with a mix of calls, texts and emails until the homeowner books, says no, or asks you to stop. Many leads go quiet rather than decline, so a single unanswered call is not a decision.",
    },
    {
      q: "What are the best practices for following up with roofing leads?",
      a: "Respond within minutes with an automatic text and email, call right away, use calls, texts and emails together, give every message a purpose, follow up after the estimate and track every lead in a CRM.",
    },
    {
      q: "What is the fastest way to respond to roofing leads before competitors do?",
      a: "Automate the first reply. A text and email go out the moment the lead arrives, the lead is routed to whoever is free, and that person calls within minutes.",
    },
    {
      q: "How do you follow up on a commercial roofing proposal?",
      a: "Find out who decides and when, send a clear summary with the proposal, follow up a few days later to answer questions, and keep in touch on a set schedule until the decision date.",
    },
    {
      q: "Should roofers use a CRM for follow-up?",
      a: "Yes. A CRM keeps every lead's status and history in one place, makes sure nothing is missed in busy weeks, and shows which lead sources turn into booked jobs.",
    },
  ],
  related: [
    { href: "/roofing-lead-generation", label: "Roofing lead generation system" },
    { href: "/blog/shared-vs-exclusive-roofing-leads", label: "Shared vs exclusive roofing leads" },
    { href: "/facebook-ads-for-roofers", label: "Facebook ads for roofers" },
    { href: "/roofing-crm-automation", label: "Roofing CRM automation" },
    { href: "/verified-roofing-leads", label: "Verified roofing leads" },
    { href: "/blog", label: "All articles" },
  ],
};


const CS = (slug: string, label: string) => `[${label}](/case-studies/${slug})`;

export const costPerLeadStudy: ContentDoc = {
  slug: "roofing-facebook-ads-cost-per-lead",
  path: "/blog/roofing-facebook-ads-cost-per-lead",
  kind: "article",
  title: "Roofing Facebook Ads Cost Per Lead: Data From 15 Campaigns",
  description:
    "Real cost per lead from 15 roofing Meta ad campaigns and 7,765 leads: median $11.41, range $3.75 to $24, what drove it, and why CPL isn't everything.",
  eyebrow: "Original data · Roofing Meta ads",
  h1: "What Do Roofing Facebook Ads Cost Per Lead? Data From 15 Real Campaigns",
  intro:
    "Most published numbers on roofing Facebook ad costs are broad industry benchmarks. Here are the actual cost-per-lead results from 15 roofing campaigns we ran on Meta (Facebook and Instagram) between September 2025 and October 2026, with each campaign linked to its case study so you can check the numbers.",
  published: "2026-11-18",
  updated: "2026-12-30",
  breadcrumbs: [
    { name: "Blog", path: "/blog" },
    { name: "Roofing Facebook Ads Cost Per Lead", path: "/blog/roofing-facebook-ads-cost-per-lead" },
  ],
  ctaTitle: "Want your cost per lead benchmarked against these campaigns?",
  shortAnswer:
    "Across 15 roofing Meta ad campaigns and 7,765 homeowner leads, the median cost per lead was $11.41, ranging from $3.75 to $24. Commonly cited industry benchmarks put roofing Facebook leads at roughly $40 to $80. Cost per lead is only a starting point: what matters is cost per booked inspection and per signed job.",
  blocks: [
    { type: "h2", id: "headline-numbers", text: "The headline numbers" },
    {
      type: "ul",
      items: [
        "**15 campaigns, 7,765 leads** for roofing contractors and one roofing pay-per-lead agency.",
        "**Median cost per lead: $11.41.** Lowest $3.75 (day one of a campaign), highest $24.",
        "**13 of 15 campaigns came in under $15 per lead**, and 7 of 15 under $10.",
        "**Blended CPL $11.98** across the 9 campaigns that also reported total spend ($50,853 spent, 4,244 leads).",
      ],
    },
    {
      type: "p",
      text: "For comparison, published roofing benchmarks commonly cluster around $40 to $80 per lead on Facebook (see the [WebTonic roofing Meta ads statistics report](https://www.webtonic.io/blog/roofing-facebook-ads-statistics) and [JobNimbus on when Facebook ads work for roofers](https://jobnimbus.com/blog/why-facebook-ads-fail-roofers-and-when-they-actually-work)). Those are averages across very different accounts, so treat the gap as a sign of what a structured system can do, not a promise.",
    },

    { type: "h2", id: "campaign-data", text: "Campaign-by-campaign data" },
    {
      type: "table",
      caption: "Cost per lead by campaign (newest first). Each campaign links to its case study.",
      head: ["Campaign", "Leads", "Cost per lead", "Notes"],
      rows: [
        [CS("roofing-201-leads-14-45-cpl", "Roofing companies, Oct 2026"), "201", "$14.45", "First days after launch"],
        [CS("roofing-25-leads-one-day-3-75", "Florida & Bay Area, day one"), "25", "$3.75", "$93 spend, single day"],
        [CS("roofing-227-leads-14-cpl-28-days", "Roofing client, 28 days"), "227", "$14", "Verified leads, CTR above 2%"],
        [CS("215-validated-roofing-leads-12-79-cpl", "Roofing client, 28 days"), "215", "$12.79", "Multi-step validation, 2.33% CTR"],
        [CS("florida-home-services-280-leads-15-days", "Florida roofing, gutters & solar"), "280", "$11.41*", "15 days, 2.46% CTR"],
        [CS("roofing-154-leads-14-58-cpl", "Roofing client, 14 days"), "154", "$14.58", ""],
        [CS("261-otp-verified-leads-7-days-new-account", "Brand-new ad account, 7 days"), "261", "$14.80", "OTP-verified, no pixel history"],
        [CS("florida-365-otp-verified-leads-4-locations", "Florida, 4 locations, 16 days"), "365", "$19.50", "OTP-verified, CRM follow-up"],
        [CS("1480-roofing-leads-4-77-cpl", "One roofing client, Oct to Feb"), "1,480", "$4.77", "$26.77 CPM"],
        [CS("635-pre-qualified-roofing-leads-45-days", "Roofing client, 45 days"), "635", "$4 to $6", "Pre-qualified"],
        [CS("825-verified-roofing-leads-4-95-cpl", "US roofer, Oct 25 to Nov 27"), "825", "$4.95", "$1.33 CPC, $24 CPM"],
        [CS("texas-roofer-686-leads-8-days-0-down-offer", "Texas roofer, 8 days"), "686", "$5.31", "$0-down financing offer, 2.17% CTR"],
        [CS("537-qualified-leads-13-days-andromeda-update", "New client, first 13 days"), "537", "$4.27", "TX, FL & GA jobs"],
        [CS("ppl-agency-1024-otp-verified-roofing-leads", "Pay-per-lead agency"), "1,024", "$24", "OTP-verified, 1.63% CTR"],
        [CS("texas-850-roofing-leads-8-days-7-60", "Texas roofer, 8 days"), "850", "$7.60", "3.79% CTR"],
      ],
    },
    {
      type: "p",
      text: "*Calculated from the campaign's reported spend ($3,196) divided by leads (280). For the 45-day campaign reported as $4 to $6, the median uses the $5 midpoint.",
    },

    { type: "h2", id: "by-region", text: "Roofing Facebook ads cost per lead by region" },
    {
      type: "table",
      caption: "Cost per lead by market, from published case studies where the region is stated. Each row links to its sources.",
      head: ["Region", "Campaigns", "Leads", "Cost per lead", "Sources"],
      rows: [
        ["Texas", "2", "1,536", "$5.31 to $7.60", `${CS("texas-roofer-686-leads-8-days-0-down-offer", "686 leads, $0-down offer")}; ${CS("texas-850-roofing-leads-8-days-7-60", "850 website leads")}`],
        ["Florida", "3", "940", "$11.41 to $22.58", `${CS("florida-home-services-280-leads-15-days", "280 leads, 15 days")}; ${CS("florida-365-otp-verified-leads-4-locations", "365 OTP-verified, 4 locations")}; ${CS("florida-295-verified-roofing-leads-miami-tampa-orlando", "295 verified, Miami, Tampa, Orlando")}`],
        ["Texas, Florida and Georgia", "1", "537", "$4.27", CS("537-qualified-leads-13-days-andromeda-update", "537 qualified leads, 13 days")],
        ["Florida and Bay Area", "1", "25", "$3.75", CS("roofing-25-leads-one-day-3-75", "25 leads on day one")],
      ],
    },
    {
      type: "p",
      text: "In these campaigns, Texas leads came in cheaper than Florida leads, but the Florida campaigns were the ones with OTP phone verification and city-by-city funnels, which add cost per lead and cut wasted calls. The 295-lead Miami, Tampa and Orlando campaign is a separate published case study, not one of the 15 above. The sample per region is small, so read it as examples, not regional averages. For city-level detail see [roofing leads in Miami](/roofing-leads/miami-fl) and [roofing leads in Texas](/roofing-leads-texas); for every figure in one place, see our [roofing marketing statistics](/roofing-marketing-statistics).",
    },

    { type: "h2", id: "what-drove-it", text: "What the lowest-CPL campaigns had in common" },
    {
      type: "p",
      text: "Reading across the case studies, the same few factors come up again and again:",
    },
    {
      type: "ol",
      items: [
        "**A specific offer, not \"free inspection\".** The Texas roofer that went from zero leads to 686 in 8 days switched to a $0-down, 0%-interest-for-12-months financing offer. (Financing claims need the lender's terms and the required disclosures.)",
        "**Creative that earns the click.** Most low-CPL campaigns held a click-through rate above 2%, and one reached 3.79%. A higher CTR usually means cheaper leads on Meta.",
        "**Targeting built around intent.** Audience segmentation and intent layering instead of one broad audience. We cover this in the free [audience segmentation training](/privatemastermind).",
        "**Lead verification.** Several campaigns used OTP (one-time passcode) verification, so every counted lead had a real, reachable phone number. Verified leads usually cost a little more but waste less sales time.",
        "**Speed.** Campaigns were launched and adjusted fast; the brand-new account with no pixel history still reached $14.80 per lead in its first week.",
      ],
    },

    { type: "h2", id: "lead-ads", text: "Facebook lead ads for roofing: instant forms or a landing page?" },
    {
      type: "p",
      text: "Facebook lead ads let a homeowner send their details through an instant form inside Facebook or Instagram, without leaving the app. The other option is to send the click to a landing page on your website. Both can produce roofing leads; they trade volume against quality.",
    },
    {
      type: "table",
      caption: "General trade-offs. Results depend on the offer, the questions asked and how fast you follow up.",
      head: ["", "Instant form (lead ad)", "Landing page"],
      rows: [
        ["Effort for the homeowner", "Low: details are prefilled", "Higher: a page to read and a form to fill in"],
        ["Cost per lead", "Usually lower", "Usually higher"],
        ["Lead quality", "More people who were only curious", "Stronger intent, more room to qualify"],
        ["What helps", "A qualifying question such as roof age or damage, and a higher-intent form type", "Reviews, local job photos, qualifying questions and phone verification"],
      ],
    },
    {
      type: "p",
      text: "In this data, the Texas campaign that produced [850 website leads at $7.60](/case-studies/texas-850-roofing-leads-8-days-7-60) sent homeowners to a website, and several of the campaigns above used OTP phone verification, which adds a little cost per lead but removes fake and wrong numbers. Whichever you choose, call new leads within minutes: see [how to follow up on roofing leads](/blog/roofing-lead-follow-up) and [roofing landing pages](/roofing-landing-pages).",
    },

    { type: "h2", id: "cpl-is-not-everything", text: "Why cost per lead is not the number to optimize" },
    {
      type: "p",
      text: "A $5 lead that never answers the phone is more expensive than a $20 lead that books an inspection. The figure that pays the bills is cost per signed job. In the clearest example we have, a Dallas roofer turned its campaign into [$127,500 in closed deals and 34 installs in about 60 days](/case-studies/dallas-roofer-127500-closed-34-installs). That outcome depended as much on [fast follow-up](/blog/roofing-lead-follow-up) and qualification as on the ad cost.",
    },
    {
      type: "callout",
      title: "Definitions",
      text: "**Cost per lead (CPL):** ad spend divided by the number of leads. **OTP-verified lead:** a lead who confirmed their phone number with a one-time passcode. **CTR:** the share of people who saw the ad and clicked it. **CPM:** the cost of 1,000 ad impressions.",
    },

    { type: "h2", id: "limits", text: "How to read this data" },
    {
      type: "ul",
      items: [
        "These are our own campaigns, reported in the original posts; we have not mixed in third-party data.",
        "15 campaigns is a small sample, and markets, offers and seasons differ. Your results will differ too: see our [income disclosure](/income-disclosure).",
        "Lead definitions vary: some campaigns count form fills, others only OTP-verified or pre-qualified leads.",
        "Most campaigns report results from the first days or weeks; costs can rise or fall as campaigns mature.",
      ],
    },
    {
      type: "p",
      text: "Want to see how these numbers were produced? Read about [Facebook ads for roofers](/facebook-ads-for-roofers), the full [roofing lead generation system](/roofing-lead-generation), or browse all [case studies](/case-studies).",
    },
  ],
  faqs: [
    {
      q: "Should roofers use Facebook instant forms or a landing page?",
      a: "Instant forms usually bring more leads at a lower cost, but with more people who were only curious. A landing page with qualifying questions and phone verification usually costs more per lead and brings stronger leads. Many roofers test both and compare cost per booked inspection.",
    },
    {
      q: "Do Facebook lead ads work for roofing companies?",
      a: "They can. The 15 Facebook and Instagram campaigns in this report produced 7,765 roofing leads at a median of $11.41 per lead. Whether you use Facebook lead forms or a landing page, add a qualifying question such as roof age or damage, and verify phone numbers, so cheap leads do not waste sales time.",
    },
    {
      q: "What is a good cost per lead for roofing Facebook ads?",
      a: "Across our 15 roofing Meta campaigns the median was $11.41 per lead, and 13 of 15 were under $15. Industry benchmarks commonly cited for roofing Facebook leads are around $40 to $80. A good CPL is one that turns into booked inspections and signed jobs at a profitable cost.",
    },
    {
      q: "Why are some roofing leads so much cheaper than others?",
      a: "In our campaigns the lowest costs came with a specific offer (such as $0-down financing), creative with a click-through rate above 2%, intent-based audience targeting and fast launch and iteration.",
    },
    {
      q: "Are cheap roofing leads lower quality?",
      a: "Not necessarily, but cheap leads can be unqualified. Verification (such as OTP phone verification), qualification questions and fast follow-up decide whether low-cost leads turn into appointments.",
    },
    {
      q: "Is cost per lead the best way to measure roofing ads?",
      a: "No. Cost per lead is a starting point; cost per booked inspection and cost per signed job show whether the ads are profitable.",
    },
    {
      q: "Do roofing Facebook leads cost more in Florida than in Texas?",
      a: "In our published campaigns, yes: two Texas campaigns came in at $5.31 and $7.60 per lead, while three Florida campaigns ranged from $11.41 to $22.58. The Florida campaigns used phone verification and city funnels, which raise cost per lead but cut wasted calls. The sample is small.",
    },
  ],
  related: [
    { href: "/facebook-ads-for-roofers", label: "Facebook ads for roofers" },
    { href: "/blog/roofing-lead-follow-up", label: "How to follow up on roofing leads" },
    { href: "/case-studies", label: "All case studies" },
    { href: "/blog/shared-vs-exclusive-roofing-leads", label: "Shared vs exclusive roofing leads" },
    { href: "/verified-roofing-leads", label: "Verified roofing leads" },
  ],
};

export const services = [facebookAdsForRoofers, roofingLeadGeneration, ...servicePages];

export const howToGetRoofingLeads: ContentDoc = {
  slug: "how-to-get-roofing-leads",
  path: "/blog/how-to-get-roofing-leads",
  kind: "article",
  title: "How to Get Roofing Leads: 9 Free and Paid Ways Compared",
  description:
    "How to get roofing leads in 2026: 9 free and paid methods compared by cost, speed and control, with real cost-per-lead data from 18 roofing campaigns.",
  eyebrow: "Roofing lead generation guide",
  h1: "How to Get Roofing Leads: 9 Free and Paid Ways, Compared",
  intro:
    "There is no single best way to get roofing leads. Free methods build trust but grow slowly; paid methods are fast but cost money every month. Here are the nine methods roofing companies use, what each one costs, and how to combine them.",
  published: "2026-11-20",
  updated: "2026-11-30",
  breadcrumbs: [
    { name: "Blog", path: "/blog" },
    { name: "How to Get Roofing Leads", path: "/blog/how-to-get-roofing-leads" },
  ],
  ctaTitle: "Want a roofing lead system you own?",
  shortAnswer:
    "The best way to get roofing leads is to combine free sources (Google Business Profile, reviews, referrals and job-site marketing) with one paid channel you control, such as Meta ads under your own brand. Across our 18 published roofing campaigns, the median cost per lead was $13.40.",
  blocks: [
    { type: "h2", id: "free", text: "Free ways to get roofing leads" },
    { type: "p", text: "Free roofing leads cost time instead of money. They are slower, but they build the reviews and reputation that make every paid channel cheaper." },
    {
      type: "ol",
      items: [
        "**Google Business Profile.** Complete every field, add real job photos weekly and answer every review. It is the free listing that shows in Google Maps for \"roofer near me\" searches.",
        "**Reviews.** Ask every happy customer for a Google review the day the job finishes. Reviews feed your Maps ranking and your ads: in [our Dallas campaign](/case-studies/dallas-roofer-127500-closed-34-installs), ads built around existing reviews led to $127,500 closed.",
        "**Referrals.** Give past customers a simple reason and a simple way to refer neighbors, such as a referral card left at handover.",
        "**Job-site marketing.** Yard signs and door hangers on the streets around each job reach neighbors who just watched your crew work.",
        "**Community groups.** Helpful answers in local Facebook groups and Nextdoor build recognition. Don't spam: share advice and photos.",
      ],
    },
    { type: "h2", id: "paid", text: "Paid ways to get roofing leads" },
    {
      type: "ol",
      items: [
        "**Meta ads (Facebook and Instagram).** Reach homeowners before they search, with an offer and creative you control. Our roofing campaigns ranged from $3.75 to $24 per lead; see the [cost per lead study](/blog/roofing-facebook-ads-cost-per-lead).",
        "**Google Ads and Local Services Ads.** Catch people already searching. Higher intent, higher cost: advertisers pay around $18 to $22 per click for roofing lead keywords (Semrush, November 2026). More in [Google Ads for roofers](/google-ads-for-roofers).",
        "**Buying leads.** Fast, but leads are often shared with other contractors and stop when you stop paying. Compare options in [shared vs exclusive roofing leads](/blog/shared-vs-exclusive-roofing-leads).",
        "**Your own lead generation system.** Ads, landing pages, CRM and follow-up you own, so the assets keep working. This is what we build: [roofing lead generation](/roofing-lead-generation).",
      ],
    },
    { type: "h2", id: "facebook", text: "How to get roofing leads on Facebook" },
    { type: "p", text: "Facebook (and Instagram) leads come from paid Meta ads, not from posting on your page. The roofers in our case studies who got the cheapest leads followed the same four steps:" },
    {
      type: "ol",
      items: [
        "**Run a lead campaign, not a boosted post.** Boosts optimise for likes; lead campaigns optimise for homeowners who fill in a form.",
        "**Lead with a specific offer.** A $0-down financing offer produced [686 homeowner leads in 8 days](/case-studies/texas-roofer-686-leads-8-days-0-down-offer) for a Texas roofer.",
        "**Use real job photos and video.** Creative is what keeps click-through rates above 2% and cost per lead down.",
        "**Verify and follow up instantly.** Phone verification and an automatic text and email within minutes turn leads into inspections.",
      ],
    },
    { type: "p", text: "Across our 18 published roofing campaigns, the median cost per lead was $13.40 ([roofing lead cost report](/roofing-lead-cost-report-2026)). See how the system works in [roofing Facebook ads](/facebook-ads-for-roofers) and [Instagram ads for roofers](/instagram-ads-for-roofers)." },
    { type: "h2", id: "compare", text: "Which method is the best way to get roofing leads?" },
    {
      type: "table",
      caption: "Roofing lead sources compared. Costs are typical ranges; your market will differ.",
      head: ["Method", "Cost", "Speed", "Exclusive?"],
      rows: [
        ["Google Business Profile and reviews", "Free (time)", "Slow", "Yes"],
        ["Referrals and job-site marketing", "Low", "Slow", "Yes"],
        ["Community groups", "Free (time)", "Slow", "Yes"],
        ["Meta ads under your brand", "Ad spend; our median $13.40 per lead", "Fast", "Yes"],
        ["Google Ads / Local Services Ads", "High cost per click", "Fast", "Yes"],
        ["Bought leads", "Per lead, ongoing", "Fast", "Often shared"],
      ],
    },
    { type: "p", text: "For most $1M+ roofing companies, the best mix is free sources for trust plus one paid channel you own for predictable volume. Whatever the source, [follow-up decides whether a lead becomes a job](/blog/roofing-lead-follow-up)." },
    {
      type: "callout",
      title: "Don't forget follow-up",
      text: "The cheapest roofing lead is the one you already paid for. Respond within minutes, verify the number and keep following up. See [roofing CRM automation](/roofing-crm-automation).",
    },
  ],
  faqs: [
    { q: "How do I get free roofing leads?", a: "Through your Google Business Profile, reviews, referrals, yard signs and door hangers around jobs, and helpful posts in local community groups. They take time but cost little." },
    { q: "What is the best way to get roofing leads?", a: "Combine free sources that build trust with one paid channel you control. For many roofers that is Meta ads under their own brand; our 18 published roofing campaigns had a median cost per lead of $13.40." },
    { q: "How do I get roofing leads on Facebook?", a: "Run a Meta lead campaign (not a boosted post) with a specific offer, real job photos or video, phone verification and instant follow-up. Across our 18 published roofing campaigns the median cost per lead was $13.40." },
    { q: "Should I buy roofing leads?", a: "Bought leads are fast but often shared with other roofers and stop when you stop paying. An owned system costs more effort up front but keeps working." },
    { q: "How fast can I get roofing leads?", a: "Paid ads can produce leads within days; one of our campaigns produced 25 leads on its first day. Free methods take weeks to months." },
  ],
  related: [
    { href: "/blog/digital-marketing-for-roofing-companies", label: "Digital marketing for roofing companies" },
    { href: "/roofing-lead-generation", label: "Roofing lead generation system" },
    { href: "/blog/roofing-lead-follow-up", label: "Roofing lead follow-up best practices" },
    { href: "/blog/roofing-advertising-ideas", label: "Roofing advertising ideas" },
    { href: "/blog/roofing-facebook-ads-cost-per-lead", label: "Roofing Facebook ads cost per lead" },
    { href: "/google-ads-for-roofers", label: "Google Ads for roofers" },
  ],
};

export const roofingAdvertisingIdeas: ContentDoc = {
  slug: "roofing-advertising-ideas",
  path: "/blog/roofing-advertising-ideas",
  kind: "article",
  title: "12 Roofing Advertising Ideas That Get Homeowners to Call",
  description:
    "12 roofing advertising ideas that work in 2026: offers, video ads, review-led ads, storm campaigns and more, with real results from roofing campaigns.",
  eyebrow: "Roofing advertising ideas",
  h1: "12 Roofing Advertising Ideas That Get Homeowners to Call",
  intro:
    "Most roofing ads look the same: a stock photo and \"free inspection\". These ideas are built to stand out, and several come straight from campaigns we've run, with the numbers linked.",
  published: "2026-11-20",
  updated: "2026-12-25",
  breadcrumbs: [
    { name: "Blog", path: "/blog" },
    { name: "Roofing Advertising Ideas", path: "/blog/roofing-advertising-ideas" },
  ],
  ctaTitle: "Want these ideas built and run for you?",
  shortAnswer:
    "The roofing advertising ideas that work best lead with a specific offer such as financing, use real job footage instead of stock photos, build on your reviews, retarget people who visited, and send every click to a matching landing page with follow-up within minutes. Judge each roofing ad by cost per signed job.",
  blocks: [
    {
      type: "p",
      text: "Looking for the service rather than ideas? See [roofing advertising](/roofing-ads): Facebook, Instagram and Google ads run under your own name, with real campaign costs.",
    },
    { type: "h2", id: "at-a-glance", text: "12 roofing advertising ideas at a glance" },
    {
      type: "table",
      caption: "Each idea is explained below, with the published result behind it where there is one.",
      head: ["Idea", "Type", "Best for"],
      rows: [
        ["1. Financing offers", "Offer", "Roof replacements that homeowners put off because of cost"],
        ["2. Answer the fear, not the feature", "Offer", "Homeowners worried about price, mess or being upsold"],
        ["3. A specific inspection promise", "Offer", "Standing out from every other free inspection ad"],
        ["4. Owner-to-camera video", "Creative", "Building trust with people who have never heard of you"],
        ["5. Before and after", "Creative", "Showing the result in seconds"],
        ["6. Crew at work", "Creative", "Proving the work is real and local"],
        ["7. Review-led ads", "Creative", "Companies with strong Google reviews"],
        ["8. Test several angles", "Creative", "Finding the ad that keeps cost per lead low"],
        ["9. Instagram Reels and Stories", "Channel", "Reaching homeowners with vertical video"],
        ["10. Storm-response campaigns", "Timing", "The days after hail or wind in your area"],
        ["11. Retargeting", "Channel", "People who watched or visited but did not book"],
        ["12. Neighborhood targeting around jobs", "Timing", "Streets where your crew is working now"],
      ],
    },
    { type: "h2", id: "offers", text: "Offer ideas" },
    {
      type: "ol",
      items: [
        "**Financing offers.** A $0-down, 0%-for-12-months offer took a Texas roofer from zero leads to [686 in 8 days](/case-studies/texas-roofer-686-leads-8-days-0-down-offer). Financing offers need the lender's terms and required disclosures.",
        "**Answer the fear, not the feature.** Speak to what worries homeowners (cost, mess, being upsold) instead of listing roofing materials.",
        "**A specific inspection promise.** Replace \"free inspection\" with something concrete, such as a photo report of the roof sent the same day.",
      ],
    },
    { type: "h2", id: "creative", text: "Creative ideas" },
    {
      type: "ol",
      items: [
        "**Owner-to-camera video.** A short vertical video of the owner explaining the offer builds trust fast.",
        "**Before and after.** Drone shots of the old and new roof on the same house.",
        "**Crew at work.** Real crews on real roofs beat stock photos every time.",
        "**Review-led ads.** In [Dallas](/case-studies/dallas-roofer-127500-closed-34-installs), ads built around the company's Google reviews and local reputation led to $127,500 closed and 34 installs.",
        "**Test several angles.** Run multiple creatives and keep only the ones that hold a click-through rate above 2%, as most of our lowest-cost campaigns did. More in [roofing ads](/roofing-ad-creatives).",
      ],
    },
    { type: "h2", id: "channels", text: "Channel and timing ideas" },
    {
      type: "ol",
      items: [
        "**Instagram Reels and Stories.** Vertical video placements inside your Meta campaigns: [Instagram ads for roofers](/instagram-ads-for-roofers).",
        "**Storm-response campaigns.** Prepared creative that launches within hours after hail or wind in your service area: [storm damage leads](/storm-damage-leads).",
        "**Retargeting.** Show follow-up ads to homeowners who watched your video or visited your page but didn't book.",
        "**Neighborhood targeting around jobs.** Advertise to the streets around a current job while the crew is there.",
      ],
    },
    { type: "h2", id: "retargeting", text: "Roofing retargeting ads: the second chance most roofers skip" },
    {
      type: "p",
      text: "Most homeowners do not book on their first visit. Retargeting shows a follow-up ad to people who already watched your video, visited your page or opened your form but did not finish. Because they already know your name, these ads usually need a smaller budget than your main campaign.",
    },
    {
      type: "ol",
      items: [
        "**Install the Meta pixel and conversion tracking** on your website and landing pages before you launch anything.",
        "**Build audiences** from video viewers, page visitors and people who opened the form but did not submit it, limited to your service area.",
        "**Change the message.** Show reviews, a before and after or your financing offer, not the same ad again.",
        "**Cap the window** to recent visitors so the ad reaches people who are still deciding.",
        "**Exclude people who already booked** so you do not pay to reach your own customers.",
      ],
    },
    { type: "h2", id: "examples", text: "Roofing ad examples from real campaigns" },
    {
      type: "table",
      caption: "Ads from published roofing campaigns. Each links to the case study with its full numbers.",
      head: ["Ad", "What it offered", "Result"],
      rows: [
        ["[Texas financing ad](/case-studies/texas-roofer-686-leads-8-days-0-down-offer)", "$0 down and 0% interest on a new roof", "686 homeowner leads in 8 days at $5.31 each"],
        ["[Texas landing page campaign](/case-studies/texas-850-roofing-leads-8-days-7-60)", "One offer sent to a matching landing page", "850 leads in 8 days at $7.60 each, 3.79% click-through rate"],
        ["[Dallas authority ads](/case-studies/dallas-roofer-127500-closed-34-installs)", "Ads built on the company's strong Google reviews", "$127,500 closed and 34 installs in about 60 days"],
      ],
    },

    { type: "h2", id: "cost", text: "How much does roofing advertising cost?" },
    {
      type: "p",
      text: "You set the budget. What each lead costs depends on the offer, the creative and how strictly leads are verified. Across 18 published roofing campaigns on Facebook and Instagram, our cost per lead ranged from $3.75 to $24, with a median of $13.40. The full data is in the [roofing lead cost report](/roofing-lead-cost-report-2026).",
    },
    {
      type: "table",
      caption: "Published campaigns. Results vary by market, offer and follow-up.",
      head: ["Idea used", "Result", "Cost per lead", "Source"],
      rows: [
        ["Financing offer ($0 down)", "686 homeowner leads in 8 days", "$5.31", "[Case study](/case-studies/texas-roofer-686-leads-8-days-0-down-offer)"],
        ["High click-through creative (3.79%)", "850 website leads in 8 days", "$7.60", "[Case study](/case-studies/texas-850-roofing-leads-8-days-7-60)"],
        ["Review-led ads (Dallas)", "$127,500 closed, 34 installs", "Not published", "[Case study](/case-studies/dallas-roofer-127500-closed-34-installs)"],
        ["Off-season campaign", "1,865 leads, October to January", "$5.24", "[Case study](/case-studies/1865-roofing-leads-5-24-cpl-oct-jan)"],
      ],
    },
    { type: "h2", id: "first", text: "Which roofing advertising idea should you run first?" },
    {
      type: "ol",
      items: [
        "**Start with one offer.** Financing or a specific inspection promise, not three offers at once.",
        "**Film three short videos.** The owner to camera, a crew at work and a before and after.",
        "**Send clicks to one matching page** with a short form and a tappable phone number.",
        "**Call every lead within minutes** and track booked inspections, not just leads.",
        "**After two weeks, keep the best ad** and replace the weakest with a new angle.",
      ],
    },
    {
      type: "p",
      text: "For free posts between campaigns, see [social media marketing for roofers](/blog/social-media-marketing-for-roofers), which has 10 post ideas and a weekly plan.",
    },
    {
      type: "callout",
      title: "Every idea needs a landing page and follow-up",
      text: "Great ads fail when the click lands on a slow homepage or the lead waits hours for a call. Pair ads with [roofing landing pages](/roofing-landing-pages) and [automated follow-up](/roofing-crm-automation).",
    },
  ],
  faqs: [
    { q: "What is the best way to advertise a roofing company?", a: "Lead with a specific offer, use real job footage and reviews, run ads on Meta or Google under your own brand, and send clicks to a matching landing page with fast follow-up." },
    { q: "Do financing offers work in roofing ads?", a: "They can. In our Texas campaign a $0-down, 0%-for-12-months offer produced 686 homeowner leads in 8 days. Financing offers require the lender's terms and disclosures." },
    { q: "Should roofing ads use video?", a: "Yes, short vertical video works well on Instagram Reels, Facebook and TikTok. Real crews, before-and-after footage and owner-to-camera clips perform better than stock imagery." },
    { q: "How much does roofing advertising cost?", a: "You set the budget. Across 18 published roofing campaigns on Facebook and Instagram, our cost per lead ranged from $3.75 to $24, with a median of $13.40, depending on the market, the offer and whether phone numbers are verified." },
    { q: "What should a roofing ad say?", a: "One clear offer, who it is for and what happens next. Speak to what homeowners worry about, such as cost, mess or being upsold, and show a real crew, roof or review instead of stock images." },
    { q: "What are good roofing ad examples?", a: "A financing offer such as $0 down and 0% interest, which brought a Texas roofer 686 leads in 8 days; a single offer sent to a matching landing page, which brought 850 leads in 8 days; and ads built on strong local reviews, which helped a Dallas roofer close $127,500." },
    { q: "How do I know if a roofing ad is working?", a: "Track click-through rate, cost per lead and, most importantly, cost per booked inspection and signed job." },
  ],
  related: [
    { href: "/blog/digital-marketing-for-roofing-companies", label: "Digital marketing for roofing companies" },
    { href: "/roofing-ad-creatives", label: "Roofing ads and creatives" },
    { href: "/blog/how-to-get-roofing-leads", label: "How to get roofing leads" },
    { href: "/instagram-ads-for-roofers", label: "Instagram ads for roofers" },
    { href: "/storm-damage-leads", label: "Storm damage leads" },
    { href: "/blog/social-media-marketing-for-roofers", label: "Social media marketing for roofers" },
  ],
};


export const roofingLeadsCost: ContentDoc = {
  slug: "how-much-do-roofing-leads-cost",
  path: "/blog/how-much-do-roofing-leads-cost",
  kind: "article",
  title: "Roofing Leads Prices: What Roofing Leads Cost in 2027",
  description:
    "Roofing leads prices by source: own Facebook ads $3.75 to $24 (median $13.40, 18 campaigns), Google clicks $18 to $42, vendors about $55. See all models.",
  eyebrow: "Roofing lead pricing",
  h1: "How Much Do Roofing Leads Cost? Roofing Leads Prices by Source",
  intro:
    "Roofing lead prices vary more by source than by market. Here is what each source costs, using our own campaign data, Semrush click prices and published vendor prices, with links so you can check every number.",
  published: "2026-11-23",
  updated: "2027-01-02",
  breadcrumbs: [
    { name: "Blog", path: "/blog" },
    { name: "How Much Do Roofing Leads Cost?", path: "/blog/how-much-do-roofing-leads-cost" },
  ],
  ctaTitle: "Want to know what leads would cost in your market?",
  shortAnswer:
    "Roofing leads typically cost $4 to $25 each from your own Facebook and Instagram ads (median $13.40 across our 18 published campaigns), around $55 each from exclusive pay-per-lead vendors, and $18 to $42 per click on Google before a single form is filled. The number that matters most is cost per signed job.",
  blocks: [
    { type: "h2", id: "by-source", text: "Roofing lead cost by source" },
    {
      type: "table",
      caption: "Typical roofing lead costs by source. Sources linked in the text below.",
      head: ["Source", "Typical cost", "Exclusive?", "Notes"],
      rows: [
        ["Your own Meta ads (Facebook and Instagram)", "$3.75 to $24 per lead (median $13.40)", "Yes", "Our 18 published campaigns, 11,190 leads"],
        ["Google Ads", "$18 to $42 per click", "Yes", "Semrush CPC, Nov 2026; cost per lead is higher than per click"],
        ["Exclusive pay-per-lead vendors", "Around $55 per lead", "Yes", "Published Texas vendor price"],
        ["Shared lead sellers", "Varies", "No", "Same homeowner sold to several roofers"],
        ["Referrals, reviews, yard signs", "Free (time)", "Yes", "Slow but high trust"],
      ],
    },
    { type: "h2", id: "facebook", text: "Facebook and Instagram ads" },
    {
      type: "p",
      text: "Across our 18 published roofing campaigns and 11,190 leads on Meta, cost per lead ranged from $3.75 to $24 with a median of **$13.40**. Phone-verified campaigns had a median of $14.80 per lead and standard campaigns $5.31. The lowest costs came with a specific offer, creative holding a click-through rate above 2%, and fast follow-up. Every campaign is linked in the [roofing lead cost report](/roofing-lead-cost-report-2026); an earlier look at 15 of them is in the [roofing Facebook ads cost per lead study](/blog/roofing-facebook-ads-cost-per-lead).",
    },
    { type: "h2", id: "google", text: "Google Ads" },
    {
      type: "p",
      text: "Semrush data from November 2026 puts the average cost per click at **$22.36** for \"roofing leads\", **$42.46** for \"roofing leads texas\" and **$18.77** for \"google ads for roofers\". Only some clicks become leads, so cost per lead on Google is usually several times the click price. More in [Google Ads for roofers](/google-ads-for-roofers) and [Facebook ads vs Google Ads for roofers](/facebook-ads-vs-google-ads-for-roofers).",
    },
    { type: "h2", id: "vendors", text: "Pay-per-lead vendors" },
    {
      type: "p",
      text: "Exclusive pay-per-lead vendors publish prices around **$55 per lead** (for example, [99 Calls Texas roofing leads](https://99calls.com/locations/Texas/Roofing-Leads.htm)). Shared leads are cheaper per lead but go to several contractors at once. See [shared vs exclusive roofing leads](/blog/shared-vs-exclusive-roofing-leads).",
    },
    { type: "h2", id: "pricing-models", text: "Roofing lead generation pricing models" },
    {
      type: "p",
      text: "Roofing lead generation is sold in four ways. The model decides who carries the risk, so compare the cost per signed job, not the headline price.",
    },
    {
      type: "table",
      caption: "How roofing lead generation is priced",
      head: ["Model", "What you pay for", "Who carries the risk", "Ask before you buy"],
      rows: [
        ["Pay per lead", "Each lead delivered (about $55 in published Texas vendor prices)", "You: bad leads still cost money", "Is the lead exclusive? What is the return policy for wrong numbers?"],
        ["Pay per appointment", "Each inspection booked for you", "Shared: you pay only for booked time", "What counts as a valid appointment, and who confirms it?"],
        ["Pay per close", "A share of the job value or a fixed fee per signed job", "Mostly the vendor, so the price per job is higher", "How is a close defined and tracked, and for how long does the fee apply?"],
        ["Agency plus ad spend", "Ad spend paid to Meta or Google, plus a management fee", "You pay for spend; the agency earns its fee on results", "Who owns the ad account, pages and leads if you stop?"],
      ],
    },
    {
      type: "p",
      text: "More on each model in [pay per lead roofing](/pay-per-lead-roofing) and [exclusive roofing leads](/exclusive-roofing-leads).",
    },
    { type: "h2", id: "agency-pricing", text: "Roofing marketing agency pricing" },
    {
      type: "p",
      text: "Roofing marketing agencies usually charge a monthly management fee on top of the ad spend you pay to Meta or Google. Because the fee depends on the number of markets and locations, many agencies, including us, do not publish a price list. Ask for the terms in writing instead. Ours are a 90-day written agreement with growth milestones, and if the milestones are not hit we keep working with no management fee until they are (see [about Roofing Systems Co.](/about)).",
    },
    { type: "h2", id: "per-job", text: "Cost per signed job matters more" },
    {
      type: "p",
      text: "A cheap lead that never answers costs more than an expensive one that books. Track cost per inspection and per signed job. In [our Dallas campaign](/case-studies/dallas-roofer-127500-closed-34-installs), the result that mattered was **$127,500 closed and 34 installs** in about 60 days. [Phone verification](/verified-roofing-leads) and [fast follow-up](/blog/roofing-lead-follow-up) are what turn cheap leads into jobs. To run your own numbers, use the [roofing lead cost calculator](/roofing-lead-cost-calculator).",
    },
    {
      type: "callout",
      title: "Lowering your cost per lead",
      text: "Use a specific offer, real job creative, verified forms and instant follow-up. We build all four as one system: [roofing lead generation](/roofing-lead-generation).",
    },
  ],
  faqs: [
    { q: "How much does a roofing lead cost?", a: "From your own Facebook and Instagram ads, typically $4 to $25 (median $13.40 across our 18 published campaigns). Exclusive pay-per-lead vendors publish prices around $55. Google clicks alone cost $18 to $42." },
    { q: "Are cheaper roofing leads worse?", a: "Not necessarily. Cheap leads can be unqualified, but verification, qualifying questions and fast follow-up decide whether they turn into inspections." },
    { q: "Why are roofing leads more expensive in Texas?", a: "Competition. Semrush shows a $42.46 cost per click for \"roofing leads texas\", about double the national figure for \"roofing leads\". Our own Texas Meta campaigns still came in at $5.31 and $7.60 per lead." },
    { q: "Are roofing leads worth it?", a: "They are worth it when your cost per signed job stays well below the profit on a roof. Work it out as cost per lead divided by your close rate. For scale, a Dallas roofer in our case studies closed $127,500 from 34 installs, about $3,750 per job, so the cost to win each job has to stay well under that." },
    { q: "How much do shared vs exclusive roofing leads cost?", a: "Exclusive pay-per-lead vendors publish prices around $55 per lead. Shared leads cost less per lead but go to several roofers at once. Leads from your own Facebook and Instagram ads cost $3.75 to $24 in our 18 published campaigns, with a median of $13.40, and are exclusive to you." },
    { q: "What is the average cost of a roofing lead in 2026?", a: "Across 18 published roofing campaigns and 11,190 leads from Roofing Systems Co., the median cost per lead was $13.40, with a range of $3.75 to $24. Phone-verified campaigns had a median of $14.80 and standard campaigns $5.31. The full data is in the Roofing Lead Cost Report 2026." },
    { q: "How is roofing lead generation priced?", a: "Four ways: pay per lead (about $55 each in published Texas vendor prices), pay per appointment, pay per close (a share of the job or a fixed fee per signed job) and agency management fee plus ad spend. Compare them by cost per signed job." },
    { q: "What do roofing marketing agencies charge?", a: "Most charge a monthly management fee plus the ad spend you pay to Meta or Google. Fees depend on markets and locations, so many agencies quote after a call. Ask who owns the ad account and leads, and what happens if agreed results are not met." },
    { q: "What is a good cost per lead for roofing?", a: "One that produces booked inspections and signed jobs at a profit. As a benchmark, our 18 published roofing campaigns had a median of $13.40 per lead." },
  ],
  related: [
    { href: "/roofing-lead-cost-calculator", label: "Roofing lead cost calculator" },
    { href: "/roofing-lead-cost-report-2026", label: "Roofing lead cost report 2026" },
    { href: "/blog/shared-vs-exclusive-roofing-leads", label: "Shared vs exclusive roofing leads" },
    { href: "/blog/roofing-facebook-ads-cost-per-lead", label: "Roofing Facebook ads cost per lead study" },
    { href: "/roofing-leads-texas", label: "Roofing leads in Texas" },
    { href: "/google-ads-for-roofers", label: "Google Ads for roofers" },
  ],
};

export const chooseLeadGenCompany: ContentDoc = {
  slug: "how-to-choose-a-roofing-lead-generation-company",
  path: "/blog/how-to-choose-a-roofing-lead-generation-company",
  kind: "article",
  title: "How to Choose a Roofing Lead Generation Company",
  description:
    "Comparing roofing lead generation companies? Ask these 10 questions about exclusivity, verification, data ownership, proof and contracts before you sign.",
  eyebrow: "Roofing lead generation companies",
  h1: "How to Choose a Roofing Lead Generation Company: 10 Questions to Ask",
  intro:
    "Roofing lead generation companies range from lead sellers to full-service agencies. Some are excellent; some resell the same homeowner to five roofers. These 10 questions separate them quickly.",
  published: "2026-11-23",
  updated: "2026-11-30",
  breadcrumbs: [
    { name: "Blog", path: "/blog" },
    { name: "Choosing a Roofing Lead Generation Company", path: "/blog/how-to-choose-a-roofing-lead-generation-company" },
  ],
  ctaTitle: "Want our answers to all 10 questions?",
  shortAnswer:
    "Choose a roofing lead generation company that gives you exclusive leads, verifies phone numbers, lets you own the pages and data, shows real campaign numbers, measures cost per signed job and doesn't lock you into a long contract.",
  blocks: [
    { type: "h2", id: "types", text: "The four types of roofing lead generation companies" },
    {
      type: "ul",
      items: [
        "**Shared lead sellers:** sell each homeowner to several roofers. Cheap per lead, high competition per lead.",
        "**Exclusive pay-per-lead vendors:** one roofer per lead, priced per lead (around $55 in published Texas prices). You still rent the leads.",
        "**Marketing agencies:** run ads in your name. Quality depends on whether they also handle pages, follow-up and qualification.",
        "**System builders:** build ads, pages, CRM and follow-up you own. More setup, but the assets keep working. This is what we do: [roofing lead generation](/roofing-lead-generation).",
      ],
    },
    { type: "h2", id: "questions", text: "10 questions to ask before you sign" },
    {
      type: "ol",
      items: [
        "**Are the leads exclusive to my company?** If not, you are competing on every call. See [shared vs exclusive](/blog/shared-vs-exclusive-roofing-leads).",
        "**How do you verify leads?** Look for phone verification (OTP) and qualifying questions: [verified roofing leads](/verified-roofing-leads).",
        "**Who owns the ads, landing pages and customer data?** If you leave, what stays with you?",
        "**Can you show real roofing campaign numbers?** Ask for cost per lead, lead volume and ideally closed revenue. Ours are public: [case studies](/case-studies).",
        "**What does a lead cost, and what does a signed job cost?** Cost per job is the real number. Benchmarks in [how much roofing leads cost](/blog/how-much-do-roofing-leads-cost).",
        "**How fast is the first contact?** Leads should get a text and email within minutes: [lead follow-up](/blog/roofing-lead-follow-up).",
        "**What offer and creative will you run?** A specific offer beats \"free inspection\": [roofing ads](/roofing-ad-creatives).",
        "**Do you work in my market?** Ask for results near you, for example [Texas](/roofing-leads-texas) or [Florida](/roofing-leads-florida).",
        "**How long is the contract?** Prefer written performance terms over long lock-ins.",
        "**What do the weekly reports show?** Inspections and jobs, not just clicks and impressions.",
      ],
    },
    { type: "h2", id: "red-flags", text: "Red flags" },
    {
      type: "ul",
      items: [
        "No real numbers, only testimonials.",
        "Leads delivered by spreadsheet or email with no CRM.",
        "Unclear whether leads are shared.",
        "Guarantees of a number of jobs (nobody controls whether homeowners buy).",
      ],
    },
    {
      type: "callout",
      title: "How we answer these questions",
      text: "Exclusive leads under your brand, OTP verification, assets you own, public case studies and a 90-day written agreement. See [exclusive roofing leads](/) or the full [list of services](/services).",
    },
  ],
  faqs: [
    { q: "What is the best roofing lead generation company?", a: "The best one for you gives exclusive, verified leads, lets you own the assets, shows real campaign numbers and measures cost per signed job. Use the 10 questions above to compare." },
    { q: "Which roofing lead generation companies should I compare?", a: "Compare four types: shared marketplaces such as Angi, HomeAdvisor and Thumbtack; exclusive lead vendors such as 99 Calls; Google Local Services Ads; and owned systems such as Roofing Systems Co. Judge each by exclusivity, verification, total cost, published results and who owns the data." },
    { q: "Should I buy leads or build my own system?", a: "Buying leads is faster to start; an owned system costs more effort up front but keeps working and the leads are exclusive. Many roofers start with one and move to the other." },
    { q: "How much do roofing lead generation companies charge?", a: "Pay-per-lead vendors price per lead (around $55 in published Texas prices); agencies usually charge a management fee plus ad spend. Our own Meta campaigns had a median ad cost of $13.40 per lead across 18 published campaigns." },
  ],
  related: [
    { href: "/", label: "Exclusive roofing leads" },
    { href: "/roofing-lead-generation", label: "Roofing lead generation system" },
    { href: "/blog/how-much-do-roofing-leads-cost", label: "How much do roofing leads cost?" },
    { href: "/case-studies", label: "Case studies" },
  ],
};


export const digitalMarketingRoofing: ContentDoc = {
  slug: "digital-marketing-for-roofing-companies",
  path: "/blog/digital-marketing-for-roofing-companies",
  kind: "article",
  title: "Digital Marketing for Roofers and Roofing Companies (2027)",
  description:
    "Digital marketing for roofers and roofing companies: the services we run, our 90-day process, real campaign results and costs, and where to start.",
  eyebrow: "Digital marketing for roofers",
  h1: "Digital Marketing for Roofers and Roofing Companies: What Works in 2027",
  intro:
    "Roofers hear a lot of advice about digital marketing. This guide compares the channels that actually bring roofing leads, what each one costs, and how to tell whether it is working, using numbers from roofing campaigns we have run.",
  published: "2026-11-24",
  updated: "2027-01-01",
  breadcrumbs: [
    { name: "Blog", path: "/blog" },
    { name: "Digital Marketing for Roofing Companies", path: "/blog/digital-marketing-for-roofing-companies" },
  ],
  ctaTitle: "Want a digital marketing plan for your roofing company?",
  shortAnswer:
    "Digital marketing for roofers works best as one system: Facebook, Instagram or Google ads that reach homeowners in your area, a landing page that matches the ad, phone verification, follow-up within minutes and a CRM that tracks every lead to a signed job. Our published campaigns produced roofing leads at $3.75 to $24 each.",
  blocks: [
    { type: "h2", id: "services", text: "Our digital marketing services for roofers" },
    {
      type: "table",
      caption: "What we run for roofing companies. Each part is explained on its own page.",
      head: ["Service", "What you get", "Details"],
      rows: [
        ["Facebook and Instagram ads", "Campaigns under your company name with offers and video from your real jobs", "[Facebook ads for roofers](/facebook-ads-for-roofers)"],
        ["Google Ads", "Search campaigns on urgent repair and replacement searches in your area", "[Google Ads for roofers](/google-ads-for-roofers)"],
        ["Landing pages", "One page per offer with proof near the form and tap-to-call", "[Roofing landing pages](/roofing-landing-pages)"],
        ["Lead verification", "Phone numbers checked with a one-time code before they reach your team", "[Verified roofing leads](/verified-roofing-leads)"],
        ["Follow-up and CRM", "Text and email within minutes and a pipeline to the signed job", "[Roofing CRM automation](/roofing-crm-automation)"],
        ["SEO and Google Business Profile", "Service and city pages, reviews and a complete profile", "[Roofing SEO](/roofing-seo)"],
      ],
    },

    { type: "h2", id: "results", text: "Digital marketing results for roofing companies" },
    {
      type: "table",
      caption: "Published roofing campaigns. Each line links to the full case study with its numbers.",
      head: ["Campaign", "Result"],
      rows: [
        ["[Texas roofer, $0-down financing offer](/case-studies/texas-roofer-686-leads-8-days-0-down-offer)", "686 homeowner leads in 8 days at $5.31 each"],
        ["[Texas roofer, landing page campaign](/case-studies/texas-850-roofing-leads-8-days-7-60)", "850 leads in 8 days at $7.60 each"],
        ["[Off-season campaign](/case-studies/1480-roofing-leads-4-77-cpl)", "1,480 roofing leads at $4.77 each"],
        ["[Florida, Miami, Tampa and Orlando](/case-studies/florida-295-verified-roofing-leads-miami-tampa-orlando)", "295 phone-verified leads"],
        ["[Dallas roofer](/case-studies/dallas-roofer-127500-closed-34-installs)", "$127,500 closed and 34 installs in about 60 days"],
        ["[Florida roofing company](/case-studies/florida-roofer-111k-31-days)", "$111,200 in won revenue in 31 days, tracked in the CRM"],
      ],
    },

    { type: "h2", id: "process", text: "How we run digital marketing for a roofing company" },
    {
      type: "ol",
      items: [
        "**Days 1 to 7: market and offer.** Your service area, current lead sources and the jobs you want more of, then one offer homeowners act on.",
        "**Days 8 to 14: build.** Ad creative from your real jobs, a landing page for the offer, phone verification and follow-up texts and emails.",
        "**Days 15 to 30: launch.** Facebook and Instagram first, Google Ads on urgent searches if they fit. Every lead gets a reply within minutes.",
        "**Days 31 to 60: improve.** Weekly reviews of cost per lead, booked inspections and close rate; budget moves to what books.",
        "**Days 31 to 90: free channels.** Google Business Profile, review requests and SEO pages for your main services and cities.",
        "**Day 90: review.** Signed jobs and revenue against the goal, then the plan for the next quarter. The full plan is on [digital marketing services for roofers](/digital-marketing-for-roofers).",
      ],
    },
    {
      type: "callout",
      title: "Want this run for your roofing company?",
      text: "Tell us your service area and the jobs you want more of, and we will show you the plan, the offer and the budget we would start with. [Book a call](/contact) or message us on WhatsApp.",
    },

    { type: "h2", id: "what-it-includes", text: "What digital marketing for roofers includes" },
    {
      type: "ul",
      items: [
        "**Google Business Profile and reviews.** The listing homeowners see in Google Maps. Free, slow to build, and a trust signal for everything else.",
        "**Website and landing pages.** Your website explains the company; [roofing landing pages](/roofing-landing-pages) turn ad clicks into booked inspections.",
        "**Paid social (Facebook and Instagram).** Reaches homeowners before they search, with offers and video from your real jobs.",
        "**Search ads.** Google Ads and Local Services Ads catch people already searching for a roofer, at a higher cost per click.",
        "**Follow-up and CRM.** Instant text and email, reminders and a pipeline from first click to signed contract.",
        "**Email and SMS to past customers and estimates.** Reviews, referrals and old estimates that can still turn into jobs.",
      ],
    },

    { type: "h2", id: "channels", text: "Roofing marketing channels compared" },
    {
      type: "table",
      caption: "Typical costs by channel. Meta figures are from our 18 published roofing campaigns; Google and vendor figures are cited in our cost guide.",
      head: ["Channel", "Best for", "Speed", "Typical cost"],
      rows: [
        ["Facebook and Instagram ads", "Steady homeowner leads, replacement and financing offers", "Days", "$3.75 to $24 per lead (median $13.40)"],
        ["Google Ads", "Urgent repair and replacement searches", "Days", "$18 to $42 per click"],
        ["Exclusive pay-per-lead vendors", "Quick volume without running ads", "Days", "Around $55 per lead"],
        ["Google Business Profile and reviews", "Local trust and map listings", "Months", "Free (time)"],
        ["Referrals and past customers", "High-trust jobs", "Ongoing", "Free (time)"],
      ],
    },
    {
      type: "p",
      text: "Sources and detail for every figure are in [how much roofing leads cost](/blog/how-much-do-roofing-leads-cost) and the [roofing lead cost report](/roofing-lead-cost-report-2026), which covers 18 published campaigns.",
    },

    { type: "h2", id: "paid-social", text: "Paid social: where most of our roofing leads come from" },
    {
      type: "p",
      text: "Facebook and Instagram reach homeowners before they start comparing roofers, so the offer and the creative do the selling. Campaigns we have run produced [1,480 roofing leads at $4.77 each](/case-studies/1480-roofing-leads-4-77-cpl) over five months and [686 leads in 8 days](/case-studies/texas-roofer-686-leads-8-days-0-down-offer) for a Texas roofer with a $0-down financing offer. See how the system is built in [Facebook ads for roofers](/facebook-ads-for-roofers). For free posts as well as paid ads, see [social media marketing for roofers](/blog/social-media-marketing-for-roofers).",
    },

    { type: "h2", id: "search", text: "Search: Google Business Profile and Google Ads" },
    {
      type: "p",
      text: "Search catches homeowners who already need a roofer. A complete Google Business Profile with photos and recent reviews costs nothing but time. Google Ads and Local Services Ads cost more per click and are capped by how many people search, so they work best for urgent repairs. Our [Google Ads for roofers](/google-ads-for-roofers) guide covers campaign types and costs.",
    },

    { type: "h2", id: "pages", text: "Your website and landing pages" },
    {
      type: "p",
      text: "A roofing website builds trust and supports search. Paid traffic converts better on a landing page with one offer, proof near the form, tap-to-call and a short qualifying form. Pages like these powered [850 leads in 8 days at $7.60](/case-studies/texas-850-roofing-leads-8-days-7-60) for a Texas roofer.",
    },

    { type: "h2", id: "follow-up", text: "Follow-up and CRM: where the money is made" },
    {
      type: "p",
      text: "Most roofing leads are lost after they come in. An instant reply, reminders and a CRM that tracks each lead to a signed job turn the same ad spend into more revenue. For a Florida roofing company, the CRM showed [$111,200 in won revenue in 31 days](/case-studies/florida-roofer-111k-31-days). See [roofing CRM automation](/roofing-crm-automation).",
    },

    { type: "h2", id: "email", text: "Email marketing for roofing companies" },
    {
      type: "p",
      text: "Email is the cheapest channel a roofer has, because it goes to people who already know you: past customers, open estimates and leads who did not book. It will not replace ads for new homeowners, but it turns leads and jobs you already paid for into more work.",
    },
    {
      type: "ol",
      items: [
        "**Estimate follow-up.** A short sequence after every quote: a thank-you with the estimate attached, a reminder a few days later, and a last check-in before the price or offer expires.",
        "**Review request.** Sent the day the job is finished, with a direct link to your Google Business Profile.",
        "**Referral ask.** A few weeks after the job, once the homeowner is happy: who else on the street might need a roof checked?",
        "**Storm notice.** After hail or high winds in your area, a plain note offering an inspection to past customers and open leads.",
        "**Seasonal check-in.** Once or twice a year: gutter cleaning, a roof check before storm season or a financing offer.",
      ],
    },
    {
      type: "p",
      text: "Send only to people who gave you their email, and follow the US CAN-SPAM Act: an honest subject line, your business's physical address, and a working unsubscribe link in every marketing email. A [roofing CRM](/roofing-crm-automation) can send these automatically from each lead's stage, and [lead follow-up](/blog/roofing-lead-follow-up) covers the first minutes after a new lead arrives.",
    },

    { type: "h2", id: "content", text: "Content marketing for roofing companies" },
    {
      type: "ul",
      items: [
        "**Answer homeowners' questions.** Pages on roof replacement cost, repair or replace, insurance claims and financing match what homeowners search before they call.",
        "**Show real jobs.** Before-and-after photos, short videos from the crew and written project stories with the town name build trust faster than stock images.",
        "**Reuse one job many ways.** One finished roof can become a project page, a social post, an ad creative and a line in your next email.",
        "**Keep it local.** Name the areas you serve and the storms that hit them, as our city pages do for [Nashville](/roofing-leads/nashville-tn) and [Miami](/roofing-leads/miami-fl).",
      ],
    },
    {
      type: "p",
      text: "Content supports [roofing SEO](/roofing-seo) and gives your ads something worth clicking. For post ideas, see [social media marketing for roofers](/blog/social-media-marketing-for-roofers).",
    },

    { type: "h2", id: "options", text: "Digital marketing options for roofers: where to start" },
    {
      type: "table",
      caption: "Where to start depends on what you already have, not on which channel is popular.",
      head: ["Your situation", "Start with", "Then add"],
      rows: [
        ["No reviews, thin Google Business Profile", "Reviews after every job and a complete profile", "A simple website with one page per service"],
        ["Website but few leads", "Paid social with one clear offer and a matching [landing page](/roofing-landing-pages)", "Retargeting and follow-up on old estimates"],
        ["Leads come in but few close", "Faster follow-up and a CRM that tracks each lead to a signed job", "Phone verification to cut fake numbers"],
        ["Steady leads, want more volume", "More creative and new offers on [Facebook ads for roofers](/facebook-ads-for-roofers)", "[Google Ads for roofers](/google-ads-for-roofers) for urgent repair searches"],
        ["Want organic traffic for the long run", "[Roofing SEO](/roofing-seo): service and city pages, reviews, links", "Content that answers homeowners' questions"],
      ],
    },
    {
      type: "p",
      text: "Budgets in our published roofing campaigns ranged from **$93 for a single day** to **$24,902** for a pay-per-lead agency, so a test does not need a large budget. If you would rather have it done for you, see our [digital marketing services for roofers](/digital-marketing-for-roofers).",
    },
    { type: "h2", id: "measure", text: "How to measure roofing digital marketing" },
    {
      type: "ol",
      items: [
        "**Cost per lead.** Useful for comparing ads, but never the whole story.",
        "**Contact rate.** How many leads your team actually reaches. Phone verification raises it.",
        "**Cost per booked inspection.** The first number that shows real demand.",
        "**Cost per signed job.** The number that decides whether marketing pays.",
        "**Revenue by source.** Which channel, ad and page produced the jobs, tracked in your CRM.",
      ],
    },

    { type: "h2", id: "agency", text: "Choosing a digital marketing agency for roofers" },
    {
      type: "p",
      text: "Ask who owns the ad account and the data, whether leads are exclusive, which real roofing results the agency can show with numbers, how fast leads are contacted and what is reported each week. Our full checklist is in [how to choose a roofing lead generation company](/blog/how-to-choose-a-roofing-lead-generation-company). We work as a [roofing marketing agency](/) for companies doing $1M+ a year; see our approach to [roofing contractor marketing](/roofing-marketing).",
    },
  ],
  faqs: [
    { q: "What is digital marketing for roofing companies?", a: "Using online channels to win roofing jobs: Google Business Profile and reviews, a website and landing pages, Facebook, Instagram and Google ads, and follow-up through a CRM, text and email. It works best when these parts are connected as one system." },
    { q: "What is the best digital marketing for roofers?", a: "The one that produces signed jobs at a profit in your market. For most $1M+ roofing companies that means paid social for steady homeowner leads, search for urgent repairs, a matching landing page and fast follow-up." },
    { q: "How much does digital marketing cost for a roofing company?", a: "It depends on your market and budget. In our 18 published roofing campaigns on Facebook and Instagram, cost per lead ranged from $3.75 to $24, with a median of $13.40. Google Ads clicks for roofing searches cost around $18 to $42." },
    { q: "Is Facebook or Google better for roofing companies?", a: "Google catches people already searching, while Facebook reaches homeowners earlier and often at a lower cost per lead. Many roofing companies use both: Facebook for volume and Google for urgent repairs." },
    { q: "How do I know if my roofing marketing is working?", a: "Track cost per booked inspection and cost per signed job, not just cost per lead, and tag every lead with its source in your CRM so you can see which channel produced the revenue." },
    { q: "What does a digital marketing agency for roofers do?", a: "It runs the parts of your marketing that bring in and convert leads: paid ads on Facebook, Instagram or Google, landing pages, SEO, review requests and follow-up through a CRM. Ask who owns the ad account and data, and which real roofing results the agency can show with numbers." },
    { q: "How long does digital marketing take to work for roofers?", a: "Paid ads can bring leads within days of launch: one Texas campaign produced 686 leads in its first 8 days. SEO and Google Business Profile work take months to build, which is why our plan launches ads in the first 30 days and builds the free channels over 90 days." },
    { q: "What results can a roofing company expect from digital marketing?", a: "It depends on the market, offer and follow-up. Our published roofing campaigns produced leads at $3.75 to $24 each, and one Dallas roofer closed $127,500 across 34 installs in about 60 days. We judge every campaign on cost per signed job." },
    { q: "Does email marketing work for roofers?", a: "Yes, for people who already know you. Estimate follow-ups, review requests, referral asks and storm notices to past customers turn leads and jobs you already paid for into more work. Send only to people who gave you their email, with an unsubscribe link and your address." },
    { q: "What is content marketing for roofing companies?", a: "Publishing useful pages, photos and videos that answer homeowners' questions and show your real jobs: replacement costs, repair or replace, insurance claims, project stories. It supports SEO and gives your ads and social posts something worth clicking." },
    { q: "Is SEO or paid ads better for a roofing company?", a: "Paid ads bring leads within days but stop when you stop paying. SEO takes months but keeps bringing traffic once your pages rank. Most growing roofing companies use paid ads for leads now and build SEO for the long run." },
  ],
  related: [
    { href: "/facebook-ads-vs-google-ads-for-roofers", label: "Facebook ads vs Google Ads for roofers" },
    { href: "/facebook-ads-for-roofers", label: "Facebook ads for roofers" },
    { href: "/google-ads-for-roofers", label: "Google Ads for roofers" },
    { href: "/roofing-landing-pages", label: "Roofing landing pages" },
    { href: "/roofing-crm-automation", label: "Roofing CRM automation" },
    { href: "/blog/social-media-marketing-for-roofers", label: "Social media marketing for roofers" },
    { href: "/blog/how-much-do-roofing-leads-cost", label: "How much do roofing leads cost?" },
  ],
};

export const offSeasonRoofing: ContentDoc = {
  slug: "roofing-marketing-off-season",
  path: "/blog/roofing-marketing-off-season",
  kind: "article",
  title: "Winter Roofing Marketing: Keep Leads Coming Off-Season",
  description:
    "How roofing companies keep leads coming between storms and in winter: replacement offers, old estimates, reviews and follow-up, with off-season results.",
  eyebrow: "Off-season roofing marketing",
  h1: "Roofing Marketing in the Off-Season: How to Keep Leads Coming",
  intro:
    "When the weather is quiet, many roofing calendars go quiet too. It does not have to happen: some of our strongest roofing campaigns ran between October and February. Here is what works when there is no storm to ride.",
  published: "2026-11-24",
  updated: "2026-12-24",
  breadcrumbs: [
    { name: "Blog", path: "/blog" },
    { name: "Roofing Marketing in the Off-Season", path: "/blog/roofing-marketing-off-season" },
  ],
  ctaTitle: "Want a plan for your slow season?",
  shortAnswer:
    "To get roofing leads in the off-season, shift from storm messaging to replacement and financing offers, contact old estimates and past customers, ask for reviews and referrals, and keep fast follow-up running. Campaigns we ran from October to February produced over 1,400 leads each at around $5 per lead.",
  blocks: [
    { type: "h2", id: "why-slow", text: "Why roofing leads slow down between storms" },
    {
      type: "p",
      text: "Many roofing companies depend on storms, referrals and door knocking. When the weather is quiet, demand from storm damage drops, but homeowners with ageing roofs still plan replacements, sell homes and compare quotes. The work is still there; the message has to change.",
    },

    { type: "h2", id: "results", text: "What worked between October and February" },
    {
      type: "table",
      caption: "Published roofing campaigns that ran in the off-season.",
      head: ["Campaign", "Period", "Result"],
      rows: [
        ["[1,865 roofing leads at $5.24](/case-studies/1865-roofing-leads-5-24-cpl-oct-jan)", "18 Oct 2025 to 14 Jan 2026", "1,865 leads, $9,770 spent"],
        ["[1,480 roofing leads at $4.77](/case-studies/1480-roofing-leads-4-77-cpl)", "October to February", "1,480 leads at $4.77 each"],
        ["[Dallas roofer, $127,500 closed](/case-studies/dallas-roofer-127500-closed-34-installs)", "18 Dec to 19 Feb", "$18,000 in late December, $75,600 in January, $33,900 in February; 34 installs"],
      ],
    },

    { type: "h2", id: "tactics", text: "7 ways to get roofing leads in the off-season" },
    {
      type: "ol",
      items: [
        "**Lead with replacement and financing offers.** A clear payment option answers the biggest objection to a new roof. A $0-down, 0%-for-12-months offer produced [686 leads in 8 days](/case-studies/texas-roofer-686-leads-8-days-0-down-offer) for a Texas roofer, with no storm involved. See [roof replacement leads](/roof-replacement-leads).",
        "**Contact old estimates.** Homeowners who got a quote and never signed are the warmest list you have. A seasonal message or offer costs nothing in ad spend.",
        "**Ask for reviews and referrals.** Quiet weeks are the time to ask every recent customer for a Google review and a referral.",
        "**Retarget past visitors.** People who visited your site or landing page in storm season can be reminded with financing and warranty ads.",
        "**Sell pre-season inspections.** Before hail season or the hurricane season, offer inspections to homeowners who want to be ready.",
        "**Keep follow-up running.** Off-season leads take longer to decide, so text and email sequences matter even more. See [roofing CRM automation](/roofing-crm-automation).",
        "**Add commercial maintenance.** Property managers plan roof work and budgets year-round. See [commercial roofing leads](/commercial-roofing-leads).",
      ],
    },

    { type: "h2", id: "sell-winter", text: "How to sell roofs in the winter" },
    {
      type: "p",
      text: "Winter buyers are planners, not emergencies, so the sale is about timing and cost rather than urgency. What helps them say yes:",
    },
    {
      type: "ul",
      items: [
        "**Inspect now, schedule the install.** Book the inspection and estimate while the homeowner is thinking about it, then agree an install date that suits your crews and the weather in your area.",
        "**Answer the cold weather question.** Homeowners often ask whether a roof can go on in winter. Explain how your crews handle cold days and what the shingle maker's instructions say, so the question does not stall the deal.",
        "**Make the payment easy.** Financing, where your lender allows it, turns a large winter bill into a monthly figure.",
        "**Give a reason to sign before spring.** Real reasons only: open dates on your calendar before the spring rush, or a seasonal offer you actually run.",
        "**Follow up for longer.** Winter leads take more touches. Keep text and email follow-up running for weeks, not days.",
      ],
    },

    { type: "h2", id: "budget", text: "Should you cut your ad budget in winter?" },
    {
      type: "p",
      text: "Not automatically. Fewer roofers advertise in quiet months, so a campaign with a strong replacement offer can keep cost per lead low, as the October to February campaigns above show. Judge it on cost per booked inspection and per signed job, and pause only when your crews are full. For budgeting, see [how much roofing leads cost](/blog/how-much-do-roofing-leads-cost).",
    },

    { type: "h2", id: "storm-ready", text: "Use the quiet months to get storm-ready" },
    {
      type: "p",
      text: "The off-season is also the time to prepare: creative from this year's jobs, landing pages for each area you serve, and a CRM that can respond in minutes. When the next storm hits, the campaign is ready to launch the same day. See [storm damage leads](/storm-damage-leads) and the full [roofing lead generation](/roofing-lead-generation) system.",
    },
  ],
  faqs: [
    { q: "How do roofers get leads in the off-season?", a: "By switching from storm messaging to replacement and financing offers, contacting old estimates and past customers, asking for reviews and referrals, retargeting past visitors and keeping fast follow-up running." },
    { q: "Do roofing ads work in winter?", a: "Yes. Some of our strongest roofing campaigns ran in the off-season: 1,865 leads at $5.24 from October to January, and 1,480 leads at $4.77 from October to February." },
    { q: "Should roofers stop advertising when it is slow?", a: "Not automatically. Fewer competitors advertise in quiet months, so a strong replacement offer can keep costs low. Pause only when your crews are fully booked." },
    { q: "What is the best offer for off-season roofing leads?", a: "A replacement offer that answers the cost objection, such as financing. A $0-down, 0%-for-12-months offer produced 686 leads in 8 days for a Texas roofer. Financing offers need the lender's terms and disclosures." },
    { q: "How do you sell roofs in the winter?", a: "Book the inspection and estimate now and agree an install date that suits the weather, answer the cold weather question openly, offer financing where your lender allows it, give a real reason to sign before the spring rush and keep following up for weeks." },
    { q: "Can a roofer close jobs in December and January?", a: "Yes. A Dallas roofer in our case studies closed $18,000 in the last two weeks of December and $75,600 in January, part of $127,500 and 34 installs in about 60 days." },
  ],
  related: [
    { href: "/blog/digital-marketing-for-roofing-companies", label: "Digital marketing for roofing companies" },
    { href: "/roof-replacement-leads", label: "Roof replacement leads" },
    { href: "/storm-damage-leads", label: "Storm damage leads" },
    { href: "/roofing-crm-automation", label: "Roofing CRM automation" },
    { href: "/blog/how-to-get-roofing-leads", label: "How to get roofing leads" },
    { href: "/blog/roofing-marketing-plan", label: "Roofing marketing plan: 12-month template" },
    { href: "/blog/roofing-advertising-ideas", label: "Roofing advertising ideas" },
  ],
};


export const startRoofingCompany: ContentDoc = {
  slug: "how-to-start-a-roofing-company",
  path: "/blog/how-to-start-a-roofing-company",
  kind: "article",
  title: "How to Start a Roofing Company: A Step-by-Step Guide",
  description:
    "How to start a roofing company: licensing and insurance, pricing, crews, suppliers, your first marketing and how to get roofing leads from day one.",
  eyebrow: "Starting a roofing business",
  h1: "How to Start a Roofing Company: 10 Steps From License to First Jobs",
  intro:
    "Starting a roofing company takes more than knowing how to roof. You need the right licenses and insurance, prices that cover your real costs, a crew and suppliers you can count on, and a steady way to find homeowners who need work. This guide walks through each step in order.",
  published: "2026-11-25",
  updated: "2026-12-09",
  breadcrumbs: [
    { name: "Blog", path: "/blog" },
    { name: "How to Start a Roofing Company", path: "/blog/how-to-start-a-roofing-company" },
  ],
  ctaTitle: "Starting or scaling a roofing company?",
  shortAnswer:
    "To start a roofing company, choose your niche and market, form the business, get the contractor license your state requires, buy general liability and workers compensation insurance, set prices from your real costs, line up a crew and suppliers, build a simple website and Google Business Profile, and set up a way to get roofing leads before your first job ends.",
  blocks: [
    { type: "h2", id: "steps", text: "How to start a roofing company in 10 steps" },
    {
      type: "ol",
      items: [
        "**Pick your niche and market.** Residential replacement, repair, storm work or commercial roofing each need different crews, equipment and sales skills. Start with one.",
        "**Write a simple business plan.** Your service area, target jobs, startup costs, prices and how you will find customers.",
        "**Form the business.** Register the company, get a tax ID and open a business bank account.",
        "**Get licensed.** Roofing license rules differ by state and sometimes by city. Check your state's contractor licensing board before you take any job.",
        "**Get insured.** General liability and workers compensation are the basics most homeowners, general contractors and suppliers will ask about. Ask a commercial insurance agent what your state and your jobs require.",
        "**Set your prices from real costs.** Materials, labor, disposal, permits, insurance, vehicles, overhead and the profit you need on every job.",
        "**Line up suppliers and crews.** Open accounts with local roofing suppliers and decide between employees and subcontractors.",
        "**Get the right tools and vehicle.** Safety equipment first, then what your first jobs actually need.",
        "**Build your online presence.** A simple website, a complete Google Business Profile with real job photos, and a way to collect reviews after every job.",
        "**Set up a lead system.** Referrals alone rarely fill a calendar. Plan how you will get roofing leads every month.",
      ],
    },

    { type: "h2", id: "costs", text: "What it costs to start" },
    {
      type: "p",
      text: "Costs depend on your state, whether you buy or lease a vehicle and equipment, insurance premiums and how much marketing you do in the first months. Build a budget that covers several months of overhead before revenue arrives, because roofing jobs are often paid on completion and insurance-related work can take longer to pay.",
    },

    {
      type: "table",
      caption: "A startup budget checklist. Prices vary too much by state and setup to quote; get real quotes for each line.",
      head: ["Cost item", "What to price", "Notes"],
      rows: [
        ["Business setup", "Registration, tax ID, bank account, accounting", "Usually the smallest line"],
        ["License and bond", "State or city license fees, exams, any bond required", "Check your state board first"],
        ["Insurance", "General liability, workers compensation, commercial auto", "Often the biggest ongoing cost"],
        ["Vehicle and trailer", "Buy or lease, plus fuel and upkeep", "Lease to protect cash early on"],
        ["Tools and safety gear", "Harnesses, ladders, nail guns, tarps, dump trailer or bins", "Safety equipment first"],
        ["Marketing", "Website, Google Business Profile, ads budget for the first months", "Plan a monthly ads budget from day one"],
        ["Working capital", "Materials and payroll before customers pay", "Several months of overhead"],
      ],
    },

    { type: "h2", id: "licensing", text: "Roofing license rules: where to check in your state" },
    {
      type: "p",
      text: "There is no national roofing license. Each state decides, and some cities add their own rules. These examples show how different it is, so always check your own state's contractor board before taking a job.",
    },
    {
      type: "table",
      caption: "Examples only. Rules change; confirm with the state board.",
      head: ["State", "How roofing is licensed", "Where to check"],
      rows: [
        ["Texas", "No statewide roofing license; some cities require registration or permits", "Your city building department"],
        ["Florida", "Roofing contractors need a state license", "Florida DBPR, Construction Industry Licensing Board"],
        ["California", "Roofing is the C-39 classification of a contractor license", "Contractors State License Board (CSLB)"],
        ["Arizona", "Roofing contractors are licensed by the state", "Arizona Registrar of Contractors (ROC)"],
        ["North Carolina", "Roofing work above a set value needs a contractor license", "NC Licensing Board for General Contractors"],
      ],
    },

    { type: "h2", id: "first-90-days", text: "Your first 90 days as a new roofing company" },
    {
      type: "ol",
      items: [
        "**Weeks 1 to 2:** form the business, get licensed and insured, open supplier accounts.",
        "**Weeks 2 to 4:** set your prices from real costs, build a simple website and a complete Google Business Profile.",
        "**Month 2:** do your first jobs well, photograph every one, and ask every customer for a review and a referral.",
        "**Month 2 to 3:** start one paid channel with a clear offer and set up fast follow-up, so leads do not wait. See the guide to [digital marketing for roofers](/blog/digital-marketing-for-roofing-companies).",
        "**Month 3:** review the numbers: leads, booked inspections, close rate and profit per job, and fix the weakest step first.",
      ],
    },

    { type: "h2", id: "first-customers", text: "How to get your first roofing customers" },
    {
      type: "ul",
      items: [
        "**Friends, family and past employers.** Your first jobs often come from people who already trust you. Do them well and ask for a review and a referral.",
        "**Google Business Profile.** Free, and the first thing many homeowners check. Add real photos of every job.",
        "**Local partners.** Real estate agents, property managers and home inspectors see roofs that need work.",
        "**Paid ads.** Facebook and Instagram ads reach homeowners in your area before they search. Our published roofing campaigns ranged from $3.75 to $24 per lead. See [how to get roofing leads](/blog/how-to-get-roofing-leads).",
      ],
    },

    { type: "h2", id: "mistakes", text: "Mistakes that sink new roofing companies" },
    {
      type: "ul",
      items: [
        "Pricing jobs to win instead of to profit.",
        "Skipping insurance or licensing to start faster.",
        "Relying only on referrals or storm seasons, so the calendar empties in quiet months. See [roofing marketing in the off-season](/blog/roofing-marketing-off-season).",
        "Slow follow-up. Homeowners book whoever responds first. See [how to follow up on roofing leads](/blog/roofing-lead-follow-up).",
        "Buying shared leads that five other roofers are also calling. See [shared vs exclusive roofing leads](/blog/shared-vs-exclusive-roofing-leads).",
      ],
    },

    { type: "h2", id: "growing", text: "When you are ready to grow" },
    {
      type: "p",
      text: "Once the basics work, growth comes from a predictable flow of leads, fast follow-up and a sales process your team can repeat. Our system is built for roofing companies doing $1M+ a year; read [how to grow a roofing business](/blog/how-to-grow-a-roofing-business) for the next stage.",
    },
  ],
  faqs: [
    { q: "Do I need a license to start a roofing company?", a: "Rules differ by state and sometimes by city. Check your state's contractor licensing board before you take any job." },
    { q: "What insurance does a roofing company need?", a: "General liability and workers compensation are the basics homeowners, contractors and suppliers usually ask about. A commercial insurance agent can tell you what your state and jobs require." },
    { q: "How do new roofing companies get customers?", a: "Usually from people who already know them, a strong Google Business Profile, local partners and paid ads that reach homeowners in their service area." },
    { q: "How much do roofing leads cost for a new company?", a: "It depends on market and offer. Our published roofing campaigns ranged from $3.75 to $24 per lead." },
    { q: "How much does it cost to start a roofing company?", a: "It depends on your state, your insurance premiums, whether you buy or lease a vehicle and equipment, and how much marketing you do early on. Price each line of the startup checklist with real quotes, and keep several months of overhead as working capital before revenue arrives." },
    { q: "Should I start with residential or commercial roofing?", a: "Most new roofing companies start with residential repair and replacement, which needs less equipment and has shorter sales cycles. Commercial work usually comes later." },
  ],
  related: [
    { href: "/blog/roofing-marketing-plan", label: "Roofing marketing plan: 12-month template" },
    { href: "/blog/how-to-grow-a-roofing-business", label: "How to grow a roofing business" },
    { href: "/blog/how-to-get-roofing-leads", label: "How to get roofing leads" },
    { href: "/blog/free-roofing-leads", label: "Free roofing leads" },
    { href: "/roofing-lead-generation", label: "Roofing lead generation" },
  ],
};

export const salesTraining: ContentDoc = {
  slug: "roofing-sales-training",
  path: "/blog/roofing-sales-training",
  kind: "article",
  title: "Roofing Sales Training: How to Close More Roofing Jobs",
  description:
    "Roofing sales training for owners and reps: speed to lead, the inspection, presenting options, financing, follow-up and the habits that close more roofs.",
  eyebrow: "Roofing sales training",
  h1: "Roofing Sales Training: 7 Skills That Close More Roofing Jobs",
  intro:
    "Most roofing companies do not lose jobs on price. They lose them on speed, trust and follow-up. This roofing sales training covers the skills that move a homeowner from first contact to a signed contract, in the order they happen.",
  published: "2026-11-25",
  updated: "2026-11-25",
  breadcrumbs: [
    { name: "Blog", path: "/blog" },
    { name: "Roofing Sales Training", path: "/blog/roofing-sales-training" },
  ],
  ctaTitle: "Want leads your sales team can actually close?",
  shortAnswer:
    "Good roofing sales training teaches reps to respond within minutes, book the inspection on the first call, inspect thoroughly with photos, present clear options with financing, handle price objections with value, and follow up for weeks until the homeowner decides. Most lost roofing jobs are lost on speed and follow-up, not price.",
  blocks: [
    { type: "h2", id: "skills", text: "The 7 roofing sales skills" },
    {
      type: "ol",
      items: [
        "**Speed to lead.** Call new leads within minutes. A homeowner who waits an hour has often booked someone else. Automate the first text so nobody waits. See [how to follow up on roofing leads](/blog/roofing-lead-follow-up).",
        "**Book the inspection on the first call.** Offer two specific times instead of asking when works.",
        "**Build trust before the roof.** Arrive on time, introduce yourself, explain what you will check and how long it takes.",
        "**Inspect and document.** Take clear photos of every issue and show them to the homeowner. Photos turn a quote into a shared understanding.",
        "**Present options.** Good, better and best, with what each includes and the warranty. Homeowners like to choose.",
        "**Offer financing.** For replacements, a clear payment option answers the biggest objection. A $0-down, 0%-for-12-months offer produced [686 leads in 8 days](/case-studies/texas-roofer-686-leads-8-days-0-down-offer) for a Texas roofer. Financing offers need the lender's terms and disclosures.",
        "**Follow up until they decide.** Many homeowners collect several quotes. A short, helpful follow-up sequence keeps you in front of them.",
      ],
    },

    { type: "h2", id: "objections", text: "Handling the price objection" },
    {
      type: "p",
      text: "When a homeowner says another quote was cheaper, ask what was included. Compare materials, underlayment, ventilation, warranty, cleanup and who does the work. Show your photos again. Many homeowners choose the roofer who explained the most, not the cheapest one.",
    },

    { type: "h2", id: "lead-quality", text: "Sales training starts with better leads" },
    {
      type: "p",
      text: "No training fixes fake numbers or leads shared with five other roofers. Exclusive, phone-verified leads give your reps real conversations to practice on. See [verified roofing leads](/verified-roofing-leads) and [roofing CRM automation](/roofing-crm-automation) for the system that gets leads to your reps in minutes.",
    },

    { type: "h2", id: "measure", text: "What to measure" },
    {
      type: "ul",
      items: [
        "Time from lead to first contact.",
        "Contact rate: how many leads your team actually reaches.",
        "Inspection booking rate.",
        "Close rate by rep and by lead source.",
        "Average job value.",
      ],
    },

    { type: "h2", id: "mastermind", text: "Learn from roofing companies that are scaling" },
    {
      type: "p",
      text: "We share what is working in real roofing campaigns, from offers to follow-up, in our free [roofing business mastermind](/privatemastermind) recording. Results from those campaigns are in our [case studies](/case-studies).",
    },
  ],
  faqs: [
    { q: "How can a roofing company close more roofing jobs?", a: "Call new leads within minutes, book the inspection on the first call, document the roof with photos, present clear options with financing, and follow up on every open estimate until you get a yes or no. Start with qualified, exclusive leads, because no script fixes a homeowner who never wanted a roof." },
    { q: "What should roofing sales training cover?", a: "Speed to lead, booking the inspection, building trust, documenting the inspection with photos, presenting options, financing and follow-up." },
    { q: "How fast should a roofing rep call a new lead?", a: "Within minutes. Homeowners often book the first roofer who responds, so automate the first text and call as soon as you can." },
    { q: "How do roofing reps handle price objections?", a: "By comparing what each quote includes, such as materials, ventilation, warranty and cleanup, and showing inspection photos that explain the work." },
    { q: "Does financing help close roofing jobs?", a: "For replacements it often does, because cost is the biggest objection. Financing offers need the lender's terms and required disclosures." },
  ],
  related: [
    { href: "/privatemastermind", label: "Roofing business mastermind" },
    { href: "/blog/roofing-lead-follow-up", label: "How to follow up on roofing leads" },
    { href: "/blog/how-to-grow-a-roofing-business", label: "How to grow a roofing business" },
    { href: "/verified-roofing-leads", label: "Verified roofing leads" },
  ],
};

export const marketingIdeas: ContentDoc = {
  slug: "roofing-marketing-ideas",
  path: "/blog/roofing-marketing-ideas",
  kind: "article",
  title: "Roofing Marketing Ideas: 15 Ways to Market a Roofing Company",
  description:
    "15 roofing marketing ideas for 2026 and how to market a roofing company step by step: reviews, referrals, content, commercial work, paid ads and follow-up.",
  eyebrow: "Roofing marketing ideas",
  h1: "15 Roofing Marketing Ideas and Strategies That Bring In Jobs",
  intro:
    "Good roofing marketing is not one big campaign. It is a set of habits and channels that keep homeowners finding and choosing you all year. These ideas go beyond ads; for ad-specific ideas, see our roofing advertising ideas.",
  published: "2026-11-25",
  updated: "2026-12-25",
  breadcrumbs: [
    { name: "Blog", path: "/blog" },
    { name: "Roofing Marketing Ideas", path: "/blog/roofing-marketing-ideas" },
  ],
  ctaTitle: "Want these ideas turned into a system?",
  shortAnswer:
    "The best roofing marketing ideas are reviews after every job, referrals and local partners, a complete Google Business Profile, a page for every service, paid ads with a specific offer, and follow-up within minutes, including old estimates. Pick a few you can run every week and measure each by cost per signed job.",
  blocks: [
    {
      type: "p",
      text: "These are the ideas you can run yourself. To turn them into a year-long schedule with a budget, use the [marketing plan for a roofing company](/blog/roofing-marketing-plan) template; if you would rather have it done for you, see our [marketing for roofers](/roofing-marketing) service.",
    },
    { type: "h2", id: "reputation", text: "Reputation and referrals" },
    {
      type: "ol",
      items: [
        "**Ask for a review after every job.** Send the link the same day, while the homeowner is happy.",
        "**Reply to every review.** Thank happy customers and answer complaints calmly.",
        "**Run a referral program.** A simple thank-you for every referral that becomes a job.",
        "**Yard signs and truck wraps.** Every job site advertises to the neighbors.",
        "**Neighbor letters.** When you finish a roof, let the neighbors know, with photos of the work.",
      ],
    },

    { type: "h2", id: "online", text: "Online presence" },
    {
      type: "ol",
      items: [
        "**Complete your Google Business Profile.** Categories, service areas, photos and posts. See [roofing SEO](/roofing-seo).",
        "**A page for every service.** Repair, replacement, storm and commercial work each deserve their own page. See [roofing website design](/roofing-website-design).",
        "**Before and after content.** Short videos of real jobs for your site and social media.",
        "**Answer homeowner questions.** Articles on cost, materials and insurance help homeowners trust you before they call.",
      ],
    },

    { type: "h2", id: "partners", text: "Partnerships" },
    {
      type: "ol",
      items: [
        "**Real estate agents and home inspectors.** They see roofs that need work before a sale.",
        "**Property managers.** A steady source of repair and commercial work. See [commercial roofing leads](/commercial-roofing-leads).",
      ],
    },

    { type: "h2", id: "paid", text: "Paid marketing and follow-up" },
    {
      type: "ol",
      items: [
        "**Facebook and Instagram ads with a specific offer.** A $0-down financing offer produced [686 leads in 8 days](/case-studies/texas-roofer-686-leads-8-days-0-down-offer) for a Texas roofer. See [Facebook ads for roofers](/facebook-ads-for-roofers).",
        "**Retarget website visitors.** Remind people who looked but did not call, with financing and warranty ads.",
        "**Follow up on old estimates.** Homeowners who got a quote and never signed are your warmest list.",
        "**Respond in minutes.** The best marketing is wasted if leads wait hours. See [roofing CRM automation](/roofing-crm-automation).",
      ],
    },

    { type: "h2", id: "how-to-market", text: "How to market a roofing company, step by step" },
    {
      type: "ol",
      items: [
        "**Set the goal in jobs.** Decide how many signed jobs you want each month and which job types. The [roofing marketing plan](/blog/roofing-marketing-plan) template works it back to leads and budget.",
        "**Fix the basics first.** A complete Google Business Profile, a review request after every job and a website with a page for each service.",
        "**Add one paid channel.** Facebook and Instagram ads with one clear offer, or Google Ads if most of your work is urgent repairs. See [Facebook ads vs Google Ads for roofers](/facebook-ads-vs-google-ads-for-roofers).",
        "**Send ads to a matching page.** One offer per [landing page](/roofing-landing-pages), with proof near the form.",
        "**Answer every lead in minutes.** Text and email follow-up and a CRM that tracks each lead to a signed job.",
        "**Measure and repeat.** Every month, compare channels on cost per booked inspection and per signed job, and move budget to what works.",
      ],
    },

    { type: "h2", id: "content", text: "Content and social media marketing for roofing companies" },
    {
      type: "p",
      text: "Content gives homeowners a reason to trust you before they call: answers to cost and insurance questions, before and after videos and reviews from your own jobs. Posting real work regularly on Facebook and Instagram keeps you in front of past customers and their neighbors. Our guide to [social media marketing for roofers](/blog/social-media-marketing-for-roofers) has 10 post ideas and a weekly plan, and [hail and storm season by city](/blog/roofing-storm-season-by-city) shows when to time storm content.",
    },

    { type: "h2", id: "commercial", text: "Commercial roofing marketing ideas" },
    {
      type: "ul",
      items: [
        "**Build a list of buildings and buyers.** Property managers, facility managers, associations and owners in your area.",
        "**Offer maintenance agreements.** Planned inspections bring repeat work and put you first in line for replacements.",
        "**Work with general contractors.** Many commercial jobs come through them.",
        "**Follow up for months.** Commercial decisions involve several people and budget cycles.",
      ],
    },
    {
      type: "p",
      text: "See [commercial roofing leads](/commercial-roofing-leads) and the commercial version of the [roofing marketing plan](/blog/roofing-marketing-plan#commercial).",
    },

    { type: "h2", id: "strategy", text: "Turning ideas into a roofing marketing strategy" },
    {
      type: "p",
      text: "Pick a few ideas you can run every week, track which ones produce signed jobs, and put more into those. Paid ads bring volume quickly; reviews, referrals and SEO lower your cost over time. For ad creative ideas, read [roofing advertising ideas](/blog/roofing-advertising-ideas); for how it fits together, see [digital marketing for roofing companies](/blog/digital-marketing-for-roofing-companies) and [marketing for roofers](/roofing-marketing).",
    },
  ],
  faqs: [
    { q: "What are the best roofing marketing ideas?", a: "Reviews after every job, a referral program, a complete Google Business Profile, a page for every service, local partners, paid ads with a specific offer, retargeting and follow-up on old estimates." },
    { q: "What is a good roofing marketing strategy?", a: "Combine a few channels you can run every week, respond to leads in minutes, and measure each channel by cost per signed job." },
    { q: "How do roofers get more reviews?", a: "Ask every happy customer the same day the job is finished and send a direct link to your Google review page." },
    { q: "How do you market a roofing company?", a: "Set a goal in signed jobs, fix the basics (Google Business Profile, reviews, a page for each service), add one paid channel with a clear offer, send ads to a matching landing page, answer every lead within minutes and compare channels each month by cost per signed job." },
    { q: "What is content marketing for roofing companies?", a: "Publishing useful material homeowners look for before they hire a roofer: answers about cost, materials and insurance, before and after videos of real jobs, and reviews. It builds trust and supports SEO and social media." },
    { q: "How is commercial roofing marketing different?", a: "The buyer is a business. Commercial roofers build lists of property and facility managers, offer maintenance agreements, work with general contractors and follow up over months, rather than running homeowner offers." },
    { q: "What is the fastest roofing marketing?", a: "Paid ads with a clear offer usually bring leads fastest. Reviews, referrals and SEO build more slowly but lower costs over time." },
  ],
  related: [
    { href: "/how-long-does-roofing-marketing-take", label: "How long does roofing marketing take?" },
    { href: "/blog/roofing-advertising-ideas", label: "Roofing advertising ideas" },
    { href: "/blog/digital-marketing-for-roofing-companies", label: "Digital marketing for roofing companies" },
    { href: "/blog/roofing-marketing-plan", label: "Roofing marketing plan template" },
    { href: "/roofing-marketing", label: "Roofing marketing agency" },
    { href: "/roofing-seo", label: "Roofing SEO" },
  ],
};

export const growRoofingBusiness: ContentDoc = {
  slug: "how-to-grow-a-roofing-business",
  path: "/blog/how-to-grow-a-roofing-business",
  kind: "article",
  title: "How to Grow a Roofing Business: 8 Steps That Scale",
  description:
    "How to grow a roofing business: predictable leads, fast follow-up, a repeatable sales process, crews, cash flow and the numbers to track as you scale.",
  eyebrow: "Growing a roofing business",
  h1: "How to Grow a Roofing Business: 8 Steps From Referrals to a Predictable Pipeline",
  intro:
    "Most roofing companies grow to a point on referrals and storm work, then stall. Getting past that point takes a predictable source of leads, follow-up that never lets a lead go cold, a sales process your team can repeat and the crews and cash to deliver. Here are the steps, with real numbers from roofing campaigns we have run.",
  published: "2026-11-25",
  updated: "2026-11-25",
  breadcrumbs: [
    { name: "Blog", path: "/blog" },
    { name: "How to Grow a Roofing Business", path: "/blog/how-to-grow-a-roofing-business" },
  ],
  ctaTitle: "Ready to grow past referrals?",
  shortAnswer:
    "To grow a roofing business, build a lead source you control instead of relying on referrals and storms, respond to every lead within minutes, use a repeatable sales process, track cost per signed job by source, and add crews and cash reserves before you scale ad spend.",
  blocks: [
    { type: "h2", id: "steps", text: "8 steps to grow a roofing business" },
    {
      type: "ol",
      items: [
        "**Know your numbers.** Average job value, close rate, cost per lead and cost per signed job by source. You cannot scale what you do not measure.",
        "**Build a lead source you control.** Referrals and storms are great but unpredictable. Paid campaigns under your own brand bring a steady flow. A Dallas roofer closed [$127,500 and 34 installs in about 60 days](/case-studies/dallas-roofer-127500-closed-34-installs) with this kind of system.",
        "**Respond in minutes.** Automate the first text and email, and call fast. See [roofing CRM automation](/roofing-crm-automation).",
        "**Make sales repeatable.** A clear inspection, presentation and follow-up process that every rep follows. See [roofing sales training](/blog/roofing-sales-training).",
        "**Add replacement and financing offers.** Bigger tickets and offers that answer the cost objection.",
        "**Keep the calendar full in quiet months.** Old estimates, reviews, referrals and replacement campaigns. See [roofing marketing in the off-season](/blog/roofing-marketing-off-season).",
        "**Grow crews before you grow ads.** More leads than you can serve wastes money and damages reviews.",
        "**Protect cash flow.** Roofing jobs are often paid on completion. Keep reserves before scaling spend.",
      ],
    },

    { type: "h2", id: "results", text: "What growth looks like in real numbers" },
    {
      type: "table",
      caption: "Published results from roofing companies using an owned lead system.",
      head: ["Company", "Period", "Result"],
      rows: [
        ["[Dallas roofer](/case-studies/dallas-roofer-127500-closed-34-installs)", "About 60 days", "$127,500 closed, 34 installs"],
        ["[Florida roofing company](/case-studies/florida-roofer-111k-31-days)", "31 days", "$111,200 won, 26 jobs"],
        ["[Texas roofing company](/case-studies/texas-roofer-77k-closed-30-days)", "30 days", "$77,100 won, 164 opportunities"],
      ],
    },

    { type: "h2", id: "stall", text: "Why roofing companies stall" },
    {
      type: "ul",
      items: [
        "The owner still sells every job, so growth stops when the owner's calendar is full.",
        "Leads come from shared lists, so every call is a price war. See [shared vs exclusive roofing leads](/blog/shared-vs-exclusive-roofing-leads).",
        "Nobody tracks which marketing produces signed jobs, so budget goes to the wrong places.",
        "Follow-up lives in someone's head instead of a CRM.",
      ],
    },

    { type: "h2", id: "system", text: "Growth is a system, not a campaign" },
    {
      type: "p",
      text: "The roofing companies that grow steadily treat leads, follow-up and sales as one system they own. That is what we build for roofing companies doing $1M+ a year: see [roofing lead generation](/roofing-lead-generation), [roofing marketing](/roofing-marketing) and the free [roofing business mastermind](/privatemastermind).",
    },
  ],
  faqs: [
    { q: "How do I grow my roofing business?", a: "Build a lead source you control, respond to every lead within minutes, use a repeatable sales process, track cost per signed job, and add crews and cash reserves before scaling ad spend." },
    { q: "Why do roofing companies stop growing?", a: "Usually because the owner still sells every job, leads are shared or unpredictable, follow-up is slow, or nobody tracks which marketing produces signed jobs." },
    { q: "How fast can a roofing company grow with paid leads?", a: "It depends on market, offer and capacity. In our case studies, a Florida roofing company won $111,200 in 31 days and a Dallas roofer closed $127,500 in about 60 days." },
    { q: "Should I grow crews or marketing first?", a: "Make sure you can deliver the work first. More leads than your crews can serve wastes ad spend and hurts reviews." },
  ],
  related: [
    { href: "/roofing-marketing-statistics", label: "Roofing marketing statistics" },
    { href: "/blog/how-to-start-a-roofing-company", label: "How to start a roofing company" },
    { href: "/blog/roofing-sales-training", label: "Roofing sales training" },
    { href: "/roofing-lead-generation", label: "Roofing lead generation" },
    { href: "/privatemastermind", label: "Roofing business mastermind" },
  ],
};

export const freeRoofingLeads: ContentDoc = {
  slug: "free-roofing-leads",
  path: "/blog/free-roofing-leads",
  kind: "article",
  title: "Free Roofing Leads: 9 Honest Ways to Get Them",
  description:
    "Free roofing leads are real but slow. 9 honest ways to get them, from reviews and referrals to partners and old estimates, and when to pay instead.",
  eyebrow: "Free roofing leads",
  h1: "Free Roofing Leads: 9 Honest Ways to Get Them, and When to Pay Instead",
  intro:
    "There is no list of free roofing leads waiting to be downloaded. But there are free ways to get homeowners to call you. They cost time instead of money, they grow slowly, and they work best alongside a paid source you control. Here are the ones that work.",
  published: "2026-11-25",
  updated: "2026-11-25",
  breadcrumbs: [
    { name: "Blog", path: "/blog" },
    { name: "Free Roofing Leads", path: "/blog/free-roofing-leads" },
  ],
  ctaTitle: "Need more leads than free channels can bring?",
  shortAnswer:
    "Free roofing leads come from referrals, reviews, a complete Google Business Profile, local partners, neighbor marketing, old estimates and helpful content. They cost time rather than money and grow slowly, so most growing roofing companies pair them with a paid lead source they control.",
  blocks: [
    { type: "h2", id: "ways", text: "9 ways to get free roofing leads" },
    {
      type: "ol",
      items: [
        "**Referrals from past customers.** Ask at the end of every job and thank people who refer.",
        "**Google reviews.** Send the review link the same day the job is done.",
        "**Google Business Profile.** Complete categories, service areas and real job photos. See [roofing SEO](/roofing-seo).",
        "**Neighbor marketing.** Yard signs and a note to neighbors when you finish a roof.",
        "**Old estimates.** Homeowners who got a quote and never signed. A seasonal follow-up costs nothing.",
        "**Real estate agents and home inspectors.** They see roofs that need work before a sale.",
        "**Property managers.** A source of repair and commercial work. See [commercial roofing leads](/commercial-roofing-leads).",
        "**Helpful content.** Answer the questions homeowners search for on your website.",
        "**Community presence.** Local groups, events and sponsorships where homeowners already gather.",
      ],
    },

    { type: "h2", id: "limits", text: "The limits of free roofing leads" },
    {
      type: "p",
      text: "Free channels are worth building, but they are slow and hard to scale on demand. You cannot turn on more referrals the week your crews are free. That is why most roofing companies past their first year add a paid source they control.",
    },

    { type: "h2", id: "paid", text: "Free vs paid roofing leads" },
    {
      type: "table",
      caption: "Paid figures are from our published roofing campaigns.",
      head: ["Source", "Cost", "Speed", "Control"],
      rows: [
        ["Referrals and reviews", "Free (time)", "Slow", "Low"],
        ["Google Business Profile", "Free (time)", "Months", "Medium"],
        ["Your own Facebook and Instagram ads", "$3.75 to $24 per lead", "Days", "High"],
        ["Shared lead marketplaces", "Per lead, varies", "Days", "Low"],
      ],
    },
    {
      type: "p",
      text: "For a full breakdown of paid options, see [how much roofing leads cost](/blog/how-much-do-roofing-leads-cost) and the [roofing lead cost report](/roofing-lead-cost-report-2026). For every channel side by side, read [how to get roofing leads](/blog/how-to-get-roofing-leads).",
    },
  ],
  faqs: [
    { q: "Can you get roofing leads for free?", a: "Yes, through referrals, reviews, a complete Google Business Profile, local partners, neighbor marketing and old estimates. They cost time instead of money and grow slowly." },
    { q: "What is the best free source of roofing leads?", a: "For most roofers, referrals and reviews from past customers, because those homeowners already trust you." },
    { q: "Are free roofing lead lists real?", a: "Be careful. Downloaded lists of homeowners are not people asking for a roofer. Real leads are homeowners who contacted you or asked for a quote." },
    { q: "When should a roofer pay for leads?", a: "When free channels cannot fill the calendar on demand. A paid source you control lets you add leads when your crews have capacity." },
  ],
  related: [
    { href: "/blog/how-to-get-roofing-leads", label: "How to get roofing leads" },
    { href: "/blog/how-much-do-roofing-leads-cost", label: "How much do roofing leads cost?" },
    { href: "/blog/roofing-marketing-ideas", label: "Roofing marketing ideas" },
    { href: "/roofing-lead-generation", label: "Roofing lead generation" },
  ],
};

export const insuranceLeads: ContentDoc = {
  slug: "roofing-leads-from-insurance-companies",
  path: "/blog/roofing-leads-from-insurance-companies",
  kind: "article",
  title: "How to Get Roofing Leads From Insurance Companies",
  description:
    "How to get roofing leads from insurance companies: how claims work comes in, building insurance agent relationships, contractor networks and the rules.",
  eyebrow: "Insurance roofing leads",
  h1: "How to Get Roofing Leads From Insurance Companies (and What Actually Works)",
  intro:
    "Insurance companies do not usually hand roofing leads to contractors. But a lot of roofing work involves an insurance claim, and there are honest ways to be the roofer homeowners call when it does. This guide explains how insurance-related roofing work comes in, the relationships that help and the rules to respect.",
  published: "2026-11-25",
  updated: "2026-12-28",
  breadcrumbs: [
    { name: "Blog", path: "/blog" },
    { name: "Roofing Leads From Insurance Companies", path: "/blog/roofing-leads-from-insurance-companies" },
  ],
  ctaTitle: "Want storm and insurance-related leads in your market?",
  shortAnswer:
    "Insurance companies rarely send leads directly to roofers. Insurance-related roofing work usually comes from homeowners after a storm, so roofers get it through storm campaigns, a strong local reputation, relationships with local insurance agents and contractor networks some carriers use, and by helping homeowners through inspections without promising claim outcomes.",
  blocks: [
    { type: "h2", id: "how", text: "How insurance-related roofing work really comes in" },
    {
      type: "p",
      text: "After hail or wind, homeowners check their roofs, file claims and look for a roofer. The insurer pays according to the policy, but the homeowner usually chooses who does the work. So the real question is how to be the roofer that homeowner trusts and finds first.",
    },

    { type: "h2", id: "ways", text: "6 honest ways to get insurance-related roofing leads" },
    {
      type: "ol",
      items: [
        "**Run storm campaigns in affected areas.** Target the ZIP codes hit by a storm with an inspection offer. See [storm damage leads](/storm-damage-leads).",
        "**Build relationships with local insurance agents.** Independent agents get asked by their clients which roofer to call. Be the one they trust.",
        "**Learn about contractor networks.** Some carriers and claims programs work with approved contractor networks. Requirements and availability vary by carrier and state.",
        "**Know the claims process.** Homeowners value a roofer who documents damage with clear photos and explains the inspection and claims steps.",
        "**Get reviews that mention storm work.** Homeowners after a storm look for a local, established company, not a storm chaser.",
        "**Follow up for weeks.** Claims take time. Keep in touch until the homeowner is ready.",
      ],
    },

    { type: "h2", id: "agents", text: "How to build relationships with insurance agents" },
    {
      type: "ol",
      items: [
        "**List the independent agents in your service area.** They sell policies from several carriers and their clients ask them who to call.",
        "**Introduce yourself in person.** Bring your license, proof of insurance and photos of finished local jobs.",
        "**Make it easy to refer you.** A short page or card they can pass on, with your phone number and service area.",
        "**Keep them informed.** Tell the agent when you have inspected a referred client's roof, without sharing anything the homeowner has not agreed to.",
        "**Stay in touch before storm season.** A short check-in in spring keeps you top of mind when the calls start.",
      ],
    },

    { type: "h2", id: "networks", text: "Insurance contractor networks: what to know" },
    {
      type: "p",
      text: "Some carriers and claims programs use approved or preferred contractor networks. Who runs them, how to apply and what they require (licensing, insurance, pricing rules and response times) vary by carrier and state, so ask the carriers active in your area directly and read the terms before you join. Network work is one source; most claim jobs still go to the roofer the homeowner chooses.",
    },

    { type: "h2", id: "documentation", text: "How to document roof damage for an insurance inspection" },
    {
      type: "ul",
      items: [
        "Photos of the whole roof first, then close-ups of each damaged area, with something in the shot for scale.",
        "Photos of gutters, vents, siding and windows, which often show hail or wind damage too.",
        "The date of the storm and the date of your inspection.",
        "A short written summary of what you found, in plain words the homeowner can share with the adjuster.",
      ],
    },

    { type: "h2", id: "rules", text: "Rules to respect" },
    {
      type: "ul",
      items: [
        "Do not promise a claim outcome. Only the insurer decides what is covered.",
        "Rules on contractors and claims differ by state. Some states restrict what contractors can say or offer about deductibles and claims. Check your state's rules before you advertise.",
        "Keep your license and insurance current, and show them. Homeowners and agents check.",
      ],
    },

    { type: "h2", id: "storm", text: "When the next storm hits" },
    {
      type: "p",
      text: "A campaign that is ready before storm season can launch within hours in affected areas, with phone verification and instant follow-up. See [storm damage leads](/storm-damage-leads), our seasonal notes for [Texas](/roofing-leads-texas) and [Florida](/roofing-leads-florida), and [how to follow up on roofing leads](/blog/roofing-lead-follow-up).",
    },
  ],
  faqs: [
    { q: "Do insurance companies give roofing leads?", a: "Rarely directly. Homeowners usually choose their own roofer after filing a claim, so roofers win this work through storm campaigns, local reputation and relationships with insurance agents." },
    { q: "How do roofers work with insurance agents?", a: "By building trust with local independent agents, whose clients often ask which roofer to call after a storm." },
    { q: "Can a roofer promise the insurance will pay?", a: "No. Only the insurer decides what is covered. Roofers can document damage and explain the inspection and claims steps." },
    { q: "How do I get on an insurance company's preferred contractor list?", a: "Ask the carriers and claims programs active in your area whether they use a contractor network and what they require. Requirements such as licensing, insurance and pricing rules vary by carrier and state." },
    { q: "What should a roofer document for an insurance claim?", a: "Photos of the whole roof and close-ups of each damaged area, damage to gutters, vents and siding, the storm and inspection dates, and a short plain summary the homeowner can share with the adjuster." },
    { q: "Are there rules for insurance roofing work?", a: "Yes, and they differ by state. Some states restrict what contractors can offer or say about deductibles and claims, so check your state's rules before advertising." },
  ],
  related: [
    { href: "/storm-damage-leads", label: "Storm damage leads" },
    { href: "/blog/roofing-lead-follow-up", label: "How to follow up on roofing leads" },
    { href: "/blog/free-roofing-leads", label: "Free roofing leads" },
    { href: "/roof-repair-leads", label: "Roof repair leads" },
  ],
};

export const costReport: ContentDoc = {
  slug: "roofing-lead-cost-report-2026",
  path: "/roofing-lead-cost-report-2026",
  kind: "article",
  title: "Roofing Lead Cost Report 2026: Data From 18 Campaigns",
  description:
    "Roofing lead costs from 18 published campaigns and 11,190 leads: median $13.40 per lead, a $3.75 to $24 range, verified vs standard leads and cost drivers.",
  eyebrow: "Data report",
  h1: "Roofing Lead Cost Report 2026: What 18 Campaigns and 11,190 Leads Cost",
  intro:
    "This report pulls together every published roofing campaign on this site that lists a cost per lead: 18 campaigns and 11,190 leads, run on Facebook and Instagram between August 2025 and October 2026. Client names are left out. Each figure links to its full case study.",
  published: "2026-11-25",
  updated: "2026-11-25",
  breadcrumbs: [{ name: "Roofing Lead Cost Report 2026", path: "/roofing-lead-cost-report-2026" }],
  ctaTitle: "Want to know what leads would cost in your market?",
  shortAnswer:
    "Across 18 published roofing campaigns and 11,190 leads, cost per lead ranged from $3.75 to $24, with a median of $13.40. Phone-verified campaigns had a median of $14.80 per lead; standard campaigns had a median of $5.31. Verification adds cost per lead but removes fake and unreachable numbers.",
  blocks: [
    { type: "h2", id: "headline", text: "Headline numbers" },
    {
      type: "table",
      caption: "All 18 published campaigns with a cost per lead.",
      head: ["Measure", "Value", "Notes"],
      rows: [
        ["Campaigns", "18", "Every published case study on this site that lists a cost per lead"],
        ["Leads", "11,190", "Sum of the lead counts in those case studies"],
        ["Median cost per lead", "$13.40", "Half the campaigns were below, half above"],
        ["Lowest", "$3.75", "[25 leads on a campaign's first day](/case-studies/roofing-25-leads-one-day-3-75)"],
        ["Highest", "$24", "[1,024 OTP-verified leads for a pay-per-lead agency](/case-studies/ppl-agency-1024-otp-verified-roofing-leads)"],
      ],
    },

    { type: "h2", id: "how-much", text: "How much do roofing leads cost?" },
    {
      type: "p",
      text: "In our published campaigns, between $3.75 and $24 per lead, with a median of $13.40. Where a campaign falls in that range depends mostly on the offer, the creative, the market and how strictly leads are verified. Cost per lead is only the first number: what matters is cost per booked inspection and cost per signed job.",
    },

    { type: "h2", id: "all", text: "Every campaign in the report" },
    {
      type: "table",
      caption: "Sorted by cost per lead. Links open the full case study.",
      head: ["Campaign", "Leads", "Cost per lead"],
      rows: [
        ["[First-day campaign](/case-studies/roofing-25-leads-one-day-3-75)", "25", "$3.75"],
        ["[After Meta's Andromeda update](/case-studies/537-qualified-leads-13-days-andromeda-update)", "537", "$4.27"],
        ["[Roofing agency, B2B](/case-studies/roofing-agency-664-leads-4-51)", "664", "$4.51"],
        ["[Five-month campaign](/case-studies/1480-roofing-leads-4-77-cpl)", "1,480", "$4.77"],
        ["[Five weeks, verified](/case-studies/825-verified-roofing-leads-4-95-cpl)", "825", "$4.95"],
        ["[October to January](/case-studies/1865-roofing-leads-5-24-cpl-oct-jan)", "1,865", "$5.24"],
        ["[Texas, $0-down offer](/case-studies/texas-roofer-686-leads-8-days-0-down-offer)", "686", "$5.31"],
        ["[Texas, 8 days](/case-studies/texas-850-roofing-leads-8-days-7-60)", "850", "$7.60"],
        ["[28 days, validated](/case-studies/215-validated-roofing-leads-12-79-cpl)", "215", "$12.79"],
        ["[28 days, verified](/case-studies/roofing-227-leads-14-cpl-28-days)", "227", "$14.00"],
        ["[Since October 6](/case-studies/roofing-201-leads-14-45-cpl)", "201", "$14.45"],
        ["[14 days](/case-studies/roofing-154-leads-14-58-cpl)", "154", "$14.58"],
        ["[New ad account, OTP-verified](/case-studies/261-otp-verified-leads-7-days-new-account)", "261", "$14.80"],
        ["[Agency client, exclusive](/case-studies/agency-client-1068-exclusive-roofing-leads-17-40)", "1,068", "$17.40"],
        ["[Florida, 4 locations, OTP-verified](/case-studies/florida-365-otp-verified-leads-4-locations)", "365", "$19.50"],
        ["[14 days, OTP-verified](/case-studies/448-otp-verified-roofing-leads-20-10-cpl)", "448", "$20.10"],
        ["[Miami, Tampa and Orlando, verified](/case-studies/florida-295-verified-roofing-leads-miami-tampa-orlando)", "295", "$22.58"],
        ["[Pay-per-lead agency, OTP-verified](/case-studies/ppl-agency-1024-otp-verified-roofing-leads)", "1,024", "$24.00"],
      ],
    },

    { type: "h2", id: "verified", text: "Verified vs standard leads" },
    {
      type: "table",
      caption: "Campaigns whose case study describes leads as verified, OTP-verified or validated, compared with the rest.",
      head: ["Group", "Campaigns", "Median cost per lead"],
      rows: [
        ["Phone-verified or validated", "9", "$14.80"],
        ["Standard", "9", "$5.31"],
      ],
    },
    {
      type: "p",
      text: "Verification adds a step for the homeowner, so fewer people finish the form and each lead costs more. In exchange, numbers are real and reachable before your team calls. For many roofing companies the higher cost per lead is offset by fewer wasted calls. See [verified roofing leads](/verified-roofing-leads).",
    },

    { type: "h2", id: "markets", text: "Texas and Florida" },
    {
      type: "p",
      text: "The two Texas campaigns in the report came in at $5.31 and $7.60 per lead; neither case study describes its leads as verified. The two Florida roofing campaigns, at $19.50 and $22.58, used OTP verification across several locations. With only two campaigns per state, the difference says more about verification than about the state itself. Market detail is on [roofing leads in Texas](/roofing-leads-texas) and [roofing leads in Florida](/roofing-leads-florida).",
    },

    { type: "h2", id: "drivers", text: "What drives roofing cost per lead" },
    {
      type: "ul",
      items: [
        "**The offer.** A specific offer, such as $0-down financing, took one Texas roofer from zero leads to 686 in 8 days at $5.31.",
        "**Creative.** Most of the lowest-cost campaigns held a click-through rate above 2%; the Texas 850-lead campaign reached 3.79%.",
        "**Verification.** OTP and multi-step validation raise cost per lead and lower the share of bad numbers.",
        "**Scale and time.** Long-running campaigns, such as 1,480 leads at $4.77 over five months, keep cost per lead low with clear rules for launching, killing and scaling ads.",
      ],
    },

    { type: "h2", id: "method", text: "Method and limits" },
    {
      type: "p",
      text: "The campaigns were run by [Roofing Systems Co.](/about). Included: every case study on roofingsystems.co that states a single cost per lead, as published on 25 November 2026. Excluded: case studies without a cost per lead, ranges instead of a single figure, and the Florida home service campaign that also covered gutters and solar. Campaigns differ in market, offer, budget and length, so treat these numbers as real benchmarks, not a quote for your market. An earlier study of 15 of these campaigns is in [roofing Facebook ads cost per lead](/blog/roofing-facebook-ads-cost-per-lead).",
    },
    {
      type: "p",
      text: "You may cite this report with a link to this page. More published figures are on [roofing marketing statistics](/roofing-marketing-statistics). For what leads would cost in your area, see [how much roofing leads cost](/blog/how-much-do-roofing-leads-cost) or [book a free strategy call](/book).",
    },
    {
      type: "callout",
      title: "Cite this data",
      text: "You are welcome to use these figures. Please credit \"Roofing Systems Co., Roofing Lead Cost Report 2026\" and link to this page. Logos and more data are in our [media kit](/media-kit).",
    },
  ],
  faqs: [
    { q: "How much do roofing leads cost in 2026?", a: "Across 18 published roofing campaigns and 11,190 leads, cost per lead ranged from $3.75 to $24, with a median of $13.40." },
    { q: "Do verified roofing leads cost more?", a: "Yes, per lead. Phone-verified campaigns had a median of $14.80 per lead, compared with $5.31 for standard campaigns, but verified numbers are real and reachable." },
    { q: "Where does the data come from?", a: "From every published case study on this site that lists a single cost per lead. Client names are left out and each figure links to its case study." },
    { q: "Can I cite this report?", a: "Yes, with a link to this page." },
  ],
  related: [
    { href: "/roofing-lead-cost-calculator", label: "Roofing lead cost calculator" },
    { href: "/roofing-marketing-statistics", label: "Roofing marketing statistics" },
    { href: "/blog/how-much-do-roofing-leads-cost", label: "How much do roofing leads cost?" },
    { href: "/blog/roofing-facebook-ads-cost-per-lead", label: "Facebook ads cost per lead study" },
    { href: "/pay-per-lead-roofing", label: "Pay per lead roofing" },
    { href: "/case-studies", label: "All case studies" },
  ],
};

export const articles: ContentDoc[] = [...dailyPosts, costPerLeadStudy, roofingLeadsCost, chooseLeadGenCompany, howToGetRoofingLeads, digitalMarketingRoofing, offSeasonRoofing, startRoofingCompany, growRoofingBusiness, salesTraining, marketingIdeas, freeRoofingLeads, insuranceLeads, roofingAdvertisingIdeas, sharedVsExclusive, leadFollowUp];
export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
