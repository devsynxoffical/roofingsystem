import Link from "next/link";
import { UFSquareMarquee } from "./UFSquareMarquee";
import { TrustBar } from "./sections/TrustBar";
import { PreferredSourceButton } from "./PreferredSource";
import Image from "next/image";
import { ChevronDown, ChevronRight, Globe } from "lucide-react";
import { site, socialLinks } from "@/lib/site";
import { whatsappHref } from "@/lib/whatsapp";
import { landings } from "@/lib/landings";
import { BackToTop } from "./BackToTop";
import { OfficeClock, LoopForm } from "./FooterClient";

const mainLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Media Kit", href: "/media-kit" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Digital Marketing Services", href: "/digital-marketing-for-roofers" },
  { label: "Roofing SEO", href: "/roofing-seo" },
  { label: "Roofing Advertising", href: "/roofing-ads" },
  { label: "Facebook Ads for Roofers", href: "/facebook-ads-for-roofers" },
  { label: "Roofing Lead Generation", href: "/roofing-lead-generation" },
  { label: "Blog", href: "/blog" },
  { label: "Free Training", href: "/privatemastermind" },
  { label: "Book a Call", href: site.bookCallUrl },
];

const legalLinks = [
  { label: "Guarantee", href: "/#guarantee" },
  { label: "FAQ", href: "/#faq" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "DMCA Policy", href: "/dmca" },
  { label: "Income Disclosure", href: "/income-disclosure", muted: true },
];

const socialRows = [
  ...socialLinks.map((s) => ({ label: s.label, href: s.href, external: true })),
  { label: "Email", href: `mailto:${site.email}`, external: false },
];

function UnderlineLink({ href, label, muted }: { href: string; label: string; muted?: boolean }) {
  return (
    <Link
      href={href}
      className={`group relative inline-block pb-1.5 text-xl font-medium tracking-tight transition-colors sm:text-[1.35rem] ${
        muted ? "text-zinc-400 hover:text-white" : "text-zinc-100 hover:text-white"
      }`}
    >
      {label}
      <span className="absolute bottom-0 left-0 h-[2px] w-3 bg-[#ed1c24] transition-all duration-300 group-hover:w-full" />
    </Link>
  );
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <>
    {/* Proof strip shown on every page above the footer: live recording cards and trust bar */}
    <UFSquareMarquee />
    <TrustBar />
    <footer id="footer" className="relative overflow-hidden border-t border-white/10 bg-[#050507] text-white">
      <div className="pointer-events-none absolute -left-40 -top-40 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(237,28,36,0.12),transparent_65%)] blur-2xl" />

      {/* ── Top: wordmark + location/clock ───────────────────────── */}
      <div className="container-x relative grid gap-12 py-16 sm:py-20 lg:grid-cols-[1.7fr_1fr] lg:items-start">
        <div>
          <h2 className="relative inline-block text-[clamp(3.5rem,13vw,12rem)] font-extrabold leading-[0.85] tracking-[-0.05em] text-[#ed1c24]">
            Roofing
            <span className="absolute -right-7 top-1 flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#ed1c24] text-[9px] font-bold leading-none tracking-normal sm:-right-11 sm:h-10 sm:w-10 sm:text-xs">
              TM
            </span>
          </h2>
          <p className="mt-4 text-right font-serif text-3xl font-light italic leading-[1] text-zinc-400 sm:mr-[18%] sm:text-5xl">
            Systems Co.
            <br />
            <span className="pl-16">for Roofers</span>
          </p>
        </div>

        <div className="lg:pt-8">
          <p className="flex gap-3 text-2xl font-medium leading-snug tracking-tight text-white sm:text-[1.75rem]">
            <span className="mt-2 h-3.5 w-3.5 shrink-0 rounded-full border-[3px] border-[#ed1c24]" />
            We&apos;re based in {site.location.addressLocality}, {site.location.addressRegion} and install systems for
            roofers nationwide.
          </p>
          <div className="mt-5 pl-6">
            <OfficeClock />
            <p className="mt-2 flex items-center gap-2 text-sm text-zinc-400">
              <Globe className="h-4 w-4" /> Timezone (MST · GMT-7)
            </p>
          </div>
        </div>
      </div>

      {/* ── Roofing leads and services: every service page linked from every page ── */}
      <nav aria-label="Roofing leads and services" className="relative border-t border-white/10">
        <div className="container-x py-8">
          <details className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 transition hover:border-white/25 [&::-webkit-details-marker]:hidden">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-300">Roofing leads and services</span>
              <span className="flex items-center gap-2 text-xs font-semibold text-zinc-400">
                <span className="group-open:hidden">Show all {landings.length}</span>
                <span className="hidden group-open:inline">Hide</span>
                <ChevronDown className="h-4 w-4 text-[#ed1c24] transition-transform duration-300 group-open:rotate-180" aria-hidden />
              </span>
            </summary>
            <ul className="mt-4 grid gap-x-6 gap-y-2.5 px-5 sm:grid-cols-2 lg:grid-cols-4">
              {landings.map((d) => (
                <li key={d.path}>
                  <Link href={d.path} className="text-sm text-zinc-300 underline-offset-4 transition-colors hover:text-white hover:underline">
                    {d.breadcrumb}
                  </Link>
                </li>
              ))}
            </ul>
          </details>
        </div>
      </nav>

      {/* ── Middle grid: links / newsletter / socials ─────────────── */}
      <div className="relative border-t border-white/10">
        <div className="container-x grid !px-0 md:grid-cols-2 lg:grid-cols-[1.55fr_1fr_0.8fr]">
          <div className="grid grid-cols-2 gap-8 px-5 py-12 sm:px-8 lg:px-10">
            <ul className="space-y-4">
              {mainLinks.map((l) => (
                <li key={l.label}>
                  <UnderlineLink {...l} />
                </li>
              ))}
            </ul>
            <ul className="space-y-4">
              {legalLinks.map((l) => (
                <li key={l.label}>
                  <UnderlineLink {...l} />
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-white/10 bg-white/[0.035] px-5 py-12 sm:px-8 md:border-l md:border-t-0 lg:px-10">
            <h3 className="text-4xl font-semibold tracking-tight text-white sm:text-[2.6rem]">Stay in the Loop</h3>
            <p className="mt-4 max-w-sm text-[1rem] leading-relaxed text-zinc-300">
              Roofing ad breakdowns, funnel teardowns and new mastermind drops, straight to your inbox.
            </p>
            <p className="mt-4 text-sm text-zinc-400">We respect your inbox. No spam, just valuable updates.</p>
            <LoopForm />
            <div className="mt-8">
              <p className="mb-3 text-sm text-zinc-400">Follow us on Google</p>
              <PreferredSourceButton />
            </div>
          </div>

          <ul className="border-t border-white/10 md:col-span-2 lg:col-span-1 lg:border-l lg:border-t-0">
            {socialRows.map((s) => (
              <li key={s.label} className="border-b border-white/10 last:border-b-0">
                <a
                  href={s.href}
                  {...(s.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex items-center justify-between px-5 py-5 text-xl font-medium text-zinc-100 transition-colors hover:bg-[#ed1c24]/10 hover:text-white sm:px-8 sm:text-[1.35rem]"
                >
                  {s.label}
                  <ChevronRight className="h-5 w-5 text-[#ed1c24] transition-transform duration-300 group-hover:translate-x-1" strokeWidth={3} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* ── Bottom row ─────────────────────────────────────────── */}
      <div className="relative border-t border-white/10">
        <div className="container-x grid !px-0 md:grid-cols-2 lg:grid-cols-[1.55fr_1fr_0.8fr]">
          <div className="grid gap-6 px-5 py-10 sm:grid-cols-2 sm:px-8 lg:px-10">
            <div>
              <p className="flex items-center gap-2 text-xs text-zinc-400">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" /> Online
              </p>
              <p className="mt-2 text-sm text-zinc-300">
                <strong className="font-bold text-white">{site.name}</strong> · {site.location.addressLocality},{" "}
                {site.location.addressRegion}
              </p>
              <a
                href={`tel:${site.usPhone.replace(/[^+\d]/g, "")}`}
                className="mt-3 block text-3xl font-bold tracking-tight text-white transition-colors hover:text-[#ed1c24]"
              >
                {site.usPhone}
              </a>
              <a
                href={`tel:${site.phone.replace(/[^+\d]/g, "")}`}
                className="mt-1 block text-sm font-semibold text-zinc-400 transition-colors hover:text-[#ed1c24]"
              >
                International: {site.phone}
              </a>
              <a
                href={whatsappHref("Footer")}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 block text-sm font-semibold text-zinc-400 transition-colors hover:text-[#25D366]"
              >
                WhatsApp: {site.whatsappDisplay}
              </a>
              <a
                href={`mailto:${site.email}`}
                className="mt-2 block text-lg font-semibold text-zinc-200 transition-colors hover:text-[#ed1c24]"
              >
                {site.email}
              </a>
              <Link
                href="/contact#contact-form"
                className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-white underline decoration-[#ed1c24] underline-offset-4 hover:text-[#ed1c24]"
              >
                Send us a message <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
            <p className="text-sm leading-relaxed text-zinc-400">
              {site.name} is operated by {site.legalName}. Results vary and are not a guarantee of income. See our{" "}
              <Link href="/income-disclosure" className="text-zinc-200 underline decoration-[#ed1c24] underline-offset-2">
                income disclosure
              </Link>
              .
            </p>
          </div>

          <div className="flex flex-col justify-center gap-3 border-t border-white/10 px-5 py-10 sm:px-8 md:border-l md:border-t-0 lg:px-10">
            <p className="text-sm text-zinc-400">
              © {year} {site.legalName}. All rights reserved.
            </p>
            <a href={`mailto:${site.email}`} className="text-sm font-semibold text-zinc-200 transition-colors hover:text-[#ed1c24]">
              {site.email}
            </a>
          </div>

          <div className="flex items-center justify-center border-t border-white/10 pb-24 pt-10 md:col-span-2 lg:pb-10 lg:col-span-1 lg:border-l lg:border-t-0">
            <Link href="/" aria-label="Roofing Systems Co. home">
              <Image src="/logo.png" alt="Roofing Systems Co." width={300} height={100} className="h-12 w-auto opacity-90 transition-opacity hover:opacity-100" />
            </Link>
          </div>
        </div>
      </div>
      <BackToTop />
    </footer>
    </>
  );
}
