import { ChevronDown } from "lucide-react";
import { Container, Section, SectionHead } from "@/components/ui/Section";
import type { QuestionAnswer } from "@/lib/schema";

/**
 * Visible FAQ.
 *
 * Uses <details>/<summary> rather than a JS accordion for two reasons: the
 * answers stay in the DOM when collapsed — Google's structured-data policy
 * requires FAQ answers to be visible content, and hidden Q&A is a violation
 * rather than a shortcut — and someone looking for crisis information never
 * waits for JavaScript to read an answer.
 *
 * Every question here must also appear in the page's FAQPage schema, and the
 * text must match. Pass the same array to `webPageNode({ faq })`.
 */
export function Faq({
  items,
  eyebrow = "Common questions",
  title = "Questions people ask us",
  tone = "paper",
}: {
  items: QuestionAnswer[];
  eyebrow?: string;
  title?: string;
  tone?: "paper" | "sunken" | "tint";
}) {
  return (
    <Section tone={tone}>
      <Container size="wide">
        <SectionHead eyebrow={eyebrow} title={title} />
        <div className="mt-10 max-w-4xl divide-y divide-line border-y border-line">
          {items.map((item, i) => (
            <details key={item.question} className="group py-5" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-left">
                <h3 className="font-display text-lg leading-snug tracking-tight text-ink sm:text-xl">
                  {item.question}
                </h3>
                <ChevronDown
                  className="mt-1 size-5 shrink-0 text-ink-muted transition-transform duration-300 group-open:rotate-180"
                  aria-hidden
                />
              </summary>
              <p className="mt-4 max-w-3xl text-[0.9375rem] leading-relaxed text-ink-soft">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </Container>
    </Section>
  );
}
