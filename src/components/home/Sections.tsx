import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  HandHeart,
  Heart,
  LifeBuoy,
  Handshake,
  ShieldCheck,
  FileCheck2,
  UserCheck,
  Scale,
} from "lucide-react";
import { Button, ButtonRow } from "@/components/ui/Button";
import { Container, Section, SectionHead } from "@/components/ui/Section";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { ProgramCard } from "@/components/ui/ProgramCard";
import {
  entryPrinciple,
  howProgramsConnect,
  programs,
  programsHeading,
} from "@/content/programs";
import { foundation } from "@/content/organization";
import { donation } from "@/content/site";

/* ------------------------------------------------------------------ *
 * 2. Who we are — short
 * ------------------------------------------------------------------ */
export function WhoWeAre() {
  return (
    <Section tone="sunken">
      <Container size="wide">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <p className="eyebrow rule">Who we are</p>
            <h2 className="text-h2 text-balance">
              A global mental health nonprofit built around one idea: support
              should be reachable.
            </h2>
            <div className="mt-6 space-y-4 text-[1.0625rem] leading-relaxed text-ink-soft">
              <p>
                {foundation.name} works where mental health actually lives — in
                homes, communities, schools, workplaces and places of worship.
                We create understanding, connect people with trained human
                support, help remove the pressures that make recovery
                impossible, and link people to the services they need.
              </p>
              <p className="font-medium text-ink">
                We can&apos;t help everyone, but everyone can help someone.
              </p>
            </div>
            <ButtonRow className="mt-8">
              <Button href="/about" variant="outline">
                About the Foundation
                <ArrowRight className="size-4" />
              </Button>
            </ButtonRow>
          </div>
          <Reveal>
            <div className="relative aspect-4/3 overflow-hidden rounded-2xl shadow-sm">
              <Image
                src="/img/v2/about-hero.jpg"
                alt="Friends celebrating together outdoors."
                fill
                sizes="(min-width: 1024px) 34rem, 92vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}

/* ------------------------------------------------------------------ *
 * 7. Foundation-wide programs
 * ------------------------------------------------------------------ */
export function ProgramsSection() {
  return (
    <Section id="programs" tone="paper">
      <Container size="wide">
        <SectionHead
          align="center"
          eyebrow="Foundation-wide programs"
          title={programsHeading}
          lede="Every program operates across the whole Foundation network — Mental Help America, Mental Help Africa and all five African country branches. Local delivery is adapted to language, culture and law."
        />
        <RevealGroup className="mt-14 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3">
          {programs.map((p) => (
            <RevealItem key={p.slug} className="h-full">
              <ProgramCard program={p} />
            </RevealItem>
          ))}
        </RevealGroup>
        <div className="mt-10 flex justify-center">
          <Button href="/programs" variant="outline" size="lg">
            All programs
            <ArrowRight className="size-4" />
          </Button>
        </div>
      </Container>
    </Section>
  );
}

/* ------------------------------------------------------------------ *
 * 8. How the programs connect
 * ------------------------------------------------------------------ */
export function HowItConnects() {
  return (
    <Section id="how-it-connects" tone="tint">
      <Container size="wide">
        <SectionHead
          eyebrow="How it works together"
          title="One connected support ecosystem"
          lede={entryPrinciple}
        />
        <RevealGroup className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {howProgramsConnect.map((step, i) => (
            <RevealItem key={step.title} className="h-full">
              <div className="flex h-full flex-col rounded-2xl border border-line bg-paper-raised p-6">
                <span className="inline-flex size-9 items-center justify-center rounded-full bg-tint-green text-[0.8125rem] font-bold text-brand-ink">
                  {i + 1}
                </span>
                <h3 className="mt-4 font-display text-lg leading-snug tracking-tight text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">
                  {step.body}
                </p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </Section>
  );
}

/* ------------------------------------------------------------------ *
 * 9. Get help / Get involved / Partner / Donate
 * ------------------------------------------------------------------ */
const actions = [
  {
    href: "/get-help",
    icon: LifeBuoy,
    label: "Get help",
    title: "A first step that should feel safe",
    body: "Choose your region and we will point you to support near you. You decide what you share and what happens next.",
    cta: "Find support",
    image: "/img/v2/get-help.jpg",
    imageAlt: "A person on a calm phone call.",
  },
  {
    href: "/get-involved",
    icon: HandHeart,
    label: "Get involved",
    title: "Become part of the support",
    body: "Train as an AngelMind, volunteer with a branch, or advocate in your own community — with clear boundaries and real supervision.",
    cta: "Join us",
    image: "/img/v2/get-involved.jpg",
    imageAlt: "Volunteers engaged in a training workshop.",
  },
  {
    href: "/partners",
    icon: Handshake,
    label: "Partner with us",
    title: "Build a complete support pathway",
    body: "Join BridgeMinds Alliance as a service partner, or apply to join the Mental Help Africa network.",
    cta: "Explore partnership",
    image: "/img/v2/program-bridgeminds.jpg",
    imageAlt: "Two organisations' staff shaking hands across a table.",
  },
];

export function ActRow() {
  return (
    <Section tone="sunken">
      <Container size="wide">
        <SectionHead
          eyebrow="Take a next step"
          title="However you arrived, there is something you can do"
        />
        <RevealGroup className="mt-12 grid gap-5 md:grid-cols-3">
          {actions.map((a) => (
            <RevealItem key={a.href} className="h-full">
              <Link
                href={a.href}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-paper-raised transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-900/[0.08]"
              >
                <div className="relative aspect-16/10 overflow-hidden">
                  <Image
                    src={a.image}
                    alt={a.imageAlt}
                    fill
                    sizes="(min-width: 768px) 30rem, 92vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <p className="inline-flex items-center gap-2 text-[0.8125rem] font-bold text-brand-ink">
                    <a.icon className="size-4" aria-hidden />
                    {a.label}
                  </p>
                  <h3 className="mt-2 font-display text-2xl tracking-tight text-ink">
                    {a.title}
                  </h3>
                  <p className="mt-3 flex-1 text-[0.9375rem] leading-relaxed text-ink-soft">
                    {a.body}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-brand-ink">
                    {a.cta}
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>

        {/* Donate — the warm band, no imagery competing at the ask */}
        <Reveal>
          <div className="mt-6 grid items-center gap-8 rounded-3xl bg-sun p-8 text-forest-900 sm:p-12 lg:grid-cols-[1.3fr_auto]">
            <div>
              <p className="inline-flex items-center gap-2 text-[0.8125rem] font-bold">
                <Heart className="size-4 fill-current" aria-hidden />
                Donate
              </p>
              <h3 className="mt-3 font-display text-h2 text-balance">
                Be the reason someone takes the next safe step
              </h3>
              <p className="mt-4 max-w-2xl text-lede opacity-85">
                Verified needs, a specific plan, transparent use of funds and
                evidence of what changed.
              </p>
            </div>
            <ButtonRow>
              <Button
                href={donation.ctaHref}
                size="lg"
                className="bg-forest-900 text-white hover:bg-forest-800"
                variant="ghost"
              >
                <Heart className="size-4 fill-current" aria-hidden />
                Donate now
                <ArrowRight className="size-4" />
              </Button>
            </ButtonRow>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}

/* ------------------------------------------------------------------ *
 * 10. Trust, safeguarding and accountability
 * ------------------------------------------------------------------ */
const trust = [
  {
    icon: ShieldCheck,
    title: "Safeguarding first",
    body: "Protection of children, survivors, people in crisis, displaced communities, volunteers and staff is a condition of every program, in every branch.",
  },
  {
    icon: UserCheck,
    title: "Trained and supervised support",
    body: "Every AngelMind is trained, certified and supervised through AngelMinds Academy before a single supportive conversation — and their non-clinical boundaries are explicit.",
  },
  {
    icon: FileCheck2,
    title: "Accountable use of funds",
    body: "Funds are held under restricted-fund controls with vendor evidence, reconciliation and reporting. Campaign approval is separate from program delivery.",
  },
  {
    icon: Scale,
    title: "Honest reporting",
    body: "We report outcomes rather than vanity metrics — including where a referral failed and why. Consent to receive support is always separate from consent to be featured.",
  },
];

export function TrustSection() {
  return (
    <Section id="trust" tone="paper">
      <Container size="wide">
        <SectionHead
          eyebrow="Trust and accountability"
          title="The standards behind every conversation"
          lede="We would rather say clearly what we cannot do than promise something we cannot deliver safely."
        />
        <RevealGroup className="mt-12 grid gap-5 sm:grid-cols-2">
          {trust.map((t) => (
            <RevealItem key={t.title} className="h-full">
              <div className="flex h-full gap-5 rounded-2xl border border-line bg-paper-raised p-7">
                <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-tint-green">
                  <t.icon
                    className="size-5 text-brand-ink"
                    strokeWidth={2}
                    aria-hidden
                  />
                </span>
                <div>
                  <h3 className="font-display text-xl tracking-tight text-ink">
                    {t.title}
                  </h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-soft">
                    {t.body}
                  </p>
                </div>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
        <ButtonRow className="mt-10">
          <Button href="/about#safeguarding" variant="outline">
            Safeguarding and governance
            <ArrowRight className="size-4" />
          </Button>
          <Button href="/strategic-plan" variant="ghost">
            Read the strategic plan
          </Button>
        </ButtonRow>
      </Container>
    </Section>
  );
}
