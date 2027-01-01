import { site } from "./site";

/** WhatsApp chat link with a pre-filled message that names the page, so every chat shows where it started. */
export function whatsappHref(pageName?: string, locale: "en" | "de" = "en") {
  const text =
    locale === "de"
      ? `Hallo Roofing Systems Co.! Ich habe Sie auf roofingsystems.co gefunden und möchte mehr Dachdecker-Anfragen für meine Firma besprechen.${pageName ? ` (Seite: ${pageName})` : ""}`
      : `Hello Roofing Systems Co.! I found you on roofingsystems.co and I'd like to talk about getting more roofing leads for my company.${pageName ? ` (Page: ${pageName})` : ""}`;
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}
