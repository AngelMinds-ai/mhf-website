import { ArrowRight } from "lucide-react";
import { Button, ButtonRow } from "@/components/ui/Button";
import { Container, Section } from "@/components/ui/Section";
import { CrisisNote } from "@/components/ui/CrisisNote";

export default function NotFound() {
  return (
    <Section className="py-28 sm:py-36">
      <Container size="narrow">
        <p className="eyebrow rule text-brand-ink">404</p>
        <h1 className="text-h1 text-balance">
          We couldn&apos;t find that page
        </h1>
        <p className="mt-5 text-lede text-ink-soft">
          The link may be out of date. If you were looking for support, the
          quickest route is below — and nothing about asking for help depends on
          finding the right page first.
        </p>
        <ButtonRow className="mt-9">
          <Button href="/get-help" size="lg">
            I need support
            <ArrowRight className="size-4" />
          </Button>
          <Button href="/" size="lg" variant="outline">
            Back to home
          </Button>
        </ButtonRow>
        <CrisisNote className="mt-12" />
      </Container>
    </Section>
  );
}
