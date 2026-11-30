# SEO monitoring log: roofingsystems.co

Runs every 12 hours (05:37 and 17:37 UTC). Data: Google Search Console via OpenSEO, plus live checks of the production site. Raw numbers per run are in the JSON files next to this log.

## 2026-11-18 17:37 UTC (first run, baseline)

- **Search Console (data through 15 Nov):** 7d and 28d both 0 clicks, 0 impressions. No queries or pages with data yet.
- **Index status (10 URLs):** 2 indexed (homepage, /privatemastermind). 7 "Discovered - currently not indexed" (/case-studies, /blog, /facebook-ads-for-roofers, the 3 blog articles, Dallas case study). /roofing-lead-generation was "unknown to Google": Indexing API request sent (accepted).
- **Live health:** 38 sitemap URLs all 200, one H1 each, unique titles and descriptions, correct canonicals, valid JSON-LD, 51 internal links, none broken.
- **Changes:** none to site code. No ranking data yet, so no data-backed edits.
- **Waiting to deploy:** blog index redesign, case study layout and expanded case study content (commits 9b34b1a, 92aac11).

## 2026-11-19 05:37 UTC

- **Search Console (data through 16 Nov):** first impression recorded: 1 impression for /privatemastermind at position 1 on 16 Nov, 0 clicks. 7d and 28d: 0 clicks, 1 impression (was 0). Query hidden by Google (anonymised).
- **Index status (5 URLs; second batch timed out):** /roofing-lead-generation still "unknown to Google" 12h after the Indexing API request (it is linked from the homepage and footer, so Google should find it on its next crawl). 4 case studies "Discovered - currently not indexed".
- **Live health:** unchanged, all checks pass (38 URLs, 51 internal links, none broken).
- **Changes:** none. One impression is not enough data for any change.
- **Waiting to deploy:** blog index redesign, case study layout and expanded case study content (commits 9b34b1a, 92aac11).

## 2026-11-19 17:37 UTC

- **Search Console:** no new data since the last run (latest day still 16 Nov): 7d and 28d 0 clicks, 1 impression, position 1 (/privatemastermind).
- **Index status:** /case-studies/roofing-201-leads-14-45-cpl is **indexed** (crawled 18 Nov), the first case study indexed. /roofing-lead-generation moved from "unknown" to "Discovered". /roofing-leads-florida discovered; /roofing-leads-texas and /instagram-ads-for-roofers not yet known (live since today).
- **Rich results:** the indexed case study shows Breadcrumbs and Video rich results, with 2 warnings on the video `uploadDate`.
- **Change made:** `uploadDate` now uses full ISO 8601 with timezone on all case study pages. Verified in the local build.
- **Live health:** all 36 sitemap URLs pass; 59 internal links, none broken.
- **Waiting to deploy:** light theme, case study navigation, /services hub, 6 new service pages, this uploadDate fix.

## 2026-11-20 05:37 UTC

- **Search Console (data through 17 Nov):** unchanged: 7d and 28d 0 clicks, 1 impression (16 Nov, /privatemastermind, position 1). No queries yet.
- **Index status:** a second case study is **indexed** (215 validated leads, crawled 18 Nov). /roofing-leads-texas and /instagram-ads-for-roofers moved from "unknown" to "Discovered". /case-studies and /blog still "Discovered". Indexed pages known so far: 4 (/, /privatemastermind, 2 case studies).
- **Rich results:** the same video `uploadDate` warning appears on the newly indexed case study; the fix is built but not deployed.
- **Live health:** all sitemap URLs pass; no broken internal links.
- **Changes:** none. No new data supports a change; the pending deploy already contains the only issue found.
- **Waiting to deploy:** light theme, case study navigation, /services hub, 6 service pages, video uploadDate fix.

## 2026-11-20 17:38 UTC

- **Search Console:** no new data (latest day still 17 Nov): 0 clicks, 1 impression.
- **Index status:** homepage indexed, last crawled 16 Nov, so Google hasn't seen today's new "roofing leads" title yet. /roofing-lead-generation still "Discovered". /facebook-ads-for-roofers reported as "unknown" (it was "Discovered" on 18 Nov). Second inspection batch timed out.
- **Live health:** all 49 sitemap URLs pass; no broken links.
- **Changes:** none. No data supports a change.
- **Waiting to deploy:** nothing. Everything was deployed today.

## 2026-11-21 05:37 UTC

- **Hosting:** site now served by Hostinger (moved from Vercel on 20 Nov); live checks pass, SSL valid to Feb 2027; sitemap resubmitted and IndexNow pinged after the move.
- **Search Console (data through 18 Nov):** unchanged: 0 clicks, 1 impression (16 Nov). No queries yet.
- **Index status:** cost-per-lead article, Dallas case study and /services all "Discovered - currently not indexed" (/services already discovered one day after launch).
- **Live health:** all 49 sitemap URLs pass; no broken internal links.
- **Changes:** none (no data supports a change).
- **Waiting to deploy:** nothing.

## 2026-11-21 17:37 UTC

- **Search Console (direct API, fresh data to 21 Nov):** 7d and 28d: 0 clicks, **7 impressions** (was 1), average position 42. By day: 16 Nov 1, 19 Nov 2, 21 Nov 4.
- **Queries:** "roofing systems inc" (2, pos 75.5) and "roofingintakesystems.com" (2, pos 70), both name matches on the homepage. Other queries hidden by Google (anonymised).
- **Pages with impressions:** homepage plus 9 others at positions 1.7–10 (/privatemastermind, /book, legal pages, 4 case studies), most likely sitelinks under name searches. These show more pages are indexed than the 4 confirmed by URL Inspection.
- **Deploy:** the "Explore" links are live (owner clicked Deploy). The preferred-source button is committed but not yet deployed.
- **Automatic submission:** 20 changed pages sent: IndexNow 200, Search Console sitemap 204, Indexing API 20/20.
- **Live health:** all 49 sitemap URLs pass; no broken links.
- **Changes:** none. Name-match queries don't justify content changes.

## 2026-11-22 05:37 UTC

- **Search Console (direct API):** 7d and 28d: 0 clicks, **9 impressions** (was 7), average position 49.3. New query: "roofing business mastermind" (2, pos 75) on the noindexed private-mastermind case study (Google hasn't recrawled its noindex yet).
- **Index status: breakthrough.** Now indexed: /roofing-leads-texas, /roofing-leads-florida, /roofing-lead-generation, /roofing-marketing, /blog/how-to-get-roofing-leads, and the homepage was recrawled with its new "roofing leads" title. All crawled on 21 Nov between 09:55 and 10:01 UTC, 4–12 minutes after the Indexing API and sitemap submission. Still not indexed: /facebook-ads-for-roofers (Discovered), /services (unknown).
- **Automatic submission:** 0 changed pages, nothing sent.
- **Live health:** all 49 sitemap URLs pass; no broken links.
- **Changes:** none. Newly indexed pages need a few days before ranking data appears.
- **Waiting to deploy:** preferred-source button.

## 2026-11-22 17:37 UTC

- **Search Console (direct API):** unchanged: 0 clicks, 9 impressions (7d and 28d), position 49.3. 22 Nov data still filling in.
- **Index status:** /verified-roofing-leads **indexed** (crawled 21 Nov). Not yet: /instagram-ads-for-roofers and the cost-per-lead study (Discovered), /roof-replacement-leads (unknown).
- **Indexing API:** re-sent 17 main pages that are not yet indexed (17/17 accepted). The 21 Nov submission was followed by crawls within minutes.
- **Automatic submission:** 0 changed pages.
- **Live health:** all 49 sitemap URLs pass; no broken links.
- **Changes:** none.
- **Waiting to deploy:** preferred-source button.

## 2026-11-23 05:37 UTC

- **Search Console (direct API):** 7d: 0 clicks, 9 impressions, position 57.8. 28d: 0 clicks, **10 impressions** (was 9), position 52.1.
- **First customer-intent query:** "how to get roofing leads on facebook" showed /blog/how-to-get-roofing-leads at position 77 (22 Nov).
- **Index status:** last night's 17 re-sent pages not crawled yet: /facebook-ads-for-roofers, /services and /instagram-ads-for-roofers "Discovered"; the cost-per-lead study and /roof-replacement-leads reported "unknown".
- **Change (data-backed):** added a "How to get roofing leads on Facebook" section (4 steps) and FAQ to the article that received the query, linking to /facebook-ads-for-roofers, the cost-per-lead study and /instagram-ads-for-roofers. This also gives Google a crawl path from an indexed page to the non-indexed ones. Built and verified locally.
- **Automatic submission:** 0 changed live pages.
- **Live health:** all 49 sitemap URLs pass; no broken links.
- **Waiting to deploy:** preferred-source button, the Facebook section above.

## 23 Nov 2026, deploy of 4e04f3a
- **Live check:** sitemap 57 URLs, /case-studies lists 32 case studies, both new articles return 200.
- **Submitted:** all 57 sitemap URLs to IndexNow (200); sitemap resubmitted in Search Console (204). Indexing API not used.

## 23 Nov 2026, 17:37 UTC (scheduled run)
- **Search Console:** 7d and 28d: 0 clicks, 11 impressions (was 9 and 10), average position 47.5 (was 57.8 and 52.1). New pages now showing in results with single impressions: /roofing-marketing (pos 6), /verified-roofing-leads (8), /roofing-leads-florida (9), /roofing-leads-texas (10), /roofing-lead-generation (11). Queries are hidden by Google at this volume. No target keyword has impressions yet.
- **Index status (10 checked):** 8 indexed: /, /roofing-marketing, /roofing-landing-pages, /google-ads-for-roofers, /commercial-roofing-leads, /blog/how-to-choose-a-roofing-lead-generation-company, /roofing-leads-texas, /verified-roofing-leads. Still "Discovered": /blog/how-much-do-roofing-leads-cost, /facebook-ads-for-roofers.
- **Live health:** 57 sitemap URLs pass (200, one H1, unique title and description, canonical); 105 internal links, none broken.
- **Automatic submission:** 1 changed page (/, new hero) sent to IndexNow (200); sitemap resubmitted (204).
- **Changes:** none. Too little query data to justify edits, and the candidate pages were changed in the last 7 days.
- **Waiting to deploy:** nothing.

## 23 Nov 2026, 20:19 UTC (scheduled run, every 2 hours)
- **Search Console:** unchanged since 17:37: 7d and 28d 0 clicks, 11 impressions, position 47.5. Data lags 2 to 3 days.
- **Index status:** newly confirmed indexed: /storm-damage-leads, /roof-replacement-leads, /roofing-ad-creatives, /instagram-ads-for-roofers (all crawled 23 Nov). Still "Discovered": /blog/how-much-do-roofing-leads-cost, /facebook-ads-for-roofers, /roofing-crm-automation, /lead-generation-for-roofing-agencies, /services.
- **Live health:** 57 URLs pass; 105 internal links, none broken.
- **Improved:** /roofing-lead-generation (results section, comparison section, agencies section, real CPL range, 3 FAQs, links to all 5 "Discovered" pages). Em dashes removed from all content pages.
- **Waiting to deploy:** Texas and Florida expansions (entries 40, 41), /roofing-lead-generation (42), em dash cleanup (43).
- **Next run:** em dashes still on 34 pages (mostly case studies); homepage FAQ cost range "$4.51 to $14.58" from the owner's content file is narrower than the published range ($3.75 to $24), flagged to the owner.

## 23 Nov 2026, 22:19 UTC (scheduled run)
- **Search Console:** unchanged: 0 clicks, 11 impressions, position 47.5 (7d and 28d). Data lags 2 to 3 days.
- **Index status:** still "Discovered": cost article, /facebook-ads-for-roofers, /roofing-crm-automation, /lead-generation-for-roofing-agencies, /services, /case-studies, and 3 older articles (advertising ideas, shared vs exclusive, lead follow-up). /blog/how-to-get-roofing-leads indexed.
- **Live health:** 57 URLs pass; no broken links.
- **Improved:** /verified-roofing-leads (how-to section, definitions section, 2 newer case studies, 3 FAQs, links to 4 "Discovered" pages). Em dashes now removed from every page.
- **Waiting to deploy:** entries 40 to 45.

## 24 Nov 2026, 00:19 UTC (scheduled run)
- **Search Console:** 7d: 0 clicks, 10 impressions, position 52.1 (the 7-day window dropped 16 Nov; no new days of data yet). 28d unchanged: 11 impressions, position 47.5.
- **Index status:** /case-studies/1865-roofing-leads-5-24-cpl-oct-jan indexed (new). Still "Discovered": cost article, /facebook-ads-for-roofers, /roofing-crm-automation, /lead-generation-for-roofing-agencies, /services, /case-studies, /case-studies/florida-roofer-111k-31-days. "Unknown": /blog, /blog/roofing-facebook-ads-cost-per-lead.
- **Live health:** 57 URLs pass; no broken links.
- **Improved:** /roof-replacement-leads and /storm-damage-leads (indexed pages with no impressions; all pages with impressions were edited in the last 72 hours).
- **Waiting to deploy:** entries 40 to 47.

## 24 Nov 2026, 02:19 UTC (scheduled run)
- **Search Console:** no new days of data (latest still 22 Nov). 7d: 0 clicks, 10 impressions, position 52.1. 28d: 11 impressions, position 47.5.
- **Index status:** /blog moved from unknown to "Discovered". Still unknown: cost-per-lead study, shared vs exclusive article, Florida 295 case study. Discovered: advertising ideas, lead follow-up, Texas $77K case study. Indexed: /roofing-landing-pages, /google-ads-for-roofers, /commercial-roofing-leads.
- **Live health:** 57 URLs pass; no broken links.
- **Improved:** /roofing-ad-creatives (examples and cost sections, 3 FAQs); two weakly linked guides added to the header dropdown (3 and 7 links in, now 66).
- **Waiting to deploy:** entries 40 to 49.

## 24 Nov 2026, 04:19 UTC (scheduled run)
- **Search Console:** no new days of data. 7d: 0 clicks, 10 impressions, position 52.1. 28d: 11 impressions, position 47.5.
- **Index status:** unchanged in substance; some "Discovered" pages now report "unknown" (the inspection API fluctuates for pages Google has not crawled). Indexed: /instagram-ads-for-roofers.
- **Live health:** 57 URLs pass; no broken links.
- **Improved:** /instagram-ads-for-roofers (targeting and lead-form sections, 3 FAQs).
- **Waiting to deploy:** entries 40 to 50. Every indexed page that can be improved has now been improved at least once; further runs will mostly monitor until the changes are deployed and Google reports new data.

## 24 Nov 2026, 06:20 UTC (scheduled run)
- **Search Console:** no new days of data. 7d: 0 clicks, 10 impressions, position 52.1. 28d: 11 impressions, position 47.5.
- **Index status:** no change; 10 pages checked are "Discovered" (one reported "unknown").
- **Live health:** 57 URLs pass; no broken links.
- **Improved:** /roofing-crm-automation (CRM tracking section with published dashboard figures, automations section, 3 FAQs).
- **Waiting to deploy:** entries 40 to 51.

## 24 Nov 2026, 08:19 UTC (scheduled run)
- **Search Console:** no new days of data (latest 22 Nov). 7d: 0 clicks, 10 impressions, position 52.1. 28d: 11 impressions, position 47.5.
- **Index status:** no change. Homepage, /roofing-marketing and Texas last crawled 21 Nov, so Google has not yet seen the 23 Nov deploy on those pages.
- **Live health:** 57 URLs pass; no broken links.
- **Improved:** /lead-generation-for-roofing-agencies (agency client-acquisition and scaling sections, 1,068-lead case study, 3 FAQs).
- **Waiting to deploy:** entries 40 to 52.

## 24 Nov 2026, 10:19 UTC (scheduled run)
- **Search Console:** no new days of data (latest 22 Nov). 7d: 0 clicks, 10 impressions, position 52.1. 28d: 11 impressions, position 47.5.
- **Index status:** no change. Landing pages, Google Ads and commercial pages indexed (crawled 23 Nov, after the content update went live).
- **Live health:** 57 URLs pass; no broken links.
- **Improved:** /facebook-ads-for-roofers (results and cost sections, 3 FAQs).
- **Waiting to deploy:** entries 40 to 53.

## 24 Nov 2026, 12:19 UTC (scheduled run)
- **Search Console:** no new days of data (latest 22 Nov). 7d: 0 clicks, 10 impressions, position 52.1. 28d: 11 impressions, position 47.5.
- **Index status:** the two new articles (live since this morning) are already "Discovered". Others unchanged.
- **Live health:** 59 sitemap URLs pass; 107 internal links, none broken; /llms.txt returns 200.
- **Page work:** none. Every target page was edited in the last 7 days, so under the 7-day rule only title, meta or FAQ changes are allowed, and the data gives no reason for any. Scheduled AEO items start on 30 Nov.
- **Waiting to deploy:** the recording-cards slider and trust bar above the footer on every page (owner request).

## 24 Nov 2026, 14:19 UTC (scheduled run)
- **Search Console:** no new days of data (latest 22 Nov). 7d: 0 clicks, 10 impressions, position 52.1. 28d: 11 impressions, position 47.5.
- **Index status:** /book and /privatemastermind indexed. Older articles and the newest case studies are "Discovered" or not yet known to Google. No change from earlier runs.
- **Live health:** 59 URLs pass; no broken links; /llms.txt 200.
- **Page work:** none (all target pages inside the 7-day window; no data supporting title, meta or FAQ changes).
- **Waiting to deploy:** recording-cards slider and trust bar above the footer on every page.

## 24 Nov 2026, 16:19 UTC (scheduled run)
- **Search Console:** no new days of data (latest 22 Nov). 7d: 0 clicks, 10 impressions, position 52.1. 28d: 11 impressions, position 47.5.
- **Index status:** no newly indexed pages; the 10 rechecked pages are "Discovered" or unknown (the inspection API flips between the two before a crawl).
- **Live health:** 59 URLs pass; no broken links; /llms.txt 200.
- **Page work:** none (7-day window; no data supporting changes).
- **Waiting to deploy:** recording-cards slider and trust bar above the footer on every page.

## 24 Nov 2026, 18:19 UTC (scheduled run)
- **Search Console:** no new days of data (latest 22 Nov). 7d: 0 clicks, 10 impressions, position 52.1. 28d: 11 impressions, position 47.5.
- **Index status:** 10 indexed pages rechecked, all still indexed. Last crawls were 21 to 23 Nov, so Google has not yet recrawled the content deployed on 24 Nov.
- **Live health:** 59 URLs pass; no broken links; /llms.txt 200.
- **Page work:** none (7-day window; no data supporting changes).
- **Waiting to deploy:** recording-cards slider and trust bar above the footer on every page.

## 24 Nov 2026, 20:19 UTC (scheduled run)
- **Search Console:** first data for 23 and 24 Nov arrived. 7d: 0 clicks, 13 impressions (was 10), position 58.5. 28d: 0 clicks, 14 impressions (was 11), position 54.4.
- **New queries:** "creative roofing ads" (/roofing-ad-creatives, 2 impressions, position 71.5) and "roofing hail leads" (/storm-damage-leads, 1 impression, position 96). Both pages were expanded on 24 Nov with sections that match these searches (ad examples; hail and wind damage leads), so no further change; Google has not recrawled them yet.
- **Index status:** 6 key pages still indexed; /facebook-ads-for-roofers, CRM and the 2 new articles "Discovered" or unknown.
- **Live health:** 59 URLs pass; no broken links; /llms.txt 200.
- **Page work:** none (7-day window; the new queries already have matching sections).
- **Waiting to deploy:** nothing.

## 24 Nov 2026, 22:19 UTC (scheduled run)
- **Search Console:** 7d: 0 clicks, 14 impressions (was 13), position 59.2. 28d: 15 impressions (was 14), position 55.3. "creative roofing ads" now 3 impressions at 70.7 (/roofing-ad-creatives).
- **Index status: 5 pages newly indexed**, crawled 24 Nov 21:51 to 22:01: /roofing-crm-automation, /lead-generation-for-roofing-agencies, /case-studies, /blog/digital-marketing-for-roofing-companies, /blog/roofing-marketing-off-season. Still "Discovered": /facebook-ads-for-roofers, /blog/how-much-do-roofing-leads-cost, /services.
- **Live health:** 59 URLs pass; no broken links; /llms.txt 200. One URL Inspection call returned a temporary 500 and succeeded on retry.
- **Page work:** none (7-day window).
- **Waiting to deploy:** nothing.

## 25 Nov 2026, 00:19 UTC (scheduled run)
- **Search Console:** unchanged since 22:19: 7d 0 clicks, 14 impressions, position 59.2; 28d 15 impressions, position 55.3.
- **Index status:** 2 more pages newly indexed (crawled 24 Nov): /blog/shared-vs-exclusive-roofing-leads and /blog/roofing-advertising-ideas. Still not indexed: /facebook-ads-for-roofers, /blog/how-much-do-roofing-leads-cost, /services, /blog, the cost per lead study, the Texas $77K and Florida $111K case studies. One inspection call returned a Google 500.
- **Live health:** 59 URLs pass; no broken links; /llms.txt 200.
- **Page work:** none (7-day window).
- **Waiting to deploy:** nothing.

## 25 Nov 2026, 02:19 UTC (scheduled run)
- **Search Console:** unchanged: 7d 0 clicks, 14 impressions, position 59.2; 28d 15 impressions, position 55.3.
- **Index status:** 10 not-yet-indexed pages rechecked; 9 "Discovered" (Facebook ads page, cost article, /services, /blog, cost per lead study, follow-up guide, 3 newer case studies), 1 unknown; none newly indexed this run.
- **Live health:** 59 URLs pass; no broken links; /llms.txt 200.
- **Page work:** none (7-day window).
- **Waiting to deploy:** nothing.

## 25 Nov 2026, 04:19 UTC (scheduled run)
- **Search Console:** unchanged: 7d 0 clicks, 14 impressions, position 59.2; 28d 15 impressions, position 55.3.
- **Index status:** same 10 pages not yet indexed ("Discovered" or unknown); none newly indexed.
- **Live health:** 59 URLs pass; no broken links; /llms.txt 200.
- **Page work:** none (7-day window).
- **Waiting to deploy:** nothing.

## 25 Nov 2026, 06:19 UTC (scheduled run)
- **Search Console:** unchanged (latest data 24 Nov): 7d 0 clicks, 14 impressions, position 59.2; 28d 15 impressions, position 55.3.
- **Index status:** same 10 pages not yet indexed; none newly indexed.
- **Live health:** 59 URLs pass; no broken links; /llms.txt 200.
- **Page work:** none (7-day window).
- **Waiting to deploy:** nothing.

## 25 Nov 2026, 08:20 UTC (scheduled run)
- **Search Console:** 7d: 0 clicks, 15 impressions (was 14), position 61.3. 28d: 16 impressions (was 15), position 57.6.
- **New query (AEO target):** "how much do roofing leads cost", 1 impression at position 91, shown for /roof-replacement-leads. The page built for it (/blog/how-much-do-roofing-leads-cost) is still not indexed, so Google used another page. Indexing the cost article is the fix; no content change.
- **Index status:** /blog/roofing-lead-follow-up newly indexed (crawled 25 Nov 07:43). Others unchanged.
- **Live health:** 59 live URLs pass; no broken links; /llms.txt 200.
- **Page work:** none (7-day window). The 25 Nov plan work (17 new pages, 18 retitles) is built and waiting for deploy approval.

## 25 Nov 2026, 10:19 UTC (scheduled run)
- **Search Console:** 7d: 0 clicks, 16 impressions (was 15), position 63.4. 28d: 17 impressions (was 16), position 59.8.
- **New query:** "tiktok ads for roofers" (/instagram-ads-for-roofers, 1 impression, position 95).
- **Index status:** 3 of today's new pages are already "Discovered" (/roofing-leads/dallas-tx, /roofing-leads, /roofing-seo). Cost article and the other new pages not yet known.
- **Live health:** 76 sitemap URLs pass; 124 internal links, none broken; /llms.txt 200.
- **Page work:** none (7-day window).
- **Waiting to deploy:** AEO and GEO batch (entry 66: AI prompt FAQs, Dataset schema, /llms-full.txt).

## 25 Nov 2026, 12:19 UTC (scheduled run)
- **Search Console:** unchanged since 10:19: 7d 0 clicks, 16 impressions, position 63.4; 28d 17 impressions, position 59.8.
- **Index status:** Google has discovered 7 more of today's new pages (Miami, Nashville, comparison page, cost report, cost article, how to start a roofing company, free roofing leads); Houston, repair and pay per lead not yet known.
- **Live health:** 76 URLs pass; 124 internal links, none broken; /llms.txt 200.
- **Page work:** none (7-day window). **Waiting to deploy:** nothing.

## 25 Nov 2026, 14:19 UTC (scheduled run)
- **Search Console:** unchanged (latest data 24 Nov): 7d 0 clicks, 16 impressions, position 63.4; 28d 17 impressions, position 59.8.
- **Index status:** 5 more new pages "Discovered" (/roof-repair-leads, /pay-per-lead-roofing, /roofing-website-design, roofing sales training, how to grow a roofing business). Houston, roofing marketing ideas and insurance leads not yet known. None of the 25 Nov pages indexed yet.
- **Live health:** 76 URLs pass; 124 internal links, none broken; /llms.txt 200.
- **Page work:** none (7-day window). **Waiting to deploy:** nothing.

## 25 Nov 2026, 16:19 UTC (scheduled run)
- **Search Console:** unchanged (latest data 24 Nov): 7d 0 clicks, 16 impressions, position 63.4; 28d 17 impressions, position 59.8.
- **Index status:** Houston and roofing marketing ideas are now "Discovered". The insurance leads article is still unknown. The /roofing-leads hub showed as "Discovered" at 10:19 but reads "unknown" in this inspection; no other change. None of the 25 Nov pages indexed yet.
- **Live health:** 76 URLs pass; 124 internal links, none broken; /llms.txt and /llms-full.txt 200.
- **Page work:** none (7-day window). **Waiting to deploy:** nothing.

## 25 Nov 2026, 18:20 UTC (scheduled run)
- **Search Console (first 25 Nov data):** 7d: 0 clicks, 20 impressions (was 16), position 61.4 (was 63.4). 28d: 0 clicks, 21 impressions (was 17), position 58.5 (was 59.8).
- **New queries:** "roofing leads for sale" (/roof-replacement-leads, 1 impression, position 42); "commercial roofing leads" (/commercial-roofing-leads, 2 impressions, position 81). /roof-replacement-leads now 3 impressions.
- **Index status:** /roof-repair-leads, /pay-per-lead-roofing, sales training, grow, free leads and start a roofing company are "Discovered". /roofing-leads, insurance leads, /roofing-website-design and the best companies page read "unknown" in this inspection. None of the 25 Nov pages indexed yet.
- **Live health:** 76 URLs pass; 124 internal links, none broken; /llms.txt 200.
- **Page work:** none. Both pages with new impressions are in the 7-day window and single impressions do not justify a title or FAQ change yet. **Waiting to deploy:** nothing.

## 25 Nov 2026, 20:19 UTC (scheduled run)
- **Search Console:** 7d: 0 clicks, 23 impressions (was 20), position 59.0 (was 61.4). 28d: 0 clicks, 24 impressions (was 21), position 56.5 (was 58.5).
- **New queries:** "roofing adverts" (/blog/roofing-advertising-ideas, position 28) and "roofing social media posts" (same page, position 73). First impressions for that article (indexed 24 Nov).
- **Mover:** "creative roofing ads" improved from 70.7 to 60 (/roofing-ad-creatives, 4 impressions).
- **Index status:** the insurance leads article is now "Discovered". The cost article, Dallas, Miami, Nashville, /roofing-seo and /roofing-leads are "Discovered". Houston, marketing ideas and the cost report read "unknown" in this inspection (results vary between runs). None of the 25 Nov pages indexed yet.
- **Live health:** 76 URLs pass; 124 internal links, none broken; /llms.txt 200.
- **Page work:** none. The pages with new impressions are in the 7-day window and single impressions do not justify a title or FAQ change. **Waiting to deploy:** nothing.

## 25 Nov 2026, 22:19 UTC (scheduled run)
- **Search Console:** 7d: 0 clicks, 34 impressions (was 23), position 53.6 (was 59.0). 28d: 0 clicks, 35 impressions (was 24), position 52.1 (was 56.5). 25 Nov is the best day so far with 18 impressions.
- **Striking distance:** "roofing advertising ideas" at position 18.5 (/blog/roofing-advertising-ideas, 2 impressions). The page title already leads with the exact phrase, so no change.
- **New queries:** "digital marketing for roofing companies" (position 49, its own article), "google ads for roofers" (59) and "google ads for roofing" (66) on /google-ads-for-roofers, "roofing leads florida" (65). "creative roofing ads" improved from 60 to 57; "roofing adverts" 29.
- **Index status:** both 24 Nov articles confirmed indexed (digital marketing for roofing companies, roofing marketing off-season). Houston, marketing ideas, the cost report, best companies, repair leads, pay per lead and sales training are "Discovered". /roofing-website-design reads "unknown" in this inspection.
- **Live health:** 76 URLs pass; 124 internal links, none broken; /llms.txt 200.
- **Page work:** none. All pages with new impressions are in the 7-day window and their titles already match the queries. **Waiting to deploy:** nothing.

## 26 Nov 2026, 00:19 UTC (scheduled run)
- **Search Console:** 7d: 0 clicks, 48 impressions (was 34), position 51.8 (was 53.6). 28d: 0 clicks, 49 impressions (was 35), position 50.8 (was 52.1). 25 Nov now shows 32 impressions.
- **Striking distance:** "roofing advertising ideas" improved from 18.5 to 17 (3 impressions).
- **New queries:** "social media marketing for roofing companies" (40), "digital marketing for roofers" (41.5) and "roofing digital marketing" (48), all on /blog/digital-marketing-for-roofing-companies; "roofing advertising" (58); "how to get more roofing leads" (87). "google ads for roofers" now 6 impressions at 58.7.
- **Index status:** Dallas, Miami, Nashville, /roofing-leads, /roofing-website-design, grow and free leads are "Discovered". The cost article, /roofing-seo and insurance leads read "unknown" in this inspection (results vary between runs). None of the 25 Nov pages indexed yet.
- **Live health:** 76 URLs pass; 124 internal links, none broken; /llms.txt 200.
- **Page work:** none. All pages with new impressions are in the 7-day window and their titles already match the queries. **Waiting to deploy:** nothing.

## 26 Nov 2026, 02:20 UTC (scheduled run)
- **Search Console:** 7d: 0 clicks, 66 impressions (was 48), position 51.2 (was 51.8). 28d: 0 clicks, 67 impressions (was 49), position 50.4 (was 50.8). 25 Nov now shows 50 impressions.
- **Movers:** "digital marketing for roofers" improved from 41.5 to 29 (5 impressions). "digital marketing for roofing companies" 8 impressions at 50; "google ads for roofers" 8 impressions at 57.8. "roofing advertising ideas" holds at 17.
- **New queries:** "roofing company advertising" (42), "roofing ads" (45), "social media ads for roofers" (71 and 81), "roofing google ads" (60), "roofing marketing florida" (97).
- **Index status:** 9 of the 10 pages checked are "Discovered" (Houston, cost report, cost article, /roofing-seo, insurance leads, best companies, repair leads, pay per lead, start a roofing company). Marketing ideas reads "unknown" in this inspection. None of the 25 Nov pages indexed yet.
- **Live health:** 76 URLs pass; 124 internal links, none broken; /llms.txt 200.
- **Page work:** none. All pages with new impressions are in the 7-day window and their titles already match the queries. **Waiting to deploy:** nothing.

## 26 Nov 2026, 04:19 UTC (scheduled run)
- **Search Console:** 7d: 0 clicks, 77 impressions (was 66), position 50.9 (was 51.2). 28d: 0 clicks, 78 impressions (was 67), position 50.3 (was 50.4). 25 Nov now shows 61 impressions.
- **Movers:** "roofing ads" improved from 45 to 26.5 (2 impressions); "tiktok ads for roofers" from 95 to 82.5. "digital marketing for roofers" 6 impressions at 32.3 (was 29); "roofing adverts" 5 impressions at 35.6 (was 29); "digital marketing for roofing companies" 10 impressions at 53.5. "roofing advertising ideas" holds at 17.
- **New query:** "advertising for roofers" (64).
- **Index status:** Dallas, Miami, Nashville, Houston, /roofing-leads, /roofing-website-design, grow and free leads are "Discovered". Marketing ideas and sales training read "unknown" in this inspection. None of the 25 Nov pages indexed yet.
- **Live health:** 76 URLs pass; 124 internal links, none broken; /llms.txt 200.
- **Page work:** none. All pages with new impressions are in the 7-day window and their titles already match the queries. **Waiting to deploy:** nothing.

## 26 Nov 2026, 06:19 UTC (scheduled run)
- **Search Console:** 7d: 0 clicks, 105 impressions (was 77), position 51.2 (was 50.9). 28d: 0 clicks, 106 impressions (was 78), position 50.8 (was 50.3). 25 Nov now shows 89 impressions.
- **Striking distance:** "roofing advertising ideas" improved from 17 to 16.2 (4 impressions).
- **Growing:** "google ads for roofers" 15 impressions at 59; "digital marketing for roofing companies" 14 at 53.2; "digital marketing for roofers" 8 at 30.1 (was 32.3); "roofing advertising" 4 at 60.5; "roofing google ads" 3 at 58.3.
- **New queries:** "storm damage leads" (/storm-damage-leads, 2 impressions, position 55.5), "digital marketing for roofing contractors" (49.5), "advertising for roofing" (68.5).
- **Index status:** 9 of 10 pages checked are "Discovered" (marketing ideas, sales training, cost report, cost article, /roofing-seo, insurance leads, best companies, repair leads, pay per lead). How to start a roofing company reads "unknown" in this inspection. None of the 25 Nov pages indexed yet.
- **Live health:** 76 URLs pass; 124 internal links, none broken; /llms.txt 200.
- **Page work:** none. All pages with new impressions are in the 7-day window and their titles already match the queries. **Waiting to deploy:** nothing.

## 26 Nov 2026, 08:19 UTC (scheduled run)
- **Search Console:** 7d: 0 clicks, 144 impressions (was 105), position 52.0 (was 51.2). 28d: 0 clicks, 145 impressions (was 106), position 51.7 (was 50.8). 25 Nov now shows 128 impressions.
- **Striking distance:** "roofing ads" improved from 26.5 to 18 (3 impressions). "roofing advertising ideas" slipped from 16.2 to 23.2 as impressions grew to 6.
- **Movers:** "roofing company advertising" 42 to 36.3; "digital marketing for roofers" 30.1 to 34.6 (10 impressions).
- **New queries (15):** mostly advertising variants on /blog/roofing-advertising-ideas ("roofing advertisement" 37, "roofing company ads" 38, "roofing quotes for advertising" 38, "roofing ad examples" 46, "roofing billboards" 51), plus "commercial roof leads" (61.5), "best way to get roofing leads" (69.5), "roofing leads free" (62) and "roofing marketing services" (96).
- **Pages with impressions:** 30 (was 29).
- **Index status:** 8 of 10 pages checked are "Discovered" (start a roofing company, /roofing-website-design, Miami, Nashville, Houston, grow, free leads, cost article). Dallas and /roofing-leads read "unknown" in this inspection. None of the 25 Nov pages indexed yet.
- **Live health:** 76 URLs pass; 124 internal links, none broken; /llms.txt 200.
- **Page work:** none. All pages with new impressions are in the 7-day window and their titles already match the queries. **Waiting to deploy:** nothing.

## 26 Nov 2026, deploy
- Owner gave standing approval: finished work goes live automatically from now on.
- Deployed entries 67 (homepage keyword retarget) and 68 (metadata audit fixes, GEO description). Live in about 2 minutes; all changed pages return 200 with the new titles; /llms.txt 200.
- IndexNow (Bing and others) and Search Console sitemap resubmission sent for the changed URLs.

## 26 Nov 2026, 10:19 UTC (scheduled run)
- **Search Console:** 7d: 0 clicks, 171 impressions (was 144), position 53.8 (was 52.0). 28d: 0 clicks, 172 impressions (was 145), position 53.5 (was 51.7). 25 Nov now shows 155 impressions.
- **New queries (14):** best placed "hail damage roofing leads" (30, /storm-damage-leads), "google ads for roofing company" (33), "roofers digital marketing" (41), "roofing advertising slogans" (43), "roof slogans" (52), "best roofing advertisement" (53), "exclusive roofing leads" (55, shared vs exclusive article), "exclusive leads for roofers" (63), "commercial roofing sales leads" (68), "best lead generation for roofing company" (70), "roofing landing page" (73), "roofing facebook ads agency" (77), "roofing social media advertising" (80), "marketing ideas for roofing companies" (83).
- **Growing:** "google ads for roofers" 20 impressions at 58.0; "commercial roofing leads" 4 at 82.
- **Pages with impressions:** 32 (was 30).
- **Index status:** /best-roofing-lead-generation-companies is now "Submitted and indexed" (crawled 26 Nov), the first of the 25 Nov pages to be indexed. Cost report, /roofing-seo, repair leads, sales training and marketing ideas are "Discovered". Dallas, /roofing-leads, insurance leads and pay per lead read "unknown" in this inspection.
- **Live health:** 76 URLs pass; 124 internal links, none broken; /llms.txt 200.
- **Page work:** none. All pages with new impressions are in the 7-day window; the storm damage and Google Ads titles were updated earlier today and already match the new queries. **Waiting to deploy:** nothing.

## 26 Nov 2026, 12:19 UTC (scheduled run)
- **Search Console:** 7d: 0 clicks, 232 impressions (was 171), position 54.6 (was 53.8). 28d: 0 clicks, 233 impressions (was 172), position 54.3 (was 53.5). 25 Nov now shows 214 impressions; first 26 Nov data (2 impressions).
- **Movers:** "roofers digital marketing" 41 to 31.7 (3 impressions); "how to get roofing leads on facebook" 77 to 60.5. "hail damage roofing leads" 30 to 44 as impressions grew to 6.
- **Growing:** "google ads for roofers" 23 impressions at 58.4; "digital marketing for roofing companies" 19 at 54.2; "digital marketing for roofers" 13 at 35.9; "roofing advertising" 10 at 58.8; "roofing company advertising" 7 at 39.4.
- **New queries (14):** best placed "hail damage leads for roofers" (39), "digital marketing for roofing company" (43), "digital marketing for roofing" (47), "digital marketing for roofer" (48), "follow up automation for roofers" (48, /roofing-crm-automation), "reels for roofing companies" (49), "roofing paid ads" (56, shown for 3 pages), "roofing retargeting ads" (62.5).
- **Pages with impressions:** 32 (unchanged).
- **Index status:** Miami, Nashville, Dallas, /roofing-website-design, free leads and pay per lead are "Discovered". Houston, the cost article, grow and start a roofing company read "unknown" in this inspection.
- **Live health:** 76 URLs pass; 124 internal links, none broken; /llms.txt 200.
- **Page work:** none. All pages with new impressions are in the 7-day window and their titles already match the queries. **Waiting to deploy:** nothing.

## 26 Nov 2026, 14:20 UTC (scheduled run)
- **Search Console:** 7d: 0 clicks, 247 impressions (was 232), position 54.9 (was 54.6). 28d: 0 clicks, 248 impressions (was 233), position 54.6 (was 54.3). 25 Nov now 222 impressions; 26 Nov 9 so far.
- **Index status (big change):** 7 of the 25 Nov pages were crawled and indexed today: /roofing-seo, /roof-repair-leads, /roofing-lead-cost-report-2026, /roofing-leads/houston-tx, /blog/roofing-sales-training, /blog/how-to-grow-a-roofing-business, /blog/how-to-start-a-roofing-company (plus /best-roofing-lead-generation-companies earlier today). Still "Discovered": cost article, insurance leads. /roofing-leads reads "unknown".
- **Movers:** "roofers digital marketing" 31.7 to 25.8 (4 impressions). "google ads for roofers" 28 impressions at 58; "digital marketing for roofing companies" 20 at 53.2; "roofing advertising" 11 at 58.5; "roofing company advertising" 8 at 42.1.
- **New queries:** "roofing ads examples" (54), "advertising roofing business" (60), "roofing meta ads agency" (82, /roofing-marketing), "get roofing leads" (92).
- **Live health:** 76 URLs pass; 124 internal links, none broken; /llms.txt 200.
- **Page work:** none. All pages with new impressions are in the 7-day window and their titles already match the queries. **Waiting to deploy:** nothing.

## 26 Nov 2026, 16:19 UTC (scheduled run)
- **Search Console:** 7d: 0 clicks, 261 impressions (was 247), position 54.7 (was 54.9). 28d: 0 clicks, 262 impressions (was 248), position 54.5 (was 54.6). 26 Nov so far 22 impressions.
- **Index status (big change):** 9 more pages crawled and indexed today: /roofing-leads (markets hub), Dallas, Miami, Nashville, /pay-per-lead-roofing, /blog/how-much-do-roofing-leads-cost, /blog/roofing-leads-from-insurance-companies, /blog/roofing-marketing-ideas, /blog/free-roofing-leads. With the 8 found earlier today, 16 of the 17 pages published 25 Nov are now indexed, plus the cost article. Only /roofing-website-design is still "Discovered".
- **Growing:** "google ads for roofers" 35 impressions at 57.6; "roofing marketing ideas" 7 at 80.6.
- **Live health:** 76 URLs pass; 124 internal links, none broken; /llms.txt 200.
- **Page work:** none. All pages with new impressions are in the 7-day window and their titles already match the queries. **Waiting to deploy:** nothing.

## 26 Nov 2026, 18:19 UTC (scheduled run)
- **Search Console:** 7d: 0 clicks, 263 impressions (was 261), position 54.3 (was 54.7). 28d: 0 clicks, 264 impressions (was 262), position 54.1 (was 54.5). 26 Nov so far 24 impressions.
- **New page with impressions:** /blog/roofing-marketing-off-season, 2 impressions at position 7.5 (page 1; query not shown by Google). Pages with impressions: 33 (was 32).
- **Index status:** Google recrawled the homepage (14:12 UTC) and the retitled pages (/roofing-marketing, /services, /google-ads-for-roofers, /storm-damage-leads) after today's deploy (08:50 UTC), so the new titles and homepage keywords are now in Google's index. Texas, Florida, Instagram and the advertising ideas article were also recrawled today. /roofing-website-design is the only 25 Nov page still "Discovered".
- **Live health:** 76 URLs pass; 124 internal links, none broken; /llms.txt 200.
- **Page work:** none. All pages with new impressions are in the 7-day window. **Waiting to deploy:** nothing.

## 26 Nov 2026, 20:19 UTC (scheduled run)
- **Search Console:** 7d: 0 clicks, 286 impressions (was 263), position 53.8 (was 54.3). 28d: 0 clicks, 287 impressions (was 264), position 53.6 (was 54.1). 26 Nov so far 47 impressions.
- **Movers:** "roofing digital marketing" 48 to 39; "creative roofing ads" 57 to 51.8 (/roofing-ad-creatives); "social media marketing for roofing companies" 41 to 37.2 (5 impressions); "storm damage leads" 55.5 to 52.7; "digital marketing for roofing companies" 53.2 to 51.0 (23 impressions).
- **New queries:** "digital marketing options for roofers" (47), "digital marketing for roofing industry" (52), "creative roofing ads" now also on the advertising ideas article (53).
- **Top pages (28d):** advertising ideas article 99 impressions (55.2), digital marketing article 63 (42.2), /google-ads-for-roofers 42 (56.5), /storm-damage-leads 12 (47.5).
- **Index status:** all 9 older service pages checked are indexed; 7 of them were recrawled today (verified, commercial, CRM, ad creatives, agencies, Facebook ads). /roofing-website-design reads "unknown" in this inspection (was "Discovered").
- **Live health:** 76 URLs pass; 124 internal links, none broken; /llms.txt 200.
- **Page work:** none. Checked every page with impressions against seo/changes.md: all were edited within the last 7 days (case studies 23 Nov, articles 23 to 26 Nov), so none is eligible yet. **Waiting to deploy:** nothing.

## 26 Nov 2026, 22:19 UTC (scheduled run)
- **Search Console:** 7d: 0 clicks, 307 impressions (was 286), position 53.5 (was 53.8). 28d: 0 clicks, 308 impressions (was 287), position 53.4 (was 53.6). 26 Nov so far 68 impressions.
- **Movers:** "roofing advertising ideas" 23.2 to 20.6 (8 impressions); "roofers digital marketing" 25.8 to 23.8 (5); "tiktok ads for roofers" 82.5 to 67.7; "roofing marketing florida" 96 to 91.8. "digital marketing for roofing companies" 25 impressions at 50.6; "digital marketing for roofers" 18 at 36.3.
- **New queries:** "roof replacement leads" (88, /roof-replacement-leads, its main keyword), "leads for roofing contractors" (96).
- **Index status:** 9 key case studies checked (Dallas $127.5K, Florida $111K, Texas $77K, 1,480 leads, Texas 850, Florida 295, 448 OTP, 1,068 agency, $546K agency): all indexed and recrawled today. /roofing-website-design back to "Discovered".
- **Live health:** 76 URLs pass; 124 internal links, none broken; /llms.txt 200.
- **Page work:** none (every page with impressions edited within 7 days). **Waiting to deploy:** nothing.

## 27 Nov 2026, 00:19 UTC (scheduled run)
- **Search Console:** 7d: 0 clicks, 340 impressions (was 307), position 52.5 (was 53.5). 28d: 0 clicks, 343 impressions (was 308), position 52.5 (was 53.4). 26 Nov now 103 impressions.
- **Striking distance:** "roofing advertising ideas" 20.6 to 19.9 (9 impressions); new "roofing ad" at 19 (advertising ideas article).
- **Target keyword:** "roofing lead generation company" appears for the first time (/roofing-lead-generation, position 74). The page averages 25.5 across 4 impressions.
- **Growing:** "google ads for roofers" 38 impressions at 57.3; "digital marketing for roofing companies" 31 at 50.2; "digital marketing for roofers" 22 at 34.9 (was 36.3); "roofers digital marketing" 8 at 30 (was 23.8 on 5).
- **New queries:** "digital marketing strategies for roof companies" (44), "storm leads generator" (62), "roofing social media post" (78).
- **Index status:** 9 more case studies checked (1,865 leads, 825 verified, Texas 686, PPL agency 1,024, Florida 280, 537 Andromeda, 261 OTP, agency 664, CPL dropped 50%): all indexed and recrawled 26 Nov. /roofing-website-design still "Discovered".
- **Live health:** 76 URLs pass; 124 internal links, none broken; /llms.txt 200.
- **Page work:** none (every page with impressions edited within 7 days). **Waiting to deploy:** nothing.

## 27 Nov 2026, 02:19 UTC (scheduled run)
- **Search Console:** 7d: 0 clicks, 361 impressions (was 340), position 52.1 (was 52.5). 28d: 0 clicks, 364 impressions (was 343), position 52.1 (was 52.5). 26 Nov now 124 impressions.
- **Striking distance:** "roofing advertising ideas" 20.2 (10 impressions); "roofing ads" 18 to 25 as impressions grew to 4.
- **Growing:** "google ads for roofers" 42 impressions at 57.1; "digital marketing for roofing companies" 35 at 50.8; "digital marketing for roofers" 27 at 34.9; "digital marketing for roofing contractors" 48.8 to 45.2; "google ads for roofing" 66 to 60.5. The digital marketing article passed 100 impressions (28d, position 40.9).
- **New query:** "digital marketing options for a roofing business" (43).
- **Index status:** remaining case studies and older articles checked (215, 635, 154, 227, 25 leads, Facebook ads cost per lead, shared vs exclusive, lead follow-up): all indexed and recrawled 26 Nov; Florida 365 indexed (crawled 18 Nov). Every sitemap page checked over the last 24 hours is indexed except /roofing-website-design ("Discovered").
- **Live health:** 76 URLs pass; 124 internal links, none broken; /llms.txt 200.
- **Page work:** none (every page with impressions edited within 7 days). **Waiting to deploy:** nothing.

## 27 Nov 2026, 04:19 UTC (scheduled run)
- **Search Console:** 7d: 0 clicks, 397 impressions (was 361), position 51.9 (was 52.1). 28d: 0 clicks, 400 impressions (was 364), position 51.9 (was 52.1). 26 Nov now 160 impressions.
- **Growing:** "google ads for roofers" 55 impressions at 56.9; "digital marketing for roofing companies" 41 at 50.9; "digital marketing for roofers" 38 at 35.7; "roofing advertising" 14 at 58.4. No new queries; no movers of 3+ positions.
- **Top pages (28d):** advertising ideas article 124 impressions (54.2), digital marketing article 118 (41.2), /google-ads-for-roofers 65 (56.2).
- **Index status:** /blog, /case-studies, /book, /privatemastermind and the how to get roofing leads, how to choose a lead generation company, digital marketing and advertising ideas articles are indexed and recrawled 26 Nov; off-season article indexed (24 Nov). /roofing-website-design still "Discovered".
- **Live health:** 76 URLs pass; 124 internal links, none broken; /llms.txt 200.
- **Page work:** none (every page with impressions edited within 7 days). **Waiting to deploy:** nothing.

## 27 Nov 2026, 06:19 UTC (scheduled run)
- **Search Console:** 7d: 0 clicks, 431 impressions (was 397), position 52.0 (was 51.9). 28d: 0 clicks, 434 impressions (was 400), position 52.0 (was 51.9). 26 Nov now 194 impressions.
- **First impressions for pages indexed 26 Nov:** /blog/roofing-marketing-ideas ("roofing advertising ideas", position 21); /blog/how-to-start-a-roofing-company ("how to grow a roofing business", 2 impressions at 42; Google is showing the start article for the grow query, while /blog/how-to-grow-a-roofing-business has no impressions yet; watch, no change while both are in the 7-day window).
- **Target keywords:** "roofing lead generation" appears for the first time (/roofing-lead-generation 72; also /blog/how-to-get-roofing-leads 97). "roofing marketing" (89, /commercial-roofing-leads). /roofing-lead-generation now 5 impressions, average 34.8.
- **New queries:** "roofing manufacturer marketing programs" (30, /roofing-marketing), "roofing leads prices" (45, shared vs exclusive article), "social media marketing for roofers" (64), "how to find roofing leads" (78).
- **Growing:** "google ads for roofers" 57 impressions at 56.9; "digital marketing for roofers" 46 at 36.2; "digital marketing for roofing companies" 45 at 51.3; "roofing advertising" 15 at 60.
- **Pages with impressions:** 35 (was 33).
- **Index status:** legal pages indexed (/privacy, /dmca, /income-disclosure recrawled 26 Nov; /terms 16 Nov). Every sitemap page has now been confirmed indexed except /roofing-website-design ("unknown" in this inspection).
- **Live health:** 76 URLs pass; 124 internal links, none broken; /llms.txt 200.
- **Page work:** none (every page with impressions edited within 7 days). **Waiting to deploy:** nothing.

## 27 Nov 2026, 08:19 UTC (scheduled run)
- **Search Console:** 7d: 0 clicks, 449 impressions (was 431), position 52.2 (was 52.0). 28d: 0 clicks, 452 impressions (was 434), position 52.2 (was 52.0). 26 Nov now 212 impressions.
- **First impressions for newly indexed pages:** /roofing-lead-cost-report-2026 (2 impressions, position 54), /roofing-leads/houston-tx ("roofing marketing houston", 75).
- **Growing pages:** /roofing-crm-automation 5 to 15 impressions (52.7); /roofing-lead-generation 6 (45.3); /case-studies 3 (35.7).
- **Pages with impressions:** 37 (was 35).
- **Index status:** homepage recrawled again 27 Nov 01:10. Spot check of 8 pages indexed 26 Nov: all still indexed. /roofing-website-design still "Discovered".
- **Live health:** 76 URLs pass; 124 internal links, none broken; /llms.txt 200.
- **Page work:** none (every page with impressions edited within 7 days). **Waiting to deploy:** nothing.

## 27 Nov 2026, 10:19 UTC (scheduled run)
- **Search Console:** 7d: 0 clicks, 483 impressions (was 449), position 52.0 (was 52.2). 28d: 0 clicks, 486 impressions (was 452), position 52.0 (was 52.2). 26 Nov now 246 impressions (best day so far).
- **City pages working:** "roofing leads texas" at 37 (/roofing-leads/houston-tx), "roofing leads dallas" at 39 (/roofing-leads/dallas-tx), first impressions for both.
- **New queries:** "clever roofing ads" (34 on /roofing-ad-creatives, 42 on the marketing ideas article), "roofing ads" now also on /roofing-ad-creatives (44), "google ads for roofing companies" (62), "roofer lead generation websites" (78, best companies page), "roofing sales training courses" (86), "buy roof leads" (87, /roofing-lead-generation).
- **Movers:** "roofing ads" on the advertising ideas article 25 to 35 as impressions grew to 6; "digital marketing for roofing companies" 51.3 to 49.9 (48 impressions).
- **Pages with impressions:** 40 (was 37); new: best companies, sales training, agencies page, Dallas. /roofing-crm-automation 18 impressions (48.2).
- **Index status:** 9 pages indexed 26 Nov rechecked, all still indexed. /roofing-website-design still "Discovered".
- **Live health:** 76 URLs pass; 124 internal links, none broken; /llms.txt 200.
- **Page work:** none (every page with impressions edited within 7 days). **Waiting to deploy:** nothing.

## 27 Nov 2026, 12:19 UTC (scheduled run)
- **Search Console:** 7d: 0 clicks, 560 impressions (was 483), position 52.8 (was 52.0). 28d: 0 clicks, 563 impressions (was 486), position 52.8. 26 Nov now 321 impressions (best day so far).
- **Growing:** "google ads for roofers" 63 impressions at 56.5; "digital marketing for roofers" 52 at 36.2; "digital marketing for roofing companies" 51 at 49.8; advertising ideas article 158 impressions (28d), digital marketing article 148, /google-ads-for-roofers 77.
- **New queries (15):** best placed "roof repair ads" (32), "online marketing for roofers" (44), "roof replacement leads" (46, shown for /roof-repair-leads), "pay per lead roofing" (50, its own new page), "roofing facebook ads" (51, first impressions for /facebook-ads-for-roofers), "roofing lead generation company" (51, best companies page), "marketing ideas for roofing companies" (59), "how to advertise a roofing business" (62), "how to start a roofing company" (67, its own article).
- **Pages with impressions:** 43 (was 40).
- **Index status:** 9 pages rechecked, all indexed; /roofing-website-design still "Discovered".
- **Live health:** 76 URLs pass; 126 internal links, none broken; /llms.txt 200.
- **Work today (owner requests, all deployed):** new video hero, iPhone intro fix, video start speed and reveal fix, results and services sections swapped, results section light theme, client logo strip under the hero, hero headline back to the site font, smaller gap above the results section (changes.md 69 to 75).
- **Page work from the SEO plan:** none (7-day window). **Waiting to deploy:** nothing.

## 27 Nov 2026, 14:19 UTC (scheduled run)
- **Search Console:** 7d: 0 clicks, 589 impressions (was 560), position 52.7 (was 52.8). 28d: 0 clicks, 592 impressions (was 563), position 52.7. 26 Nov now 330 impressions; 27 Nov 22 so far.
- **New queries:** "texas roofing leads" (33, Texas 850 case study), "roofing lead generation companies" (49) and "best roofing leads company" (50) on the best companies page, "marketing for roofing company" (77), "roof contractor marketing" (80), "marketing for roofing companies" (83).
- **Mover:** "roofing facebook ads agency" 77 to 63.5 (/roofing-marketing).
- **Target keywords:** "roofing advertising ideas" 20.2; "roofing leads for sale" 42; "roofing lead generation" 72; "how much do roofing leads cost" 91; "roofing marketing agency" and "roofing leads" no impressions yet.
- **Pages with impressions:** 44 (was 43).
- **Index status:** 9 pages rechecked, all indexed (/roofing-landing-pages recrawled 27 Nov). /roofing-website-design reads "unknown" in this inspection.
- **Live health:** 76 URLs pass; 124 internal links, none broken; /llms.txt 200.
- **Page work:** none (7-day window). **Waiting to deploy:** nothing.

## 27 Nov 2026, 16:19 UTC (scheduled run)
- **Search Console:** 7d: 0 clicks, 598 impressions (was 589), position 52.6 (was 52.7). 28d: 0 clicks, 601 impressions (was 592), position 52.5. 27 Nov so far 31 impressions.
- **New queries:** "roofing company seo" at 21 (/roofing-seo, first impression for the page and one of the owner's keywords); "roofing ads on facebook" (64, /facebook-ads-for-roofers).
- **New pages with impressions:** /roofing-seo (21), /blog/how-much-do-roofing-leads-cost (first impression, 84), 537-leads case study (position 9), 261 OTP case study (81). Pages with impressions: 48 (was 44).
- **Target keywords:** unchanged: "roofing advertising ideas" 20.2, "roofing leads for sale" 42, "roofing lead generation" 72, "how much do roofing leads cost" 91 (still shown for /roof-replacement-leads); "roofing marketing agency" and "roofing leads" no impressions yet.
- **Index status:** 9 pages indexed 26 Nov rechecked, all still indexed. /roofing-website-design reads "unknown".
- **Live health:** 76 URLs pass; 124 internal links, none broken; /llms.txt 200.
- **Page work:** none (7-day window). **Waiting to deploy:** nothing.

## 27 Nov 2026, 18:19 UTC (scheduled run)
- **Search Console:** 7d: 0 clicks, 607 impressions (was 598), position 52.4 (was 52.6). 28d: 0 clicks, 610 impressions (was 601), position 52.4. 27 Nov so far 40 impressions.
- **New queries:** "how roofing directors can grow their business" (46, first impression for /blog/how-to-grow-a-roofing-business), "best roofing marketing agency" (75, best companies page).
- **Target keywords:** "roofing advertising ideas" 20.5 (11 impressions); "roofing company seo" 21; "roofing leads for sale" 42; "roofing lead generation" 72; "how much do roofing leads cost" 91; "roofing marketing agency" and "roofing leads" no impressions yet.
- **Pages with impressions:** 49 (was 48).
- **Index status:** 9 pages rechecked, all indexed. /roofing-website-design "Discovered".
- **Live health:** 76 URLs pass; 124 internal links, none broken; /llms.txt 200.
- **Page work:** none (7-day window). **Waiting to deploy:** nothing.

## 27 Nov 2026, 20:19 UTC (scheduled run)
- **Search Console:** 7d: 0 clicks, 664 impressions (was 607), position 51.8 (was 52.4). 28d: 0 clicks, 667 impressions (was 610), position 51.8. 27 Nov now 97 impressions.
- **Striking distance (new):** "roofing marketing ideas" at 13 and "marketing plan for roofing company" at 16, both on /blog/roofing-marketing-ideas (indexed 26 Nov); "roofing campaign" at 24. "roofing advertising ideas" 20.8 (13 impressions).
- **Owner keyword:** "facebook ads for roofing companies" appears for the first time (59, /facebook-ads-for-roofers).
- **Movers:** "roofing marketing florida" 92.2 to 79.9; "digital marketing for roofing industry" 50.5 to 45.7; "roofing adverts" 38.8 to 42.9 (14 impressions).
- **Other new queries:** several "how roofing ... can grow their business" variants (44.5 to 65) on the grow article; "... marketing strategies" variants (73 to 83) on the marketing ideas article.
- **Pages with impressions:** 50 (was 49); new: /blog/roofing-facebook-ads-cost-per-lead (2 impressions, position 6).
- **Index status:** 9 pages rechecked, all indexed (/roof-replacement-leads recrawled 26 Nov 21:57). /roofing-website-design "Discovered".
- **Live health:** 76 URLs pass; 124 internal links, none broken; /llms.txt 200.
- **Page work:** none (7-day window). **Waiting to deploy:** nothing.

## 27 Nov 2026, 22:19 UTC (scheduled run)
- **Search Console:** 7d: 0 clicks, 702 impressions (was 664), position 52.0 (was 51.8). 28d: 0 clicks, 705 impressions (was 667), position 52.0. 27 Nov now 135 impressions.
- **Articles now shown for their own keywords:** "how to grow a roofing business" (44, the grow article, previously shown for the start article); "roofing sales training" (80, its article).
- **New queries:** "roofing facebook post ideas" (31), "how to hire a roofing company" (80), "roofing business marketing" (81 and 91), "best marketing strategies for roofing companies" (89), "roofing marketing strategies" (90).
- **Growing:** "google ads for roofers" 68 impressions at 56.4; "digital marketing for roofers" 64 at 35.2; "social media marketing for roofers" 7 at 66.4.
- **Target keywords:** "roofing marketing ideas" 13; "roofing advertising ideas" 20.8; "roofing company seo" 21; "roofing leads for sale" 42; "facebook ads for roofing companies" 59; "roofing lead generation" 72; "how much do roofing leads cost" 91; "roofing marketing agency" and "roofing leads" no impressions yet.
- **Pages with impressions:** 50 (unchanged).
- **Index status:** 9 pages rechecked, all indexed. /roofing-website-design "Discovered".
- **Live health:** 76 URLs pass; 124 internal links, none broken; /llms.txt 200.
- **Page work:** none (7-day window). **Waiting to deploy:** nothing.

## 28 Nov 2026, 00:19 UTC (scheduled run)
- **Search Console:** 7d: 0 clicks, 740 impressions (was 702), position 52.1 (was 52.0). 28d: 0 clicks, 743 impressions (was 705), position 52.1. 27 Nov now 173 impressions.
- **Movers:** "roofing sales training" 80 to 68; "roofing marketing strategies" 90 to 83; "how to grow a roofing business" 44 to 40; "social media marketing for roofers" 66.4 to 71.9 as impressions grew to 15.
- **Growing:** "google ads for roofers" 72 impressions at 56.4; "digital marketing for roofers" 69 at 35.3; "digital marketing for roofing companies" 63 at 47.1.
- **New queries:** "hail roofing leads" (52), "marketing for roofers" (81), "how to market a roofing company" (82).
- **Target keywords:** unchanged: "roofing marketing ideas" 13; "roofing advertising ideas" 21; "roofing company seo" 21; "roofing leads for sale" 42; "facebook ads for roofing companies" 59; "roofing lead generation" 72; "how much do roofing leads cost" 91; "roofing marketing agency" and "roofing leads" no impressions yet.
- **Pages with impressions:** 50 (unchanged).
- **Index status:** 9 pages rechecked (hub, 4 city pages, cost report, cost article, pay per lead, repair leads), all indexed. /roofing-website-design "Discovered".
- **Live health:** 76 URLs pass; 124 internal links, none broken; /llms.txt 200.
- **Page work:** none (7-day window). **Waiting to deploy:** nothing.

## 28 Nov 2026, 02:19 UTC (scheduled run)
- **Search Console:** 7d: 0 clicks, 823 impressions (was 740), position 52.4 (was 52.1). 28d: 0 clicks, 826 impressions (was 743), position 52.3. 27 Nov now 256 impressions.
- **Page 1 and striking distance (new):** "advertising roofing companies" at 4 (advertising ideas article, 1 impression); /roofing-leads/nashville-tn first impressions (3, average position 6.3; queries not shown by Google); /roofing-leads/miami-fl first impression (position 12); "roofing business mastermind" at 12 (/privatemastermind).
- **Cost article:** now shown for "roofing lead costs" (66.5, 2 impressions), its first query.
- **Other new queries:** "free roofing leads" (59, its own article), "facebook ads for roofers" (64, its own page), "social media for roofing companies" (69).
- **Growing:** "digital marketing for roofers" 77 impressions at 35.8; "google ads for roofers" 77 at 56.5; "digital marketing for roofing companies" 73 at 47.2; "social media marketing for roofers" 21 at 70.8; "roofing marketing" 12 at 72.2.
- **Target keywords:** "roofing marketing ideas" 13; "roofing advertising ideas" 21; "roofing company seo" 21; "roofing leads for sale" 42; "facebook ads for roofing companies" 59; "roofing lead generation" 72; "how much do roofing leads cost" 91; "roofing marketing agency" and "roofing leads" no impressions yet.
- **Pages with impressions:** 53 (was 50); new: Nashville, Miami, free roofing leads.
- **Index status:** 9 pages rechecked, all indexed. /roofing-website-design "Discovered".
- **Live health:** 76 URLs pass; 124 internal links, none broken; /llms.txt 200.
- **Page work:** none (7-day window). **Waiting to deploy:** nothing.

## 28 Nov 2026, 04:19 UTC (scheduled run)
- **Search Console:** 7d: 0 clicks, 904 impressions (was 823), position 52.8 (was 52.4). 28d: 0 clicks, 907 impressions (was 826), position 52.7. 27 Nov now 337 impressions (new best day).
- **Striking distance:** "roofing leads miami" at 12 (/roofing-leads/miami-fl); /roofing-leads hub first impression at position 11; "roofing marketing ideas" 13.
- **Pages shown for their own keywords (new):** "how to get roofing leads from insurance companies" (38, its article, first impression); "lead generation for roofers" (68, /roofing-lead-generation); "roofing marketing" (78, /roofing-marketing).
- **Other new queries:** "hail damage marketing" (50), "facebook marketing for roofing companies florida" (53), "how to scale a roofing business" (64), "social media for roofers" (68).
- **Growing:** "digital marketing for roofers" 86 impressions, 35.8 to 34.7; "social media marketing for roofers" 30 at 71.8; "roofing marketing" 18 at 73.3 (marketing ideas article); "roofing marketing strategies" 12, 84.8 to 81.2.
- **Target keywords:** "roofing advertising ideas" 21; "roofing company seo" 21; "roofing leads for sale" 42; "facebook ads for roofing companies" 61.3 (3 impressions); "roofing lead generation" 72; "how much do roofing leads cost" 91; "roofing marketing agency" and "roofing leads" no impressions yet.
- **Pages with impressions:** 55 (was 53).
- **Index status:** 9 pages rechecked, all indexed. /roofing-website-design "Discovered".
- **Live health:** 76 URLs pass; 124 internal links, none broken; /llms.txt 200.
- **Page work:** none (7-day window). **Waiting to deploy:** nothing.

## 28 Nov 2026, 06:19 UTC (scheduled run)
- **Search Console:** 7d: 0 clicks, 942 impressions (was 904), position 53.0 (was 52.8). 28d: 0 clicks, 945 impressions (was 907), position 53.0. 27 Nov now 375 impressions.
- **Striking distance (new):** "how to close more roofing jobs" at 15 (/blog/roofing-sales-training).
- **New queries:** "roofing leads facebook" (48, /facebook-ads-for-roofers), "roofing marketing pros" (63), "roofing company marketing" (69 and 91).
- **Movers:** "roofing marketing" 73.3 to 70.2 (20 impressions, marketing ideas article); "facebook ads for roofing companies" 61.3 to 67.6 as impressions grew to 5; "best lead generation for roofing company" 81 to 77.
- **Target keywords:** "roofing marketing ideas" 13; "roofing advertising ideas" 21; "roofing company seo" 21; "roofing leads for sale" 42; "roofing lead generation" 72; "how much do roofing leads cost" 91; "roofing marketing agency" and "roofing leads" no impressions yet.
- **Pages with impressions:** 55 (unchanged).
- **Index status:** 9 pages rechecked, all indexed. /roofing-website-design still not indexed ("unknown" in this inspection). Checked the page itself: returns 200, index/follow, self canonical, linked from 85 pages (header menu and related links), so nothing on the site blocks it; Google has simply not crawled it yet.
- **Live health:** 76 URLs pass; 124 internal links, none broken; /llms.txt 200.
- **Page work:** none (7-day window). **Waiting to deploy:** nothing.

## 28 Nov 2026, 08:19 UTC (scheduled run)
- **Search Console:** 7d: 0 clicks, 973 impressions (was 942), position 53.0 (unchanged). 28d: 0 clicks, 976 impressions (was 945), position 53.0. 27 Nov final so far 406 impressions (best day).
- **Movers:** "roofing landing page" 73 to 60.5 (/roofing-landing-pages); "roofing facebook ads" 51 to 54.8 as impressions grew to 4.
- **New queries:** "how to grow a commercial roofing business" (47), "roofing slogans" (56), "roofer marketing" (65, /roofing-marketing), "how to start a commercial roofing division" (66).
- **Growing:** "digital marketing for roofers" 95 impressions at 35.2.
- **Target keywords:** unchanged: "roofing marketing ideas" 13; "roofing advertising ideas" 21; "roofing company seo" 21; "roofing leads for sale" 42; "facebook ads for roofing companies" 67.6; "roofing lead generation" 72; "how much do roofing leads cost" 91; "roofing marketing agency" and "roofing leads" no impressions yet.
- **Pages with impressions:** 55 (unchanged).
- **Index status:** 9 pages rechecked, all indexed. /roofing-website-design not indexed ("unknown").
- **Live health:** 76 URLs pass; 124 internal links, none broken; /llms.txt 200.
- **Page work:** none (7-day window). **Waiting to deploy:** nothing.

## 28 Nov 2026, 10:19 UTC (scheduled run)
- **Search Console:** 7d: 0 clicks, 1,064 impressions (was 973), position 53.5 (was 53.0). 28d: 0 clicks, 1,067 impressions (was 976), position 53.5. 27 Nov now 497 impressions (best day).
- **Page 1 (new):** "roofing leads nashville" at position 5 (/roofing-leads/nashville-tn, 1 impression).
- **New queries (21), best placed:** "roofing leads near me" (43, /roofing-leads hub), "roofing lead generation agency" (46.5, best companies page), "meta ads for roofers" (49 Instagram page, 58 Facebook page), "roofing retargeting ads" (53), "roofer social media marketing" (57), "facebook marketing for roofers" (60.5), "roofing pay per call leads" (64).
- **Movers:** "best lead generation for roofing company" 70 to 56.5 (how to choose article); "how to advertise a roofing business" 62 to 56.5; "roofing facebook ads agency" 63.5 to 58; "roofing marketing" 70.2 to 67.2 (22 impressions). "roofing marketing ideas" 13 to 28.3 on the marketing ideas article as impressions grew to 3.
- **Target keywords:** "roofing advertising ideas" 21; "roofing company seo" 21; "roofing leads for sale" 42; "facebook ads for roofing companies" 68.6 (8 impressions); "roofing lead generation" 72; "how much do roofing leads cost" 91; "roofing marketing agency" and "roofing leads" no impressions yet.
- **Pages with impressions:** 56 (was 55); new: /blog/roofing-lead-follow-up.
- **Index status:** 9 pages rechecked, all indexed. /roofing-website-design "Discovered".
- **Live health:** 76 URLs pass; 124 internal links, none broken; /llms.txt 200.
- **Page work:** none (7-day window). **Waiting to deploy:** nothing.

## 28 Nov 2026, 12:20 UTC (scheduled run)
- **Search Console:** 7d: 0 clicks, 1,133 impressions (was 1,064), position 54.0 (was 53.5). 28d: 0 clicks, 1,136 impressions (was 1,067), position 54.0. 27 Nov now 563 impressions (best day); 28 Nov 3 so far.
- **Movers:** "roof repair ads" 32 to 26.7; "roof replacement leads" on /roof-replacement-leads 88 to 74.5 (the same query also shows /roof-repair-leads at 55.5, 4 impressions: two pages share it, watch); "roofing marketing ideas" on the marketing ideas article 28.3 to 39.2 as impressions grew to 5; "free roofing leads" 59 to 68 (3 impressions).
- **New queries:** "roofing retargeting ads" on /roofing-ad-creatives (46), "best roofing lead generation company" (49), "social media roofing" (54), "roofing leads prices" on the cost article (56), "best roofing leads llc" (60.5), "roofing leads dallas" (61, shown for /roof-replacement-leads rather than the Dallas page).
- **Growing:** "roofing company advertising" 23 impressions at 45.4; "facebook ads for roofing companies" 10 at 70.
- **Target keywords:** "roofing leads nashville" 5; "roofing advertising ideas" 21; "roofing company seo" 21; "roofing leads for sale" 42; "roofing lead generation" 72; "how much do roofing leads cost" 91; "roofing marketing agency" and "roofing leads" no impressions yet.
- **Pages with impressions:** 56 (unchanged).
- **Index status:** 9 pages rechecked, all indexed. /roofing-website-design "Discovered".
- **Live health:** 76 URLs pass; 124 internal links, none broken; /llms.txt 200.
- **Page work:** none (7-day window). **Waiting to deploy:** nothing.

## 28 Nov 2026, 14:19 UTC (scheduled run)
- **Search Console:** 7d: 0 clicks, 1,186 impressions (was 1,133), position 54.0 (unchanged). 28d: 0 clicks, 1,189 impressions (was 1,136), position 54.0. 27 Nov now 588 impressions; 28 Nov 31 so far.
- **Movers:** "creative roofing ads" 51.8 to 45.1 (8 impressions, /roofing-ad-creatives); "roofing landing page" 60.5 to 55 (4 impressions); "roofing sales training" 68 to 63.7.
- **New queries:** "texas roofing leads" (28, shown for /roof-replacement-leads), "roofing meta ads agency" (56, /facebook-ads-for-roofers), "facebook roofing ads" (60.5), "roofing lead generation pricing" (63, cost article; 79, pay per lead page).
- **Growing:** "roofing marketing" 28 impressions at 68.5 (marketing ideas article).
- **Target keywords:** unchanged: "roofing leads nashville" 5; "roofing advertising ideas" 21; "roofing company seo" 21; "roofing leads for sale" 42; "facebook ads for roofing companies" 70; "roofing lead generation" 72; "how much do roofing leads cost" 91; "roofing marketing agency" and "roofing leads" no impressions yet.
- **Pages with impressions:** 57 (was 56).
- **Index status:** 9 pages rechecked, all indexed. /roofing-website-design not indexed ("unknown").
- **Live health:** 76 URLs pass; 124 internal links, none broken; /llms.txt 200.
- **Page work:** none (7-day window). **Waiting to deploy:** nothing.

## 28 Nov 2026, 16:19 UTC (scheduled run)
- **Search Console:** 7d: 0 clicks, 1,211 impressions (was 1,186), position 53.9 (was 54.0). 28d: 0 clicks, 1,214 impressions (was 1,189), position 53.9. 28 Nov so far 56 impressions (Saturday, lower volume than weekdays).
- **Movers:** "how roofing business owners can grow their business" 46 to 40 (4 impressions).
- **New queries:** "roofer ppc campaigns" (50, /google-ads-for-roofers), "starting a roofing company" (59, its article).
- **Growing:** "digital marketing for roofers" 103 impressions at 35.2 (first query over 100 impressions); "roofing advertising ideas" 16 at 21.2.
- **Target keywords:** unchanged: "roofing leads nashville" 5; "roofing company seo" 21; "roofing leads for sale" 42; "facebook ads for roofing companies" 70; "roofing lead generation" 72; "how much do roofing leads cost" 91; "roofing marketing agency" and "roofing leads" no impressions yet.
- **Pages with impressions:** 57 (unchanged).
- **Index status:** 9 pages rechecked, all indexed. /roofing-website-design "Discovered".
- **Live health:** 76 URLs pass; 124 internal links, none broken; /llms.txt 200.
- **Page work:** none (7-day window). **Waiting to deploy:** nothing.

## 28 Nov 2026, 18:19 UTC (scheduled run)
- **Search Console:** 7d: 0 clicks, 1,244 impressions (was 1,211), position 53.8 (was 53.9). 28d: 0 clicks, 1,247 impressions (was 1,214), position 53.8. 28 Nov so far 89 impressions.
- **Movers:** "roofing business marketing" 91 to 68.5 (marketing ideas article); "roofing business owners marketing strategies" 75.7 to 67.6; "roofing advertisement" 37 to 33; "roofing leads miami" 12 to 21 as impressions grew to 2.
- **New queries:** start a roofing company article now shows for "how to start roofing company" (56), "how to start roofing business" (63) and "how to start your own roofing company" (74); "advertising for roofing" (56, marketing ideas article).
- **Target keywords:** "roofing leads nashville" 5; "roofing advertising ideas" 21.4 (17 impressions); "roofing company seo" 21; "roofing leads for sale" 42; "facebook ads for roofing companies" 70; "roofing lead generation" 72; "how much do roofing leads cost" 91; "roofing marketing agency" and "roofing leads" no impressions yet.
- **Pages with impressions:** 57 (unchanged).
- **Index status:** 9 pages rechecked, all indexed. /roofing-website-design not indexed ("unknown").
- **Live health:** 76 URLs pass; 124 internal links, none broken; /llms.txt 200.
- **Page work:** none (7-day window). **Waiting to deploy:** nothing.

## 28 Nov 2026, 20:19 UTC (scheduled run)
- **Search Console:** 7d: 0 clicks, 1,300 impressions (was 1,244), position 53.8 (unchanged). 28d: 0 clicks, 1,303 impressions (was 1,247), position 53.8. 28 Nov so far 145 impressions.
- **Striking distance (new):** "how roofing directors can grow their business" at 19 (grow article); 1,068-leads agency case study first impression at position 8.
- **Movers:** "digital marketing for roofing" 47.7 to 42.5; "digital marketing options for a roofing business" 43.5 to 40.3; "tiktok ads for roofers" 65.2 to 60.8; "facebook ads for roofing companies" 70 to 67 (12 impressions).
- **Growing:** "digital marketing for roofers" 112 impressions at 35.1; "roofing adverts" 20 at 43.1; "roofing advertising ideas" 18 at 21.4.
- **Target keywords:** "roofing leads nashville" 5; "roofing company seo" 21; "roofing leads for sale" 42; "roofing lead generation" 72; "how much do roofing leads cost" 91; "roofing marketing agency" and "roofing leads" no impressions yet.
- **Pages with impressions:** 58 (was 57).
- **Index status:** 9 pages rechecked, all indexed. /roofing-website-design "Discovered".
- **Live health:** 76 URLs pass; 124 internal links, none broken; /llms.txt 200.
- **Page work:** none (7-day window). **Waiting to deploy:** nothing.

## 28 Nov 2026, 22:19 UTC (scheduled run)
- **Search Console:** 7d: 0 clicks, 1,351 impressions (was 1,300), position 53.7 (was 53.8). 28d: 0 clicks, 1,354 impressions (was 1,303), position 53.7. 28 Nov so far 196 impressions.
- **Striking distance (new):** "roofing company marketing ideas" at 17 (marketing ideas article); /blog index first impression at position 9.
- **Owner keyword:** "roofing contractor marketing" appears for the first time (68, /roofing-marketing).
- **Movers:** "digital marketing options for roofers" 47 to 37; "digital marketing for roofing" 42.5 to 48 as impressions grew to 5.
- **Growing:** "digital marketing for roofers" 116 impressions at 35; "google ads for roofers" 92 at 56.3.
- **Target keywords:** "roofing leads nashville" 5; "roofing advertising ideas" 21.4; "roofing company seo" 21; "roofing leads for sale" 42; "facebook ads for roofing companies" 67; "roofing lead generation" 72; "how much do roofing leads cost" 91; "roofing marketing agency" and "roofing leads" no impressions yet.
- **Pages with impressions:** 59 (was 58).
- **Index status:** 9 pages rechecked, all indexed. /roofing-website-design "Discovered".
- **Live health:** 76 URLs pass; 124 internal links, none broken; /llms.txt 200.
- **Page work:** none (7-day window). **Waiting to deploy:** nothing.

## 29 Nov 2026, 00:20 UTC (scheduled run)
- **Search Console:** 7d: 0 clicks, 1,395 impressions (was 1,351), position 53.8 (was 53.7). 28d: 0 clicks, 1,404 impressions (was 1,354), position 53.7. 28 Nov so far 246 impressions.
- **Index status (milestone):** /roofing-website-design is now "Submitted and indexed" (crawled 28 Nov 23:41). It was the last page waiting; every one of the 17 pages published 25 Nov is now indexed, and every sitemap page inspected is indexed.
- **New queries:** "roofing leads florida" (52, /roofing-leads hub; 55, Florida 295 case study), "$20.10" (8, the 448 OTP case study), "internet marketing for roofers" (91).
- **Growing:** "digital marketing for roofers" 122 impressions at 35.3; "digital marketing for roofing companies" 101 at 47.4 (second query over 100); "social media marketing for roofers" 46 at 71; "roofing marketing strategies" 25 at 78.3; "how to market a roofing company" 21 at 77.9.
- **Target keywords:** "roofing leads nashville" 5; "roofing advertising ideas" 21.4; "roofing company seo" 21; "roofing leads for sale" 42; "facebook ads for roofing companies" 67; "roofing contractor marketing" 68; "roofing lead generation" 72; "how much do roofing leads cost" 91; "roofing marketing agency" and "roofing leads" no impressions yet.
- **Pages with impressions:** 61 (was 59).
- **Live health:** 76 URLs pass; 124 internal links, none broken; /llms.txt 200.
- **Page work:** none (7-day window; scheduled items start 30 Nov). **Waiting to deploy:** nothing.

## 29 Nov 2026, 02:19 UTC (scheduled run)
- **Search Console:** 7d: 0 clicks, 1,471 impressions (was 1,395), position 53.9 (was 53.8). 28d: 0 clicks, 1,480 impressions (was 1,404), position 53.9. 28 Nov now 322 impressions.
- **AEO keyword:** "how much do roofing leads cost" now also shows at 35 (was only 91), but for /blog/shared-vs-exclusive-roofing-leads, not the cost article built for it. The cost article (indexed 26 Nov) shows for "roofing lead costs", "roofing leads prices" and "roofing lead generation pricing" (56 to 66). Watch; the scheduled answer-block work from 30 Nov should make the cost article the clearer match.
- **Movers:** "roofing leads near me" 43 to 25.5 (/roofing-leads hub); "roofing leads florida" 64.5 to 57.8 (/roofing-leads-florida).
- **New queries:** "roofing leads pay per lead" (31), "qualified storm leads" (55), "how to start a roofing business" (65), "storm lead provider" (67), "marketing for roofing contractors" (78, /roofing-marketing).
- **Growing:** "digital marketing for roofers" 133 impressions at 35.4; "digital marketing for roofing companies" 110 at 47.3; "google ads for roofers" 99 at 56.4; "social media marketing for roofers" 55 at 71.2; "roofing marketing" 34 at 69.7; "roofing marketing strategies" 31, 78.3 to 75.8.
- **Target keywords:** "roofing leads nashville" 5; "roofing advertising ideas" 21.4; "roofing company seo" 21; "roofing leads for sale" 42; "facebook ads for roofing companies" 67; "roofing contractor marketing" 68; "roofing lead generation" 70.8 (4 impressions); "roofing marketing agency" and "roofing leads" no impressions yet.
- **Pages with impressions:** 61 (unchanged).
- **Index status:** 10 pages rechecked, all indexed, including /roofing-website-design; /roofing-marketing recrawled 29 Nov 02:11.
- **Live health:** 76 URLs pass; 124 internal links, none broken; /llms.txt 200.
- **Page work:** none (7-day window; scheduled items start 30 Nov). **Waiting to deploy:** nothing.

## 29 Nov 2026, 04:19 UTC (scheduled run)
- **Search Console:** 7d: 0 clicks, 1,532 impressions (was 1,471), position 54.3 (was 53.9). 28d: 0 clicks, 1,541 impressions (was 1,480), position 54.2. 28 Nov now 383 impressions.
- **Movers:** "how to get roofing leads on facebook" 60.5 to 52.7; "roofing business marketing" 68.5 to 61.7; "social media marketing for roofers" on the digital marketing article 60 to 49.8; "roof replacement leads" on /roof-replacement-leads 74.5 to 69.7 (still also shown for /roof-repair-leads at 60.8).
- **New queries:** "roofing leads miami" also on /roofing-leads-florida (55); "roofer lead generation" (72, /roofing-lead-generation).
- **Growing:** "digital marketing for roofers" 139 impressions at 35.4; "google ads for roofers" 104 at 56.2 (third query over 100); "social media marketing for roofers" 61 at 71.6; "roofing marketing" 41 at 70.2.
- **Target keywords:** "roofing leads nashville" 5; "roofing advertising ideas" 21.4; "roofing company seo" 21; "how much do roofing leads cost" 35 (shared vs exclusive article) and 91; "roofing leads for sale" 42; "roofing contractor marketing" 68; "facebook ads for roofing companies" 68.5 (14 impressions); "roofing lead generation" 70.8; "roofing marketing agency" and "roofing leads" no impressions yet.
- **Pages with impressions:** 61 (unchanged).
- **Index status:** 10 pages rechecked, all indexed.
- **Live health:** 76 URLs pass; 124 internal links, none broken; /llms.txt 200.
- **Page work:** none (7-day window; scheduled items start 30 Nov). **Waiting to deploy:** nothing.

## 29 Nov 2026, 06:19 UTC (scheduled run)
- **Search Console:** 7d: 0 clicks, 1,565 impressions (was 1,532), position 54.3 (unchanged). 28d: 0 clicks, 1,574 impressions (was 1,541), position 54.3. 28 Nov now 416 impressions.
- **Movers:** "roofing sales training courses" 86 to 75.5. "how to grow a roofing business" is still split between the grow article (45.2, 4 impressions) and the start article (54.4, 5 impressions).
- **New queries:** "how to grow a roofing company" (53) and "how to grow your roofing business" (54) on the grow article; "how to generate roofing leads" (66); "roofers marketing" (66); "pre-qualified roofing leads" (67, /verified-roofing-leads); "marketing tips for roofers" (80).
- **Target keywords:** "roofing leads nashville" 5; "roofing advertising ideas" 21.4; "roofing company seo" 21; "how much do roofing leads cost" 36 (shared vs exclusive article, 2 impressions); "roofing leads for sale" 42; "roofing contractor marketing" 68; "facebook ads for roofing companies" 68.5; "roofing lead generation" 70.8; "roofing marketing agency" and "roofing leads" no impressions yet.
- **Pages with impressions:** 61 (unchanged).
- **Index status:** 10 pages rechecked, all indexed; /instagram-ads-for-roofers recrawled 29 Nov 04:41.
- **Live health:** 76 URLs pass; 124 internal links, none broken; /llms.txt 200.
- **Page work:** none (7-day window; scheduled items start 30 Nov). **Waiting to deploy:** nothing.

## 29 Nov 2026, 08:19 UTC (scheduled run)
- **Search Console:** 7d: 0 clicks, 1,575 impressions (was 1,565), position 54.3 (unchanged). 28d: 0 clicks, 1,584 impressions (was 1,574), position 54.2. 28 Nov now 426 impressions; no 29 Nov data yet.
- **Page 1 (new):** Florida $111K case study first impression at position 4 (query not shown by Google).
- **Movers:** "how to get roofing leads on facebook" 52.7 to 47.2 (also now shown for /facebook-ads-for-roofers at 61); "roofing slogans" 56 to 51.3.
- **New query:** "grow my roofing business" (39, grow article).
- **Target keywords:** unchanged: "roofing leads nashville" 5; "roofing advertising ideas" 21.4; "roofing company seo" 21; "how much do roofing leads cost" 36; "roofing leads for sale" 42; "roofing contractor marketing" 68; "facebook ads for roofing companies" 68.5; "roofing lead generation" 70.8; "roofing marketing agency" and "roofing leads" no impressions yet.
- **Pages with impressions:** 62 (was 61).
- **Index status:** 10 pages rechecked, all indexed.
- **Live health:** 76 URLs pass; 124 internal links, none broken; /llms.txt 200.
- **Page work:** none (7-day window; scheduled items start 30 Nov). **Waiting to deploy:** nothing.

## 29 Nov 2026, 10:19 UTC (scheduled run)
- **Search Console:** 7d: 0 clicks, 1,626 impressions (was 1,575), position 54.6 (was 54.3). 28d: 0 clicks, 1,635 impressions (was 1,584), position 54.5. 28 Nov now 477 impressions; 29 Nov no data yet.
- **New page with impressions:** /roofing-website-design (indexed 28 Nov) first impression at position 16.
- **Movers:** "roofing lead generation pricing" 63 to 60 (cost article); "roofing leads near me" 25.5 to 31 as impressions grew to 3; "roofing manufacturer marketing programs" 30 to 36.4 (7 impressions).
- **New queries:** "digital marketing roofing companies" (71), "roofing pay per lead" (74.5, /pay-per-lead-roofing), "roofing contractors digital marketing" (76, /roofing-marketing).
- **Target keywords:** unchanged: "roofing leads nashville" 5; "roofing advertising ideas" 21.4; "roofing company seo" 21; "how much do roofing leads cost" 36; "roofing leads for sale" 42; "roofing contractor marketing" 68; "facebook ads for roofing companies" 68.5; "roofing lead generation" 70.8; "roofing marketing agency" and "roofing leads" no impressions yet.
- **Pages with impressions:** 63 (was 62).
- **Index status:** 10 pages rechecked, all indexed.
- **Live health:** 76 URLs pass; 124 internal links, none broken; /llms.txt 200.
- **Page work:** none (7-day window; scheduled items start 30 Nov). **Waiting to deploy:** nothing.

## 29 Nov 2026, 12:19 UTC (scheduled run)
- **Search Console:** 7d: 0 clicks, 1,733 impressions (was 1,626), position 54.8 (was 54.6). 28d: 0 clicks, 1,728 impressions (was 1,635), position 54.8. (The two totals were read seconds apart while Google was updating 28 Nov, which is why 7d is a few above 28d: 28 Nov read as 582 and 568.) 28 Nov is now level with 27 Nov (588).
- **Movers:** "roofing leads dallas" on the Dallas page 37 to 28.5 (4 impressions; Google now shows the city page for it); "roofing marketing agency nashville tn" 67 to 44.5 (Nashville page); "marketing ideas for roofing companies" 62 to 57.9 (9 impressions); "roofing marketing ideas" on the marketing ideas article 41.3 to 45.5 (8 impressions).
- **New queries:** "roofing advertising" on the marketing ideas article (30), "google ads roofers" (56), "how to get roofing leads" (67, its own article, first time for that exact phrase), "roofers leads" (70), "how to get commercial roofing leads" (74).
- **Growing:** "roofing company advertising" 31 impressions at 44.5; "facebook ads for roofing companies" 15 at 67.5; "roof replacement leads" on /roof-repair-leads 7 at 57.4.
- **Target keywords:** "roofing leads nashville" 5; "roofing advertising ideas" 21.4; "roofing company seo" 21; "how much do roofing leads cost" 36; "roofing leads for sale" 42; "roofing contractor marketing" 68; "roofing lead generation" 70.8; "roofing marketing agency" and "roofing leads" no impressions yet.
- **Pages with impressions:** 63 (unchanged).
- **Index status:** 10 pages rechecked, all indexed.
- **Live health:** 76 URLs pass; 124 internal links, none broken; /llms.txt 200.
- **Page work:** none (7-day window; scheduled items start 30 Nov). **Waiting to deploy:** nothing.

## 29 Nov 2026, 14:19 UTC (scheduled run)
- **Search Console:** 7d: 0 clicks, 1,739 impressions (was 1,733), position 54.8 (unchanged). 28d: 0 clicks, 1,748 impressions (was 1,728), position 54.7. 28 Nov settled at 584 impressions; 29 Nov 6 so far.
- **New query:** "best roofing leads" (58, best companies page). No movers of 3+ positions.
- **Target keywords:** unchanged: "roofing leads nashville" 5; "roofing advertising ideas" 21.4; "roofing company seo" 21; "how much do roofing leads cost" 36; "roofing leads for sale" 42; "facebook ads for roofing companies" 67.5; "roofing contractor marketing" 68; "roofing lead generation" 70.8; "roofing marketing agency" and "roofing leads" no impressions yet.
- **Pages with impressions:** 63 (unchanged).
- **Index status:** 10 pages rechecked, all indexed.
- **Live health:** 76 URLs pass; 124 internal links, none broken; /llms.txt 200.
- **Page work:** none (7-day window; scheduled items start 30 Nov). **Waiting to deploy:** nothing.

## 29 Nov 2026, 16:19 UTC (scheduled run)
- **Search Console:** 7d: 0 clicks, 1,767 impressions (was 1,739), position 54.6 (was 54.8). 28d: 0 clicks, 1,776 impressions (was 1,748), position 54.6. 29 Nov so far 34 impressions (Sunday).
- **Striking distance (new):** "can a crm help me track my roofing marketing roi" at position 10 (/roofing-crm-automation, 1 impression): a full question-style query, the kind the FAQ and answer sections are written for.
- **Growing:** "roofing advertising ideas" 20 impressions, 21.4 to 20.5. No other movers of 3+ positions.
- **Target keywords:** "roofing leads nashville" 5; "roofing advertising ideas" 20.5; "roofing company seo" 21; "how much do roofing leads cost" 36; "roofing leads for sale" 42; "facebook ads for roofing companies" 67.5; "roofing contractor marketing" 68; "roofing lead generation" 70.8; "roofing marketing agency" and "roofing leads" no impressions yet.
- **Pages with impressions:** 63 (unchanged).
- **Index status:** 10 pages rechecked, all indexed.
- **Live health:** 76 URLs pass; 124 internal links, none broken; /llms.txt 200.
- **Page work:** none (7-day window; scheduled items start 30 Nov). **Waiting to deploy:** nothing.

## 29 Nov 2026, deploy (owner request: start AEO and GEO work, daily blog)
- 7-day rule removed by the owner. Deployed changes.md entry 76: quick answers on 23 landing pages, result tables and steps, homepage results-by-market table, case study city links, daily blog plan and first post (/blog/social-media-marketing-for-roofers). Live in under 2 minutes; checked pages return 200.
- IndexNow sent for 69 new or changed URLs (200); Search Console sitemap resubmitted (204). Sitemap now 77 URLs.
- Scheduled task updated: no 7-day rule, one blog post per day from seo/blog-plan.md, page work every run, automatic deploy and submission.
- New tool: seo/tools/audit_built.py (page audit after each build).

## 29 Nov 2026, 18:19 UTC (scheduled run, first under the new rules)
- **Search Console:** 7d: 0 clicks, 1,783 impressions (was 1,767), position 54.6 (unchanged). 28d: 0 clicks, 1,792 impressions (was 1,776), position 54.5. 29 Nov so far 50 impressions.
- **Movers:** "how roofing industry leaders can grow their business" 44.9 to 36.9 (11 impressions); "digital marketing options for roofers" 37 to 32.3; "roofing business marketing" 61.7 to 57.
- **Wrong-page queries:** "how much do roofing leads cost" shows the shared vs exclusive article (36); "roof replacement leads" shows /roof-repair-leads (57.4) ahead of /roof-replacement-leads (69.7); "how to grow a roofing business" split between the grow (45.2) and start (54.4) articles; "social media marketing for roofers" still on the Instagram page (71.8, 67 impressions) until the new post is indexed.
- **Target keywords:** "roofing leads nashville" 5; "roofing advertising ideas" 20.6 (21 impressions); "roofing company seo" 21; "facebook ads for roofing companies" 67.2; "roofing contractor marketing" 68; "roofing lead generation" 70.8; "roofing marketing agency" and "roofing leads" no impressions yet.
- **Index status:** new post /blog/social-media-marketing-for-roofers is "Discovered" two hours after publishing; Texas (07:11) and Florida (12:12) pages were recrawled today before the new answer blocks went live; other pages checked are indexed.
- **Live health:** 77 URLs pass; 125 internal links, none broken; /llms.txt 200.
- **Blog:** today's post is already live (published 29 Nov).
- **Page work (changes.md 77, deployed):** cost article link added to the shared vs exclusive article; /roofing-marketing criteria list.

## 29 Nov 2026, 20:19 UTC (scheduled run)
- **Search Console:** 7d: 0 clicks, 1,868 impressions (was 1,783), position 54.4 (was 54.6). 28d: 0 clicks, 1,877 impressions (was 1,792), position 54.4. 29 Nov so far 135 impressions.
- **Index status:** today's post /blog/social-media-marketing-for-roofers is "Submitted and indexed" (crawled 19:05 UTC, about two and a half hours after publishing). All other pages checked are indexed.
- **New and striking:** "roofing campaign" at 4 (advertising ideas article, 1 impression); "roofing advertising ideas" 20.7 (22 impressions).
- **Growing:** "digital marketing for roofers" 155 impressions at 35.4; "digital marketing for roofing companies" 122 at 46.8; "google ads for roofers" 111 at 56.2; "social media marketing for roofers" 74 at 72 (still on the Instagram page; new post indexed today); "roofing marketing strategies" 40 at 74.1.
- **Wrong-page queries (unchanged, data lags):** "how much do roofing leads cost" on the shared vs exclusive article (36); "roof replacement leads" on /roof-repair-leads (57.4); "how to grow a roofing business" split (49.2 and 58.3).
- **Target keywords:** "roofing leads nashville" 5; "roofing company seo" 21; "roofing marketing agency" and "roofing leads" no impressions yet. /privatemastermind averages position 4 across 9 impressions.
- **Live health:** 77 URLs pass; 125 internal links, none broken; /llms.txt 200.
- **Blog:** today's post already live.
- **Page work (changes.md 78, deployed):** advertising ideas article expanded from 675 to about 1,240 words with two tables, a 5-step list and 2 new FAQs.
- **Looked at, not changed:** /privatemastermind shows the homepage FAQs; a mastermind FAQ needs the owner's facts (format, length, cost), so it is an owner item.

## 29 Nov 2026, 22:19 UTC (scheduled run)
- **Search Console:** no new data since 20:19. 7d: 0 clicks, 1,868 impressions, position 54.4. 28d: 0 clicks, 1,877 impressions, position 54.4. No new queries, no movers of 3+ positions.
- **Index status:** 5 pages checked (the inspection service was slow, so 5 instead of 10), all "Submitted and indexed", including today's post.
- **Wrong-page queries (unchanged):** "roof replacement leads" on /roof-repair-leads (57.4, 7 impressions) ahead of /roof-replacement-leads (69.7, 3); "how much do roofing leads cost" on the shared vs exclusive article (36); "how to grow a roofing business" split.
- **Target keywords:** unchanged ("roofing leads nashville" 5; "roofing company seo" 21; "roofing marketing agency" and "roofing leads" no impressions yet).
- **Live health:** 77 URLs pass; 125 internal links, none broken; /llms.txt 200.
- **Blog:** today's post already live.
- **Page work (changes.md 79, deployed):** /roof-replacement-leads gained a published-results table and a replacement vs repair comparison table; /roof-repair-leads now links to it with the exact phrase.

## 30 Nov 2026, 00:19 UTC (scheduled run, Monday)
- **Search Console:** no new data since 20:19 on 29 Nov. 7d: 0 clicks, 1,868 impressions, position 54.4. 28d: 0 clicks, 1,877 impressions, position 54.4. No new queries, no movers.
- **Index status:** new post /blog/roofing-marketing-plan is "Discovered, currently not indexed" minutes after publishing (expected). The other 5 pages checked are indexed.
- **Target keywords:** unchanged ("roofing leads nashville" 5; "roofing advertising ideas" 20.7; "roofing company seo" 21; "roofing marketing agency" and "roofing leads" no impressions yet).
- **Blog:** day 2 post published, /blog/roofing-marketing-plan. Queue refilled with 7 Monday topics (20 to 26 Dec).
- **Page work (changes.md 80, deployed):** exact-phrase links to the social media post from the Instagram page and the digital marketing article (the two pages Google shows for "social media marketing for roofers").
- **Submission:** IndexNow 200, sitemap resubmitted; sitemap now 78 URLs.

## 30 Nov 2026, 02:19 UTC (scheduled run)
- **Search Console:** no new data. 7d: 0 clicks, 1,868 impressions, position 54.4. 28d: 0 clicks, 1,877 impressions, position 54.4. No new queries, no movers.
- **Index status:** /blog/roofing-marketing-plan still "Discovered, currently not indexed" two hours after publishing. /storm-damage-leads was recrawled 30 Nov 00:41. The other pages checked are indexed.
- **Target keywords:** unchanged.
- **Blog:** today's post already live.
- **Page work (changes.md 81, deployed):** cost article aligned to the 18-campaign report (median $13.40); it had two different medians. Other pages still on the earlier figure are listed in aeo-geo-status.md.

## 30 Nov 2026, 04:19 UTC (scheduled run)
- **Search Console:** no new data. 7d: 0 clicks, 1,868 impressions, position 54.4. 28d: 0 clicks, 1,877 impressions, position 54.4. No new queries, no movers.
- **Index status:** /blog/roofing-marketing-plan still "Discovered, currently not indexed" four hours after publishing. The other 5 pages checked are indexed (Dallas recrawled 29 Nov 22:44).
- **Blog:** today's post already live.
- **Page work (changes.md 82, deployed):** four more pages moved to the 18-campaign median ($13.40).

## 30 Nov 2026, 06:19 UTC (scheduled run)
- **Search Console:** no new data. 7d: 0 clicks, 1,868 impressions, position 54.4. 28d: 0 clicks, 1,877 impressions, position 54.4. No new queries, no movers.
- **Index status:** /blog/roofing-marketing-plan is now "Submitted and indexed" (crawled 30 Nov 05:41 UTC, about five and a half hours after publishing). /roofing-lead-cost-report-2026 recrawled 03:11. Other pages checked are indexed.
- **Blog:** today's post already live.
- **Page work (changes.md 83, deployed):** last pages and the case study text moved to the 18-campaign median ($13.40).

## 30 Nov 2026, 08:19 UTC (scheduled run)
- **Search Console:** no new data (latest day is still 29 Nov with 135 impressions). 7d: 0 clicks, 1,868 impressions, position 54.4. 28d: 0 clicks, 1,877 impressions, position 54.4. No new queries, no movers.
- **Index status:** 6 pages checked, all indexed, including today's post.
- **Blog:** today's post already live.
- **Page work (changes.md 84, deployed):** case study ranking count fixed (18, matching the cost report).
- **Process note:** submit only after the deploy has fully finished. The 06:19 submission ran mid-deploy and had to be repeated; from now on wait for the changed marker and then confirm a sample of pages return 200 before submitting.

## 30 Nov 2026, 10:19 UTC (scheduled run plus owner brief)
- **Search Console:** no new data. 7d: 0 clicks, 1,868 impressions, position 54.4. 28d: 0 clicks, 1,877 impressions, position 54.4.
- **Index status:** 6 pages checked, all indexed.
- **Owner brief (30 Nov):** six new pages built and deployed (changes.md 85). The brief brings back a 7-day rule; every existing page was edited in the last 7 days, so no existing page was upgraded this run. Owner asked which rule applies on this site.

## 30 Nov 2026, 12:19 UTC (scheduled run)
- **Search Console:** no new data. 7d: 0 clicks, 1,868 impressions, position 54.4. 28d: 0 clicks, 1,877 impressions, position 54.4. No new queries, no movers.
- **Index status (new pages, about two hours after publishing):** /facebook-ads-vs-google-ads-for-roofers "Submitted and indexed" (crawled 10:44 UTC); /exclusive-roofing-leads and /roofing-marketing-statistics "Discovered, currently not indexed"; /about, /roofing-lead-cost-calculator and /how-long-does-roofing-marketing-take "URL is unknown to Google" (sitemap not reread yet). Today's blog post is indexed.
- **Live health:** 84 URLs pass; 132 internal links, none broken; /llms.txt 200.
- **Blog:** today's post already live.
- **Page work:** none. Edits to existing pages are on hold until the owner says whether the 7-day rule from the 30 Nov brief applies to this site.

## 30 Nov 2026, 14:19 UTC (scheduled run)
- **Search Console:** no new data (latest day is still 29 Nov). 7d: 0 clicks, 1,868 impressions, position 54.4. 28d: 0 clicks, 1,877 impressions, position 54.4. No new queries, no movers.
- **Index status:** all six pages published this morning are now "Submitted and indexed": /facebook-ads-vs-google-ads-for-roofers (crawled 10:44 UTC), /how-long-does-roofing-marketing-take (13:01), /roofing-lead-cost-calculator (13:13), /about (13:22), /exclusive-roofing-leads (13:33), /roofing-marketing-statistics (14:13).
- **Live health:** 84 URLs pass; 132 internal links, none broken; /llms.txt 200.
- **Blog:** today's post already live.
- **Page work:** none; edits to existing pages on hold pending the owner's answer on the 7-day rule.

## 30 Nov 2026, 16:19 UTC (scheduled run)
- **Search Console:** no new data (latest day is still 29 Nov). 7d: 0 clicks, 1,868 impressions, position 54.4. 28d: 0 clicks, 1,877 impressions, position 54.4. No new queries, no movers.
- **Index status:** 7 pages checked, all indexed. Recrawled today: /verified-roofing-leads (14:58 UTC) and /commercial-roofing-leads (10:42 UTC).
- **Live health:** 84 URLs pass; 132 internal links, none broken; /llms.txt 200.
- **Blog:** today's post already live.
- **Page work:** none; edits to existing pages on hold pending the owner's answer on the 7-day rule.
