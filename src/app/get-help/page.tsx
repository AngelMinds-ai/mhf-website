import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check, X } from "lucide-react";
import { Container, Section, SectionHead } from "@/components/ui/Section";
import { PageHero } from "@/components/ui/PageHero";
import { CrisisNote } from "@/components/ui/CrisisNote";
import { RegionChooser } from "@/components/ui/RegionChooser";
import { Faq } from "@/components/ui/Faq";
import { getHelpFaq } from "@/content/faq";
import { breadcrumbNode, graph, webPageNode } from "@/lib/schema";
import { EnquiryForm } from "@/components/ui/EnquiryForm";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { accentClasses } from "@/components/ui/accents";
import { programs } from "@/content/programs";
import { handoff, scopeBoundary } from "@/content/site";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  alternates: { canonical: "/get-help" },
  title: "Get Mental Health Support",
  description:
    "Not sure where to start? Talk to a trained non-clinical supporter, get practical help, and be connected onward. In the US, call or text 988 in a crisis.",
};

const can = [
  "Listen without judgment and help you name what is happening",
  "Share accurate, plain-language mental health information",
  "Help you identify trusted people and supports around you",
  "Explain referral options, their limits, eligibility and known cost",
  "Connect you to a partner service with your consent",
  "Check back on whether the contact happened and what is still blocking you",
];

const cannot = [
  "Provide emergency or crisis response",
  "Diagnose a mental health or substance use condition",
  "Prescribe or change medication",
  "Provide psychotherapy or clinical treatment",
  "Guarantee that another provider will accept or is available",
  "Promise confidentiality where safety exceptions apply",
];

const crumbs = [{ label: "Home", href: "/" }, { label: "Get help" }];

const jsonLd = graph(
  [breadcrumbNode(crumbs, "/get-help")],
  webPageNode({
    path: "/get-help",
    name: "Get Mental Health Support",
    description:
      "Not sure where to start? Talk to a trained non-clinical supporter, get practical help, and be connected onward. In the US, call or text 988 in a crisis.",
    hasBreadcrumb: true,
    faq: getHelpFaq,
  }),
);

export default function GetHelpPage() {
  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="For people and families"
        title="A first step that should feel safe"
        image="/img/v2/get-help.jpg"
        imageAlt="A person on a calm phone call — the safe first step."
        lede="Respectful guidance and connection without shame. You decide what you share, who is contacted and what happens next — support is never conditional on telling your story in public."
      >
        <RegionChooser />
      </PageHero>

      <Section tone="sunken">
        <Container size="wide">
          <CrisisNote />
        </Container>
      </Section>

      <Section>
        <Container size="wide">
          <SectionHead
            eyebrow="Be clear about scope"
            title="What we can do — and what we cannot"
            lede="Clear boundaries over exaggerated claims. Knowing the limits up front is part of keeping you safe."
          />

          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-3xl border border-line bg-paper-raised p-8 sm:p-10">
                <p className="eyebrow text-brand-ink">We can</p>
                <ul className="mt-6 space-y-4">
                  {can.map((c) => (
                    <li key={c} className="flex gap-3.5">
                      <Check
                        className="mt-0.5 size-4.5 shrink-0 text-brand"
                        aria-hidden
                      />
                      <span className="text-[0.9375rem] leading-relaxed text-ink-soft">
                        {c}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="h-full rounded-3xl border border-line bg-paper-sunken p-8 sm:p-10">
                <p className="eyebrow text-accent">We cannot</p>
                <ul className="mt-6 space-y-4">
                  {cannot.map((c) => (
                    <li key={c} className="flex gap-3.5">
                      <X
                        className="mt-0.5 size-4.5 shrink-0 text-accent"
                        aria-hidden
                      />
                      <span className="text-[0.9375rem] leading-relaxed text-ink-soft">
                        {c}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <Reveal>
            <p className="mt-10 rounded-2xl border border-line bg-paper-raised p-6 text-xs leading-relaxed text-ink-muted">
              {scopeBoundary}
            </p>
          </Reveal>
        </Container>
      </Section>

      <Section tone="sunken">
        <Container size="wide">
          <SectionHead
            eyebrow="Where to begin"
            title="You can enter anywhere in the pathway"
            lede="Whatever brought you here, the system is designed to connect you onward rather than leave you at the first door."
          />

          <RevealGroup className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {programs.map((p) => {
              const a = accentClasses[p.accent];
              return (
                <RevealItem key={p.slug} className="h-full">
                  <Link
                    href={`/programs/${p.slug}`}
                    className="group flex h-full flex-col rounded-2xl border border-line bg-paper-raised p-7 transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-black/5"
                  >
                    <span className={cn("text-[0.75rem] font-bold", a.text)}>{p.role}</span>
                    <h3 className="mt-3 font-display text-lg tracking-tight">
                      {p.name}
                    </h3>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-soft">
                      {p.kicker}
                    </p>
                    <ArrowUpRight className="mt-5 size-4 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </RevealItem>
              );
            })}
          </RevealGroup>
        </Container>
      </Section>

      <Section>
        <Container size="wide">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
            <div>
              <SectionHead
                eyebrow="What happens after you contact us"
                title="Explain. Choose. Connect. Confirm."
                lede="A referral is not complete because a phone number was shared."
              />
              <ol className="mt-10 space-y-8">
                {handoff.map((h, i) => (
                  <li key={h.verb} className="flex gap-5">
                    <span className="font-display text-2xl leading-none text-brand">
                      0{i + 1}
                    </span>
                    <div className="border-b border-line pb-6">
                      <p className="font-display text-lg tracking-tight">
                        {h.verb}
                      </p>
                      <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-ink-soft">
                        {h.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <EnquiryForm
              subjectPrefix="Support request"
              heading="Tell us what you need"
              note="You control what you share. If you would rather not use a form, email or call us using the details in the footer."
              intents={[
                { value: "support", label: "I need mental health support" },
                { value: "hardship", label: "I am facing hardship or crisis" },
                { value: "addiction", label: "Addiction is affecting my family" },
                { value: "story", label: "I want to share my story" },
              ]}
            />
          </div>
        </Container>
      </Section>
      <Faq items={getHelpFaq} tone="sunken" />

    </>
  );
}
