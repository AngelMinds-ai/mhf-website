import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Info } from "lucide-react";
import { Button, ButtonRow } from "@/components/ui/Button";
import { Container, Section, SectionHead } from "@/components/ui/Section";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { DomainChip } from "@/components/ui/DomainChip";
import { ProgramCard } from "@/components/ui/ProgramCard";
import {
  allCountryBranches,
  countryBranchBySlug,
} from "@/content/organization";
import { programs } from "@/content/programs";
import { breadcrumbNode, graph, ids, webPageNode } from "@/lib/schema";

export function generateStaticParams() {
  return allCountryBranches.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const branch = countryBranchBySlug(slug);
  if (!branch) return {};
  return {
    // Absolute: the templated suffix would spend 25 characters repeating the
    // brand instead of carrying the phrase people actually search for.
    title: { absolute: branch.seo.title },
    description: branch.seo.description,
    alternates: { canonical: `/our-network/${branch.slug}` },
  };
}

export default async function CountryBranchPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const branch = countryBranchBySlug(slug);
  if (!branch) notFound();

  const crumbs = [
    { label: "Home", href: "/" },
    { label: "Our network", href: "/our-network" },
    { label: branch.name },
  ];
  const path = `/our-network/${branch.slug}`;
  const branchJsonLd = graph(
    [breadcrumbNode(crumbs, path)],
    webPageNode({
      path,
      name: branch.seo.title,
      description: branch.seo.description,
      aboutId: ids.countryBranch(branch.slug),
      hasBreadcrumb: true,
      image: branch.image,
      imageAlt: branch.imageAlt,
    }),
  );

  const others = allCountryBranches.filter((c) => c.slug !== branch.slug);
  const parentLabel =
    branch.slug === "america" ? "Mental Help America" : "Mental Help Africa";
  const parentHref =
    branch.slug === "america" ? "/our-network#america" : "/our-network#africa";

  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(branchJsonLd) }}
      />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow={branch.descriptor}
        title={
          <span className="flex items-center gap-4">
            <span aria-hidden className="text-[0.8em] leading-none">
              {branch.flag}
            </span>
            {branch.name}
          </span>
        }
        lede={branch.profile}
        image={branch.image}
        imageAlt={branch.imageAlt}
      />

      <Section>
        <Container size="wide">
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <div>
              <SectionHead
                eyebrow="What we focus on locally"
                title={`Our work in ${branch.country}`}
              />
              <ul className="mt-8 space-y-4">
                {branch.focus.map((f) => (
                  <li key={f} className="flex gap-4 border-b border-line pb-4">
                    <span
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-brand"
                      aria-hidden
                    />
                    <span className="text-[1.0625rem] leading-relaxed text-ink-soft">
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              {branch.note ? (
                <div className="mt-8 flex gap-4 rounded-2xl border border-line bg-paper-sunken p-6">
                  <Info
                    className="mt-0.5 size-5 shrink-0 text-brand-ink"
                    aria-hidden
                  />
                  <p className="text-sm leading-relaxed text-ink-soft">
                    {branch.note}
                  </p>
                </div>
              ) : null}
            </div>

            <Reveal>
              <div className="rounded-3xl border border-line bg-paper-raised p-8">
                <p className="eyebrow">Official website</p>
                <p className="mt-3 font-display text-2xl tracking-tight text-ink">
                  {branch.domain}
                </p>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-soft">
                  {branch.name} has its own website for local programs, contacts
                  and resources.
                </p>
                <div className="mt-6">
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
                      Launching soon
                    </span>
                  )}
                </div>
                <div className="mt-8 border-t border-line pt-6">
                  <p className="eyebrow text-ink-muted">Part of</p>
                  <Link
                    href={parentHref}
                    className="mt-2 inline-flex items-center gap-1.5 font-display text-lg tracking-tight text-brand-ink hover:underline"
                  >
                    {parentLabel}
                    <ArrowRight className="size-4" aria-hidden />
                  </Link>
                </div>
                <ButtonRow className="mt-8">
                  <Button href="/get-help">Get support here</Button>
                  <Button href="/get-involved" variant="outline">
                    Get involved
                  </Button>
                </ButtonRow>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Programs — ALWAYS the full set. No partial counts anywhere. */}
      <Section tone="sunken">
        <Container size="wide">
          <SectionHead
            eyebrow="Programs available here"
            title="All six Foundation programs operate in this branch"
            lede="Every program runs across the whole Mental Help Foundation network. Delivery is adapted to local language, culture and law — never reduced to a subset."
          />
          <RevealGroup className="mt-12 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3">
            {programs.map((p) => (
              <RevealItem key={p.slug} className="h-full">
                <ProgramCard program={p} />
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      <Section>
        <Container size="wide">
          <SectionHead eyebrow="Elsewhere in the network" title="Other branches" />
          <RevealGroup className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((c) => (
              <RevealItem key={c.slug}>
                <Link
                  href={`/our-network/${c.slug}`}
                  className="group flex items-center gap-4 rounded-2xl border border-line bg-paper-raised p-5 transition-all hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="relative size-16 shrink-0 overflow-hidden rounded-xl">
                    <Image
                      src={c.image}
                      alt=""
                      fill
                      sizes="4rem"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-display text-lg tracking-tight text-ink">
                      <span aria-hidden className="mr-1.5">
                        {c.flag}
                      </span>
                      {c.name}
                    </p>
                    <p className="truncate text-xs text-ink-muted">
                      {c.domain}
                    </p>
                  </div>
                  <ArrowUpRight className="ml-auto size-4 shrink-0 text-ink-muted transition-colors group-hover:text-brand-ink" />
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>
    </>
  );
}
