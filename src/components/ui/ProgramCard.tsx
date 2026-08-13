import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Program } from "@/content/programs";
import { accentClasses } from "@/components/ui/accents";
import { cn } from "@/lib/cn";

/**
 * Photo-led program card: the image is the door, the frozen program copy is
 * the teaser. Masks alternate (arch/leaf) checkerboard-style at the grid
 * call-site so the grid doesn't read as templated.
 */
export function ProgramCard({
  program,
  className,
}: {
  program: Program;
  className?: string;
}) {
  const a = accentClasses[program.accent];
  return (
    <Link
      href={`/programs/${program.slug}`}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-paper-raised transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-900/[0.08]",
        className,
      )}
    >
      <div className="relative aspect-square overflow-hidden rounded-t-3xl lg:aspect-[4/3]">
        <Image
          src={program.image}
          alt={program.imageAlt}
          fill
          sizes="(min-width: 1024px) 30rem, 46vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
        <span
          className={cn("absolute inset-x-0 bottom-0 h-1.5", a.bg)}
          aria-hidden
        />
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex items-start justify-between gap-3">
          <div>
            <span
              className={cn(
                "inline-flex items-center gap-2 rounded-full px-3 py-1 text-[0.75rem] font-bold",
                a.soft,
                a.text,
              )}
            >
              <span className={cn("size-1.5 rounded-full", a.dot)} aria-hidden />
              {program.role}
            </span>
            <h3 className="mt-3 text-h3">{program.name}</h3>
          </div>
        </div>

        <p className="mt-4 hidden flex-1 text-[0.9375rem] leading-relaxed text-ink-soft sm:block">
          {program.kicker}
        </p>

        <span className="mt-5 inline-flex items-center gap-1.5 text-[0.8125rem] font-bold text-brand-ink">
          Explore the program
          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </Link>
  );
}
