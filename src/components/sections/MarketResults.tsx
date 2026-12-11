import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { getCaseStudy } from "@/lib/caseStudies";

/*
  Homepage "results by market" section (AEO and GEO): one table with the same published
  campaigns as /llms.txt (market, ad spend, leads, cost per lead, source), read straight
  from the case study data so the numbers cannot drift, plus links to every market page.
*/
const ROWS: { slug: string; market: string; href?: string }[] = [
  { slug: "texas-850-roofing-leads-8-days-7-60", market: "Texas", href: "/roofing-leads-texas" },
  { slug: "texas-roofer-686-leads-8-days-0-down-offer", market: "Texas ($0-down offer)", href: "/roofing-leads-texas" },
  { slug: "florida-295-verified-roofing-leads-miami-tampa-orlando", market: "Miami, Tampa and Orlando", href: "/roofing-leads/miami-fl" },
  { slug: "florida-365-otp-verified-leads-4-locations", market: "Florida, 4 locations", href: "/roofing-leads-florida" },
  { slug: "1865-roofing-leads-5-24-cpl-oct-jan", market: "US, October to January" },
  { slug: "825-verified-roofing-leads-4-95-cpl", market: "US, five weeks" },
];

const MARKETS = [
  { href: "/roofing-leads", label: "All markets" },
  { href: "/roofing-leads-texas", label: "Texas" },
  { href: "/roofing-leads/dallas-tx", label: "Dallas" },
  { href: "/roofing-leads/houston-tx", label: "Houston" },
  { href: "/roofing-leads-florida", label: "Florida" },
  { href: "/roofing-leads/miami-fl", label: "Miami" },
  { href: "/roofing-leads/fort-worth-tx", label: "Fort Worth" },
  { href: "/roofing-leads/austin-tx", label: "Austin" },
  { href: "/roofing-leads/san-antonio-tx", label: "San Antonio" },
  { href: "/roofing-leads/tampa-fl", label: "Tampa" },
  { href: "/roofing-leads/orlando-fl", label: "Orlando" },
  { href: "/roofing-leads/nashville-tn", label: "Nashville" },
  { href: "/roofing-leads/atlanta-ga", label: "Atlanta" },
  { href: "/roofing-leads/phoenix-az", label: "Phoenix" },
  { href: "/international", label: "International" },
];

export function MarketResults() {
  const rows = ROWS.map((r) => {
    const c = getCaseStudy(r.slug);
    if (!c) return null;
    const pick = (re: RegExp, not?: RegExp) => c.metrics.find((m) => re.test(m.label) && !(not && not.test(m.label)))?.value;
    return {
      ...r,
      leads: pick(/lead/i, /cost|per/i) ?? "",
      cpl: pick(/cost per lead|per lead/i) ?? "",
      spend: pick(/spen/i) ?? "Not published",
    };
  }).filter((r): r is NonNullable<typeof r> => Boolean(r));

  return (
    <section id="markets" aria-labelledby="markets-title" className="relative scroll-mt-24 border-t border-zinc-200 bg-zinc-50 py-20 text-zinc-900 md:py-24">
      <div className="container-x">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#b3111a]">Results by market</p>
          <h2 id="markets-title" className="mt-3 text-balance text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
            What our roofing marketing campaigns cost and produce
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-zinc-600">
            Across 18 published campaigns and 11,190 leads, cost per lead ranged from $3.75 to $24, with a median of $13.40. Six of
            those campaigns are below, each with its source. The full data is in the{" "}
            <Link href="/roofing-lead-cost-report-2026" className="font-semibold text-zinc-900 underline decoration-[#ed1c24]/50 underline-offset-4 hover:text-[#d4151c]">
              roofing lead cost report
            </Link>
            .
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-5xl overflow-x-auto rounded-3xl border border-zinc-200 bg-white shadow-[0_25px_60px_-45px_rgba(0,0,0,0.4)]">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <caption className="caption-bottom px-5 py-4 text-left text-xs text-zinc-500">
              Facebook and Instagram campaigns run by Roofing Systems Co. Results vary by market, offer and follow-up.
            </caption>
            <thead>
              <tr className="bg-zinc-50 text-xs font-bold uppercase tracking-wider text-zinc-600">
                <th scope="col" className="border-b border-zinc-200 px-5 py-4">Market</th>
                <th scope="col" className="border-b border-zinc-200 px-5 py-4">Ad spend</th>
                <th scope="col" className="border-b border-zinc-200 px-5 py-4">Leads</th>
                <th scope="col" className="border-b border-zinc-200 px-5 py-4">Cost per lead</th>
                <th scope="col" className="border-b border-zinc-200 px-5 py-4">Source</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.slug} className="border-b border-zinc-100 last:border-0">
                  <th scope="row" className="px-5 py-4 font-bold text-zinc-900">
                    {r.href ? <Link href={r.href} className="hover:text-[#d4151c]">{r.market}</Link> : r.market}
                  </th>
                  <td className="px-5 py-4 text-zinc-700">{r.spend}</td>
                  <td className="px-5 py-4 text-zinc-700">{r.leads}</td>
                  <td className="px-5 py-4 font-extrabold text-[#d4151c]">{r.cpl}</td>
                  <td className="px-5 py-4">
                    <Link href={`/case-studies/${r.slug}`} className="inline-flex items-center gap-1 text-sm font-bold text-zinc-900 hover:text-[#d4151c]">
                      Case study <ArrowRight className="h-3.5 w-3.5 text-[#ed1c24]" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mx-auto mt-10 max-w-5xl">
          <h3 className="text-center text-sm font-bold uppercase tracking-[0.18em] text-zinc-500">Markets we serve</h3>
          <ul className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
            {MARKETS.map((m) => (
              <li key={m.href}>
                <Link
                  href={m.href}
                  className="inline-flex items-center gap-1.5 rounded-full border border-zinc-300 bg-white px-4 py-2 text-sm font-bold text-zinc-900 transition hover:border-[#ed1c24]/60 hover:text-[#d4151c]"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#ed1c24]" /> {m.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
