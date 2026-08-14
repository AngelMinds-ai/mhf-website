"use client";

import { useEffect, useRef, useState } from "react";
import { ExternalLink, Loader2, ShieldCheck } from "lucide-react";
import { donation } from "@/content/site";
import { cn } from "@/lib/cn";

/**
 * Donorbox donation form.
 *
 * WHY THE ELEMENT IS INJECTED AS HTML RATHER THAN WRITTEN IN JSX
 * -------------------------------------------------------------
 * Donorbox's <dbox-widget> sets attributes inside its own constructor. The
 * custom-element spec forbids that for elements built with
 * `document.createElement()` — which is exactly what React does when it
 * renders or hydrates an unknown tag. The browser throws:
 *
 *   NotSupportedError: Failed to execute 'createElement' on 'Document':
 *   The result must not have attributes
 *
 * …and the widget silently never mounts (verified in this project). Elements
 * created by the HTML parser upgrade on a different path, where a constructor
 * may legally set attributes. So the markup is written once into a plain
 * container with innerHTML and React never owns the custom element.
 *
 * The min-height on the element is REQUIRED, not cosmetic: Donorbox renders
 * into a shadow root and gives the host no height of its own — without a floor
 * the widget collapses to 0px and nothing appears.
 */

const SCRIPT_SRC = "https://donorbox.org/widgets.js";

export function DonateWidget({ className }: { className?: string }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    // 1. Parser-created element — the legal upgrade path.
    //    Guard the injection, not the whole effect: React StrictMode runs this
    //    twice in development, and bailing out early on the second pass would
    //    skip the readiness poll below and leave the placeholder up forever.
    if (host.childElementCount === 0) {
      host.innerHTML =
        `<dbox-widget campaign="${donation.donorboxCampaign}" ` +
        `type="donation_form" enable-auto-scroll="true" ` +
        `style="display:block;width:100%;min-height:34rem"></dbox-widget>`;
    }

    // 2. Load the definition once per page, after the element exists.
    if (!document.querySelector(`script[src="${SCRIPT_SRC}"]`)) {
      const script = document.createElement("script");
      script.src = SCRIPT_SRC;
      script.type = "module";
      script.async = true;
      script.onerror = () => setFailed(true);
      document.head.appendChild(script);
    }

    // 3. Reveal once the element has actually upgraded.
    let frames = 0;
    let raf = 0;
    const check = () => {
      if (host.firstElementChild?.shadowRoot) {
        setReady(true);
        return;
      }
      if (frames++ > 900) {
        // ~15s: script blocked or failing — offer the hosted page instead.
        setFailed(true);
        return;
      }
      raf = requestAnimationFrame(check);
    };
    raf = requestAnimationFrame(check);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className={cn("relative", className)}>
      {/* The min-height lives HERE, in server-rendered markup, not on the
          absolutely-positioned placeholder below. An `absolute inset-0` element
          contributes no layout height, so reserving space there left the
          prerendered page 0px tall and shifted ~544px on hydration — a large
          CLS hit on the site's most important conversion page. */}
      <div
        ref={hostRef}
        className={cn(
          "min-h-[34rem] transition-opacity duration-500",
          ready ? "opacity-100" : "opacity-0",
          failed && "hidden",
        )}
      />

      {/* Calm placeholder while the widget upgrades */}
      {!ready && !failed ? (
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-2xl bg-paper-sunken/60 text-ink-muted">
          <Loader2 className="size-5 animate-spin" aria-hidden />
          <p className="text-sm font-medium">
            Loading the secure donation form…
          </p>
        </div>
      ) : null}

      {/* If the embed cannot load — privacy extensions routinely block payment
          widgets — give an unmissable route to the hosted page. */}
      {failed ? (
        <div className="flex min-h-[20rem] flex-col items-center justify-center gap-4 rounded-2xl border border-line bg-paper-sunken p-8 text-center">
          <p className="max-w-sm text-[0.9375rem] leading-relaxed text-ink-soft">
            The donation form could not load in your browser — this is usually a
            privacy or ad-blocking extension. You can still give securely on our
            Donorbox page.
          </p>
          <a
            href={donation.hostedUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex h-12 items-center gap-2 rounded-full bg-sun px-6 text-sm font-bold text-forest-900 transition-colors hover:bg-sun-500"
          >
            Open the secure donation page
            <ExternalLink className="size-4" aria-hidden />
          </a>
        </div>
      ) : null}

      {/* Always-available reassurance and alternate route */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
        <p className="inline-flex max-w-md items-start gap-2 text-xs leading-relaxed text-ink-muted">
          <ShieldCheck
            className="mt-0.5 size-4 shrink-0 text-brand-ink"
            aria-hidden
          />
          Processed securely by {donation.processor}. Card, bank, Apple&nbsp;Pay,
          Google&nbsp;Pay and PayPal are supported, one-time or monthly.
        </p>
        <a
          href={donation.hostedUrl}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex items-center gap-1.5 text-[0.8125rem] font-bold text-brand-ink hover:underline"
        >
          Open the donation page instead
          <ExternalLink className="size-3.5" aria-hidden />
        </a>
      </div>
    </div>
  );
}
