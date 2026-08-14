import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { Container, Section, SectionHead } from "@/components/ui/Section";
import { PageHero } from "@/components/ui/PageHero";
import { EnquiryForm } from "@/components/ui/EnquiryForm";
import { CrisisNote } from "@/components/ui/CrisisNote";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/content/site";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: "Contact Us: Email, Phone, Press",
  description:
    "Reach Mental Help Foundation at info@mentalhelpfoundation.org or +1 405 723 5068. Enquiries from people seeking help, partners, donors and journalists.",
};

const details = [
  {
    icon: Mail,
    label: "Support email",
    value: site.contact.email,
    href: `mailto:${site.contact.email}`,
  },
  {
    icon: Phone,
    label: "Phone support",
    value: site.contact.phone,
    href: site.contact.phoneHref,
  },
  { icon: MapPin, label: "Location", value: site.contact.location },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        eyebrow="Contact"
        title="Start a conversation"
        image="/img/v2/contact-hero.jpg"
        imageAlt="A welcoming person taking a call."
        lede="Whether you need support, want to volunteer, are exploring a partnership or would like the full strategic plan, this is the place to begin."
      />

      <Section>
        <Container size="wide">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <div>
              <SectionHead eyebrow="Reach us directly" title="Contact details" />
              <ul className="mt-8 space-y-4">
                {details.map(({ icon: Icon, label, value, href }) => (
                  <li key={label}>
                    <div className="flex items-start gap-4 rounded-2xl border border-line bg-paper-raised px-6 py-5">
                      <span className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand-ink">
                        <Icon className="size-4" aria-hidden />
                      </span>
                      <div>
                        <p className="eyebrow text-ink-muted">{label}</p>
                        {href ? (
                          <a
                            href={href}
                            className="mt-1 block text-[0.9375rem] font-medium text-ink transition-colors hover:text-brand-ink"
                          >
                            {value}
                          </a>
                        ) : (
                          <p className="mt-1 text-[0.9375rem] font-medium text-ink">
                            {value}
                          </p>
                        )}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <Reveal>
                <div className="mt-8 rounded-2xl border border-line bg-paper-sunken p-6">
                  <p className="eyebrow text-ink-muted">Legal</p>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                    {site.name} is a {site.legal.status}. EIN {site.legal.ein}.
                  </p>
                </div>
              </Reveal>

              <CrisisNote className="mt-8" />
            </div>

            <EnquiryForm
              subjectPrefix="Contact"
              heading="Send us a message"
              intents={[
                { value: "support", label: "I need support" },
                { value: "volunteer", label: "Volunteering or training" },
                { value: "partnership", label: "Partnership or funding" },
                { value: "plan", label: "Request the strategic plan" },
              ]}
            />
          </div>
        </Container>
      </Section>
    </>
  );
}
