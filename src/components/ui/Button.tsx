import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "accent" | "outline" | "ghost" | "onDeep";
type Size = "sm" | "md" | "lg";

const base =
  "group/btn inline-flex items-center justify-center gap-2 rounded-full font-bold tracking-tight transition-all duration-200 disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary:
    "bg-brand-700 text-white hover:bg-brand-600 hover:-translate-y-px shadow-[0_1px_2px_rgb(38_51_43/0.12)]",
  // The giving colour — gold on forest ink, reserved for Donate CTAs
  accent:
    "bg-sun text-forest-900 hover:bg-sun-500 hover:-translate-y-px shadow-[0_1px_2px_rgb(38_51_43/0.15)]",
  outline:
    "border-[1.5px] border-brand-600 text-brand-ink bg-transparent hover:bg-tint-green",
  ghost: "text-ink-soft hover:text-brand-ink",
  onDeep:
    "border-[1.5px] border-white/40 text-on-deep hover:bg-white/10 hover:border-white/70",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-[0.8125rem]",
  md: "h-11 px-6 text-sm",
  lg: "h-13 px-7 text-[0.9375rem]",
};

type Props = {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
} & Omit<ComponentProps<typeof Link>, "className">;

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}: Props) {
  return (
    <Link
      className={cn(base, variants[variant], sizes[size], className)}
      {...rest}
    >
      {children}
    </Link>
  );
}

export function ButtonRow({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-wrap items-center gap-3", className)}>
      {children}
    </div>
  );
}
