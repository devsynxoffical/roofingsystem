"use client";

import { Mail, Phone } from "lucide-react";
import { site } from "@/lib/site";
import { track } from "@/lib/track";
import { trackWhatsApp } from "./WhatsAppButton";

const WA_TEXT = "Hi Roofing Systems Co., I'd like to talk about getting more roofing leads.";

const items = [
  {
    key: "whatsapp",
    label: "WhatsApp us",
    href: `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(WA_TEXT)}`,
    external: true,
    className: "bg-[#25D366] hover:bg-[#1ebe5b]",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden>
        <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.04 21.5h-.01a9.45 9.45 0 0 1-4.82-1.32l-.35-.21-3.58.94.96-3.49-.23-.36a9.43 9.43 0 0 1-1.45-5.03c0-5.22 4.25-9.46 9.48-9.46a9.4 9.4 0 0 1 6.7 2.78 9.4 9.4 0 0 1 2.77 6.7c0 5.22-4.25 9.45-9.47 9.45zm8.06-17.52A11.32 11.32 0 0 0 12.04.64C5.76.64.65 5.75.65 12.03c0 2 .52 3.96 1.52 5.69L.55 23.6l6.04-1.58a11.38 11.38 0 0 0 5.45 1.39h.01c6.28 0 11.39-5.11 11.39-11.39 0-3.04-1.18-5.9-3.34-8.05z" />
      </svg>
    ),
  },
  {
    key: "call",
    label: "Call us",
    href: `tel:${site.usPhone.replace(/[^+\d]/g, "")}`,
    external: false,
    className: "bg-[#d4151c] hover:bg-[#b3111a]",
    icon: <Phone className="h-5 w-5" aria-hidden />,
  },
  {
    key: "email",
    label: "Email us",
    href: `mailto:${site.email}?subject=${encodeURIComponent("Roofing leads enquiry")}`,
    external: false,
    className: "bg-zinc-900 hover:bg-zinc-700",
    icon: <Mail className="h-5 w-5" aria-hidden />,
  },
] as const;

/** Floating WhatsApp, call and email buttons on every page (bottom right, above Back to top). */
export function ContactDock() {
  return (
    <nav aria-label="Contact us" className="fixed bottom-[4.25rem] right-4 z-50 flex flex-col items-end gap-3 sm:bottom-[5.5rem] sm:right-6">
      {items.map((it) => (
        <a
          key={it.key}
          href={it.href}
          {...(it.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          aria-label={it.label}
          onClick={() => (it.key === "whatsapp" ? trackWhatsApp("floating") : track("contact_click", { method: it.key }))}
          className={`group flex h-12 items-center rounded-full pl-3.5 pr-3.5 text-white shadow-[0_8px_24px_-6px_rgba(0,0,0,0.45)] transition-all duration-200 hover:scale-105 ${it.className}`}
        >
          <span className="hidden max-w-0 overflow-hidden whitespace-nowrap text-sm font-bold opacity-0 transition-all duration-200 group-hover:mr-2 group-hover:max-w-[8rem] group-hover:opacity-100 sm:inline">
            {it.label}
          </span>
          <span className="grid h-6 w-6 place-items-center">{it.icon}</span>
        </a>
      ))}
    </nav>
  );
}
