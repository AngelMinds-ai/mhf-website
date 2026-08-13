import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Container({
  children,
  className,
  size = "default",
}: {
  children: ReactNode;
  className?: string;
  size?: "default" | "wide" | "narrow";
}) {
  const width =
    size === "wide"
      ? "max-w-[92rem]"
      : size === "narrow"
        ? "max-w-3xl"
        : "max-w-[80rem]";
  return (
    <div className={cn("mx-auto w-full px-5 sm:px-8", width, className)}>
      {children}
    </div>
  );
}

export function Section({
  children,
  className,
  id,
  tone = "paper",
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  tone?: "paper" | "sunken" | "deep" | "raised" | "tint" | "blush";
}) {
  const tones = {
    paper: "bg-paper text-ink",
    sunken: "bg-paper-sunken text-ink",
    raised: "bg-paper-raised text-ink",
    tint: "bg-tint-green text-ink",
    blush: "bg-tint-blush text-ink",
    deep: "bg-deep text-on-deep",
  } as const;
  return (
    <section
      id={id}
      className={cn("relative py-20 sm:py-28", tones[tone], className)}
    >
      {children}
    </section>
  );
}

export function Eyebrow({
  children,
  className,
  rule = true,
}: {
  children: ReactNode;
  className?: string;
  rule?: boolean;
}) {
  return (
    <p className={cn("eyebrow", rule && "rule", className)}>
      {children}
    </p>
  );
}

export function SectionHead({
  eyebrow,
  title,
  lede,
  align = "left",
  className,
  tone = "ink",
}: {
  eyebrow?: string;
  title: ReactNode;
  lede?: ReactNode;
  align?: "left" | "center";
  className?: string;
  tone?: "ink" | "deep";
}) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow ? (
        <Eyebrow
          className={cn(
            align === "center" && "flex flex-col items-center",
            tone === "deep" && "text-brand-300",
          )}
        >
          {eyebrow}
        </Eyebrow>
      ) : null}
      <h2 className="text-h2 text-balance">{title}</h2>
      {lede ? (
        <p
          className={cn(
            "mt-5 text-lede text-pretty",
            tone === "deep" ? "text-on-deep-muted" : "text-ink-soft",
          )}
        >
          {lede}
        </p>
      ) : null}
    </div>
  );
}
