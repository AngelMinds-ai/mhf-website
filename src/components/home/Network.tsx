import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpenText,
  Megaphone,
  PhoneCall,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container, Section, SectionHead } from "@/components/ui/Section";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { DomainChip } from "@/components/ui/DomainChip";
import {
  africaInitiatives,
  africaNetworkNote,
  africaBranchEntity,
  americaBranchEntity,
  foundation,
} from "@/content/organization";

/**
 * Our Global Network.
 *
 * Hierarchy without an org-chart diagram: the two primary branches are shown
 * as equal cards, Mental Help Africa's five country branches sit in a clean
 * five-card grid beneath it, and the Africa-wide initiatives are a clearly
 * separated group. The Foundation itself is never a card here — this site IS
 * the Foundation.
 */

const initiativeIcons = {
  storytelling: Megaphone,
  hotline: PhoneCall,
  research: BookOpenText,
} as const;

export function GlobalNetwork() {
  return (
    <Section id="network" tone="paper">
      <Container size="wide">
        <SectionHead
          align="center"
          eyebrow="Our global network"
          title={foundation.networkHeading}
          lede="Mental Help Foundation works through two primary branches. Each branch delivers every Foundation program, adapted to local language, culture and law."
        />

        {/* ---- The two primary branches, equal weight ---- */}
        <RevealGroup className="mt-14 grid gap-6 md:grid-cols-2">
          {[americaBranchEntity, africaBranchEntity].map((b) => (
            <RevealItem key={b.slug}>
              <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-paper-raised shadow-sm">
                <div className="relative aspect-16/9 overflow-hidden">
                  <Image
                    src={b.image}
                    alt={b.imageAlt}
                    fill
                    sizes="(min-width: 768px) 44rem, 92vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-7 sm:p-8">
                  <p className="text-[0.8125rem] font-bold text-ink-muted">
                    Primary branch
                  </p>
                  <h3 className="mt-1 font-display text-2xl tracking-tight text-ink">
                    {b.name}
                  </h3>
                  <p className="mt-2 text-[1.0625rem] font-medium text-brand-ink">
                    {b.descriptor}.
                  </p>
                  <p className="mt-3 flex-1 text-[0.9375rem] leading-relaxed text-ink-soft">
                    {b.summary}
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    {b.siteLive ? (
                      <a
                        href={`https://${b.domain}`}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex h-11 items-center gap-2 rounded-full bg-brand-700 px-5 text-[0.8125rem] font-bold text-white transition-colors hover:bg-brand-600"
                      >
                        Visit {b.domain}
                        <ArrowUpRight className="size-4" aria-hidden />
                      </a>
                    ) : (
                      <span
                        className="inline-flex h-11 items-center gap-2 rounded-full border-[1.5px] border-brand-600 px-5 text-[0.8125rem] font-bold text-brand-ink"
                        title="Website launching soon"
                      >
                        {b.domain}
                        <span className="text-ink-muted">· launching soon</span>
                      </span>
                    )}
                    <Link
                      href={
                        b.slug === "america"
                          ? "/our-network/america"
                          : "/our-network#africa"
                      }
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-ink hover:underline"
                    >
                      {b.slug === "america"
                        ? "About this branch"
                        : "See country branches"}
                      <ArrowRight className="size-4" aria-hidden />
                    </Link>
                  </div>
                </div>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>

        {/* ---- Mental Help Africa's five country branches ---- */}
        <Reveal>
          <div id="africa" className="mt-10 rounded-3xl bg-tint-green p-6 sm:p-9">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow rule">
                  Mental Help Africa · country branches
                </p>
                <h3 className="font-display text-2xl tracking-tight text-ink">
                  Five official Mental Help Foundation country branches
                </h3>
              </div>
              <DomainChip
                domain={africaBranchEntity.domain}
                live={africaBranchEntity.siteLive}
              />
            </div>

            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {africaBranchEntity.countryBranches.map((c) => (
                <Link
                  key={c.slug}
                  href={`/our-network/${c.slug}`}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-paper-raised transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-brand-900/[0.08]"
                >
                  <div className="relative aspect-4/3 overflow-hidden">
                    <Image
                      src={c.image}
                      alt={c.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 18vw, 46vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-4">
                    <p className="font-display text-[1.0625rem] leading-tight tracking-tight text-ink">
                      <span aria-hidden className="mr-1.5">
                        {c.flag}
                      </span>
                      {c.name}
                    </p>
                    <p className="mt-1.5 flex-1 text-xs leading-snug text-ink-soft">
                      {c.descriptor}
                    </p>
                    <p className="mt-3 truncate text-[0.6875rem] font-semibold lowercase text-ink-muted">
                      {c.domain}
                    </p>
                  </div>
                </Link>
              ))}
            </div>

            <p className="mt-7 max-w-4xl border-t border-brand-100 pt-6 text-sm leading-relaxed text-ink-soft">
              {africaNetworkNote}
            </p>
          </div>
        </Reveal>

        {/* ---- Africa-wide initiatives, clearly separated ---- */}
        <Reveal>
          <div className="mt-10">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow rule">Mental Help Africa initiatives</p>
                <h3 className="font-display text-2xl tracking-tight text-ink">
                  Three Africa-wide initiatives
                </h3>
                <p className="mt-2 max-w-2xl text-[0.9375rem] leading-relaxed text-ink-soft">
                  These belong to Mental Help Africa. They are not country
                  branches and not Foundation-wide programs.
                </p>
              </div>
            </div>

            <RevealGroup className="mt-7 grid gap-5 md:grid-cols-3">
              {africaInitiatives.map((ini) => {
                const IniIcon = initiativeIcons[ini.icon];
                return (
                  <RevealItem key={ini.slug} className="h-full">
                    <div className="flex h-full flex-col rounded-2xl border border-line bg-paper-raised p-7">
                      <span className="inline-flex size-12 items-center justify-center rounded-full bg-tint-green">
                        <IniIcon
                          className="size-5 text-brand-ink"
                          strokeWidth={2}
                          aria-hidden
                        />
                      </span>
                      <h4 className="mt-5 font-display text-xl tracking-tight text-ink">
                        {ini.name}
                      </h4>
                      <p className="mt-2 flex-1 text-[0.9375rem] leading-relaxed text-ink-soft">
                        {ini.summary}
                      </p>
                      <DomainChip
                        domain={ini.domain}
                        live={ini.siteLive}
                        className="mt-5 self-start"
                      />
                    </div>
                  </RevealItem>
                );
              })}
            </RevealGroup>
          </div>
        </Reveal>

        <div className="mt-12 flex justify-center">
          <Button href="/our-network" variant="outline" size="lg">
            Explore our network
            <ArrowRight className="size-4" />
          </Button>
        </div>
      </Container>
    </Section>
  );
}
