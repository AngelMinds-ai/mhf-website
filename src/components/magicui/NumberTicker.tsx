"use client";

import { useEffect, useRef, type ComponentPropsWithoutRef } from "react";
import { useInView, useMotionValue, useSpring } from "motion/react";
import { cn } from "@/lib/cn";

/**
 * Number Ticker (Magic UI, adapted).
 *
 * ONE DELIBERATE CHANGE from the original: the span is server-rendered with the
 * FINAL value, not the start value. The count-up then rewinds to the start on
 * mount and animates forward.
 *
 * The original ships `{startValue}` in the HTML, so without JavaScript — or
 * with a throttled frame loop — every figure on the page reads "0". Here the
 * true number is always in the markup and the animation is pure decoration.
 */
export function NumberTicker({
  value,
  startValue = 0,
  delay = 0,
  decimalPlaces = 0,
  className,
  ...props
}: ComponentPropsWithoutRef<"span"> & {
  value: number;
  startValue?: number;
  delay?: number;
  decimalPlaces?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(startValue);
  const spring = useSpring(motionValue, { damping: 60, stiffness: 100 });
  const inView = useInView(ref, { once: true, margin: "0px" });

  const format = (n: number) =>
    Intl.NumberFormat("en-US", {
      minimumFractionDigits: decimalPlaces,
      maximumFractionDigits: decimalPlaces,
    }).format(Number(n.toFixed(decimalPlaces)));

  useEffect(() => {
    if (!inView) return;

    let rafA = 0;
    let rafB = 0;
    let start: ReturnType<typeof setTimeout> | undefined;
    let failsafe: ReturnType<typeof setTimeout> | undefined;

    // Rewinding to the start value is only safe if the spring will actually
    // run. Two consecutive animation frames prove the frame loop is live — in a
    // backgrounded or throttled tab they never fire, so we never rewind and the
    // true number simply stays on screen.
    rafA = requestAnimationFrame(() => {
      rafB = requestAnimationFrame(() => {
        if (ref.current) ref.current.textContent = format(startValue);
        start = setTimeout(() => motionValue.set(value), delay * 1000);

        // And if the loop stalls *mid-count*, snap to the truth. A stranded
        // ticker renders a wrong number as fact, which matters more here than
        // the animation does.
        failsafe = setTimeout(
          () => {
            if (ref.current) ref.current.textContent = format(value);
          },
          delay * 1000 + 1400,
        );
      });
    });

    return () => {
      cancelAnimationFrame(rafA);
      cancelAnimationFrame(rafB);
      if (start) clearTimeout(start);
      if (failsafe) clearTimeout(failsafe);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, value, startValue, delay, motionValue]);

  useEffect(
    () =>
      spring.on("change", (latest) => {
        if (ref.current) ref.current.textContent = format(latest);
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [spring, decimalPlaces],
  );

  return (
    <span
      ref={ref}
      className={cn("inline-block tabular-nums", className)}
      {...props}
    >
      {format(value)}
    </span>
  );
}
