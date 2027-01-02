# SEO plan: roofingsystems.co (recovery prompt v2, from 2 January 2027)

Based on audit-2027-01-02.md, pages.csv and keywords.csv. The earlier plan (Dec 2026) is kept in plan-2026-12.md.

Daily loop (section 5): cleanup, 3 CTR fixes (positions 1 to 15), 3 striking-distance pushes (positions 8 to 40), 1 intent fix; new pages only after approval. 7-day rule per URL, checked against log.md and seo/changes.md. The two scheduled runs a day (10:15 and 22:15 Karachi) share these daily limits.

**Status: waiting for owner approval on the items marked APPROVAL.** Technical fixes that move or delete nothing start now.

## 1. Keep and improve (priority order)

| # | Page | Main keyword | 90-day impressions / position | Why first | Earliest edit (7-day rule) |
|---|---|---|---|---|---|
| 1 | /blog/digital-marketing-for-roofing-companies | digital marketing for roofers | 4,781 / 28 to 35 | Biggest striking-distance page | 8 Jan |
| 2 | /google-ads-for-roofers | google ads for roofers | 1,787 / 49 | 923 impressions for its keyword; add negative keywords and match types, LSA detail, real table | 2 Jan |
| 3 | /roofing-marketing | roofing marketing | 3,517 / 57 | Head term; fix stale "2026" H2, add cost figures, real comparison table | 2 Jan |
| 4 | /roofing-lead-generation | roofing lead generation | 2,227 / 60 | Add channel sections the results cover (referrals, Google Business Profile, door knocking, email) | now |
| 5 | /facebook-ads-for-roofers | facebook ads for roofers | 1,049 / 47 (16.8 for "facebook ads for roofing companies") | Close to page 2 | 2 Jan |
| 6 | /storm-damage-leads | hail damage roofing leads | 306 / 42 | Add hail season by state, lead timing, pricing (prompt task 7.4) | 4 Jan |
| 7 | /blog/how-much-do-roofing-leads-cost | roofing lead prices / cost | 181 / 21 to 45 | "roofing leads prices" 114 at 21; CTR fix candidate | now |
| 8 | /roofing-seo | roofing seo | 530 / 61 to 67 | Needs links more than copy; add AI search section | now |
| 9 | /commercial-roofing-leads | commercial roofing leads | 571 / 57 | | now |
| 10 | / (home) | roofing marketing agency | 39 / not ranking | Homepage does not rank for its own keyword (only /uk does, at 55) | now |

## 2. Merge

None proposed. The competing pages serve different intents; re-targeting and linking fix them without deleting or moving any URL.

## 3. Re-target (no URL change)

| Page | From | To | Action |
|---|---|---|---|
| /digital-marketing-for-roofers | digital marketing for roofers | roofing digital marketing agency / services | **APPROVAL A.** Blog guide stays the owner (it ranks 28 vs 79). Service page drops the head term from title and H1, links to the guide with the anchor "digital marketing for roofers". |
| /roofing-ad-creatives | creative roofing ads | roofing ad examples | Title and H1 lead with "examples"; link to /blog/roofing-advertising-ideas with "roofing advertising ideas". |
| /blog/roofing-marketing-ideas | roofing marketing (by accident) | roofing marketing ideas | Keep the title led by "ideas"; add an in-body link to /roofing-marketing with the anchor "roofing marketing". |
| /blog/how-to-choose-a-roofing-lead-generation-company | roofing lead generation (by accident) | how to choose a roofing lead generation company | Link to /roofing-lead-generation with the anchor "roofing lead generation". |
| /facebook-ads-vs-google-ads-for-roofers | google ads for roofers (by accident) | facebook ads vs google ads for roofers | Link to /google-ads-for-roofers with the anchor "Google Ads for roofers". |
| /blog/shared-vs-exclusive-roofing-leads | exclusive roofing leads (by accident) | shared vs exclusive roofing leads | Link to /exclusive-roofing-leads with the anchor "exclusive roofing leads". |

## 4. Noindex

**APPROVAL B.** 24 indexed case studies are thin by the prompt's rule (135 to 340 unique words, 54 to 66% template text). Recommendation: do NOT noindex. They are the site's proof and the sources AI answers cite. Instead, add 150 to 300 words of real detail to each (offer, targeting, what changed, the numbers already in the ad screenshots), 2 a day as cleanup. Alternative if you prefer: noindex the 10 with 0 to 2 impressions.

**APPROVAL C.** 20 international pages (UK, Canada, Australia, UAE, Germany) share 46 to 61% of their text. They got 1 to 87 impressions each in 90 days. Recommendation: keep /uk, /uk/london, /au and /au/sydney (they get impressions) and make them more local; noindex /ae, /ae/dubai, /ae/abu-dhabi, /de/hamburg, /de/muenchen, /ca/calgary (most templated, almost no impressions). Your earlier rule: do not merge or delete the international pages without approval.

## 5. Return 410

None. No dead pages found.

## 6. Redirects

None needed. All variants (http, non-www, trailing slash, .html) already 301 to the clean URL in one hop.

## 7. Missing pages to create

**APPROVAL D.** No keyword volumes are available (both OpenSEO accounts have 0 credits), so no new page is proposed yet. Candidates from Search Console that no page targets well:
- "roofing leads prices" / "roofing lead generation pricing" (196 impressions at 21 to 32): better served by improving /blog/how-much-do-roofing-leads-cost than by a new page.
- "tiktok ads for roofers" (109 at 41): no TikTok page. New page candidate once volume is checked.
- "google local services ads for roofers" (19 at 55): LSA page candidate; WebFX ranks with a dedicated page.

## 8. Technical fixes (start now, nothing deleted or moved)

| # | Fix | Pages | Why |
|---|---|---|---|
| T1 | Homepage speed: smaller hero poster (158 KiB savings), defer non-critical scripts | / | Performance 53, LCP 4.9 s, TBT 730 ms on mobile; every other page is 94 to 97 |
| T2 | Add width and height to image tags in shared components (case cards, people grid, avatars) | site-wide | About 2,000 images without size attributes; layout shift is already low, so low priority |
| T3 | Turn "vs" div grids into real HTML tables | /roofing-marketing, /google-ads-for-roofers, /storm-damage-leads, /roofing-lead-generation | Tables are easier for Google and AI answers to lift; do it together with each page's content edit |
| T4 | Replace stale "in 2026" headings with 2027 where they describe the current year | /roofing-marketing and any others found | Out of date |
| T5 | robots.txt Content-Signal lines | robots.txt | No change recommended (Google ignores them; only Lighthouse complains). Listed for completeness; any change needs approval. |

## 9. Off-page (owner or backlink team)

Unchanged from December: real links only (Clutch, GoodFirms, DesignRush, Sortlist, Qwoted, podcasts, niche guest posts). Linkable asset for January: /roofing-marketing-statistics plus the roofing lead cost report. No directory or "SEO checker" links.
