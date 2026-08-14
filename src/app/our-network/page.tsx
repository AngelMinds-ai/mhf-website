import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpenText,
  Megaphone,
  PhoneCall,
} from "lucide-react";
import { Container, Section, SectionHead } from "@/components/ui/Section";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { DomainChip } from "@/components/ui/DomainChip";
import { WorldMap } from "@/components/magicui/WorldMap";
import {
  africaBranchEntity,
  africaInitiatives,
  africaNetworkNote,
  americaBranchEntity,
  foundation,
} from "@/content/organization";

export const metadata: Metadata = {
  alternates: { canonical: "/our-network" },
  title: "Our Network: Where We Work",
  description:
    "Two primary branches \u2014 Mental Help America and Mental Help Africa \u2014 with country branches in Cameroon, South Africa, Ghana, Kenya and Nigeria. See each one.",
};

const initiativeIcons = {
  storytelling: Megaphone,
  hotline: PhoneCall,
  research: BookOpenText,
} as const;

function BranchHeader({
  branch,
}: {
  branch: typeof americaBranchEntity;
}) {
  return (
    <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
      <div>
        <p className="eyebrow rule">Primary branch</p>
        <h2 className="text-h2 text-balance">{branch.name}</h2>
        <p className="mt-3 text-lede font-medium text-brand-ink">
          {branch.descriptor}.
        </p>
        <p className="mt-4 text-[1.0625rem] leading-relaxed text-ink-soft">
          {branch.summary}
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-3">
          {branch.siteLive ? (
            <a
              href={`https://${branch.domain}`}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-brand-700 px-6 text-sm font-bold text-white transition-colors hover:bg-brand-600"
            >
              Visit {branch.domain}
              <ArrowUpRight className="size-4" aria-hidden />
            </a>
          ) : (
            <span className="inline-flex h-12 items-center gap-2 rounded-full border-[1.5px] border-brand-600 px-6 text-sm font-bold text-brand-ink">
              {branch.domain}
              <span className="font-medium text-ink-muted">
                · launching soon
              </span>
            </span>
          )}
        </div>
      </div>
      <Reveal>
        <div className="relative aspect-16/10 overflow-hidden rounded-2xl shadow-sm">
          <Image
            src={branch.image}
            alt={branch.imageAlt}
            fill
            sizes="(min-width: 1024px) 36rem, 92vw"
            className="object-cover"
          />
        </div>
      </Reveal>
    </div>
  );
}

export default function OurNetworkPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Our network" }]}
        eyebrow="Our global network"
        title={foundation.networkHeading}
        lede="Mental Help Foundation works through two primary branches. Every Foundation program operates across the whole network, adapted to local language, culture and law."
      >
        <div className="rounded-[2rem] border border-line bg-paper-raised p-6 sm:p-10">
          <WorldMap className="mx-auto max-w-4xl" tone="paper" />
          <p className="mt-4 text-center text-xs font-medium text-ink-muted">
            {americaBranchEntity.name} · {africaBranchEntity.name} — five
            African country branches
          </p>
        </div>
      </PageHero>

      {/* ---- Mental Help America ---- */}
      <Section id="america" tone="paper">
        <Container size="wide">
          <BranchHeader branch={americaBranchEntity} />
          <Reveal>
            <div className="mt-10 rounded-3xl border border-line bg-paper-sunken p-7 sm:p-9">
              <p className="eyebrow">What we focus on in the United States</p>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {americaBranchEntity.countryBranches[0].focus.map((f) => (
                  <li
                    key={f}
                    className="flex gap-3 text-[0.9375rem] leading-relaxed text-ink-soft"
                  >
                    <span
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-brand"
                      aria-hidden
                    />
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                href="/our-network/america"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-brand-ink hover:underline"
              >
                More about Mental Help America
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* ---- Mental Help Africa ---- */}
      <Section id="africa" tone="tint">
        <Container size="wide">
          <BranchHeader branch={africaBranchEntity} />

          <div className="mt-12">
            <SectionHead
              eyebrow="Country branches"
              title="Five official Mental Help Foundation country branches"
            />
            <RevealGroup className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {africaBranchEntity.countryBranches.map((c) => (
                <RevealItem key={c.slug} className="h-full">
                  <Link
                    href={`/our-network/${c.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-paper-raised transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-900/[0.08]"
                  >
                    <div className="relative aspect-16/10 overflow-hidden">
                      <Image
                        src={c.image}
                        alt={c.imageAlt}
                        fill
                        sizes="(min-width: 1024px) 28rem, 90vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-7">
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="text-h3">
                          <span aria-hidden className="mr-2">
                            {c.flag}
                          </span>
                          {c.name}
                        </h3>
                        <ArrowUpRight className="mt-1 size-4 shrink-0 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                      <p className="mt-1.5 text-[0.8125rem] font-bold text-brand-ink">
                        {c.descriptor}
                      </p>
                      <p className="mt-4 flex-1 text-[0.9375rem] leading-relaxed text-ink-soft">
                        {c.profile}
                      </p>
                      <div className="mt-6 border-t border-line pt-4">
                        <DomainChip domain={c.domain} live={c.siteLive} />
                      </div>
                    </div>
                  </Link>
                </RevealItem>
              ))}
            </RevealGroup>

            <Reveal>
              <div className="mt-8 rounded-3xl border border-line bg-paper-raised p-7">
                <p className="eyebrow">Joining the Mental Help Africa network</p>
                <p className="mt-3 max-w-4xl text-[0.9375rem] leading-relaxed text-ink-soft">
                  {africaNetworkNote}
                </p>
                <Link
                  href="/partners#africa-network"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand-ink hover:underline"
                >
                  How to apply
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Africa-wide initiatives */}
          <div className="mt-14">
            <SectionHead
              eyebrow="Mental Help Africa initiatives"
              title="Three Africa-wide initiatives"
              lede="These belong to Mental Help Africa. They are not country branches and not Foundation-wide programs."
            />
            <RevealGroup className="mt-10 grid gap-5 md:grid-cols-3">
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
                      <h3 className="mt-5 font-display text-xl tracking-tight text-ink">
                        {ini.name}
                      </h3>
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
        </Container>
      </Section>

      {/* ---- Programs operate everywhere ---- */}
      <Section tone="sunken">
        <Container size="wide">
          <Reveal>
            <div className="rounded-3xl border border-line bg-paper-raised p-8 text-center sm:p-12">
              <p className="eyebrow flex flex-col items-center">
                Across the whole network
              </p>
              <h2 className="mt-4 text-h2 text-balance">
                All six Foundation programs operate in every branch
              </h2>
              <p className="mx-auto mt-4 max-w-3xl text-[1.0625rem] leading-relaxed text-ink-soft">
                My Mental Health, AngelMinds, Strangers Care, HelpMe2,
                BridgeMinds Alliance and MindFru run across Mental Help America,
                Mental Help Africa and all five African country branches. Local
                delivery is adapted to language, culture and law.
              </p>
              <Link
                href="/programs"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-brand-ink hover:underline"
              >
                Explore the programs
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
