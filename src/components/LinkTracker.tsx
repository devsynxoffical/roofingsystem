"use client";

import { useEffect } from "react";
import { track } from "@/lib/track";

/*
  One site-wide click listener for contact links that have no event of their
  own (footer, menu, contact page, floating buttons):
  mailto: -> email_click, tel: -> phone_click, links to /book -> book_call_click.
  WhatsApp buttons that count themselves carry data-wa-tracked and are skipped;
  any other wa.me link (such as the footer's) sends whatsapp_click here.
*/
export function LinkTracker() {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const target = e.target as Element | null;
      const a = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      const href = a.getAttribute("href") || "";
      const params = { link_url: href.split("?")[0], link_text: (a.textContent || "").trim().slice(0, 80) };
      if (href.startsWith("https://wa.me/")) {
        if (!a.hasAttribute("data-wa-tracked")) track("whatsapp_click", { placement: a.closest("footer") ? "footer" : "link" });
      } else if (href.startsWith("mailto:")) {
        track("email_click", params);
      } else if (href.startsWith("tel:")) {
        track("phone_click", params);
      } else {
        let url: URL;
        try {
          url = new URL(href, window.location.href);
        } catch {
          return;
        }
        if (url.origin === window.location.origin && /^\/book\/?$/.test(url.pathname)) {
          track("book_call_click", params);
        }
      }
    }
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
}
