# SEO plan: roofingsystems.co

SEO runs twice a day, 10:15 and 22:15 Asia/Karachi (evening run from 23 Dec, scheduled task "SEO roofingsystems.co"). Daily and 7-day limits count for both runs together. Each run first writes seo-ops/daily/YYYY-MM-DD-prompt.md (evening: YYYY-MM-DD-evening-prompt.md), logs as its own row, ships only after all checks pass, then opens every changed page and the homepage live with `node seo/tools/live_check.js <paths>`. Rules: white hat only, no page edited twice in 7 days (except bug fixes and internal links), one main keyword per page, real facts only, no em or en dashes, no links to or from other clients' sites, no templated location pages, no Google Indexing API. Ask before any redirect, noindex, deletion, URL change, robots.txt, theme, DNS or Search Console setting.

## Index status (checked 23 Dec 2026, Search Console URL Inspection)

- All 121 URLs in the sitemap: **Submitted and indexed** (121 of 121). Google's canonical matches ours on every one.
- Sitemap holds no noindex URLs. The 7 noindex case studies (mastermind and done-with-you sessions) were already left out of the sitemap; Google reports them as "Excluded by noindex tag", as intended. No sitemap change needed.
- **Crawled, currently not indexed: 56 URLs, all Markdown copies (.md)** of normal pages. Each page has a Markdown twin for AI agents (linked as `rel="alternate" type="text/markdown"`). Every .md file is served with `X-Robots-Tag: noindex`, so Google crawling and not indexing them is the intended result. The HTML page each one copies is indexed. Search Console's count of 57 likely includes one more URL that is not in the sitemap or the .md list; the exact list is in Search Console, Indexing, Pages, "Crawled, currently not indexed", Export.
- 65 further .md copies are "URL is unknown to Google" (not crawled yet).

**Planned action:** none needed. The pages Google should index are indexed. Optional (needs owner approval, robots.txt change): `Disallow: /*.md$` would stop Google spending crawls on the Markdown copies, but it also blocks AI crawlers that read them, so the recommendation is to keep them as they are.

### Crawled, currently not indexed (56)

| # | URL | Words | Overlapping page (same content as HTML) | Last crawled |
|---|---|---|---|---|
| 1 | /ae.md | 1644 | /ae | 2026-12-12 |
| 2 | /ae/abu-dhabi.md | 1453 | /ae/abu-dhabi | 2026-12-13 |
| 3 | /ae/dubai.md | 1443 | /ae/dubai | 2026-12-11 |
| 4 | /au.md | 1706 | /au | 2026-12-12 |
| 5 | /au/brisbane.md | 1453 | /au/brisbane | 2026-12-13 |
| 6 | /au/melbourne.md | 1481 | /au/melbourne | 2026-12-11 |
| 7 | /au/sydney.md | 1527 | /au/sydney | 2026-12-13 |
| 8 | /blog/how-to-choose-a-roofing-lead-generation-company.md | 1588 | /blog/how-to-choose-a-roofing-lead-generation-company | 2026-12-13 |
| 9 | /blog/roofing-marketing-off-season.md | 1826 | /blog/roofing-marketing-off-season | 2026-12-18 |
| 10 | /blog/roofing-storm-season-by-city.md | 2516 | /blog/roofing-storm-season-by-city | 2026-12-18 |
| 11 | /ca.md | 1621 | /ca | 2026-12-12 |
| 12 | /ca/calgary.md | 1422 | /ca/calgary | 2026-12-13 |
| 13 | /ca/toronto.md | 1463 | /ca/toronto | 2026-12-13 |
| 14 | /ca/vancouver.md | 1418 | /ca/vancouver | 2026-12-13 |
| 15 | /case-studies/215-validated-roofing-leads-12-79-cpl.md | 1008 | /case-studies/215-validated-roofing-leads-12-79-cpl | 2026-12-08 |
| 16 | /case-studies/roofing-227-leads-14-cpl-28-days.md | 1066 | /case-studies/roofing-227-leads-14-cpl-28-days | 2026-12-11 |
| 17 | /case-studies/roofing-agency-664-leads-4-51.md | 1043 | /case-studies/roofing-agency-664-leads-4-51 | 2026-12-07 |
| 18 | /commercial-roofing-leads.md | 1554 | /commercial-roofing-leads | 2026-12-17 |
| 19 | /contact.md | 1528 | /contact | 2026-12-06 |
| 20 | /de/berlin.md | 1344 | /de/berlin | 2026-12-11 |
| 21 | /de/hamburg.md | 1309 | /de/hamburg | 2026-12-13 |
| 22 | /de/muenchen.md | 1350 | /de/muenchen | 2026-12-13 |
| 23 | /digital-marketing-for-roofers.md | 2979 | /digital-marketing-for-roofers | 2026-12-12 |
| 24 | /google-ads-for-roofers.md | 1964 | /google-ads-for-roofers | 2026-12-12 |
| 25 | /index.md | 3263 | / | 2026-12-16 |
| 26 | /instagram-ads-for-roofers.md | 2170 | /instagram-ads-for-roofers | 2026-12-11 |
| 27 | /international.md | 1825 | /international | 2026-12-12 |
| 28 | /lead-generation-for-roofing-agencies.md | 1783 | /lead-generation-for-roofing-agencies | 2026-12-12 |
| 29 | /media-kit.md | 2046 | /media-kit | 2026-12-19 |
| 30 | /privatemastermind.md | 2358 | /privatemastermind | 2026-12-11 |
| 31 | /roof-replacement-leads.md | 2112 | /roof-replacement-leads | 2026-12-17 |
| 32 | /roofing-ad-creatives.md | 1717 | /roofing-ad-creatives | 2026-12-17 |
| 33 | /roofing-ads.md | 2330 | /roofing-ads | 2026-12-13 |
| 34 | /roofing-lead-cost-report-2026.md | 2225 | /roofing-lead-cost-report-2026 | 2026-12-13 |
| 35 | /roofing-lead-generation.md | 2825 | /roofing-lead-generation | 2026-12-11 |
| 36 | /roofing-leads-texas.md | 2405 | /roofing-leads-texas | 2026-12-13 |
| 37 | /roofing-leads/atlanta-ga.md | 1501 | /roofing-leads/atlanta-ga | 2026-12-18 |
| 38 | /roofing-leads/austin-tx.md | 1692 | /roofing-leads/austin-tx | 2026-12-18 |
| 39 | /roofing-leads/charlotte-nc.md | 1500 | /roofing-leads/charlotte-nc | 2026-12-18 |
| 40 | /roofing-leads/denver-co.md | 1562 | /roofing-leads/denver-co | 2026-12-18 |
| 41 | /roofing-leads/fort-lauderdale-fl.md | 1731 | /roofing-leads/fort-lauderdale-fl | 2026-12-17 |
| 42 | /roofing-leads/fort-worth-tx.md | 1706 | /roofing-leads/fort-worth-tx | 2026-12-17 |
| 43 | /roofing-leads/jacksonville-fl.md | 1509 | /roofing-leads/jacksonville-fl | 2026-12-16 |
| 44 | /roofing-leads/nashville-tn.md | 1661 | /roofing-leads/nashville-tn | 2026-12-17 |
| 45 | /roofing-leads/oklahoma-city-ok.md | 1591 | /roofing-leads/oklahoma-city-ok | 2026-12-17 |
| 46 | /roofing-leads/orlando-fl.md | 1786 | /roofing-leads/orlando-fl | 2026-12-17 |
| 47 | /roofing-leads/phoenix-az.md | 1562 | /roofing-leads/phoenix-az | 2026-12-17 |
| 48 | /roofing-leads/san-antonio-tx.md | 1685 | /roofing-leads/san-antonio-tx | 2026-12-16 |
| 49 | /roofing-leads/tampa-fl.md | 1855 | /roofing-leads/tampa-fl | 2026-12-16 |
| 50 | /roofing-marketing.md | 1817 | /roofing-marketing | 2026-12-17 |
| 51 | /roofing-website-design.md | 1782 | /roofing-website-design | 2026-12-09 |
| 52 | /uk.md | 1770 | /uk | 2026-12-12 |
| 53 | /uk/birmingham.md | 1522 | /uk/birmingham | 2026-12-13 |
| 54 | /uk/london.md | 1555 | /uk/london | 2026-12-13 |
| 55 | /uk/manchester.md | 1485 | /uk/manchester | 2026-12-11 |
| 56 | /verified-roofing-leads.md | 2815 | /verified-roofing-leads | 2026-12-17 |

## Outbound links to other clients' websites

- Found: the homepage Mastermind section linked to qualifiedleadsx.com ("Apply for the Mastermind", "Explore the curriculum"). Fixed 23 Dec: both now go to /privatemastermind on this site.
- Remaining outbound links are sources and competitors cited for facts (NOAA, Census, 99 Calls, WebFX, WebTonic, JobNimbus, Modernize, licensing bodies) and our own social profiles. Not client sites.

## Page queue

| Page | Main keyword | Position (28 days) | Status |
|---|---|---|---|
| /roofing-marketing-statistics | roofing marketing statistics | 13.2 | Improved 23 Dec: storm data, sources table, FAQ |
| /verified-roofing-leads | verified roofing leads | 15.9 | Improved 23 Dec: quick answer, how it works, results table, 2 FAQs |
| /blog/roofing-facebook-ads-cost-per-lead | roofing facebook ads cost per lead | 16.2 | Improved 23 Dec: cost by region table, FAQ |
| /blog/digital-marketing-for-roofing-companies | digital marketing for roofers | 30.6 (1,014 impressions) | Done 25 Dec: money page (services, results, process, CTA, FAQ); was planned 23 Dec (services, process, results, CTA, FAQ, links from related posts). Last edited 18 Dec, so the 7-day rule holds it until 25 Dec |
| /digital-marketing-for-roofers | digital marketing agency for roofers | 82 | Service page; keep, link both ways with the guide |
| /blog/roofing-marketing-off-season | winter roofing marketing | 12.1 | Improved 24 Dec: selling roofs in winter, FAQ |
| /roofing-lead-cost-calculator, /roofing-lead-cost-report-2026 | roofing lead cost | 14.5, 19.0 | Next in queue |
| /roofing-leads/nashville-tn | roofing leads nashville | 29.3 (127 impressions) | Edited 18 Dec, eligible from 25 Dec |

## Structured data

- Fixed 23 Dec: Dataset spatialCoverage type (Place) on the cost report and storm data article.
- Video uploadDate warning on /case-studies/florida-365-otp-verified-leads-4-locations came from a crawl on 18 Nov; the date already has a timezone, so it should clear on the next crawl.
- Dataset "license" is missing: needs owner decision on how others may reuse the data.
