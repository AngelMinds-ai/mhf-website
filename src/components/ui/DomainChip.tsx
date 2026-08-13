import { ExternalLink, Globe } from "lucide-react";
import { cn } from "@/lib/cn";

/**
 * A branded-domain chip. While a domain's site is not yet live it renders as
 * a quiet, unlinked label — flipping `siteLive: true` in the content layer
 * turns it into an outbound link with no design change required.
 */
export function DomainChip({
  domain,
  live = false,
  className,
  tone = "light",
}: {
  domain: string;
  live?: boolean;
  className?: string;
  /** "light" for cream/white grounds, "deep" for the forest footer. */
  tone?: "light" | "deep";
}) {
  const base = cn(
    "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[0.75rem] font-semibold lowercase",
    tone === "deep"
      ? "bg-white/10 text-on-deep-muted"
      : "bg-tint-green text-brand-ink",
    className,
  );

  if (live) {
    return (
      <a
        href={`https://${domain}`}
        target="_blank"
        rel="noreferrer noopener"
        className={cn(
          base,
          "transition-colors",
          tone === "deep" ? "hover:bg-white/20" : "hover:bg-brand-100",
        )}
      >
        <Globe className="size-3" aria-hidden />
        {domain}
        <ExternalLink className="size-3" aria-hidden />
      </a>
    );
  }

  return (
    <span className={base} title="Site launching soon">
      <Globe className="size-3 opacity-60" aria-hidden />
      {domain}
    </span>
  );
}
