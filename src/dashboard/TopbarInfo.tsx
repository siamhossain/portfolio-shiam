"use client";

import { Check, Clock, Copy } from "lucide-react";
import { useEffect, useState, useSyncExternalStore } from "react";
import { staticData } from "@/data/staticData";

const TIME_ZONE = "Asia/Dhaka";
const timeFormat = new Intl.DateTimeFormat("en", { hour: "numeric", minute: "2-digit", timeZone: TIME_ZONE });

// Ticks once a minute. The server has no visitor clock, so it renders nothing (null).
const subscribe = (onChange: () => void) => {
  const id = setInterval(onChange, 30_000);
  return () => clearInterval(id);
};
const getTime = () => timeFormat.format(new Date());

function LocalTime() {
  const time = useSyncExternalStore(subscribe, getTime, () => null);
  const city = staticData.contact_section.location[0]?.split(",")[0] ?? "Dhaka";
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs text-muted-foreground">
      <Clock className="size-3.5" aria-hidden="true" />
      <span>
        {city} · <span className="tabular-nums text-foreground">{time ?? "--:--"}</span> (GMT+6)
      </span>
    </span>
  );
}

function CopyEmail() {
  const email = staticData.contact_section.email[0];
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const id = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(id);
  }, [copied]);

  if (!email) return null;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${email}`; // clipboard blocked: open the email app instead
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs text-muted-foreground transition-colors outline-none hover:bg-accent hover:text-accent-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
    >
      {copied ? <Check className="size-3.5 text-brand-ink" aria-hidden="true" /> : <Copy className="size-3.5" aria-hidden="true" />}
      <span aria-live="polite">{copied ? "Email copied" : email}</span>
    </button>
  );
}

/** Middle of the top bar: local time for scheduling and a one-click email copy. */
export function TopbarInfo() {
  return (
    <div className="hidden items-center gap-2 lg:flex">
      <LocalTime />
      <span className="hidden xl:contents">
        <CopyEmail />
      </span>
    </div>
  );
}
