import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, Heart, ShieldCheck } from "lucide-react";
import { Button, ButtonRow } from "@/components/ui/Button";
import { Container, Section, SectionHead } from "@/components/ui/Section";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { DonateWidget } from "@/components/ui/DonateWidget";
import { donation, site } from "@/content/site";

export const metadata: Metadata = {
  alternates: { canonical: "/donate" },
  title: "Donate to Support Mental Health",
  description:
    "Give securely to a 501(c)(3) mental health nonprofit. Verified needs, a written use-of-funds plan, restricted-fund controls and evidence of what changed.",
};

const provides = [
  "Access to mental health and substance use resources, and connection to care",
  "Verified Strangers Care responses to hunger, displacement, violence and hardship",
  "Support groups and community education for people struggling in silence",
  "Training and supervision for AngelMinds and mental health first responders",
  "A safe platform for voices to be heard and stories to be shared with consent",
];

const commitments = [
  {
    title: "Verified need",
    body: "Every Strangers Care case is verified through documented, safe sources before any public appeal is made. Where fraud or security risk is elevated, we verify through multiple sources.",
  },
  {
    title: "A specific plan",
    body: "Each campaign publishes what the funds are for, who is responsible for delivery and what closure looks like — before it opens.",
  },
  {
    title: "Reconciliation",
    body: "Funds are held under restricted-fund controls with vendor evidence, reconciliation and reporting. Campaign approval and financial control are separate from program delivery.",
  },
  {
    title: "Dignified storytelling",
    body: "Consent to receive support is separate from consent to be featured. We do not publish location, movement or identifying details that could create retaliation.",
  },
  {
    title: "Honest reporting",
    body: "We report outcomes, not views, events, donations or people trained — including where a referral failed and why.",
  },
  {
    title: "No stigma as leverage",
    body: "We refuse to use addiction stigma, shock or humiliation as a fundraising device.",
  },
];

export default function DonatePage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Donate" }]}
        eyebrow="For donors"
        title="Be the hope in someone's darkest hour"
        image="/img/v2/donate.jpg"
        imageAlt="A child back at school — the outcome a gift makes possible."
        lede="A clear, verified and transparent route from gift to outcome. Give below in under a minute — your donation is processed securely and goes straight to the work."
      >
        <ButtonRow>
          <Button href="#give" size="lg" variant="accent">
            <Heart className="size-4 fill-current" aria-hidden />
            Give now
          </Button>
          <Button href="/programs/strangers-care" size="lg" variant="outline">
            See how Strangers Care works
          </Button>
        </ButtonRow>
      </PageHero>

      {/* ---- The giving surface: one embedded form, side by side with why ---- */}
      <Section id="give" tone="paper">
        <Container size="wide">
          <div className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14">
            <div>
              <SectionHead
                eyebrow="What your donation provides"
                title="Practical help is psychosocial help"
                lede="Safety, food, shelter, transport and social connection can reduce stress and restore agency. Your gift funds the step that makes care reachable."
              />
              <ul className="mt-9 space-y-5">
                {provides.map((p) => (
                  <li key={p} className="flex gap-4 border-b border-line pb-5">
                    <span
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-accent"
                      aria-hidden
                    />
                    <span className="text-[1.0625rem] leading-relaxed text-ink-soft">
                      {p}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-7 flex gap-3 rounded-2xl border border-line bg-tint-green p-5 text-sm leading-relaxed text-ink-soft">
                <ShieldCheck
                  className="mt-0.5 size-5 shrink-0 text-brand-ink"
                  aria-hidden
                />
                <span>
                  Mental Help Foundation is a {site.legal.status} (EIN{" "}
                  {site.legal.ein}). Donations are processed by{" "}
                  {donation.processor}; please confirm deductibility for your own
                  jurisdiction.
                </span>
              </p>
            </div>

            {/* The form card */}
            <Reveal>
              <div className="overflow-hidden rounded-3xl border border-line bg-paper-raised p-5 shadow-lg shadow-brand-900/[0.06] sm:p-7">
                <div className="mb-5 flex items-center gap-3">
                  <span
                    aria-hidden
                    className="inline-flex size-11 items-center justify-center rounded-full bg-sun text-forest-900"
                  >
                    <Heart className="size-5 fill-current" />
                  </span>
                  <div>
                    <h2 className="font-display text-xl tracking-tight text-ink">
                      Make a donation
                    </h2>
                    <p className="text-sm text-ink-muted">
                      One-time or monthly — every amount is used and reported.
                    </p>
                  </div>
                </div>
                <DonateWidget />
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section tone="sunken">
        <Container size="wide">
          <SectionHead
            eyebrow="Donor trust"
            title="What we commit to, every time"
            lede="We will grow without exploiting pain. We will ask for support with clarity, show how resources are used and report honestly."
          />
          <RevealGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {commitments.map((c) => (
              <RevealItem key={c.title}>
                <div className="h-full rounded-2xl border border-line bg-paper-raised p-8">
                  <ShieldCheck
                    className="size-5 text-brand"
                    aria-hidden
                    strokeWidth={1.75}
                  />
                  <h3 className="mt-4 font-display text-lg tracking-tight">
                    {c.title}
                  </h3>
                  <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-soft">
                    {c.body}
                  </p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      <Section tone="deep">
        <Container size="narrow" className="relative z-10 text-center">
          <p className="eyebrow flex flex-col items-center text-brand-300">
            Together, we heal
          </p>
          <h2 className="mt-5 text-h2 text-balance">
            Every donation brings us closer to a world where mental health is
            prioritised and supported.
          </h2>
          <ButtonRow className="mt-10 justify-center">
            <Button href="#give" size="lg" variant="accent">
              <Heart className="size-4 fill-current" aria-hidden />
              Donate now
            </Button>
            <Button href="/partners" size="lg" variant="onDeep">
              Fund a program as a partner
              <ArrowRight className="size-4" />
            </Button>
          </ButtonRow>
        </Container>
      </Section>

      {/* Quiet, honest image of the outcome — after the ask, not during it */}
      <Section tone="paper">
        <Container size="wide">
          <Reveal>
            <div className="relative aspect-16/7 overflow-hidden rounded-3xl">
              <Image
                src="/img/v2/get-involved.jpg"
                alt="Volunteers working together at a community training session."
                fill
                sizes="92vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
