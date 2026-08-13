import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Button, ButtonRow } from "@/components/ui/Button";
import { Container } from "@/components/ui/Section";
import { branches, foundation } from "@/content/organization";

/**
 * Hero — adapted from 21st.dev "Split Hero With Image Cards" (felipemenezes098).
 *
 * Why this shape: the mission reads first, then the Foundation's two primary
 * branches appear as two EQUAL premium image cards. America and Africa are the
 * same size, the same treatment, side by side — the hierarchy is the design.
 *
 * Adaptations from the source component:
 *  - Server component. The original uses motion/react with whileInView; here
 *    the reveal is the site's CSS scroll-driven `.reveal`, so content is
 *    visible even if no animation ever runs.
 *  - No Balancer / avatar / shadcn dependencies — this site's tokens and
 *    Button component instead.
 *  - Plain rounded rectangles with a scrim, no organic masks: photographs of
 *    real people should not be cropped into leaf and blob shapes.
 */
export function Hero() {
  return (
    <section className="relative overflow-hidden bg-paper pb-14 pt-12 sm:pb-20 sm:pt-16">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-32 size-[34rem] rounded-full bg-tint-green/70 blur-[2px]"
      />

      <Container size="wide" className="relative z-10">
        {/* ---- Mission ---- */}
        <div className="grid items-end gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <h1 className="text-display text-balance">
            Mental health is health.{" "}
            <span className="text-brand-ink">Everyone deserves support</span>{" "}
            they can actually reach.
          </h1>
          <div>
            <p className="text-lede text-pretty text-ink-soft">
              {foundation.name} connects people to understanding, trained human
              support and real care — through two primary branches and six
              connected programs across the United States and Africa.
            </p>
            <ButtonRow className="mt-7">
              <Button href="/get-help" size="lg">
                Get support
                <ArrowRight className="size-4" />
              </Button>
              <Button href="/programs" size="lg" variant="outline">
                Explore programs
              </Button>
              <Button href="/donate#give" size="lg" variant="accent">
                Donate
              </Button>
            </ButtonRow>
          </div>
        </div>

        {/* ---- The two primary branches, as equals ---- */}
        <div className="mt-12 grid gap-5 sm:mt-16 md:grid-cols-2 md:gap-6">
          {branches.map((b) => (
            <Link
              key={b.slug}
              href={
                b.slug === "america" ? "/our-network/america" : "/our-network#africa"
              }
              className="group relative isolate flex aspect-16/11 w-full flex-col justify-end overflow-hidden rounded-2xl ring-1 ring-forest-900/10 sm:aspect-16/10"
            >
              <Image
                src={b.image}
                alt={b.imageAlt}
                fill
                priority
                sizes="(min-width: 768px) 44rem, 92vw"
                className="-z-10 object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div
                aria-hidden
                className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-900/85 via-forest-900/35 to-forest-900/5"
              />
              <div className="p-6 text-white sm:p-8">
                <p className="text-[0.8125rem] font-bold text-white/85">
                  Primary branch
                </p>
                <h2 className="mt-1 font-display text-2xl tracking-tight sm:text-3xl">
                  {b.name}
                </h2>
                <p className="mt-1.5 text-[0.9375rem] text-white/85">
                  {b.descriptor}.
                </p>
                <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-[0.8125rem] font-bold text-forest-900 transition-transform group-hover:-translate-y-px">
                  Visit {b.domain}
                  <ArrowUpRight className="size-4" aria-hidden />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
