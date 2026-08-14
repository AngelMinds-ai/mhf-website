import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  GraduationCap,
  ShieldAlert,
  X,
} from "lucide-react";
import { Button, ButtonRow } from "@/components/ui/Button";
import { Container, Section, SectionHead } from "@/components/ui/Section";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { accentClasses } from "@/components/ui/accents";
import { DomainChip } from "@/components/ui/DomainChip";
import { programBySlug, programs } from "@/content/programs";
import { angelMindsFaq } from "@/content/faq";
import { Faq } from "@/components/ui/Faq";
import { branches } from "@/content/organization";
import { cn } from "@/lib/cn";
import {
  breadcrumbNode,
  graph,
  ids,
  programNodes,
  webPageNode,
} from "@/lib/schema";

export function generateStaticParams() {
  return programs.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/programs/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const program = programBySlug(slug);
  if (!program) return {};
  return {
    title: program.seo.title,
    description: program.seo.description,
    alternates: { canonical: `/programs/${program.slug}` },
  };
}

export default async function ProgramPage({
  params,
}: PageProps<"/programs/[slug]">) {
  const { slug } = await params;
  const program = programBySlug(slug);
  if (!program) notFound();

  const crumbs = [
    { label: "Home", href: "/" },
    { label: "Programs", href: "/programs" },
    { label: program.name },
  ];
  const path = `/programs/${program.slug}`;
  // FAQ schema only where genuine recurring questions exist — AngelMinds draws
  // the most "is this a therapist / is this a chatbot" confusion.
  const faq = program.slug === "angelminds" ? angelMindsFaq : undefined;
  const programJsonLd = graph(
    programNodes(program),
    [breadcrumbNode(crumbs, path)],
    webPageNode({
      path,
      name: program.seo.title,
      description: program.seo.description,
      aboutId: ids.program(program.slug),
      hasBreadcrumb: true,
      image: program.image,
      imageAlt: program.imageAlt,
      faq,
    }),
  );

  const a = accentClasses[program.accent];
  const related = program.connects
    .map((s) => programBySlug(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(programJsonLd) }}
      />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow={program.role}
        title={program.name}
        lede={program.kicker}
        image={program.image}
        imageAlt={program.imageAlt}
      />

      {/* What it is · Who it helps */}
      <Section>
        <Container size="wide">
          <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
            <div>
              <SectionHead eyebrow="What it is" title={`About ${program.name}`} />
              <p className="mt-6 text-[1.0625rem] leading-relaxed text-ink-soft">
                {program.whatItIs}
              </p>

              <h3 className="mt-12 font-display text-h3">How it works</h3>
              <ul className="mt-6 space-y-4">
                {program.howItWorks.map((step) => (
                  <li key={step} className="flex gap-4 border-b border-line pb-4">
                    <span
                      className={cn("mt-2 size-1.5 shrink-0 rounded-full", a.dot)}
                      aria-hidden
                    />
                    <span className="text-[0.9375rem] leading-relaxed text-ink-soft">
                      {step}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-5">
              <div className="rounded-3xl border border-line bg-paper-sunken p-8">
                <p className={cn("eyebrow", a.text)}>Who it helps</p>
                <p className="mt-4 text-[1.0625rem] leading-relaxed text-ink">
                  {program.whoItHelps}
                </p>
              </div>
              <div className="rounded-3xl border border-line bg-paper-raised p-8">
                <p className="eyebrow">How it connects to support</p>
                <p className="mt-4 text-[0.9375rem] leading-relaxed text-ink-soft">
                  {program.howItConnects}
                </p>
              </div>
              <div className="rounded-3xl border border-line bg-tint-green p-8">
                <p className="eyebrow">Where it operates</p>
                <p className="mt-4 text-[0.9375rem] leading-relaxed text-ink-soft">
                  Across the Mental Help Foundation network —{" "}
                  {branches.map((b) => b.name).join(", ")} and all five African
                  country branches.
                </p>
                {program.domain ? (
                  <DomainChip
                    domain={program.domain}
                    live={program.siteLive}
                    className="mt-5"
                  />
                ) : null}
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* AngelMinds Academy (or any named part of a program) */}
      {program.includes ? (
        <Section tone="sunken">
          <Container size="wide">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
              <div>
                <span className="inline-flex size-14 items-center justify-center rounded-full bg-tint-green">
                  <GraduationCap
                    className="size-6 text-brand-ink"
                    strokeWidth={2}
                    aria-hidden
                  />
                </span>
                <p className="eyebrow mt-6">Part of {program.name}</p>
                <h2 className="text-h2 text-balance">
                  {program.includes.name}
                </h2>
              </div>
              <div>
                <p className="text-[1.0625rem] leading-relaxed text-ink-soft">
                  {program.includes.summary}
                </p>
                <ul className="mt-7 space-y-3.5">
                  {program.includes.points.map((p) => (
                    <li key={p} className="flex gap-3.5">
                      <Check
                        className="mt-0.5 size-4.5 shrink-0 text-brand"
                        aria-hidden
                      />
                      <span className="text-[0.9375rem] leading-relaxed text-ink-soft">
                        {p}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="mt-7 rounded-2xl border border-line border-l-4 border-l-accent bg-paper-raised p-6 text-[0.9375rem] leading-relaxed text-ink-soft">
                  {program.includes.boundary}
                </p>
              </div>
            </div>
          </Container>
        </Section>
      ) : null}

      {/* Safety and boundaries */}
      {program.safety ? (
        <Section tone={program.includes ? "paper" : "sunken"}>
          <Container size="wide">
            <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
              <div className="flex items-start gap-4">
                <span className="mt-1 inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-tint-blush text-accent">
                  <ShieldAlert className="size-5" aria-hidden />
                </span>
                <div>
                  <p className="eyebrow text-accent">Safety and boundaries</p>
                  <h2 className="mt-1 font-display text-h3">
                    {program.safety.title}
                  </h2>
                </div>
              </div>
              <div>
                <p className="text-[1.0625rem] leading-relaxed text-ink">
                  {program.safety.body}
                </p>

                {program.may && program.mayNot ? (
                  <div className="mt-10 grid gap-5 sm:grid-cols-2">
                    <div className="rounded-2xl border border-line bg-paper-raised p-7">
                      <p className="eyebrow text-brand-ink">We can</p>
                      <ul className="mt-5 space-y-3">
                        {program.may.map((m) => (
                          <li key={m} className="flex gap-3">
                            <Check
                              className="mt-0.5 size-4 shrink-0 text-brand"
                              aria-hidden
                            />
                            <span className="text-sm leading-relaxed text-ink-soft">
                              {m}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-2xl border border-line bg-paper-raised p-7">
                      <p className="eyebrow text-accent">We cannot</p>
                      <ul className="mt-5 space-y-3">
                        {program.mayNot.map((m) => (
                          <li key={m} className="flex gap-3">
                            <X
                              className="mt-0.5 size-4 shrink-0 text-accent"
                              aria-hidden
                            />
                            <span className="text-sm leading-relaxed text-ink-soft">
                              {m}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ) : null}
              </div>
            </div>
          </Container>
        </Section>
      ) : null}

      {/* Connected programs */}
      <Section tone="tint">
        <Container size="wide">
          <SectionHead
            eyebrow="Connected programs"
            title="No program stands alone"
            lede="Support rarely fits inside one program. These are the ones this work connects with most closely."
          />
          <RevealGroup className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((r) => {
              const ra = accentClasses[r.accent];
              return (
                <RevealItem key={r.slug} className="h-full">
                  <Link
                    href={`/programs/${r.slug}`}
                    className="group flex h-full flex-col rounded-2xl border border-line bg-paper-raised p-6 transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-brand-900/[0.08]"
                  >
                    <span className={cn("text-[0.75rem] font-bold", ra.text)}>
                      {r.role}
                    </span>
                    <h3 className="mt-2 font-display text-lg tracking-tight">
                      {r.name}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">
                      {r.kicker}
                    </p>
                    <ArrowUpRight className="mt-4 size-4 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </RevealItem>
              );
            })}
          </RevealGroup>
        </Container>
      </Section>

      {/* CTAs */}
      <Section tone="deep">
        <Container size="narrow" className="text-center">
          <h2 className="text-h2 text-balance">
            Ready to take the next step with {program.name}?
          </h2>
          <ButtonRow className="mt-9 justify-center">
            <Button href="/get-help" size="lg">
              Get support
              <ArrowRight className="size-4" />
            </Button>
            <Button href="/get-involved" size="lg" variant="onDeep">
              Get involved
            </Button>
            {program.domain ? (
              <Button
                href={program.siteLive ? `https://${program.domain}` : "/contact"}
                size="lg"
                variant="onDeep"
                {...(program.siteLive
                  ? { target: "_blank", rel: "noreferrer noopener" }
                  : {})}
              >
                {program.siteLive
                  ? `Visit ${program.domain}`
                  : `${program.domain} — launching soon`}
              </Button>
            ) : null}
          </ButtonRow>
        </Container>
      </Section>
      {faq ? <Faq items={faq} tone="sunken" /> : null}

    </>
  );
}
