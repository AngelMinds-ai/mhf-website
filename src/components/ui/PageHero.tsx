import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/Section";
import { cn } from "@/lib/cn";

/**
 * Every interior page opens light and warm — a pale green tint band with
 * static organic decoration. Established charity sites never open interior
 * pages on dark panels, so `tone` is kept in the API for call-site
 * compatibility but both tones render light.
 */
export function PageHero({
  eyebrow,
  title,
  lede,
  breadcrumbs,
  children,
  tone = "deep",
  image,
  imageAlt,
  image2,
  image2Alt,
}: {
  eyebrow?: string;
  title: ReactNode;
  lede?: ReactNode;
  breadcrumbs?: Array<{ label: string; href?: string }>;
  children?: ReactNode;
  tone?: "deep" | "paper";
  /** Optional emotional photograph shown beside the title (leaf mask). */
  image?: string;
  imageAlt?: string;
  /** Optional second photograph — renders an editorial collage of two
   *  overlapping masked images instead of the single leaf photo. */
  image2?: string;
  image2Alt?: string;
}) {
  void tone;
  return (
    <section className="relative overflow-hidden bg-tint-green pb-16 pt-12 text-ink sm:pb-20 sm:pt-16">
      <div
        aria-hidden
        className="blob-decor -right-36 -top-44 size-[32rem] bg-brand-100/60"
      />
      <div
        aria-hidden
        className="blob-decor -bottom-40 -left-44 size-[28rem] bg-tint-blush/80"
      />
      <Container size="wide" className="relative z-10">
        {breadcrumbs?.length ? (
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-1 text-xs font-medium text-ink-muted">
              {breadcrumbs.map((b, i) => (
                <li key={b.label} className="flex items-center gap-1">
                  {i > 0 ? (
                    <ChevronRight className="size-3 opacity-50" aria-hidden />
                  ) : null}
                  {b.href ? (
                    <Link
                      href={b.href}
                      className="transition-colors hover:text-brand-ink"
                    >
                      {b.label}
                    </Link>
                  ) : (
                    <span className="text-ink">{b.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}

        <div
          className={cn(
            "grid gap-10",
            image
              ? "lg:grid-cols-[1.05fr_0.95fr] lg:items-center"
              : "lg:grid-cols-[1.1fr_0.9fr] lg:items-end",
          )}
        >
          <div>
            {eyebrow ? <p className={cn("eyebrow rule")}>{eyebrow}</p> : null}
            <h1 className="text-h1 text-balance">{title}</h1>
            {lede && image ? (
              <p className="mt-6 text-lede text-pretty text-ink-soft">{lede}</p>
            ) : null}
          </div>
          {image && image2 ? (
            /* Editorial collage: a large arch photo with a smaller leaf photo
               overlapping its lower corner — image-rich without competing
               with the homepage hero. */
            <div className="relative mx-auto w-full max-w-xl pb-12 pr-8 lg:mx-0">
              <div className="relative aspect-[16/11] rounded-2xl overflow-hidden shadow-lg shadow-brand-900/10">
                <Image
                  src={image}
                  alt={imageAlt ?? ""}
                  fill
                  priority
                  sizes="(min-width: 1024px) 36rem, 92vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute rounded-2xl -bottom-0 right-0 aspect-[4/3] w-2/5 overflow-hidden border-4 border-tint-green shadow-xl shadow-brand-900/15">
                <Image
                  src={image2}
                  alt={image2Alt ?? ""}
                  fill
                  sizes="16rem"
                  className="object-cover"
                />
              </div>
            </div>
          ) : image ? (
            <div className="relative aspect-[16/11] rounded-2xl overflow-hidden shadow-lg shadow-brand-900/10">
              <Image
                src={image}
                alt={imageAlt ?? ""}
                fill
                priority
                sizes="(min-width: 1024px) 38rem, 92vw"
                className="object-cover"
              />
            </div>
          ) : lede ? (
            <p className="text-lede text-pretty text-ink-soft">{lede}</p>
          ) : null}
        </div>

        {children ? <div className="mt-12">{children}</div> : null}
      </Container>
    </section>
  );
}
