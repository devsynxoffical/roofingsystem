"use client";

import { FormEvent, useEffect, useState } from "react";
import { ChevronRight, Check } from "lucide-react";
import { track } from "@/lib/track";
import { leadMailto, submitLead } from "@/lib/lead";

const TZ = "America/Phoenix";

/** Live clock for the office time zone. Renders placeholders until mounted to avoid hydration mismatch. */
export function OfficeClock() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-US", {
      timeZone: TZ,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    const tick = () => setTime(fmt.format(new Date()));
    const first = window.setTimeout(tick, 0);
    const id = window.setInterval(tick, 1000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(id);
    };
  }, []);

  return (
    <span className="font-mono text-5xl font-bold tabular-nums tracking-tight text-white sm:text-6xl" suppressHydrationWarning>
      {time ?? "--:--:--"}
    </span>
  );
}

/** Newsletter signup. Sends the address to the site inbox (hello@roofingsystems.co) through submitLead. */
export function LoopForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "failed">("idle");
  const [email, setEmail] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const value = String(data.get("email") || "").trim();
    setEmail(value);
    setStatus("sending");
    const ok = await submitLead({ email: value, interest: "Newsletter signup", _honey: String(data.get("_honey") || "") }, "footer_newsletter", `Newsletter signup: ${value}`);
    if (ok) track("sign_up", { form: "footer_newsletter" });
    setStatus(ok ? "done" : "failed");
  }

  if (status === "done") {
    return (
      <p className="mt-8 flex items-center gap-2 border-b border-white/15 pb-4 text-sm font-semibold text-white">
        <Check className="h-4 w-4 text-[#ed1c24]" /> You&apos;re in. Watch your inbox.
      </p>
    );
  }

  if (status === "failed") {
    return (
      <p className="mt-8 border-b border-white/15 pb-4 text-sm text-zinc-300">
        That didn&apos;t send automatically.{" "}
        <a href={leadMailto({ email, interest: "Newsletter signup" }, "Newsletter signup")} className="font-semibold text-white underline decoration-[#ed1c24] underline-offset-2">
          Email us to join
        </a>
        .
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="group mt-8 flex items-center gap-3 border-b border-white/15 pb-3 focus-within:border-[#ed1c24]">
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <input
        type="email"
        name="email"
        required
        placeholder="Your email"
        aria-label="Your email"
        autoComplete="email"
        className="w-full bg-transparent py-1 text-[1rem] text-white outline-none placeholder:text-zinc-500"
      />
      <button type="submit" aria-label="Subscribe" disabled={status === "sending"} className="text-[#ed1c24] transition-transform hover:translate-x-1 disabled:opacity-50">
        <ChevronRight className="h-6 w-6" strokeWidth={3} />
      </button>
    </form>
  );
}
