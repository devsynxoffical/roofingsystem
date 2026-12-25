/*
  Daily blog posts (from 29 Nov 2026). One new ContentDoc is added to `dailyPosts` per day,
  following seo/blog-plan.md. Everything here is picked up automatically by the blog index,
  the sitemap, /llms.txt and /llms-full.txt through `articles` in content.ts.

  Rules for every post: the title is the search phrase, a 40 to 60 word shortAnswer, a table
  or numbered steps, 4 to 6 FAQs, links to the matching service pages, only figures published
  on this site (case studies or the cost report), and no em dashes.
*/
import type { ContentDoc } from "./content";

const roofingMarketingPlan: ContentDoc = {
  slug: "roofing-marketing-plan",
  path: "/blog/roofing-marketing-plan",
  kind: "article",
  title: "Roofing Marketing Plan: A 12-Month Template for 2026",
  description:
    "A roofing marketing plan template for 2026: goals, budget maths, channels, a 12-month calendar and a commercial version, with real campaign numbers.",
  eyebrow: "Roofing marketing plan",
  h1: "Roofing Marketing Plan: A Simple 12-Month Template for a Roofing Company",
  intro:
    "Most roofing companies market in bursts: a push after a storm, then nothing until the phone goes quiet. A written marketing plan fixes that. This template fits on one page, works backwards from the jobs you want, and uses real numbers from published roofing campaigns where a number is needed.",
  published: "2026-11-30",
  updated: "2026-12-24",
  breadcrumbs: [
    { name: "Blog", path: "/blog" },
    { name: "Roofing Marketing Plan", path: "/blog/roofing-marketing-plan" },
  ],
  ctaTitle: "Want this plan built and run for your roofing company?",
  shortAnswer:
    "A roofing marketing plan is a one-page document that sets a yearly job and revenue goal, works backwards to the leads and budget needed, picks two or three channels, and schedules campaigns by season. Review it every month against four numbers: leads, cost per lead, booked inspections and signed jobs.",
  blocks: [
    { type: "h2", id: "what-goes-in", text: "What goes in a marketing plan for a roofing company?" },
    {
      type: "p",
      text: "A plan does not need to be long. It needs to answer six questions, in this order. Each one is a section below.",
    },
    {
      type: "ol",
      items: [
        "**Goal.** How many jobs and how much revenue do you want this year?",
        "**Customer and area.** Which homeowners, which job types, which cities or ZIP codes?",
        "**Budget.** How many leads does the goal need, and what will they cost?",
        "**Channels.** Which two or three will you run properly?",
        "**Calendar.** What runs in each season?",
        "**Tracking.** Which numbers do you check every month?",
      ],
    },

    { type: "h2", id: "goal", text: "Step 1: Set the goal in jobs, not leads" },
    {
      type: "p",
      text: "Start with signed roofs, because that is what pays the crews. Write down the number of jobs you want in the year and your average job value. Everything else in the plan is worked out from those two numbers. For how a growing company sets these targets, see [how to grow a roofing business](/blog/how-to-grow-a-roofing-business).",
    },

    { type: "h2", id: "customer", text: "Step 2: Choose the customer, the job type and the area" },
    {
      type: "p",
      text: "A plan aimed at everyone ends up as a generic free inspection ad. Pick the work you want more of. [Roof replacement leads](/roof-replacement-leads) need financing or warranty offers and weeks of follow-up. [Roof repair leads](/roof-repair-leads) need a fast response. [Storm damage leads](/storm-damage-leads) need a campaign that is ready before the storm. Then list the cities, counties or ZIP codes your crews can reach, and keep the ads inside them.",
    },

    { type: "h2", id: "budget", text: "Step 3: Work out the budget backwards" },
    {
      type: "p",
      text: "Use your own close rates if you track them. If you do not, your first three months of the plan are how you find them. The maths is four lines:",
    },
    {
      type: "table",
      caption: "Fill the right-hand column with your own figures. The cost per lead range is from our published campaigns.",
      head: ["Line", "How to work it out", "Your number"],
      rows: [
        ["Jobs wanted per month", "Yearly goal divided by 12, adjusted for season", ""],
        ["Inspections needed", "Jobs divided by your inspection-to-job close rate", ""],
        ["Leads needed", "Inspections divided by your lead-to-inspection rate", ""],
        ["Ad budget", "Leads multiplied by your cost per lead", ""],
      ],
    },
    {
      type: "p",
      text: "For the last line you need a cost per lead. Across our 18 published roofing campaigns and 11,190 leads on Facebook and Instagram, cost per lead ranged from $3.75 to $24, with a median of $13.40. At the median, 100 leads a month is about $1,340 in ad spend, before management and creative. Your market and offer will move that number, so treat it as a starting point. The full data is in the [roofing lead cost report](/roofing-lead-cost-report-2026) and in [how much roofing leads cost](/blog/how-much-do-roofing-leads-cost).",
    },

    { type: "h2", id: "channels", text: "Step 4: Pick two or three channels and run them properly" },
    {
      type: "table",
      caption: "Start with one paid channel and the two free ones. Add more only when the first is tracked and working.",
      head: ["Channel", "What it does", "How fast", "More detail"],
      rows: [
        ["Facebook and Instagram ads", "Reaches homeowners in your area who are not searching yet", "Days", "[Facebook ads for roofers](/facebook-ads-for-roofers)"],
        ["Google Ads", "Catches people searching for a roofer now", "Days", "[Google Ads for roofers](/google-ads-for-roofers)"],
        ["SEO and Google Business Profile", "Free visibility when people search your services or name", "Months", "[Roofing SEO](/roofing-seo)"],
        ["Reviews and referrals", "Proof that makes every other channel convert better", "Ongoing", "[Roofing marketing ideas](/blog/roofing-marketing-ideas)"],
        ["Follow-up (CRM, text, email)", "Turns the leads you already paid for into inspections", "Immediate", "[Roofing CRM automation](/roofing-crm-automation)"],
      ],
    },
    {
      type: "p",
      text: "Follow-up belongs in the plan as a channel of its own. A lead that waits an hour for a call often books with someone else, so the same ad budget produces fewer jobs. A wider comparison of the options is in [digital marketing for roofing companies](/blog/digital-marketing-for-roofing-companies).",
    },

    { type: "h2", id: "calendar", text: "Step 5: The 12-month roofing marketing calendar" },
    {
      type: "p",
      text: "Roofing demand follows the weather, so the plan should too. This calendar is a template for most US markets. Shift the storm quarters to match your area: in Dallas County, for example, hail reports cluster from March to June, and the Atlantic hurricane season runs from 1 June to 30 November.",
    },
    {
      type: "table",
      caption: "A template. Move the storm and peak quarters to match your local season.",
      head: ["Quarter", "Focus", "Offer", "What to prepare"],
      rows: [
        ["January to March", "Replacement and financing; set up tracking", "$0 down or monthly payments (lender terms apply)", "Storm campaign ready to launch; new photos and reviews"],
        ["April to June", "Storm and inspection season in many markets", "Free storm or hail inspection", "Extra budget and call capacity after each event"],
        ["July to September", "Peak replacement season; ask every customer for a review", "Replacement package with warranty", "Before and after content from summer jobs"],
        ["October to December", "Keep leads coming while others stop advertising", "Pre-winter check; financing", "Next year's goal, budget and calendar"],
      ],
    },
    {
      type: "p",
      text: "Do not switch everything off in the quiet months. One of our published campaigns produced [1,865 leads at $5.24 each from October to January](/case-studies/1865-roofing-leads-5-24-cpl-oct-jan), and a Texas roofer's $0-down offer brought [686 homeowner leads in 8 days](/case-studies/texas-roofer-686-leads-8-days-0-down-offer). See [roofing marketing in the off-season](/blog/roofing-marketing-off-season) for that part of the year in detail.",
    },

    { type: "h2", id: "tracking", text: "Step 6: Track four numbers every month" },
    {
      type: "ol",
      items: [
        "**Leads.** Calls, forms and messages, by channel.",
        "**Cost per lead.** Spend divided by leads, by channel.",
        "**Booked inspections.** How many leads agreed to a visit.",
        "**Signed jobs and revenue.** The line the whole plan is judged on.",
      ],
    },
    {
      type: "p",
      text: "Once a month, compare each number with the plan and change one thing: the offer, the creative, the area or the follow-up. A Dallas roofer measured this way closed [$127,500 and 34 installs in about 60 days](/case-studies/dallas-roofer-127500-closed-34-installs). If you would rather have the whole plan built and run as one system, that is what our [roofing marketing](/roofing-marketing) service does.",
    },

    { type: "h2", id: "template", text: "The one-page roofing marketing plan template" },
    {
      type: "table",
      caption: "Copy this table and fill in the right-hand column.",
      head: ["Section", "Write down"],
      rows: [
        ["Goal", "Jobs and revenue for the year, split by quarter"],
        ["Customer and area", "Job types you want; cities, counties or ZIP codes"],
        ["Budget", "Leads needed per month and the ad budget for them"],
        ["Channels", "One paid channel, plus Google Business Profile, reviews and follow-up"],
        ["Calendar", "The offer and focus for each quarter"],
        ["Tracking", "Leads, cost per lead, booked inspections, signed jobs; reviewed monthly"],
        ["Owner", "One named person responsible for each line"],
      ],
    },

    { type: "h2", id: "commercial", text: "Commercial roofing marketing plan: what changes" },
    {
      type: "p",
      text: "The same one-page template works for commercial roofing, but four lines change because the buyer is a business, not a homeowner.",
    },
    {
      type: "table",
      caption: "How to fill in the template for a commercial roofing company.",
      head: ["Section", "Residential plan", "Commercial plan"],
      rows: [
        ["Customer", "Homeowners in your ZIP codes", "Property managers, facility managers, building owners and associations"],
        ["Goal", "Jobs and revenue per quarter", "Jobs plus maintenance agreements, which bring repeat work"],
        ["Channels", "Facebook and Instagram ads, Google Ads, Google Business Profile", "Direct outreach and email to named buyers, Google search, LinkedIn, referrals from general contractors"],
        ["Calendar", "Seasonal offers and storms", "Buyers' budget cycles and planned maintenance, plus storm response"],
        ["Tracking", "Leads, inspections, signed jobs", "Bids sent, bids won, contract value and renewals"],
      ],
    },
    {
      type: "p",
      text: "Commercial sales cycles are longer and involve more people, so plan for follow-up over months and keep a list of every building you have quoted. See [commercial roofing leads](/commercial-roofing-leads) for how we approach that market.",
    },
  ],
  faqs: [
    {
      q: "What is a roofing marketing plan?",
      a: "A roofing marketing plan is a short written document that sets a yearly job and revenue goal, works out the leads and budget needed to reach it, chooses the channels to use and schedules campaigns by season. It is reviewed every month against leads, cost per lead, booked inspections and signed jobs.",
    },
    {
      q: "How do I create a marketing plan for a roofing company?",
      a: "Set a goal in jobs and revenue, choose the job types and area you want, work backwards to the leads and budget needed, pick two or three channels, schedule an offer for each quarter and track four numbers each month: leads, cost per lead, booked inspections and signed jobs.",
    },
    {
      q: "How much should a roofing company budget for marketing?",
      a: "Work it out from your goal: jobs wanted, divided by your close rates, gives the leads you need, and leads multiplied by cost per lead gives the ad budget. In our 18 published campaigns, cost per lead ranged from $3.75 to $24, with a median of $13.40.",
    },
    {
      q: "What are the best roofing marketing strategies?",
      a: "The ones you run consistently and can measure. For most roofing companies that means one paid channel such as Facebook and Instagram ads or Google Ads, a complete Google Business Profile, a steady flow of reviews, and fast follow-up on every lead.",
    },
    {
      q: "Is there a commercial roofing marketing plan template?",
      a: "Yes. Use the same one-page template, but write property managers, facility managers and building owners as the customer, add maintenance agreements to the goal, use direct outreach, email, Google search and contractor referrals as channels, and track bids sent, bids won and contract value.",
    },
    {
      q: "Should roofers keep marketing in the off-season?",
      a: "Yes. Fewer roofers advertise in the quiet months, and homeowners still plan replacements. One of our published campaigns produced 1,865 leads at $5.24 each from October to January.",
    },
  ],
  related: [
    { href: "/how-long-does-roofing-marketing-take", label: "How long does roofing marketing take?" },
    { href: "/roofing-lead-cost-calculator", label: "Roofing lead cost calculator" },
    { href: "/roofing-marketing", label: "Roofing marketing" },
    { href: "/blog/roofing-marketing-ideas", label: "Roofing marketing ideas" },
    { href: "/blog/roofing-marketing-off-season", label: "Roofing marketing in the off-season" },
    { href: "/roofing-lead-cost-report-2026", label: "Roofing lead cost report" },
  ],
};

const socialMediaMarketing: ContentDoc = {
  slug: "social-media-marketing-for-roofers",
  path: "/blog/social-media-marketing-for-roofers",
  kind: "article",
  title: "Social Media Marketing for Roofers and Roofing Companies",
  description:
    "Social media marketing for roofers: which platforms matter, 10 post ideas, a weekly plan and what paid social costs, with real roofing campaign numbers.",
  eyebrow: "Social media marketing for roofers",
  h1: "Social Media Marketing for Roofers: What to Post, Where and What to Pay For",
  intro:
    "Social media does two different jobs for a roofing company. Free posts build trust with people who already know you. Paid ads reach homeowners who have never heard of you. This guide covers both, with post ideas you can use this week and real numbers from roofing ad campaigns.",
  published: "2026-11-29",
  updated: "2026-12-25",
  breadcrumbs: [
    { name: "Blog", path: "/blog" },
    { name: "Social Media Marketing for Roofers", path: "/blog/social-media-marketing-for-roofers" },
  ],
  ctaTitle: "Want social media to bring booked inspections, not just likes?",
  shortAnswer:
    "Social media marketing for roofers and roofing companies works best as two tracks: regular posts of real jobs, reviews and crews to build trust, and paid Facebook and Instagram ads to reach new homeowners. Across our 18 published roofing campaigns, paid social leads cost $3.75 to $24 each, with a median of $13.40.",
  blocks: [
    { type: "h2", id: "organic-vs-paid", text: "Organic posts vs paid social ads for roofers" },
    {
      type: "p",
      text: "Organic posts are free and reach mostly people who already follow you: past customers, their friends and neighbors. They rarely fill a calendar on their own, but they make your company look active and trustworthy when a homeowner checks you out. Paid ads are how social media produces new leads on demand, because you choose the area, the offer and the budget.",
    },
    {
      type: "table",
      caption: "Paid figures are from our published roofing campaigns on Facebook and Instagram.",
      head: ["", "Organic posts", "Paid social ads"],
      rows: [
        ["Who sees it", "Followers and their friends", "Homeowners you target by area"],
        ["Cost", "Free (time)", "$3.75 to $24 per lead in our campaigns"],
        ["Speed", "Slow, builds over months", "Leads within days"],
        ["Best for", "Trust, reviews, referrals", "New inspections every week"],
      ],
    },

    { type: "h2", id: "platforms", text: "Which social media platforms matter for roofers?" },
    {
      type: "table",
      caption: "Start with the first two rows. Add the others once a routine is working.",
      head: ["Platform", "What it is good for", "Priority"],
      rows: [
        ["Facebook", "Local homeowners, reviews, community groups and the largest ad audience", "High"],
        ["Instagram", "Before and after photos, Reels of real jobs, ads inside the same Meta account", "High"],
        ["Google Business Profile", "Not a social network, but posts and photos show when people search your name", "High"],
        ["YouTube", "Longer videos: roof walkthroughs, answers to common questions", "Medium"],
        ["TikTok", "Short job-site videos, mostly for reach and recruiting", "Medium"],
        ["Nextdoor", "Neighborhood recommendations after you finish a job nearby", "Medium"],
      ],
    },
    {
      type: "p",
      text: "Instagram is not a separate ad platform. It is a set of placements inside Meta Ads, next to Facebook, so one campaign covers both. See [Instagram ads for roofers](/instagram-ads-for-roofers) and [Facebook ads for roofers](/facebook-ads-for-roofers).",
    },

    { type: "h2", id: "post-ideas", text: "10 roofing social media post ideas" },
    {
      type: "ol",
      items: [
        "**Before and after.** Two photos of the same roof, with the neighborhood named.",
        "**A job in progress.** A short video of the crew tearing off or installing.",
        "**A customer review.** A screenshot of the review with a photo of the finished roof.",
        "**Meet the crew.** One team member, their role and how long they have been roofing.",
        "**What we found.** Damage a homeowner could not see from the ground, explained in plain words.",
        "**A common question answered.** How long a roof lasts, what a warranty covers, how financing works.",
        "**After a storm.** What to check on your roof and how to ask for an inspection.",
        "**Materials explained.** Shingle, metal or tile, with a real job as the example.",
        "**The area you serve.** A finished job in a named town, so local people recognise it.",
        "**An offer.** A free inspection, financing or a seasonal check, with one clear way to respond.",
      ],
    },
    {
      type: "p",
      text: "Real photos and videos from your own jobs work better than stock images, in posts and in ads. The same idea drives [roofing ad creatives](/roofing-ad-creatives) and the [roofing advertising ideas](/blog/roofing-advertising-ideas) guide.",
    },

    { type: "h2", id: "weekly-plan", text: "A simple weekly social media plan for a roofing company" },
    {
      type: "table",
      caption: "Three posts a week that you keep up are better than a daily plan you drop after a month.",
      head: ["Day", "Post", "Why"],
      rows: [
        ["Monday", "Before and after from last week", "Shows fresh, real work"],
        ["Wednesday", "A question answered or a material explained", "Helps homeowners who are researching"],
        ["Friday", "A review or a crew photo", "Builds trust before the weekend"],
        ["Any day", "Reply to every comment and message the same day", "Speed is what turns interest into a call"],
      ],
    },

    { type: "h2", id: "management", text: "Roofing social media management: do it yourself or hire it out?" },
    {
      type: "p",
      text: "Organic posting is easy to keep in-house: a crew member or office manager can post job photos, reviews and short videos with the weekly plan above. Paid social ads are different. They need offers, creative testing, targeting, a landing page and fast follow-up, and mistakes cost money every day.",
    },
    {
      type: "ul",
      items: [
        "**Keep in-house:** daily job photos, reviews, replies to comments and messages, team and community posts.",
        "**Hire out:** paid campaigns on Facebook and Instagram, creative testing, landing pages, lead verification and CRM follow-up.",
        "**Ask any agency:** who owns the ad account and the data, whether leads are exclusive, and which real roofing results they can show with numbers.",
      ],
    },
    {
      type: "p",
      text: "For social media ads for roofers run as one system, see [Facebook ads for roofers](/facebook-ads-for-roofers) and [Instagram ads for roofers](/instagram-ads-for-roofers).",
    },
    { type: "h2", id: "paid", text: "What paid social media costs for roofers" },
    {
      type: "p",
      text: "Paid social is where the numbers become predictable. Across 18 published campaigns and 11,190 leads, our cost per lead ranged from $3.75 to $24, with a median of $13.40. The full data is in the [roofing lead cost report](/roofing-lead-cost-report-2026).",
    },
    {
      type: "table",
      caption: "Published Facebook and Instagram campaigns. Results vary by market, offer and follow-up.",
      head: ["Campaign", "Leads", "Cost per lead", "Source"],
      rows: [
        ["13 days", "537 qualified leads", "$4.27", "[Case study](/case-studies/537-qualified-leads-13-days-andromeda-update)"],
        ["Texas, 8 days, $0-down offer", "686 homeowner leads", "$5.31", "[Case study](/case-studies/texas-roofer-686-leads-8-days-0-down-offer)"],
        ["Texas, 8 days", "850 website leads", "$7.60", "[Case study](/case-studies/texas-850-roofing-leads-8-days-7-60)"],
        ["Florida, 4 locations", "365 OTP-verified leads", "$19.50", "[Case study](/case-studies/florida-365-otp-verified-leads-4-locations)"],
      ],
    },
    {
      type: "p",
      text: "A lead is not a job. What decides the return is how fast your team responds. Every lead should get a text and a call within minutes, which is what [roofing CRM automation](/roofing-crm-automation) is for. A Dallas roofer using this system closed [$127,500 and 34 installs in about 60 days](/case-studies/dallas-roofer-127500-closed-34-installs).",
    },

    { type: "h2", id: "measure", text: "How to measure social media marketing for a roofing company" },
    {
      type: "ol",
      items: [
        "**Leads.** Form fills, calls and messages that came from social media.",
        "**Cost per lead.** Ad spend divided by leads.",
        "**Booked inspections.** How many leads agreed to a visit.",
        "**Signed jobs and revenue.** The only numbers that pay the crew.",
      ],
    },
    {
      type: "p",
      text: "Likes, followers and views are useful signs that a post is working, but they are not results. Track the four numbers above each week. For the wider picture, see [digital marketing for roofing companies](/blog/digital-marketing-for-roofing-companies).",
    },
  ],
  faqs: [
    {
      q: "What is social media marketing for roofing companies?",
      a: "It is using Facebook, Instagram and other platforms to win roofing jobs: posting real jobs, crews and reviews so homeowners trust you, and running paid ads that reach homeowners in your service area who have never heard of you. Both should lead to booked inspections, not just likes.",
    },
    {
      q: "Does social media marketing work for roofers?",
      a: "Yes, in two ways. Regular posts of real jobs and reviews build trust with people who already know your company. Paid Facebook and Instagram ads reach new homeowners in your service area and produce leads within days.",
    },
    {
      q: "Which social media platform is best for roofing companies?",
      a: "Facebook and Instagram, because they share one ad account and reach most local homeowners. Keep your Google Business Profile updated too. Add YouTube, TikTok or Nextdoor once you have a routine that works.",
    },
    {
      q: "How often should a roofing company post on social media?",
      a: "Three posts a week is enough if they show real work: a before and after, an answer to a common question and a review or crew photo. Consistency matters more than volume.",
    },
    {
      q: "How much do social media ads cost for roofers?",
      a: "In our 18 published roofing campaigns on Facebook and Instagram, cost per lead ranged from $3.75 to $24, with a median of $13.40. The cost depends on the market, the offer and whether phone numbers are verified.",
    },
    {
      q: "What should roofers post on social media?",
      a: "Before and after photos, short videos of jobs in progress, customer reviews, crew introductions, answers to common questions, storm checklists and clear offers such as a free inspection or financing.",
    },
  ],
  related: [
    { href: "/instagram-ads-for-roofers", label: "Instagram ads for roofers" },
    { href: "/facebook-ads-for-roofers", label: "Facebook ads for roofers" },
    { href: "/blog/roofing-advertising-ideas", label: "Roofing advertising ideas" },
    { href: "/blog/digital-marketing-for-roofing-companies", label: "Digital marketing for roofing companies" },
  ],
};

const stormSeasonByCity: ContentDoc = {
  slug: "roofing-storm-season-by-city",
  path: "/blog/roofing-storm-season-by-city",
  kind: "article",
  title: "Hail and Storm Season by City: Data for 16 Roofing Markets",
  description:
    "NOAA storm records for 16 roofing markets, 2021 to 2025: hail counts, largest hail, peak months, wind and tornadoes, and when to plan roofing campaigns.",
  eyebrow: "Roofing market data",
  h1: "Hail and Storm Season by City: NOAA Data for 16 Roofing Markets",
  intro:
    "Storm season is not the same everywhere. A Fort Worth roofer and a Tampa roofer face different weather, in different months, with different insurance work behind it. We counted every county record in the NOAA Storm Events Database from 2021 to 2025 for 16 markets where roofers buy leads, so you can see when and why demand rises in each one.",
  published: "2026-12-11",
  updated: "2026-12-11",
  breadcrumbs: [
    { name: "Blog", path: "/blog" },
    { name: "Hail and Storm Season by City", path: "/blog/roofing-storm-season-by-city" },
  ],
  ctaTitle: "Want campaigns timed to your market's storm season?",
  shortAnswer:
    "From 2021 to 2025, NOAA logged the most hail in Tarrant County (Fort Worth, 304 reports) and Oklahoma County (270), with May the peak month in most Texas and Oklahoma markets. Florida, Georgia, North Carolina and Arizona markets see far less hail but more wind, tropical storm and monsoon damage.",
  blocks: [
    { type: "h2", id: "the-data", text: "Hail and storm reports by city, 2021 to 2025" },
    {
      type: "p",
      text: "Each row is the main county for that city. Figures are county records from the [NOAA Storm Events Database](https://www.ncei.noaa.gov/stormevents/) for 1 January 2021 to 31 December 2025. Hail reports count every hail record of any size. Wind reports count thunderstorm wind records. Main risk is the larger of the two. Each city name links to its own market page with more detail.",
    },
    {
      type: "table",
      caption: "Hail, wind and tornado records by county, 2021 to 2025 (NOAA Storm Events Database)",
      head: ["Market", "County", "Hail reports", "Hail 1 in or larger", "Largest hail", "Top hail months", "Wind reports", "Tornadoes", "Main risk"],
      rows: [
        ["[Fort Worth, TX](/roofing-leads/fort-worth-tx)", "Tarrant County", "304", "255", "5 in", "May and June", "96", "9", "Hail"],
        ["[Oklahoma City, OK](/roofing-leads/oklahoma-city-ok)", "Oklahoma County", "270", "221", "4 in", "May and April", "128", "15", "Hail"],
        ["[San Antonio, TX](/roofing-leads/san-antonio-tx)", "Bexar County", "168", "133", "5.5 in", "April and March", "50", "1", "Hail"],
        ["[Dallas, TX](/roofing-leads/dallas-tx)", "Dallas County", "136", "110", "4 in", "May and April", "62", "5", "Hail"],
        ["[Austin, TX](/roofing-leads/austin-tx)", "Travis County", "120", "101", "3 in", "April and September", "35", "3", "Hail"],
        ["[Denver, CO](/roofing-leads/denver-co)", "Denver County", "80", "69", "2.75 in", "May and June", "18", "2", "Hail"],
        ["[Houston, TX](/roofing-leads/houston-tx)", "Harris County", "77", "68", "2 in", "March and June", "110", "13", "Wind"],
        ["[Phoenix, AZ](/roofing-leads/phoenix-az)", "Maricopa County", "66", "41", "2 in", "October and September", "416", "3", "Wind"],
        ["[Nashville, TN](/roofing-leads/nashville-tn)", "Davidson County", "38", "25", "1.5 in", "May and March", "181", "9", "Wind"],
        ["[Atlanta, GA](/roofing-leads/atlanta-ga)", "Fulton County", "23", "23", "1.75 in", "June and March", "122", "2", "Wind"],
        ["[Miami, FL](/roofing-leads/miami-fl)", "Miami-Dade County", "23", "15", "1.75 in", "April and May", "43", "7", "Wind"],
        ["[Orlando, FL](/roofing-leads/orlando-fl)", "Orange County", "19", "17", "1.75 in", "April and May", "30", "2", "Wind"],
        ["[Fort Lauderdale, FL](/roofing-leads/fort-lauderdale-fl)", "Broward County", "17", "11", "1.5 in", "May and June", "47", "12", "Wind"],
        ["[Jacksonville, FL](/roofing-leads/jacksonville-fl)", "Duval County", "15", "4", "1.25 in", "May and April", "137", "6", "Wind"],
        ["[Charlotte, NC](/roofing-leads/charlotte-nc)", "Mecklenburg County", "8", "5", "1.75 in", "June and May", "43", "3", "Wind"],
        ["[Tampa, FL](/roofing-leads/tampa-fl)", "Hillsborough County", "7", "7", "3 in", "June and April", "14", "3", "Wind"]
      ],
    },
    { type: "h2", id: "what-it-shows", text: "What the numbers show" },
    {
      type: "ul",
      items: [
        "**Hail is concentrated in Texas and Oklahoma.** Fort Worth, Oklahoma City, San Antonio, Dallas and Austin logged 998 of the 1,371 hail reports in this table, about 73%.",
        "**Most of that hail is roof damaging size.** In Fort Worth, 255 of 304 hail reports were 1 inch or larger. In Oklahoma City it was 221 of 270.",
        "**The biggest stones fell in San Antonio and Fort Worth.** Bexar County recorded hail up to 5.5 inches and Tarrant County up to 5 inches.",
        "**Wind leads everywhere else.** Phoenix had 416 thunderstorm wind reports, the most in the table, mostly from the summer monsoon. Nashville (181), Jacksonville (137) and Atlanta (122) also have more wind than hail.",
        "**Tornadoes are not only a Plains problem.** Oklahoma County logged 15, Harris County (Houston) 13 and Broward County (Fort Lauderdale) 12.",
      ],
    },
    { type: "h2", id: "season-by-region", text: "Storm season by region" },
    { type: "h3", text: "Texas and Oklahoma: hail from March to June" },
    {
      type: "p",
      text: "In [Dallas](/roofing-leads/dallas-tx), [Fort Worth](/roofing-leads/fort-worth-tx), [Austin](/roofing-leads/austin-tx), [San Antonio](/roofing-leads/san-antonio-tx) and [Oklahoma City](/roofing-leads/oklahoma-city-ok), the top hail months are April, May and June, with San Antonio starting earlier in March. These are the markets where one storm can create hundreds of insurance claims in a week. Campaigns should be ready before spring, not started after the first storm. Houston is the exception in Texas: it has fewer hail reports (77) and more wind (110), plus Gulf hurricane risk.",
    },
    { type: "h3", text: "Florida: wind, tropical storms and aging roofs" },
    {
      type: "p",
      text: "[Miami](/roofing-leads/miami-fl), [Tampa](/roofing-leads/tampa-fl), [Orlando](/roofing-leads/orlando-fl), [Fort Lauderdale](/roofing-leads/fort-lauderdale-fl) and [Jacksonville](/roofing-leads/jacksonville-fl) all had under 25 hail reports. The work is driven by the Atlantic hurricane season (1 June to 30 November), thunderstorm wind and insurance companies asking for roof replacements on older homes. NOAA zone records show tropical storm conditions in Hillsborough County (Tampa) in four of the five years.",
    },
    { type: "h3", text: "Southeast: summer wind and spring storms" },
    {
      type: "p",
      text: "[Nashville](/roofing-leads/nashville-tn), [Atlanta](/roofing-leads/atlanta-ga) and [Charlotte](/roofing-leads/charlotte-nc) are wind markets. Their wind reports cluster in spring and summer thunderstorms, and Nashville also had 9 tornado records. Demand is steadier through the year, so retail replacement and financing offers matter as much as storm offers.",
    },
    { type: "h3", text: "Mountain and desert: Denver hail, Phoenix monsoon" },
    {
      type: "p",
      text: "[Denver](/roofing-leads/denver-co) is a hail market with a short, sharp season in May and June. [Phoenix](/roofing-leads/phoenix-az) is a wind market: its storms come with the monsoon, which the National Weather Service dates from 15 June to 30 September, and its hail months were September and October.",
    },
    { type: "h2", id: "how-to-use-it", text: "How roofers can use this data" },
    {
      type: "ol",
      items: [
        "**Set your budget by season.** Raise ad spend a few weeks before your market's top months and keep a steady baseline the rest of the year.",
        "**Match the offer to the risk.** Hail markets respond to free inspections and insurance claim help. Wind and hurricane markets respond to leak repair, storm prep and replacement financing.",
        "**Be ready before the storm.** Ads, landing pages and phone coverage should be live before storm season, because competition and costs rise right after a big event.",
        "**Keep leads exclusive.** After a storm, homeowners get many calls. A lead that goes to one roofer only is worth more than one sold to five. See [exclusive vs shared roofing leads](/blog/shared-vs-exclusive-roofing-leads).",
      ],
    },
    {
      type: "callout",
      title: "About this data",
      text: "Storm Events records are reports, not a full count of every storm. Busier areas can have more reports simply because more people see and report the weather. Use the table to compare timing and type of risk, not to predict a single year.",
    },
    {
      type: "callout",
      title: "Cite this data",
      text: "You are welcome to use these figures. Please credit \"Roofing Systems Co., Hail and Storm Season by City (NOAA Storm Events data, 2021 to 2025)\" and link to this page. Logos and more data are in our [media kit](/media-kit).",
    },
  ],
  faqs: [
    {
      q: "Which US city gets the most hail?",
      a: "Among the 16 markets in this table, Fort Worth (Tarrant County) had the most hail reports from 2021 to 2025, with 304, followed by Oklahoma City (Oklahoma County) with 270 and San Antonio (Bexar County) with 168.",
    },
    {
      q: "When is hail season in Texas?",
      a: "In the Texas markets we checked, hail reports peaked from March to June. May was a top month in Dallas and Fort Worth, April and May in Austin and San Antonio started earlier in March.",
    },
    {
      q: "Does Florida get hail?",
      a: "Yes, but much less than Texas. The five Florida markets in this table had between 7 and 23 hail reports each from 2021 to 2025. Wind, tropical storms and older roofs drive most Florida roofing work.",
    },
    {
      q: "When should roofers start storm season marketing?",
      a: "A few weeks before the top storm months for your market. In Texas and Oklahoma that means campaigns ready by March. In Florida, before 1 June when hurricane season starts. In Phoenix, before the monsoon begins on 15 June.",
    },
    {
      q: "Where does this storm data come from?",
      a: "From the NOAA Storm Events Database, run by the National Centers for Environmental Information. We counted county records from 1 January 2021 to 31 December 2025 for the main county of each city.",
    },
  ],
  related: [
    { href: "/blog/roofing-marketing-off-season", label: "Winter and off-season roofing marketing" },
    { href: "/storm-damage-leads", label: "Storm damage roofing leads" },
    { href: "/roofing-leads", label: "Roofing leads by market" },
    { href: "/exclusive-roofing-leads", label: "Exclusive roofing leads" },
    { href: "/blog/shared-vs-exclusive-roofing-leads", label: "Exclusive vs shared roofing leads" },
  ],
};

/** Newest first. Add each day's post at the top. */
export const dailyPosts: ContentDoc[] = [stormSeasonByCity, roofingMarketingPlan, socialMediaMarketing];
