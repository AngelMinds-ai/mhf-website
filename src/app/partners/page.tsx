import type { Metadata } from "next";
import Image from "next/image";
import { Container, Section, SectionHead } from "@/components/ui/Section";
import { PageHero } from "@/components/ui/PageHero";
import { EnquiryForm } from "@/components/ui/EnquiryForm";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { africaNetworkNote, africaBranchEntity } from "@/content/organization";

export const metadata: Metadata = {
  alternates: { canonical: "/partners" },
  title: "Partner With Us: BridgeMinds",
  description:
    "Refer, co-deliver or co-fund with BridgeMinds Alliance. We screen for legal standing, safeguarding and service scope before any partnership is signed.",
};

const stages = [
  {
    n: "01",
    title: "Due diligence",
    body: "We screen a small number of high-value partners rather than announcing a large network. Legal standing, safeguarding capability, service scope and track record are reviewed before anything is signed.",
  },
  {
    n: "02",
    title: "Agreement",
    body: "Every agreement defines referral responsibilities, safeguarding duties, data-sharing basis, feedback obligations and how disputes and incidents are handled.",
  },
  {
    n: "03",
    title: "Referral and delivery",
    body: "Warm referrals move in both directions against a live, country-specific service map. We never promise acceptance, availability or outcomes controlled by another provider.",
  },
  {
    n: "04",
    title: "Review and learning",
    body: "We measure active partners, response time, completion, coverage and joint outcomes — and expand only when referral quality and accountability are demonstrated.",
  },
];

const offer = [
  {
    title: "Community reach",
    body: "Access to trusted community networks and culturally reviewed communication across six countries.",
  },
  {
    title: "Coordinated referrals",
    body: "A documented handoff standard, consent management and closed-loop feedback rather than a passed phone number.",
  },
  {
    title: "Workforce development",
    body: "AngelMinds training pathways that grow local, supervised, non-clinical support capacity around your services.",
  },
  {
    title: "Humanitarian support",
    body: "Strangers Care case management for the material barriers that keep people from reaching your service at all.",
  },
  {
    title: "Professional technology",
    body: "Staged MindFru collaboration for authorised clinicians, under responsible-AI, privacy and clinical-safety gates.",
  },
  {
    title: "Joint learning",
    body: "Shared evidence, outcome review and honest reporting on what worked and what did not.",
  },
];

export default function PartnersPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Partner with us" }]}
        eyebrow="BridgeMinds Alliance"
        title="A disciplined collaboration platform"
        image="/img/v2/program-bridgeminds.jpg"
        imageAlt="Two professionals from different organisations shaking hands."
        lede="BridgeMinds turns partnership into practical access. It coordinates referrals, shared resources, joint programs, technical expertise and co-funded responses that no single institution could deliver alone."
      />

      <Section>
        <Container size="wide">
          <SectionHead
            eyebrow="What partners get"
            title="Reach, coordination and evidence"
          />
          <RevealGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {offer.map((o) => (
              <RevealItem key={o.title}>
                <div className="h-full rounded-2xl border border-line bg-paper-raised p-8">
                  <h3 className="font-display text-lg tracking-tight">
                    {o.title}
                  </h3>
                  <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-soft">
                    {o.body}
                  </p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      <Section tone="sunken">
        <Container size="wide">
          <div className="grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
            <div>
              <SectionHead
                eyebrow="How partnership works"
                title="Four stages, no shortcuts"
                lede="Partners do not receive referrals without clear responsibility and feedback."
              />
              <ol className="mt-10 space-y-8">
                {stages.map((s) => (
                  <li key={s.n} className="flex gap-5">
                    <span className="font-display text-2xl leading-none text-brand">
                      {s.n}
                    </span>
                    <div className="border-b border-line pb-6">
                      <p className="font-display text-lg tracking-tight">
                        {s.title}
                      </p>
                      <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-ink-soft">
                        {s.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
              <Reveal>
                <div
                  id="africa-network"
                  className="mt-10 rounded-2xl border border-line bg-tint-green p-7"
                >
                  <p className="eyebrow">Two different things</p>
                  <h3 className="mt-2 font-display text-xl tracking-tight text-ink">
                    BridgeMinds partnership vs joining the Mental Help Africa
                    network
                  </h3>
                  <dl className="mt-5 space-y-4 text-sm leading-relaxed">
                    <div>
                      <dt className="font-bold text-ink">
                        BridgeMinds Alliance partnership
                      </dt>
                      <dd className="mt-1 text-ink-soft">
                        Any organisation, anywhere in the Foundation network, can
                        become a BridgeMinds service partner — agreeing referral,
                        safeguarding, data-sharing and feedback standards so people
                        receive one joined-up pathway. This is a service
                        relationship, not membership of a branch.
                      </dd>
                    </div>
                    <div>
                      <dt className="font-bold text-ink">
                        Joining the {africaBranchEntity.name} network
                      </dt>
                      <dd className="mt-1 text-ink-soft">{africaNetworkNote}</dd>
                    </div>
                  </dl>
                  <p className="mt-5 text-xs font-medium text-ink-muted">
                    Applications to join the network are made through{" "}
                    {africaBranchEntity.domain}.
                  </p>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.1}>
              <div className="relative aspect-4/5 overflow-hidden rounded-[2rem] border border-line">
                <Image
                  src="/img/v2/program-bridgeminds.jpg"
                  alt="Two organisations' staff shaking hands across a meeting table."
                  fill
                  sizes="(min-width: 1024px) 36rem, 90vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section>
        <Container size="narrow">
          <SectionHead
            align="center"
            eyebrow="Start a conversation"
            title="Tell us where the gap is"
            lede="Shelters, clinics, refugee organisations, universities, faith institutions, treatment providers, state bodies and funders are all part of the alliance."
            className="mb-12"
          />
          <EnquiryForm
            subjectPrefix="Partnership enquiry"
            heading="Partnership enquiry"
            intents={[
              { value: "service", label: "We provide a service" },
              { value: "funder", label: "We are a funder" },
              { value: "institution", label: "We are an institution or state body" },
              { value: "media", label: "We are a media or creator partner" },
            ]}
          />
        </Container>
      </Section>
    </>
  );
}
