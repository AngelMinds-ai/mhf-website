import type { Metadata } from "next";
import { ArrowRight, Check } from "lucide-react";
import { Button, ButtonRow } from "@/components/ui/Button";
import { Container, Section, SectionHead } from "@/components/ui/Section";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { allCountryBranches } from "@/content/organization";
import { programs } from "@/content/programs";
import { ambition2032, choices, messages, site } from "@/content/site";

export const metadata: Metadata = {
  alternates: { canonical: "/strategic-plan" },
  title: "Strategic Plan 2026\u20132032",
  description:
    "Our seven-year framework: goals, objectives and accountability rules across two primary branches, six countries and six Foundation-wide programs.",
};

const decisionTest = [
  "Does it advance a defined strategic outcome?",
  "Does it protect dignity, safety and rights?",
  "Is it locally relevant and legally compliant?",
  "Is there a credible referral or escalation pathway?",
  "Can we fund, supervise and measure it responsibly?",
  "Does it strengthen rather than fragment the six-program ecosystem?",
];

const contents = [
  {
    part: "Part I",
    title: "Strategy and evidence",
    items: [
      "Leadership statement and executive summary",
      "Strategic narrative, core offer and message house",
      "Evidence foundation and the WHO/IASC MHPSS model",
      "Organisation identity, context, need and situation analysis",
      "Theory of change and results framework",
    ],
  },
  {
    part: "Part II",
    title: "The programs",
    items: programs.map((p) => `${p.name} — ${p.role}`),
  },
  {
    part: "Part III",
    title: "Systems and delivery",
    items: [
      "How the programs connect",
      "Care navigation, referral and clinical integration",
      "Monitoring, evaluation, research and learning",
      "Organisational excellence and sustainability",
      "Country strategy framework and cross-cutting commitments",
    ],
  },
  {
    part: "Part IV",
    title: "Governance and growth",
    items: [
      "Operating model and people strategy",
      "Safeguarding, clinical governance and ethics",
      "Technology, data, cybersecurity and AI governance",
      "Brand, media and public trust",
      "Resource mobilisation and financial sustainability",
      "Implementation roadmap, performance, risk and success measures",
    ],
  },
];

export default function StrategicPlanPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Strategic plan" },
        ]}
        eyebrow={site.planEdition}
        title={`A seven-year framework for connected, dignified and measurable impact`}
        image="/img/v2/strategic-plan-hero.jpg"
        imageAlt="A team planning together around notes and charts."
        lede="The Master Edition integrates the Foundation's programs, a WHO- and IASC-informed mental health and psychosocial support framework, a clearer public offer, a stronger fundraising and communications strategy, and detailed safeguards for Strangers Care."
      >
        <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Planning period", "July 2026 – December 2032"],
            ["Geographic scope", "2 branches · 6 countries"],
            ["Core programs", "6 connected programs"],
            ["Approval authority", "Board of Directors"],
          ].map(([k, v]) => (
            <div
              key={k}
              className="rounded-2xl border border-line bg-paper-raised p-7"
            >
              <dt className="eyebrow">{k}</dt>
              <dd className="mt-3 font-display text-xl leading-snug tracking-tight text-ink">
                {v}
              </dd>
            </div>
          ))}
        </dl>
      </PageHero>

      <Section>
        <Container size="wide">
          <div className="grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
            <div>
              <SectionHead
                eyebrow="How to use this plan"
                title="One strategy, translated into accountable action"
                lede="The strategic plan is a decision-making framework, not a shelf document. It guides budgets, country plans, fundraising, partnership agreements, program design, staffing, technology development, public communication and performance reporting."
              />
              <ul className="mt-10 space-y-4">
                {[
                  "Country teams define the local problem, priority populations, languages, service map and legal requirements.",
                  "Program leads convert global standards into annual workplans, budgets, staffing and measurable milestones.",
                  "BridgeMinds partners establish clear referral, safeguarding, data-sharing and accountability agreements.",
                  "MindFru features proceed only through responsible AI, privacy, clinical safety and user-value gates.",
                  "Strangers Care campaigns proceed only after verification, informed consent, safeguarding and financial-control review.",
                ].map((t) => (
                  <li key={t} className="flex gap-3.5">
                    <Check
                      className="mt-0.5 size-4.5 shrink-0 text-brand"
                      aria-hidden
                    />
                    <span className="text-[0.9375rem] leading-relaxed text-ink-soft">
                      {t}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <Reveal>
              <div className="rounded-3xl border border-line bg-paper-sunken p-8 sm:p-10">
                <p className="eyebrow text-brand-ink">Decision test</p>
                <p className="mt-3 text-sm text-ink-muted">
                  Before approving any activity, ask:
                </p>
                <ol className="mt-7 space-y-5">
                  {decisionTest.map((d, i) => (
                    <li key={d} className="flex gap-4">
                      <span className="font-display text-lg leading-none text-brand">
                        {i + 1}
                      </span>
                      <span className="text-[0.9375rem] leading-relaxed text-ink-soft">
                        {d}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section tone="sunken">
        <Container size="wide">
          <SectionHead
            eyebrow="Five messages"
            title="One brand story, many program expressions"
            lede="Mental health support that starts where life happens — and connects people to what comes next."
          />
          <RevealGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {messages.map((m) => (
              <RevealItem key={m.n}>
                <div className="h-full rounded-2xl border border-line bg-paper-raised p-7">
                  <p className="font-display text-2xl leading-none text-brand">
                    {m.n}
                  </p>
                  <h3 className="mt-4 font-display text-lg leading-snug tracking-tight">
                    {m.headline}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                    {m.body}
                  </p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      <Section>
        <Container size="wide">
          <SectionHead
            eyebrow="Contents"
            title="What the Master Edition covers"
          />
          <RevealGroup className="mt-12 grid gap-5 md:grid-cols-2">
            {contents.map((c) => (
              <RevealItem key={c.part} className="h-full">
                <div className="h-full rounded-3xl border border-line bg-paper-raised p-8">
                  <p className="eyebrow text-brand-ink">{c.part}</p>
                  <h3 className="mt-3 text-h3">{c.title}</h3>
                  <ul className="mt-6 space-y-2.5">
                    {c.items.map((i) => (
                      <li
                        key={i}
                        className="flex gap-3 text-[0.9375rem] leading-relaxed text-ink-soft"
                      >
                        <span
                          className="mt-2 size-1 shrink-0 rounded-full bg-line-strong"
                          aria-hidden
                        />
                        {i}
                      </li>
                    ))}
                  </ul>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      <Section tone="deep" className="grain">
        <Container size="wide" className="relative z-10">
          <SectionHead
            tone="deep"
            eyebrow="2032 ambition"
            title="Definition of portfolio success"
            lede="A person should be able to enter through any program and, with consent, move toward the right combination of information, human support, social stabilisation, addiction services, partner resources and professional care."
          />
          <RevealGroup className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ambition2032.map((a) => (
              <RevealItem key={a.word} className="h-full">
                <div className="h-full rounded-2xl border border-deep-line bg-white/[0.03] p-6">
                  <p className="font-display text-xl tracking-tight text-brand-300">
                    {a.word}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-on-deep-muted">
                    {a.body}
                  </p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      <Section>
        <Container size="wide">
          <div className="grid gap-5 lg:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-3xl border border-line bg-paper-raised p-8 sm:p-10">
                <p className="eyebrow text-brand-ink">We choose</p>
                <ul className="mt-6 space-y-3.5">
                  {choices.choose.map((c) => (
                    <li
                      key={c}
                      className="text-[0.9375rem] leading-relaxed text-ink-soft"
                    >
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="h-full rounded-3xl border border-line bg-paper-sunken p-8 sm:p-10">
                <p className="eyebrow text-accent">We refuse</p>
                <ul className="mt-6 space-y-3.5">
                  {choices.refuse.map((c) => (
                    <li
                      key={c}
                      className="text-[0.9375rem] leading-relaxed text-ink-soft"
                    >
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <Reveal>
            <div className="mt-14 rounded-[2rem] border border-line bg-paper-sunken p-10 text-center sm:p-14">
              <h2 className="text-h2 text-balance">
                Request the full Master Edition
              </h2>
              <p className="mx-auto mt-5 max-w-2xl text-lede text-ink-soft">
                The complete 149-page document — including the KPI dictionary,
                practice standards, safeguarding annexes and the responsible-AI
                standard — is shared with partners, funders and country teams on
                request.
              </p>
              <ButtonRow className="mt-9 justify-center">
                <Button href="/contact" size="lg">
                  Request the document
                  <ArrowRight className="size-4" />
                </Button>
                <Button href="/our-network" size="lg" variant="outline">
                  Our network
                </Button>
              </ButtonRow>
              <p className="mt-8 text-xs text-ink-muted">
                Across the network:{" "}
                {allCountryBranches.map((c) => c.name).join(" · ")}
              </p>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
