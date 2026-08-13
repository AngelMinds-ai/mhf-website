import Link from "next/link";
import { ArrowRight, Globe2, Phone } from "lucide-react";
import { DomainChip } from "@/components/ui/DomainChip";
import {
  africaBranchEntity,
  americaBranchEntity,
} from "@/content/organization";
import { crisis } from "@/content/site";

/**
 * Region chooser for Get Help: United States first, then Africa, then
 * anywhere else. Nothing here depends on JavaScript — a person looking for
 * help must never wait for a script.
 */
export function RegionChooser() {
  const us = americaBranchEntity.countryBranches[0];

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      {/* United States */}
      <div className="flex flex-col rounded-3xl border border-line bg-paper-raised p-7 sm:p-8">
        <p className="text-[0.8125rem] font-bold text-ink-muted">
          {americaBranchEntity.descriptor}
        </p>
        <h3 className="mt-1 font-display text-2xl tracking-tight text-ink">
          <span aria-hidden className="mr-2">
            {us.flag}
          </span>
          United States
        </h3>
        <p className="mt-3 flex-1 text-[0.9375rem] leading-relaxed text-ink-soft">
          If you are in immediate danger, call 911. For mental health crisis
          support, the 988 Suicide &amp; Crisis Lifeline is available 24 hours a
          day.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={crisis.us.href}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-accent px-5 text-sm font-bold text-white transition-colors hover:bg-accent-soft"
          >
            <Phone className="size-4" aria-hidden />
            Call or text 988
          </a>
          <Link
            href="/our-network/america"
            className="inline-flex h-11 items-center gap-2 rounded-full border-[1.5px] border-brand-600 px-5 text-sm font-bold text-brand-ink transition-colors hover:bg-tint-green"
          >
            Mental Help America
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </div>

      {/* Africa */}
      <div className="flex flex-col rounded-3xl border border-line bg-tint-green p-7 sm:p-8">
        <p className="text-[0.8125rem] font-bold text-ink-muted">
          {africaBranchEntity.descriptor}
        </p>
        <h3 className="mt-1 font-display text-2xl tracking-tight text-ink">
          Africa
        </h3>
        <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-soft">
          Call your local emergency number if someone is in immediate danger.
          African Minds Hotline is building a country-by-country directory of
          mental health, crisis and support lines.
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          {africaBranchEntity.countryBranches.map((c) => (
            <Link
              key={c.slug}
              href={`/our-network/${c.slug}`}
              className="inline-flex items-center gap-2 rounded-full border border-line bg-paper-raised px-4 py-2 text-[0.8125rem] font-semibold text-ink-soft transition-colors hover:border-brand-300 hover:text-brand-ink"
            >
              <span aria-hidden>{c.flag}</span>
              {c.country}
            </Link>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-brand-100 pt-5">
          <DomainChip
            domain={crisis.international.hotlineDomain}
            live={crisis.international.hotlineLive}
          />
          <span className="text-xs font-medium text-ink-muted">
            {crisis.international.hotlineName} — Africa-wide directory
          </span>
        </div>
      </div>

      {/* Anywhere else */}
      <div className="flex flex-col gap-4 rounded-3xl border border-line bg-paper-sunken p-7 sm:flex-row sm:items-center lg:col-span-2">
        <span
          aria-hidden
          className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-paper-raised text-brand-ink"
        >
          <Globe2 className="size-5" />
        </span>
        <div className="flex-1">
          <h3 className="font-display text-xl tracking-tight text-ink">
            Somewhere else in the world?
          </h3>
          <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-ink-soft">
            Contact your local emergency service first. You are still welcome to
            write to us — we will point you to what we know, and we will be
            honest when we do not have a verified local service to recommend.
          </p>
        </div>
        <Link
          href="/contact"
          className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full border-[1.5px] border-brand-600 px-5 text-sm font-bold text-brand-ink transition-colors hover:bg-tint-green"
        >
          Contact us
          <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>
    </div>
  );
}
