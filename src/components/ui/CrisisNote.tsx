import { Phone, ShieldAlert } from "lucide-react";
import { crisis } from "@/content/site";
import { cn } from "@/lib/cn";

/**
 * The crisis callout. Calm and static — a left border and a tinted ground,
 * the way established helpline charities set urgent guidance apart. Never
 * animated: this is the one card a person in distress may be looking for.
 */
export function CrisisNote({
  className,
  tone = "paper",
}: {
  className?: string;
  tone?: "paper" | "deep";
}) {
  void tone;
  return (
    <aside
      className={cn(
        "relative overflow-hidden rounded-2xl border border-line border-l-4 border-l-accent bg-paper-raised p-7 text-ink",
        className,
      )}
      aria-label="Crisis guidance"
    >
      <div className="flex items-start gap-4">
        <span
          className="mt-0.5 inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-tint-blush text-accent"
          aria-hidden
        >
          <ShieldAlert className="size-5" />
        </span>
        <div>
          <h3 className="text-h3">{crisis.headline}</h3>
          <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-soft">
            {crisis.body}
          </p>
          <a
            href={crisis.us.href}
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-accent-soft"
          >
            <Phone className="size-4" aria-hidden />
            {crisis.us.label}
          </a>
          <p className="mt-3 text-xs leading-relaxed text-ink-muted">
            {crisis.us.detail} {crisis.elsewhere}
          </p>
        </div>
      </div>
    </aside>
  );
}
