export const site = {
  name: "Roofing Systems Co.",
  legalName: "Vaishali Media Productions LLC",
  url: "https://www.roofingsystems.co",
  bookCallUrl: "/book",
  email: "hello@roofingsystems.co",
  /** US phone (owner supplied), the main number for US roofers: Call buttons, footer and schema. */
  usPhone: "+1 331-284-3670",
  /** International / India office phone. */
  phone: "+91 82877 82334",
  /** WhatsApp number (US) in international format, digits only (wa.me links) */
  whatsapp: "13312843670",
  /** WhatsApp number as shown on the page */
  whatsappDisplay: "+1 (331) 284-3670",
  founded: 2015,
  /** Founder (owner supplied): used for article bylines and Person schema. Facts only, no invented bio. */
  founder: {
    name: "Vaishali Joshi",
    jobTitle: "Founder",
    linkedin: "https://www.linkedin.com/in/vaishali-joshi-milliondollarmedia/",
  },
  location: {
    addressLocality: "Phoenix",
    addressRegion: "AZ",
    addressCountry: "US",
  },
  description:
    "Roofing Systems Co. is a roofing marketing agency that builds owned client acquisition systems for US roofing companies doing $1M+ a year: Meta ads, roofing SEO, landing pages, phone verification and CRM follow-up, with exclusive leads and published results.",
  /** Official profiles. `sameAs: true` marks the company's own profiles, used in the Organization
      schema so search engines and AI tools can confirm they are the same entity. The Facebook group is a
      community the company runs, so it is linked but not claimed as the company itself. */
  socials: [
    { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61587947944980", sameAs: true },
    { label: "Instagram", href: "https://www.instagram.com/roofingsystemsco/", sameAs: true },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/roofing-systems-co/", sameAs: true },
    { label: "YouTube", href: "https://www.youtube.com/@RoofingSystemsCo", sameAs: true },
    { label: "Facebook Community", href: "https://www.facebook.com/groups/roofingsystemsco", sameAs: false },
  ],
} as const;

/** Social profiles with a real profile path; bare placeholders like https://facebook.com are hidden. */
export const socialLinks = site.socials.filter((s) => new URL(s.href).pathname.replace(/\/$/, "") !== "");

export const nav = [
  { label: "System", href: "#process" },
  { label: "Services", href: "/services" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Blog", href: "/blog" },
  { label: "Mastermind", href: "/privatemastermind" },
  { label: "Results", href: "#results" },
  { label: "Guarantee", href: "#guarantee" },
  { label: "FAQ", href: "#faq" },
] as const;

/** Service and landing pages, shown in the "Services" dropdown (desktop) and the mobile menu. */
export const serviceLinks = [
  { group: "Roofing leads", links: [
    { label: "Exclusive roofing leads", href: "/" },
    { label: "Verified roofing leads", href: "/verified-roofing-leads" },
    { label: "Roof replacement leads", href: "/roof-replacement-leads" },
    { label: "Roof repair leads", href: "/roof-repair-leads" },
    { label: "Storm damage leads", href: "/storm-damage-leads" },
    { label: "Commercial roofing leads", href: "/commercial-roofing-leads" },
    { label: "Pay per lead roofing", href: "/pay-per-lead-roofing" },
  ] },
  { group: "Markets", links: [
    { label: "Roofing leads by market", href: "/roofing-leads" },
    { label: "International markets", href: "/international" },
    { label: "Roofing leads in Texas", href: "/roofing-leads-texas" },
    { label: "Roofing leads in Florida", href: "/roofing-leads-florida" },
    { label: "Roofing leads in Dallas", href: "/roofing-leads/dallas-tx" },
    { label: "Roofing leads in Houston", href: "/roofing-leads/houston-tx" },
    { label: "Roofing leads in Miami", href: "/roofing-leads/miami-fl" },
    { label: "Roofing leads in Nashville", href: "/roofing-leads/nashville-tn" },
    { label: "Roofing leads in Fort Worth", href: "/roofing-leads/fort-worth-tx" },
    { label: "Roofing leads in Austin", href: "/roofing-leads/austin-tx" },
    { label: "Roofing leads in San Antonio", href: "/roofing-leads/san-antonio-tx" },
    { label: "Roofing leads in Tampa", href: "/roofing-leads/tampa-fl" },
    { label: "Roofing leads in Orlando", href: "/roofing-leads/orlando-fl" },
    { label: "Roofing leads in Oklahoma City", href: "/roofing-leads/oklahoma-city-ok" },
    { label: "Roofing leads in Phoenix", href: "/roofing-leads/phoenix-az" },
    { label: "Roofing leads in Denver", href: "/roofing-leads/denver-co" },
  ] },
  { group: "Marketing and ads", links: [
    { label: "Roofing contractor marketing", href: "/roofing-marketing" },
    { label: "Facebook ads for roofers", href: "/facebook-ads-for-roofers" },
    { label: "Instagram ads for roofers", href: "/instagram-ads-for-roofers" },
    { label: "Google Ads for roofers", href: "/google-ads-for-roofers" },
    { label: "Digital marketing services", href: "/digital-marketing-for-roofers" },
    { label: "Roofing advertising", href: "/roofing-ads" },
    { label: "Roofing ad creatives", href: "/roofing-ad-creatives" },
    { label: "Roofing SEO", href: "/roofing-seo" },
    { label: "Roofing website design", href: "/roofing-website-design" },
  ] },
  { group: "Systems and guides", links: [
    { label: "Roofing websites and landing pages", href: "/roofing-landing-pages" },
    { label: "Roofing CRM automation", href: "/roofing-crm-automation" },
    { label: "Lead generation for roofing agencies", href: "/lead-generation-for-roofing-agencies" },
    { label: "Best roofing lead generation companies", href: "/best-roofing-lead-generation-companies" },
    { label: "How much do roofing leads cost?", href: "/blog/how-much-do-roofing-leads-cost" },
    { label: "How to get roofing leads", href: "/blog/how-to-get-roofing-leads" },
    { label: "Roofing advertising ideas", href: "/blog/roofing-advertising-ideas" },
    { label: "Social media marketing for roofers", href: "/blog/social-media-marketing-for-roofers" },
    { label: "Exclusive roofing leads", href: "/exclusive-roofing-leads" },
    { label: "Roofing lead cost calculator", href: "/roofing-lead-cost-calculator" },
    { label: "About Roofing Systems Co.", href: "/about" },
    { label: "All services", href: "/services" },
  ] },
] as const;

/** Blog articles, shown in the "Blog" dropdown (desktop) and the mobile menu. */
export const blogLinks = [
  { group: "Roofing leads", links: [
    { label: "How much do roofing leads cost?", href: "/blog/how-much-do-roofing-leads-cost" },
    { label: "How to get roofing leads", href: "/blog/how-to-get-roofing-leads" },
    { label: "Shared vs exclusive roofing leads", href: "/blog/shared-vs-exclusive-roofing-leads" },
    { label: "How to choose a lead generation company", href: "/blog/how-to-choose-a-roofing-lead-generation-company" },
    { label: "Free roofing leads", href: "/blog/free-roofing-leads" },
    { label: "Roofing leads from insurance companies", href: "/blog/roofing-leads-from-insurance-companies" },
  ] },
  { group: "Marketing and follow-up", links: [
    { label: "Digital marketing for roofing companies", href: "/blog/digital-marketing-for-roofing-companies" },
    { label: "Roofing marketing in the off-season", href: "/blog/roofing-marketing-off-season" },
    { label: "Roofing marketing ideas", href: "/blog/roofing-marketing-ideas" },
    { label: "Roofing marketing plan", href: "/blog/roofing-marketing-plan" },
    { label: "How to start a roofing company", href: "/blog/how-to-start-a-roofing-company" },
    { label: "How to grow a roofing business", href: "/blog/how-to-grow-a-roofing-business" },
    { label: "Roofing sales training", href: "/blog/roofing-sales-training" },
    { label: "Roofing advertising ideas", href: "/blog/roofing-advertising-ideas" },
    { label: "Social media marketing for roofers", href: "/blog/social-media-marketing-for-roofers" },
    { label: "Facebook ads cost per lead study", href: "/blog/roofing-facebook-ads-cost-per-lead" },
    { label: "How to follow up on roofing leads", href: "/blog/roofing-lead-follow-up" },
    { label: "Roofing lead cost report 2026", href: "/roofing-lead-cost-report-2026" },
    { label: "Roofing marketing statistics", href: "/roofing-marketing-statistics" },
    { label: "Facebook ads vs Google Ads for roofers", href: "/facebook-ads-vs-google-ads-for-roofers" },
    { label: "How long does roofing marketing take?", href: "/how-long-does-roofing-marketing-take" },
    { label: "All articles", href: "/blog" },
  ] },
] as const;

export const navCta = {
  label: "Book Free Strategy Call",
  href: site.bookCallUrl,
} as const;
