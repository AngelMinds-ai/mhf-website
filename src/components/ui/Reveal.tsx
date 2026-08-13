import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Scroll reveals, CSS-only.
 *
 * The default state is FULLY VISIBLE. The fade-in is layered on top via a
 * scroll-driven `animation-timeline: view()` (see globals.css), which means:
 *
 *  - no JavaScript is required, so content can never be trapped at opacity 0
 *    because a script failed, was blocked, or was throttled in a background tab;
 *  - browsers without scroll-driven animations simply render the content;
 *  - `prefers-reduced-motion` disables the animation entirely.
 *
 * This is deliberate. On a site where someone may be looking for crisis
 * information, text must not depend on an animation completing.
 */

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  /** Kept for call-site readability; nudges the animation range slightly. */
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <div
      className={cn("reveal", className)}
      style={
        delay ? ({ "--reveal-delay": `${delay}s` } as CSSProperties) : undefined
      }
    >
      {children}
    </div>
  );
}

export function RevealGroup({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
}) {
  return <div className={className}>{children}</div>;
}

export function RevealItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={cn("reveal", className)}>{children}</div>;
}
