"use client";

import { Send } from "lucide-react";
import { type ChangeEvent, type FormEvent, useState } from "react";
import { staticData } from "@/data/staticData";
import { Button } from "@/ui/button";

type Status = "idle" | "sending" | "sent" | "mailto" | "error";

const fieldClass =
  "w-full rounded-md border bg-background px-3 py-2 text-sm outline-none transition-shadow placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/40";

export function ContactForm() {
  const { contact_section } = staticData;
  const primaryEmail = contact_section.email[0];
  const formspreeId = contact_section.formspree_id?.trim();

  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");

  const update = (field: keyof typeof form) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [field]: event.target.value });

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const honeypot = (event.currentTarget.elements.namedItem("_gotcha") as HTMLInputElement | null)?.value;
    if (honeypot) return; // filled in by a bot

    // No Formspree ID yet: open the visitor's email app with the message filled in.
    if (!formspreeId) {
      const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
      const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
      window.location.href = `mailto:${primaryEmail}?subject=${subject}&body=${body}`;
      setStatus("mailto");
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(form),
      });
      if (!response.ok) throw new Error(`Formspree responded ${response.status}`);
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <div className="flex flex-col gap-1.5">
        <label htmlFor="contact-name" className="text-sm font-medium">Your name</label>
        <input id="contact-name" name="name" type="text" required autoComplete="name" value={form.name} onChange={update("name")} className={fieldClass} />
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="contact-email" className="text-sm font-medium">Your email</label>
        <input id="contact-email" name="email" type="email" required autoComplete="email" value={form.email} onChange={update("email")} className={fieldClass} />
      </div>
      <div className="flex flex-col gap-1.5 sm:col-span-2">
        <label htmlFor="contact-message" className="text-sm font-medium">Message</label>
        <textarea id="contact-message" name="message" rows={6} required value={form.message} onChange={update("message")} className={fieldClass} />
      </div>
      {/* Hidden field that only bots fill in */}
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="flex flex-wrap items-center justify-between gap-3 sm:col-span-2">
        <p className="text-sm text-muted-foreground" role="status" aria-live="polite">
          {status === "sent" && "Thanks! Your message was sent. I'll reply soon."}
          {status === "mailto" && "Your email app should open with the message ready to send."}
          {status === "error" && (
            <>
              Sorry, sending failed. Please email me at{" "}
              <a href={`mailto:${primaryEmail}`} className="text-brand-ink underline">{primaryEmail}</a>.
            </>
          )}
        </p>
        <Button type="submit" disabled={status === "sending"} className="ml-auto">
          {status === "sending" ? "Sending…" : <>Send message <Send aria-hidden="true" /></>}
        </Button>
      </div>
    </form>
  );
}
