# Daily blog plan: roofingsystems.co

Started 29 Nov 2026 on the owner's instruction: one new blog post every day, published and submitted for indexing the same day.

## How each day works

1. **Pick** the next "Queued" topic below (top to bottom).
2. **Write** it as a new `ContentDoc` at the top of `dailyPosts` in `src/lib/posts.ts`. Nothing else needs wiring: the blog index, sitemap, /llms.txt and /llms-full.txt pick it up.
3. **Format (AEO checklist):** the title is the search phrase; a 40 to 60 word `shortAnswer`; at least one table or numbered list; 4 to 6 FAQs; 900 to 1,400 words; links to the matching service pages and 2 or 3 other posts.
4. **Facts:** only figures published on this site (case studies, /roofing-lead-cost-report-2026) or a linked outside source. Never invent prices or results. No em dashes.
5. **Check:** `npx tsc --noEmit`, `npm run build`, then the page audit (one H1, title under 60, description under 155, FAQ schema matches the visible text, no broken links).
6. **Publish:** commit as DEVSYNX, push to the work branch and to `main` (owner's standing approval, 26 Nov).
7. **Index:** run `seo/tools/submit_changes.py` (IndexNow for Bing and others, plus Search Console sitemap resubmission). The Google Indexing API is not used. Check the new URL with URL Inspection on the next runs until it shows "Submitted and indexed".
8. **Link in:** add the post to 2 older pages where it fits (a related link or a sentence), and mark the row "Published" with the date.

## Topic queue

Every topic comes from a search Google already shows the site for (Search Console, 25 to 29 Nov 2026), where no page answers it directly yet. Position is the best position seen so far.

| Day | Topic and working title | Target search | Seen at | Links to | Status |
|---|---|---|---|---|---|
| 29 Nov | Social Media Marketing for Roofers: What to Post and Run | social media marketing for roofers; roofing social media posts | 71 (61 impressions) | /instagram-ads-for-roofers, /facebook-ads-for-roofers | Published 29 Nov |
| 30 Nov | Roofing Marketing Plan: A Simple 12-Month Template | marketing plan for roofing company; roofing marketing strategies | 16; 76 (31 impressions) | /roofing-marketing, /blog/roofing-marketing-ideas | Published 30 Nov |
| 1 Dec | Roofing Slogans and Taglines: Examples and How to Write One | roofing slogans; roofing advertising slogans | 51; 40 | /roofing-ad-creatives, /blog/roofing-advertising-ideas | Queued |
| 2 Dec | Roofing Facebook Post Ideas for Every Week of the Year | roofing facebook post ideas; roofing social media posts | 31; 73 | /facebook-ads-for-roofers, the social media post | Queued |
| 3 Dec | Roofing Retargeting Ads: How They Work and When to Use Them | roofing retargeting ads | 46 to 62 | /facebook-ads-for-roofers, /roofing-ad-creatives | Queued |
| 4 Dec | Google Local Services Ads for Roofers (Google Guaranteed) | google guaranteed for roofers | 68 | /google-ads-for-roofers | Queued |
| 5 Dec | How to Get Hail Damage Roofing Leads After a Storm | hail damage roofing leads; hail damage leads for roofers | 30 to 44 | /storm-damage-leads | Queued |
| 6 Dec | Roofing Pay Per Call Leads: How They Work and What to Ask | roofing pay per call leads | 64 to 75 | /pay-per-lead-roofing | Queued |
| 7 Dec | Meta Ads for Roofers: Facebook and Instagram in One Account | meta ads for roofers; roofing meta ads agency | 49 to 58 | /facebook-ads-for-roofers, /instagram-ads-for-roofers | Queued |
| 8 Dec | TikTok Ads for Roofers: Are They Worth It? | tiktok ads for roofers | 60 | /instagram-ads-for-roofers | Queued |
| 9 Dec | How to Close More Roofing Jobs From the Leads You Have | how to close more roofing jobs | 15 | /blog/roofing-sales-training, /roofing-crm-automation | Queued |
| 10 Dec | Are Roofing Leads Worth It? How to Work Out the Return | are roofing leads worth it (AEO plan) | not seen yet | /blog/how-much-do-roofing-leads-cost, cost report | Queued |
| 11 Dec | How to Get Commercial Roofing Leads | how to get commercial roofing leads; commercial roofing lead generation | 74 to 75 | /commercial-roofing-leads | Queued |
| 12 Dec | Can a CRM Track Roofing Marketing ROI? | can a crm help me track my roofing marketing roi | 10 | /roofing-crm-automation | Queued |
| 13 Dec | Roofing Ad Examples: What the Best Ads Have in Common | roofing ad examples; clever roofing ads | 34 to 54 | /roofing-ad-creatives | Queued |
| 14 Dec | Exclusive Roofing Leads: What They Are and What They Cost | exclusive roofing leads; exclusive leads for roofers | 55 to 63 | /verified-roofing-leads, /blog/shared-vs-exclusive-roofing-leads | Dropped 30 Nov: the service page /exclusive-roofing-leads now targets this search |
| 15 Dec | Pre-Qualified Roofing Leads: Questions That Filter Buyers | pre-qualified roofing leads | 67 | /verified-roofing-leads | Queued |
| 16 Dec | Roofing Landing Page Examples and What Makes Them Convert | roofing landing page | 55 | /roofing-landing-pages, /roofing-website-design | Queued |
| 17 Dec | Roofing Manufacturer Marketing Programs: What Roofers Should Know | roofing manufacturer marketing programs | 30 (7 impressions) | /roofing-marketing | Queued (needs linked outside sources) |
| 18 Dec | How to Grow a Commercial Roofing Business | how to grow a commercial roofing business | 47 | /commercial-roofing-leads, /blog/how-to-grow-a-roofing-business | Queued |
| 19 Dec | Roof Repair Ads: Offers and Examples That Get Calls | roof repair ads | 27 | /roof-repair-leads, /roofing-ad-creatives | Queued |
| 20 Dec | How to Get Roofing Leads on Facebook | how to get roofing leads on facebook; roofing leads facebook | 48 to 50 | /facebook-ads-for-roofers, /blog/how-to-get-roofing-leads | Queued (added Mon 30 Nov) |
| 21 Dec | Roofing Billboards: Do They Work and What to Put on One | roofing billboards | 50 | /blog/roofing-advertising-ideas, /roofing-ad-creatives | Queued (added Mon 30 Nov; no billboard prices unless from a linked outside source) |
| 22 Dec | Social Media Management for Roofers: Do It Yourself or Hire It Out | social media management for roofers; roofing social media management | 65 to 83 | the social media post, /instagram-ads-for-roofers | Queued (added Mon 30 Nov) |
| 23 Dec | Content Marketing for Roofing Companies: What to Publish | content marketing for roofing companies | 92 | /roofing-seo, /blog/roofing-marketing-ideas | Queued (added Mon 30 Nov) |
| 24 Dec | How to Start a Commercial Roofing Division | how to start a commercial roofing division | 66 | /commercial-roofing-leads, /blog/how-to-start-a-roofing-company | Queued (added Mon 30 Nov) |
| 25 Dec | Free Commercial Roofing Leads: Where to Find Them | free commercial roofing leads | 62 | /commercial-roofing-leads, /blog/free-roofing-leads | Queued (added Mon 30 Nov) |
| 26 Dec | Roofing Marketing Trends for 2027 | roofing industry trends for marketing managers | 71 (7 impressions) | /roofing-marketing, the marketing plan post | Queued (added Mon 30 Nov; needs linked outside sources) |

## Keeping the queue full

- Every Monday, add 7 new topics from the latest Search Console queries: searches with impressions where the page shown is not a direct match, or where the position is between 20 and 80.
- Do not write a post that competes with an existing page for the same search. If a page already targets it, improve that page instead.
- Stay out of the sister sites' lanes (legal and other-niche Meta ads, video ads and UGC, funnels and missed call text back, general SEO services).
