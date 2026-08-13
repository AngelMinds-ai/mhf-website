"use client";

import { useMemo, useState } from "react";
import { Send } from "lucide-react";
import { allCountryBranches } from "@/content/organization";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";

/**
 * Front-end-first enquiry form.
 *
 * It composes a structured message and hands it to the visitor's mail client,
 * addressed to the Foundation inbox. Nothing is stored or transmitted by us,
 * which keeps the form safe to ship before the backend exists.
 *
 * BACKEND SWAP: replace `handleSubmit` with a server action that writes to the
 * intake store and triggers the triage workflow. The field names below are the
 * intended payload shape.
 */

const field =
  "w-full rounded-xl border border-line bg-paper-raised px-4 py-3 text-[0.9375rem] text-ink placeholder:text-ink-muted/70 transition-colors focus:border-brand focus:outline-none";

const label = "block text-[0.8125rem] font-semibold text-ink";

export type Intent = { value: string; label: string };

export function EnquiryForm({
  intents,
  heading = "How can we help?",
  note,
  subjectPrefix = "Website enquiry",
}: {
  intents: Intent[];
  heading?: string;
  note?: string;
  subjectPrefix?: string;
}) {
  const [intent, setIntent] = useState(intents[0]?.value ?? "");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("");
  const [city, setCity] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);

  const valid = name.trim() && email.trim() && intent && consent;

  const mailto = useMemo(() => {
    const chosen = intents.find((i) => i.value === intent)?.label ?? intent;
    const body = [
      `Intent: ${chosen}`,
      `Name: ${name}`,
      `Email: ${email}`,
      phone ? `Phone: ${phone}` : null,
      country ? `Country: ${country}` : null,
      city ? `City: ${city}` : null,
      "",
      "Message:",
      message || "(none)",
      "",
      "— Sent from mentalhelpfoundation.org",
    ]
      .filter(Boolean)
      .join("\n");
    return `mailto:${site.contact.email}?subject=${encodeURIComponent(
      `${subjectPrefix}: ${chosen}`,
    )}&body=${encodeURIComponent(body)}`;
  }, [
    intent,
    intents,
    name,
    email,
    phone,
    country,
    city,
    message,
    subjectPrefix,
  ]);

  return (
    <form
      className="rounded-3xl border border-line bg-paper-sunken p-8 sm:p-10"
      onSubmit={(e) => {
        e.preventDefault();
        if (!valid) return;
        window.location.href = mailto;
      }}
    >
      <h2 className="text-h3">{heading}</h2>
      {note ? (
        <p className="mt-3 text-sm leading-relaxed text-ink-soft">{note}</p>
      ) : null}

      <fieldset className="mt-8">
        <legend className={label}>What brings you here?</legend>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {intents.map((i) => (
            <label
              key={i.value}
              className={cn(
                "flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-[0.9375rem] transition-colors",
                intent === i.value
                  ? "border-brand bg-brand/[0.08] text-ink"
                  : "border-line bg-paper-raised text-ink-soft hover:border-line-strong",
              )}
            >
              <input
                type="radio"
                name="intent"
                value={i.value}
                checked={intent === i.value}
                onChange={() => setIntent(i.value)}
                className="size-4 accent-[var(--brand)]"
              />
              {i.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="name">
            Your name <span className="text-accent">*</span>
          </label>
          <input
            id="name"
            name="name"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={cn(field, "mt-2")}
            placeholder="Full name"
          />
        </div>
        <div>
          <label className={label} htmlFor="email">
            Email <span className="text-accent">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={cn(field, "mt-2")}
            placeholder="you@example.com"
          />
        </div>
        <div>
          <label className={label} htmlFor="phone">
            Phone (optional)
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className={cn(field, "mt-2")}
            placeholder="+1 000 000 0000"
          />
        </div>
        <div>
          <label className={label} htmlFor="country">
            Which part of the Foundation?
          </label>
          <select
            id="country"
            name="country"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className={cn(field, "mt-2")}
          >
            <option value="">Select a branch or country</option>
            {allCountryBranches.map((c) => (
              <option key={c.slug} value={c.name}>
                {c.name} — {c.country}
              </option>
            ))}
            <option value="Elsewhere">Elsewhere / not listed</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className={label} htmlFor="city">
            City or community (optional)
          </label>
          <input
            id="city"
            name="city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className={cn(field, "mt-2")}
            placeholder="Where are you based?"
          />
        </div>
        <div className="sm:col-span-2">
          <label className={label} htmlFor="message">
            Anything you would like us to know
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className={cn(field, "mt-2 resize-y")}
            placeholder="Share only what you are comfortable sharing."
          />
        </div>
      </div>

      <label className="mt-6 flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-ink-soft">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-1 size-4 shrink-0 accent-[var(--brand)]"
          required
        />
        <span>
          I understand this form is not an emergency service, that Mental Help
          Foundation cannot provide diagnosis or treatment, and I consent to
          being contacted about this enquiry.{" "}
          <span className="text-accent">*</span>
        </span>
      </label>

      <button
        type="submit"
        disabled={!valid}
        className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-brand px-7 text-sm font-semibold text-on-brand transition-all hover:-translate-y-px hover:brightness-110 disabled:pointer-events-none disabled:opacity-45"
      >
        <Send className="size-4" aria-hidden />
        Send enquiry
      </button>

      <p className="mt-4 text-xs leading-relaxed text-ink-muted">
        Submitting opens your email application with this enquiry prepared, so
        nothing is stored on this website. You can also write to us directly at{" "}
        <a
          href={`mailto:${site.contact.email}`}
          className="text-brand-ink underline underline-offset-2"
        >
          {site.contact.email}
        </a>
        .
      </p>
    </form>
  );
}
