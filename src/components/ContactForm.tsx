"use client";

import { FormEvent, useState } from "react";
import { ArrowRight, CheckCircle2, Mail } from "lucide-react";
import { leadMailto, submitLead, type Lead } from "@/lib/lead";
import { site } from "@/lib/site";

type Status = "idle" | "sending" | "done" | "failed";

const input =
  "w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-[0.95rem] text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-[#ed1c24] focus:bg-white focus:ring-2 focus:ring-[#ed1c24]/15";
const label = "mb-1.5 block text-xs font-bold uppercase tracking-[0.14em] text-zinc-500";

/** General contact form. Every message is delivered to the site inbox through submitLead. */
export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [lead, setLead] = useState<Lead>({});

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries()) as Lead;
    setLead(data);
    setStatus("sending");
    const ok = await submitLead(data, "contact_form", `Website message: ${data.name || "contact form"}${data.company ? ` (${data.company})` : ""}`);
    setStatus(ok ? "done" : "failed");
  }

  return (
    <section id="contact-form" aria-labelledby="contact-form-title" className="mb-14 scroll-mt-28 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8">
      <h2 id="contact-form-title" className="text-2xl font-bold tracking-tight text-zinc-900">Send us a message</h2>
      <p className="mt-2 text-[0.95rem] leading-relaxed text-zinc-500">
        Fill in the form and it goes straight to <a href={`mailto:${site.email}`} className="font-semibold text-zinc-900 underline decoration-[#ed1c24] underline-offset-2">{site.email}</a>. We reply within one business day.
      </p>

      {status === "done" ? (
        <div className="mt-6 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-5" role="status">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
          <div>
            <p className="font-bold text-zinc-900">Message sent</p>
            <p className="mt-1 text-sm text-zinc-600">Thanks{lead.name ? `, ${lead.name.split(" ")[0]}` : ""}. We&apos;ll get back to you within one business day.</p>
          </div>
        </div>
      ) : status === "failed" ? (
        <div className="mt-6 rounded-xl border border-zinc-200 bg-zinc-50 p-5" role="alert">
          <p className="font-bold text-zinc-900">We couldn&apos;t send that automatically</p>
          <p className="mt-1 text-sm text-zinc-600">Your message is ready in an email. Tap below to send it.</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a href={leadMailto(lead, "Website message")} className="inline-flex items-center gap-2 rounded-full bg-[#d4151c] px-6 py-3 text-sm font-bold text-white hover:bg-[#b3111a]">
              <Mail className="h-4 w-4" /> Send by email
            </a>
            <button type="button" onClick={() => setStatus("idle")} className="rounded-full border border-zinc-300 px-6 py-3 text-sm font-bold text-zinc-700 hover:border-zinc-400">
              Try again
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="mt-6 grid gap-4 sm:grid-cols-2">
          <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
          <div>
            <label htmlFor="contact-name" className={label}>Name</label>
            <input id="contact-name" name="name" required placeholder="Full name" autoComplete="name" className={input} />
          </div>
          <div>
            <label htmlFor="contact-email" className={label}>Email</label>
            <input id="contact-email" name="email" type="email" required placeholder="you@company.com" autoComplete="email" className={input} />
          </div>
          <div>
            <label htmlFor="contact-phone" className={label}>Phone (optional)</label>
            <input id="contact-phone" name="phone" type="tel" placeholder="Phone number" autoComplete="tel" className={input} />
          </div>
          <div>
            <label htmlFor="contact-company" className={label}>Company (optional)</label>
            <input id="contact-company" name="company" placeholder="Roofing company" autoComplete="organization" className={input} />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="contact-message" className={label}>Message</label>
            <textarea id="contact-message" name="message" required rows={5} placeholder="How can we help?" className={`${input} resize-y`} />
          </div>
          <div className="sm:col-span-2">
            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#d4151c] px-7 py-3.5 text-sm font-bold text-white transition hover:bg-[#b3111a] disabled:opacity-60 sm:w-auto"
            >
              {status === "sending" ? "Sending…" : "Send message"} <ArrowRight className="h-4 w-4" />
            </button>
            <p className="mt-3 text-xs text-zinc-400">No spam. We only use your details to reply to your message.</p>
          </div>
        </form>
      )}
    </section>
  );
}
