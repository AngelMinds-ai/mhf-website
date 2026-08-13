import type { Program } from "@/content/programs";

/**
 * Tailwind cannot see dynamic class names, so every accent variant is written
 * out in full here.
 */
export const accentClasses: Record<
  Program["accent"],
  { text: string; bg: string; border: string; soft: string; dot: string }
> = {
  green: {
    text: "text-p-green-ink",
    bg: "bg-p-green",
    border: "border-p-green",
    soft: "bg-p-green/10",
    dot: "bg-p-green",
  },
  clay: {
    text: "text-p-clay-ink",
    bg: "bg-p-clay",
    border: "border-p-clay",
    soft: "bg-p-clay/10",
    dot: "bg-p-clay",
  },
  indigo: {
    text: "text-p-indigo-ink",
    bg: "bg-p-indigo",
    border: "border-p-indigo",
    soft: "bg-p-indigo/10",
    dot: "bg-p-indigo",
  },
  amber: {
    text: "text-p-amber-ink",
    bg: "bg-p-amber",
    border: "border-p-amber",
    soft: "bg-p-amber/10",
    dot: "bg-p-amber",
  },
  teal: {
    text: "text-p-teal-ink",
    bg: "bg-p-teal",
    border: "border-p-teal",
    soft: "bg-p-teal/10",
    dot: "bg-p-teal",
  },
  plum: {
    text: "text-p-plum-ink",
    bg: "bg-p-plum",
    border: "border-p-plum",
    soft: "bg-p-plum/10",
    dot: "bg-p-plum",
  },
};
