"use client";

import { FormEvent, useState } from "react";
import { ArrowRight, CheckCircle2, Lock } from "lucide-react";
import { leadMailto, submitLead, type Lead } from "@/lib/lead";

type Status = "idle" | "sending" | "done" | "failed";

const input =
  "w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-[0.95rem] text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-[#ed1c24] focus:bg-white focus:ring-2 focus:ring-[#ed1c24]/15";

/** Short lead form card used on landing pages. Delivers through submitLead (email + CRM webhook). */
const TEXT = {
  en: {
    title: "Get your free market breakdown",
    subtitle: "We look at your market, offer and lead flow and show you what we would build. For roofing companies doing $1M+ a year.",
    done: "Request received", doneText: "We'll review your details and reach out within one business day to book your call.",
    failed: "We couldn't send that automatically", failedText: "Your details are ready in an email. Tap below to send it.",
    sendEmail: "Send by email", retry: "Try again", name: "Full name", company: "Roofing company", companyLabel: "Company", email: "Email",
    phone: "Phone", revenue: "Annual revenue", r1: "Under $1M", r2: "$1M to $3M", r3: "$3M to $5M", r4: "$5M+",
    sending: "Sending…", submit: "Get my breakdown", privacy: "No spam. We only use this to contact you about your call.",
  },
  de: {
    title: "Kostenlose Marktanalyse anfordern",
    subtitle: "Wir sehen uns Ihren Markt, Ihr Angebot und Ihre Anfragen an und zeigen Ihnen, was wir aufbauen würden. Für Betriebe ab etwa 1 Mio. US$ Jahresumsatz.",
    done: "Anfrage erhalten", doneText: "Wir prüfen Ihre Angaben und melden uns innerhalb eines Werktags, um einen Termin zu vereinbaren.",
    failed: "Das hat automatisch nicht geklappt", failedText: "Ihre Angaben liegen als E-Mail bereit. Tippen Sie unten, um sie zu senden.",
    sendEmail: "Per E-Mail senden", retry: "Erneut versuchen", name: "Vor- und Nachname", company: "Dachdeckerbetrieb", companyLabel: "Firma", email: "E-Mail",
    phone: "Telefon", revenue: "Jahresumsatz", r1: "Unter 1 Mio. US$", r2: "1 bis 3 Mio. US$", r3: "3 bis 5 Mio. US$", r4: "Über 5 Mio. US$",
    sending: "Wird gesendet…", submit: "Analyse anfordern", privacy: "Kein Spam. Wir nutzen Ihre Angaben nur, um Sie wegen des Gesprächs zu kontaktieren.",
  },
} as const;

export function LeadForm({
  form,
  title,
  subtitle,
  market,
  id,
  locale = "en",
}: {
  form: string;
  title?: string;
  subtitle?: string;
  market?: string;
  id?: string;
  locale?: "en" | "de";
}) {
  const t = TEXT[locale];
  const [status, setStatus] = useState<Status>("idle");
  const [lead, setLead] = useState<Lead>({});

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const data = Object.fromEntries(new FormData(e.currentTarget).entries()) as Lead;
    setLead(data);
    setStatus((await submitLead(data, form)) ? "done" : "failed");
  }

  if (status === "done")
    return (
      <div id={id} className="rounded-3xl border border-zinc-200 bg-white p-8 text-center text-zinc-900 shadow-[0_30px_80px_-30px_rgba(237,28,36,0.55)]">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-500" />
        <p className="mt-4 text-2xl font-extrabold tracking-tight">{t.done}</p>
        <p className="mt-2 text-sm leading-relaxed text-zinc-500">{t.doneText}</p>
      </div>
    );

  if (status === "failed")
    return (
      <div id={id} className="rounded-3xl border border-zinc-200 bg-white p-8 text-center text-zinc-900">
        <p className="text-xl font-extrabold tracking-tight">{t.failed}</p>
        <p className="mt-2 text-sm text-zinc-500">{t.failedText}</p>
        <a href={leadMailto(lead)} className="mt-5 inline-flex rounded-full bg-[#d4151c] px-6 py-3 text-sm font-bold text-white hover:bg-[#b3111a]">
          {t.sendEmail}
        </a>
        <button type="button" onClick={() => setStatus("idle")} className="mt-3 block w-full text-sm font-semibold text-zinc-500 hover:text-zinc-900">
          {t.retry}
        </button>
      </div>
    );

  return (
    <form id={id} onSubmit={onSubmit} className="scroll-mt-28 rounded-3xl border border-zinc-200 bg-white p-6 text-zinc-900 shadow-[0_30px_80px_-30px_rgba(237,28,36,0.45)] sm:p-7">
      <p className="text-xl font-extrabold leading-tight tracking-tight sm:text-2xl">{title ?? t.title}</p>
      <p className="mt-2 text-sm leading-relaxed text-zinc-500">{subtitle ?? t.subtitle}</p>
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      {market && <input type="hidden" name="market" value={market} />}
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <label className="sr-only" htmlFor={`${form}-name`}>{t.name}</label>
        <input id={`${form}-name`} name="name" required placeholder={t.name} autoComplete="name" className={input} />
        <label className="sr-only" htmlFor={`${form}-company`}>{t.companyLabel}</label>
        <input id={`${form}-company`} name="company" required placeholder={t.company} autoComplete="organization" className={input} />
        <label className="sr-only" htmlFor={`${form}-email`}>{t.email}</label>
        <input id={`${form}-email`} name="email" type="email" required placeholder={t.email} autoComplete="email" className={input} />
        <label className="sr-only" htmlFor={`${form}-phone`}>{t.phone}</label>
        <input id={`${form}-phone`} name="phone" type="tel" required placeholder={t.phone} autoComplete="tel" className={input} />
        <label className="sr-only" htmlFor={`${form}-revenue`}>{t.revenue}</label>
        <select id={`${form}-revenue`} name="revenue" required defaultValue="" className={`${input} sm:col-span-2`}>
          <option value="" disabled>{t.revenue}</option>
          <option value="under-1m">{t.r1}</option>
          <option value="1-3m">{t.r2}</option>
          <option value="3-5m">{t.r3}</option>
          <option value="5m-plus">{t.r4}</option>
        </select>
      </div>
      <button
        type="submit"
        disabled={status === "sending"}
        className="group mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#d4151c] px-6 py-4 text-sm font-extrabold uppercase tracking-wide text-white shadow-[0_0_35px_-8px_rgba(237,28,36,0.8)] transition hover:bg-[#b3111a] disabled:cursor-wait disabled:opacity-70"
      >
        {status === "sending" ? t.sending : t.submit}
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </button>
      <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-zinc-500">
        <Lock className="h-3.5 w-3.5" /> {t.privacy}
      </p>
    </form>
  );
}
