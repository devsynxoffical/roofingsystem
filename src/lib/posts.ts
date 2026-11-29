/*
  Daily blog posts (from 29 Nov 2026). One new ContentDoc is added to `dailyPosts` per day,
  following seo/blog-plan.md. Everything here is picked up automatically by the blog index,
  the sitemap, /llms.txt and /llms-full.txt through `articles` in content.ts.

  Rules for every post: the title is the search phrase, a 40 to 60 word shortAnswer, a table
  or numbered steps, 4 to 6 FAQs, links to the matching service pages, only figures published
  on this site (case studies or the cost report), and no em dashes.
*/
import type { ContentDoc } from "./content";

const socialMediaMarketing: ContentDoc = {
  slug: "social-media-marketing-for-roofers",
  path: "/blog/social-media-marketing-for-roofers",
  kind: "article",
  title: "Social Media Marketing for Roofers: What to Post and Run",
  description:
    "Social media marketing for roofers: which platforms matter, 10 post ideas, a weekly plan and what paid social costs, with real roofing campaign numbers.",
  eyebrow: "Social media marketing for roofers",
  h1: "Social Media Marketing for Roofers: What to Post, Where and What to Pay For",
  intro:
    "Social media does two different jobs for a roofing company. Free posts build trust with people who already know you. Paid ads reach homeowners who have never heard of you. This guide covers both, with post ideas you can use this week and real numbers from roofing ad campaigns.",
  published: "2026-11-29",
  updated: "2026-11-29",
  breadcrumbs: [
    { name: "Blog", path: "/blog" },
    { name: "Social Media Marketing for Roofers", path: "/blog/social-media-marketing-for-roofers" },
  ],
  ctaTitle: "Want social media to bring booked inspections, not just likes?",
  shortAnswer:
    "Social media marketing for roofers works best as two tracks: regular posts of real jobs, reviews and crews to build trust, and paid Facebook and Instagram ads to reach new homeowners. Across our 18 published roofing campaigns, paid social leads cost between $3.75 and $24 each, with a median of $13.40.",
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

/** Newest first. Add each day's post at the top. */
export const dailyPosts: ContentDoc[] = [socialMediaMarketing];
