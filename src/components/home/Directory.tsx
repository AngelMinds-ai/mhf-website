import { Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Section";
import { crisis } from "@/content/site";

/**
 * Crisis strip — internationally worded.
 *
 * Immediate danger routes to the visitor's LOCAL emergency service first. The
 * US 988 line is published because it is the one number we can verify; every
 * other region is routed to local services and to African Minds Hotline, the
 * Africa-wide directory. Static and never dismissible by script.
 */
export function GetHelpStrip() {
  return (
    <div className="border-y border-line bg-tint-green">
      <Container
        size="wide"
        className="flex flex-wrap items-center gap-x-8 gap-y-4 py-6"
      >
        <span
          aria-hidden
          className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-paper-raised text-brand-ink"
        >
          <Phone className="size-5" />
        </span>
        <div className="min-w-64 flex-1">
          <p className="font-display text-lg tracking-tight text-ink">
            {crisis.headline}
          </p>
          <p className="mt-0.5 text-sm leading-relaxed text-ink-soft">
            {crisis.body}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href={crisis.us.href}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-accent px-5 text-sm font-bold text-white transition-colors hover:bg-accent-soft"
          >
            <Phone className="size-4" aria-hidden />
            United States — 988
          </a>
          <Button href="/get-help" variant="outline">
            Support in your country
          </Button>
        </div>
      </Container>
    </div>
  );
}
