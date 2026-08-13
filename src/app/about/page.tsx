import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Button, ButtonRow } from "@/components/ui/Button";
import { Container, Section, SectionHead } from "@/components/ui/Section";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { HowItConnects, TrustSection } from "@/components/home/Sections";
import {
  handoff,
  scopeBoundary,
  sharedSystems,
  site,
  values,
} from "@/content/site";

export const metadata: Metadata = {
  title: "About the Foundation",
  description:
    "Mental Help Foundation is a global mental health nonprofit working through two primary branches — Mental Help America and Mental Help Africa — with six Foundation-wide programs.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
        eyebrow="The human truth behind this plan"
        title="Sometimes mental health support begins with a meal."
        image="/img/v2/about-hero.jpg"
        imageAlt="A warm community gathering outdoors."
        image2="/img/v2/program-angelminds.jpg"
        image2Alt="Two people in calm conversation on a bench."
        lede="A safe place to sleep. A bus ticket to a clinic. A phone call answered without judgment. A way out of a violent home. School supplies for a displaced child. Or a stranger deciding that another stranger's life is worth showing up for."
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="rounded-3xl border border-line bg-paper-raised p-8">
            <p className="eyebrow">Motto</p>
            <p className="mt-4 font-display text-2xl leading-snug tracking-tight text-ink">
              “{site.secondMotto}”
            </p>
          </div>
          <div className="rounded-3xl border border-line bg-paper-raised p-8">
            <p className="eyebrow">Mission ethic</p>
            <p className="mt-4 font-display text-2xl leading-snug tracking-tight text-ink">
              “{site.motto}”
            </p>
          </div>
        </div>
      </PageHero>

      <Section>
        <Container size="wide">
          <div className="grid gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
            <div>
              <SectionHead
                eyebrow="Who we are"
                title="An integrated mental health and psychosocial action network"
              />
              <div className="mt-7 space-y-5 text-[1.0625rem] leading-relaxed text-ink-soft">
                <p>
                  The Mental Help Foundation exists because emotional suffering
                  rarely arrives alone. It arrives with circumstances, systems,
                  losses and barriers. Our work is to make the first step easier,
                  the next step clearer and the path to care more connected.
                </p>
                <p className="text-ink">{site.positioning}</p>
                <p>
                  We organise six Foundation-wide programs as one connected ecosystem: public understanding,
                  trusted community contact, psychosocial stabilisation,
                  addiction response, coordinated partnerships and strengthened
                  professional care.
                </p>
              </div>

              <dl className="mt-10 grid gap-6 border-t border-line pt-8 sm:grid-cols-2">
                <div>
                  <dt className="eyebrow text-ink-muted">Planning period</dt>
                  <dd className="mt-2 text-[0.9375rem] text-ink-soft">
                    July 2026 through December 2032
                  </dd>
                </div>
                <div>
                  <dt className="eyebrow text-ink-muted">Geographic scope</dt>
                  <dd className="mt-2 text-[0.9375rem] text-ink-soft">
                    Mental Help America (United States) and Mental Help Africa
                    (South Africa, Ghana, Kenya, Nigeria and Cameroon)
                  </dd>
                </div>
                <div>
                  <dt className="eyebrow text-ink-muted">Legal status</dt>
                  <dd className="mt-2 text-[0.9375rem] text-ink-soft">
                    {site.legal.status} · EIN {site.legal.ein}
                  </dd>
                </div>
                <div>
                  <dt className="eyebrow text-ink-muted">Approval authority</dt>
                  <dd className="mt-2 text-[0.9375rem] text-ink-soft">
                    Board of Directors, with quarterly management review
                  </dd>
                </div>
              </dl>
            </div>

            <Reveal>
              <div className="relative aspect-4/5 overflow-hidden rounded-[2rem] border border-line">
                <Image
                  src="/img/collaboration-hands.jpg"
                  alt="Hands joined over a table during a partnership meeting."
                  fill
                  sizes="(min-width: 1024px) 36rem, 90vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section tone="sunken">
        <Container size="wide">
          <SectionHead
            eyebrow="Our values"
            title="Compassion · Clarity · Dignity · Evidence · Accountability"
          />
          <RevealGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {values.map((v) => (
              <RevealItem key={v.name}>
                <div className="h-full rounded-2xl border border-line bg-paper-raised p-7">
                  <h3 className="font-display text-lg tracking-tight text-brand-ink">
                    {v.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                    {v.body}
                  </p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      <HowItConnects />

      <Section id="safeguarding">
        <Container size="wide">
          <SectionHead
            eyebrow="Safeguarding, governance and ethics"
            title="The infrastructure that makes trust possible"
            lede="A program may have its own identity and audience, but it may not create separate safety standards, databases, fundraising rules or referral practices without global approval."
          />

          <RevealGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {sharedSystems.map((s) => (
              <RevealItem key={s.name}>
                <div className="h-full rounded-2xl border border-line bg-paper-raised p-8">
                  <h3 className="font-display text-lg tracking-tight">
                    {s.name}
                  </h3>
                  <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-soft">
                    {s.body}
                  </p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>

          <div className="mt-14 grid gap-5 lg:grid-cols-[1.3fr_1fr]">
            <Reveal>
              <div className="h-full rounded-3xl border border-line bg-paper-sunken p-8 sm:p-10">
                <p className="eyebrow text-brand-ink">The handoff standard</p>
                <h3 className="mt-4 text-h3">
                  A referral is not complete because a phone number was shared
                </h3>
                <ol className="mt-8 grid gap-6 sm:grid-cols-2">
                  {handoff.map((h, i) => (
                    <li key={h.verb}>
                      <p className="font-display text-xl leading-none text-brand">
                        0{i + 1}
                      </p>
                      <p className="mt-3 font-semibold">{h.verb}</p>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                        {h.body}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="h-full rounded-3xl border border-accent/30 bg-accent/[0.06] p-8 sm:p-10">
                <p className="eyebrow text-accent">Scope boundary</p>
                <p className="mt-4 text-[1.0625rem] leading-relaxed text-ink-soft">
                  {scopeBoundary}
                </p>
                <ButtonRow className="mt-8">
                  <Button href="/get-help" variant="outline">
                    What we can and cannot do
                    <ArrowRight className="size-4" />
                  </Button>
                </ButtonRow>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>


      <TrustSection />

      <Section>
        <Container size="wide">
          <div className="rounded-[2rem] border border-line bg-paper-sunken p-10 text-center sm:p-14">
            <p className="eyebrow flex flex-col items-center text-brand-ink">
              Strategic plan {site.planPeriod}
            </p>
            <h2 className="mt-4 text-h2 text-balance">
              A decision-making framework, not a shelf document
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lede text-ink-soft">
              The plan guides budgets, country plans, fundraising, partnership
              agreements, program design, staffing, technology development,
              public communication and performance reporting.
            </p>
            <ButtonRow className="mt-9 justify-center">
              <Button href="/strategic-plan" size="lg">
                Read the plan summary
                <ArrowRight className="size-4" />
              </Button>
              <Button href="/contact" size="lg" variant="outline">
                Request the full document
              </Button>
            </ButtonRow>
          </div>
        </Container>
      </Section>
    </>
  );
}
