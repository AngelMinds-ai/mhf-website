import type { Metadata } from "next";
import Image from "next/image";
import { BookOpen, HeartHandshake, Megaphone, Users } from "lucide-react";
import { Container, Section, SectionHead } from "@/components/ui/Section";
import { PageHero } from "@/components/ui/PageHero";
import { EnquiryForm } from "@/components/ui/EnquiryForm";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { CrisisNote } from "@/components/ui/CrisisNote";

export const metadata: Metadata = {
  alternates: { canonical: "/get-involved" },
  title: "Volunteer & Get Involved",
  description:
    "Train as an AngelMind, volunteer with a program, fundraise or campaign with us. Supervised roles, clear boundaries and training before any conversation.",
};

const routes = [
  {
    icon: HeartHandshake,
    title: "Become an AngelMind",
    body: "Train as a trusted first human connection in your community: listening, basic mental health education, risk recognition and safe referral. Training is blended, assessed and supervised — and it is an organisational credential, not a clinical licence.",
    proof: ["Blended cohorts", "Observed practice", "Supervision access"],
  },
  {
    icon: Users,
    title: "Volunteer with a country team",
    body: "Support campaigns, community education, events, translation, service mapping and case follow-up. Every volunteer role has a defined scope, a named supervisor and an escalation route.",
    proof: ["Defined scope", "Named supervisor", "Escalation route"],
  },
  {
    icon: Megaphone,
    title: "Advocate and share",
    body: "Carry the five messages into your school, workplace, faith community or feed. We provide culturally reviewed material so awareness always ends with a safe action rather than a dead end.",
    proof: ["Reviewed material", "Safe calls to action"],
  },
  {
    icon: BookOpen,
    title: "Share your story",
    body: "Lived experience changes what people believe is possible. Storytelling is voluntary, consent is separate from any support you receive, and you keep control over privacy, edits and withdrawal.",
    proof: ["Informed consent", "Right to withdraw", "Post-publication support"],
  },
];

export default function GetInvolvedPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Get involved" }]}
        eyebrow="For volunteers and advocates"
        title="A little help can make a big change"
        image="/img/v2/get-involved.jpg"
        imageAlt="Volunteers in a training workshop."
        lede="Training local community members as mental health advocates empowers them to support their peers and identify early signs of distress. Small actions, combined, change outcomes for whole communities."
      />

      <Section>
        <Container size="wide">
          <RevealGroup className="grid gap-5 md:grid-cols-2">
            {routes.map(({ icon: Icon, ...r }) => (
              <RevealItem key={r.title} className="h-full">
                <div className="flex h-full flex-col rounded-3xl border border-line bg-paper-raised p-8 sm:p-10">
                  <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-brand/10 text-brand-ink">
                    <Icon className="size-6" aria-hidden />
                  </span>
                  <h2 className="mt-6 text-h3">{r.title}</h2>
                  <p className="mt-4 flex-1 text-[0.9375rem] leading-relaxed text-ink-soft">
                    {r.body}
                  </p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {r.proof.map((p) => (
                      <li
                        key={p}
                        className="rounded-full bg-tint-green px-3 py-1 text-[0.75rem] font-bold text-brand-ink"
                      >
                        {p}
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
          <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem] border border-deep-line">
                <Image
                  src="/img/volunteers-donation.jpg"
                  alt="Volunteers holding a make-a-donation placard."
                  fill
                  sizes="(min-width: 1024px) 42rem, 90vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
            <div>
              <SectionHead
                tone="deep"
                eyebrow="Our commitment to you"
                title="Belonging, purpose and standards"
                lede="We refuse to train volunteers without supervision and referral systems. If we cannot supervise a role safely, we will not create it."
              />
              <ul className="mt-9 space-y-3.5">
                {[
                  "Clear boundaries on what you may and may not do",
                  "Training, refreshers and time-limited active-status verification",
                  "A named supervisor and a documented escalation procedure",
                  "Safeguarding cover for you as well as for participants",
                  "Feedback on what your contribution actually changed",
                ].map((item) => (
                  <li key={item} className="flex gap-3.5">
                    <span
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-brand"
                      aria-hidden
                    />
                    <span className="text-[0.9375rem] leading-relaxed text-on-deep-muted">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      <Section>
        <Container size="wide">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
            <div>
              <SectionHead
                eyebrow="Join the movement"
                title="Tell us how you would like to help"
                lede="We will come back to you with the roles open in your country, what training involves and what supervision you would have."
              />
              <CrisisNote className="mt-10" />
            </div>
            <EnquiryForm
              subjectPrefix="Get involved"
              heading="Join the ride"
              intents={[
                { value: "angelmind", label: "I want to become an AngelMind" },
                { value: "volunteer", label: "I want to volunteer" },
                { value: "helpme2", label: "I want to join HelpMe2" },
                { value: "story", label: "I want to share my story" },
              ]}
            />
          </div>
        </Container>
      </Section>
    </>
  );
}
