# Competitor gaps: roofingsystems.co, 10 buyer keywords

Checked 2 January 2027.

## Read this first: what the data can and cannot support

- **The SERP tool did not work.** `mcp__OpenSEO__get_serp_results` returned "needs about 40 credits and this account has 0 left" for all 10 keywords. The second connected OpenSEO account has no roofingsystems.co project. I did not create one, because that would be a write to another account.
- **I used WebSearch instead, one query per keyword.** WebSearch is US only, but it is not a Google results page. Its order is not guaranteed to match Google organic rank. "Rank" in the CSV means the order of the first 5 distinct results WebSearch returned, with exact duplicates skipped.
- **None of the competitor pages could be read.** WebFetch returned "host not resolvable / not in allowed network domains" for every one of the first 10 hosts tried: webfx.com, jobnimbus.com, hookagency.com, rise.co, roofingcontractor.com, iko.com, hover.to and servicetitan.com. Plain curl was also refused by the agent proxy (HTTP 403) for all 45 URLs. As the tool instructed, I stopped trying more hosts. The OpenSEO scrape_page tool needs credits too, and the account has none.
- **What this means for the findings.** The competitor H2s, word counts and features in the CSV read "could not fetch". The only exceptions are a few facts the search summaries showed directly: a title, a "21 minutes read" label, or a price. Every gap below is either a SERP-level fact (what kind of page ranks, and who ranks) or a fact about our own page from the local build in `out/`. I have not reported any competitor subtopic I did not see.
- **To finish the page-level comparison, do one of these:**
  - Top up OpenSEO credits. About 40 credits for the SERPs, plus about 2 per page scrape.
  - Allow these hosts in the session network settings: webfx.com, jobnimbus.com, hookagency.com, servicetitan.com, getjobber.com, scorpion.co, iko.com, hover.to, gaf.com, localiq.com, hibu.com, activeprospect.com, marketing360.com, housecallpro.com, searchengineland.com, owenscorning.com, bobvila.com, fixr.com, angi.com, rise.co, roofingcontractor.com, rooferscoffeeshop.com, medium.com.

## Things that apply to all 10 of our pages (from the local build)

- **No customer reviews or testimonials.** None of the 10 pages has a customer quote, star rating or Review schema. The word "review" only appears in advice like "ask for Google reviews". Results are shown as ad campaign case cards (CPL, lead counts, closed revenue).
- **Stale year.** The H2 "What roofing marketing should include in 2026" on /roofing-marketing is out of date, because it is now 2027. Search summaries show competitors putting the current year in their titles, for example "20 Roofing Marketing Agencies and the Jobs They Book in 2026" and "Complete Contractor's Guide for 2026".
- **Comparisons are styled grids, not tables.** On /roofing-marketing, /google-ads-for-roofers, /storm-damage-leads and /roofing-lead-generation, the "X vs Y" comparisons are div grids, not `<table>` elements.
- **Video is decorative.** The `<video>` elements on our pages are muted, aria-hidden ad creative loops inside case cards. None of our pages has an explainer video.
- **Word counts.** Our main content is 1,626 to 2,976 words. The only competitor length signal found is IKO's "21 minutes read" label, which is roughly 4,000 words or more. Competitor median word count could not be measured.

## 1. roofing marketing agency: /roofing-marketing (1,796 words)

- **Agency brands hold the results.** WebFX, JobNimbus Marketing, Hook Agency and Rise all have service pages. A roofingcontractor.com directory listing also appears. Listicles are just below: servicedirect.com "6 Top Marketing Companies for Roofers", onthemap "10 Best Roofing Marketing Agencies" and webtonic "20 Roofing Marketing Agencies ... in 2026". Our page has no "best agencies" comparison, and it is not listed in any of those roundups.
- **No real cost answer.** Our FAQ explains cost without giving figures: "ad spend plus a management fee". The search summary noted that pricing is a recurring topic in this SERP, but I could not confirm which figures competitors publish.
- **No reviews or testimonials.** This is a feature gap against agency service pages. I could not verify the competitors' own review blocks.
- **Stale 2026 H2.** See the section above.
- **Competitor word count and H2s: could not fetch.**

## 2. roofing lead generation: /roofing-lead-generation (2,104 words)

- **Long how-to guides dominate the results,** not service pages: IKO (21 minutes read), WebFX guide, Hover, ServiceTitan and GAF. WebFX's service page is the only service page in the top 5. Our page is a service page, so it does not match the main intent.
- **Topics we cover briefly or not at all.** Search summaries show these themes across the results:
  - referral partnerships with real estate agents, insurance adjusters and property managers
  - door knocking and trade shows
  - Google Business Profile as the main free lead source
  - email marketing
  - AI lead scoring and automated follow-up
  
  Our H2s focus on the owned-system pitch and give none of these channels its own section. I could not confirm which specific top 5 page covers which theme.
- **Competitor length.** IKO's guide is about twice our length, judging by its 21 minutes read label.
- **No reviews or testimonials.**
- **Competitor H2s, tables and FAQs: could not fetch.**

## 3. roofing leads: /roofing-leads (1,717 words)

- **The results are "how to get roofing leads" guides:** Hover, IKO, GAF and LocalIQ. A lead vendor's Jotform order form also appears, listing $175 per valid appointment. Our page leads with the "near me" and local-market angle: Texas, Florida and Nashville.
- **No benchmark funnel rates.** One result cites RoofingCalculator.com: 70 to 80% contact rate, 20 to 35% appointment rate and 3 to 8% close rate on purchased leads. Our page gives no contact, appointment or close rate benchmarks for bought leads.
- **No price-per-lead section.** The SERP shows a per-appointment price. Our page only shows CPL inside case results.
- **Shortest page in the set** except /storm-damage-leads, at 1,717 words.
- **Competitor H2s and features: could not fetch.**

## 4. digital marketing for roofers: /blog/digital-marketing-for-roofing-companies (2,976 words)

- **Tip-list format.** Jobber "Digital Marketing for Roofers: 8 Tips", Jobber "roofing marketing ideas", Scorpion "a blueprint on how" and Hibu "made simple". Our guide is organized around our own services ("Our digital marketing services for roofers" is the first H2), not as a numbered tip list.
- **Themes we have no section for.** Search summaries show these themes repeating across the results:
  - a mobile-responsive website (we have a website section, but nothing specific to mobile)
  - reviews and Google Business Profile photos and updates
  - social media accounts (organic)
  - remarketing
  
  We have no dedicated H2 for remarketing or organic social.
- **No reviews or testimonials.**
- **Strongest of our 10 pages on format.** It has 4 tables, an 11-question FAQ and a BlogPosting schema.
- **Competitor word counts: could not fetch.**

## 5. google ads for roofers: /google-ads-for-roofers (1,992 words)

- **Guides from software vendors and agencies fill the top 5:** ServiceTitan, a JobNimbus beginner's guide, Scorpion's PPC service page and a WebFX Local Services Ads page. Several Fiverr gigs follow. Comradeweb ranks with a numbered "10 Crazy Simple Steps" guide.
- **LSA has its own page in the top 5 (WebFX).** We cover Local Services Ads in a single H2.
- **Missing topic: negative keywords and match types.** A result in this SERP warns that broad match triggers ads for DIY searches. We have no H2 on negative keywords or match types. On cost per click we are covered: our page cites $22.36 CPC for "roofing leads" (Semrush, Nov 2026). A result in this SERP cites $45 or more per click.
- **No Google Ads case study.** Our only case studies are Meta campaigns, labelled "What Meta ads produced for roofers (for comparison)". We have no case study with Google Ads numbers.
- **Comparison is not a table.** The "Google Ads vs Meta ads" comparison is a div grid.
- **Competitor H2s and features: could not fetch.**

## 6. facebook ads for roofers: /facebook-ads-for-roofers (2,376 words)

- **How-to guides rank, not agency pages:** ServiceTitan "Campaign Tips and Best Practices", Jobber, JobNimbus blog and JobNimbus service page, plus Fiverr gigs.
- **Themes with no H2 on our page.** Search summaries show these themes in the results:
  - campaign objective choice (Lead Generation vs Traffic)
  - ad formats (image, video, carousel, lead form)
  - before and after photos instead of stock images
  - retargeting
  - the intent limits of Facebook compared with search
  
  I could not confirm which of the top 5 pages covers each theme.
- **No reviews or testimonials.**
- **No tables.**
- **Competitor H2s and word counts: could not fetch.**

## 7. exclusive roofing leads: /exclusive-roofing-leads (2,221 words)

- **Mixed-intent results:**
  - a vendor order form (Jotform)
  - a Medium post
  - a Marketing360 Q and A page
  - an ActiveProspect listicle, "Buy roofing leads: The 5 best lead providers"
  - a RoofersCoffeeShop forum thread
  
  We have no named-provider comparison, for example Instant Roofer or RoofClaim, both named in the SERP summary.
- **No price bands from named vendors.** Prices shown in the SERP: Fixr exclusive leads at $150 to $180, 99 Calls under $50, and a $70 to $300 range. Fixr and 99 Calls rank just below the top 5. Our page has a cost H2, but it does not compare named vendors' published prices.
- **No close-rate comparison.** One result claims exclusive leads close at 35 to 41% vs 8 to 15% for shared. I did not confirm the source page. Our page asks "Do exclusive roofing leads turn into jobs?" but a text search of the built page found no exclusive vs shared close-rate percentage.
- **Competitor H2s and features: could not fetch.**

## 8. pay per lead roofing: /pay-per-lead-roofing (1,883 words)

- **Top 5 results:**
  - the Jotform order form ($175 per valid appointment)
  - Housecall Pro's roofing PPC guide
  - Hook Agency's "pay per lead services" post
  - two WebFX pages
  
  Just below them: ActiveProspect "How much do roofing leads cost?", Service Direct posts on its lead costs, and a Zyratalk "Are Pay Per Lead Services Worth It?" post.
- **Cost figures competitors publish, below the top 5.** $50 to $500 per lead overall; a comparison table with LSA at $25 to $80+ per lead and shared directory leads at $75 to $110+ (ActiveProspect); pay per call at $100 to $900. We have a "Roofing lead prices" H2 and 2 tables, but we do not name Angi, HomeAdvisor, Service Direct or LSA as price benchmarks by name.
- **Pay per call is missing.** We cover pay per close, but we have no H2 for pay per call, which the SERP shows as a separate pricing model.
- **Competitor H2s and word counts: could not fetch.**

## 9. hail damage roofing leads: /storm-damage-leads (1,626 words)

- **Intent mismatch, the biggest finding for this keyword.** Every result WebSearch returned is a homeowner guide about spotting or handling hail damage: Owens Corning (2 pages), Bob Vila, Fixr, Angi, Progressive, GAF and CertainTeed. No lead vendor or agency page appeared. Our B2B service page does not match what this query currently returns.
- **Content that would fit the intent.** The SERP rewards homeowner-facing hail content: hidden damage, insurance claims, warnings about storm chasers, and impact-resistant shingles. If we keep targeting this keyword, a roofer-facing "hail response playbook" would fit better than a sales page. It would cover what homeowners read after hail, and how to run ads that match it.
- **Our shortest page** of the 10, at 1,626 words. It has no tables.
- **Competitor H2s and features: could not fetch.**

## 10. roofing seo: /roofing-seo (2,334 words)

- **Long guides from big brands fill the top 5:** ServiceTitan, Jobber, Search Engine Land "six step guide", WebFX "Ultimate Guide" (updated January 2026) and Housecall Pro. Backlinko, Scorpion, GAF and Hook Agency guides follow. Our page is a service page with guide sections.
- **Possible missing topics: AI search and keyword research.** The search summary says "several guides now cover AI search visibility". We have no H2 on AI Overviews, ChatGPT or AI search. We also have no keyword-research section with example search terms. Servgrow lists terms, and WebFX uses "roof repair near me".
- **No DIY vs agency section.** The SERP (OnTheMap) frames DIY vs agency, with an agency at about $3k per month. We have "How much does roofing SEO cost?" but no DIY vs agency section.
- **No reviews or testimonials.** Our case evidence is mostly paid ad campaigns, not SEO rankings or organic traffic results.
- **Competitor H2s and word counts: could not fetch.**
