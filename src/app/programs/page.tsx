import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Button, ButtonRow } from "@/components/ui/Button";
import { Container, Section, SectionHead } from "@/components/ui/Section";
import { PageHero } from "@/components/ui/PageHero";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { ProgramCard } from "@/components/ui/ProgramCard";
import {
  entryPrinciple,
  howProgramsConnect,
  programs,
  programsHeading,
} from "@/content/programs";
import { branches } from "@/content/organization";

export const metadata: Metadata = {
  alternates: { canonical: "/programs" },
  title: "Our Six Mental Health Programs",
  description:
    "My Mental Health, AngelMinds, Strangers Care, HelpMe2, BridgeMinds Alliance and MindFru \u2014 six programs that connect one person to a full support pathway.",
};

export default function ProgramsPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Programs" }]}
        eyebrow="Foundation-wide programs"
        title={programsHeading}
        lede="Each program does one thing well. Together they form a single support ecosystem, and every one of them operates across the whole Foundation network."
        image="/img/v2/program-my-mental-health.jpg"
        imageAlt="A woman recording community education content on her phone."
        image2="/img/v2/program-helpme2.jpg"
        image2Alt="A recovery support circle meeting together."
      />

      <Section>
        <Container size="wide">
          <RevealGroup className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3">
            {programs.map((p) => (
              <RevealItem key={p.slug} className="h-full">
                <ProgramCard program={p} />
              </RevealItem>
            ))}
          </RevealGroup>

          <p className="mx-auto mt-12 max-w-3xl rounded-2xl border border-line bg-tint-green p-6 text-center text-[0.9375rem] leading-relaxed text-ink-soft">
            <span className="font-bold text-ink">Where they operate. </span>
            All six programs run across the Mental Help Foundation network —{" "}
            {branches.map((b) => b.name).join(" and ")}, including all five
            African country branches. Delivery is adapted locally; the program is
            never absent.
          </p>
        </Container>
      </Section>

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

      <Section tone="deep">
        <Container size="narrow" className="text-center">
          <h2 className="text-h2 text-balance">
            Find the support that fits your situation
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lede text-on-deep-muted">
            You do not need to know which program you need. Tell us what is
            happening and we will help you find the right door.
          </p>
          <ButtonRow className="mt-9 justify-center">
            <Button href="/get-help" size="lg">
              Get support
              <ArrowRight className="size-4" />
            </Button>
            <Button href="/our-network" size="lg" variant="onDeep">
              See our network
            </Button>
          </ButtonRow>
        </Container>
      </Section>
    </>
  );
}
