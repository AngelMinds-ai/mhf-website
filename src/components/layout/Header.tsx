"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Heart, LifeBuoy, Menu, Phone, X } from "lucide-react";
import { crisis, nav, site } from "@/content/site";
import { cn } from "@/lib/cn";

/**
 * All motion here is CSS transition based, never JS-driven.
 *
 * A class toggle sets the final computed value immediately and only the
 * interpolation is animated, so a throttled or failed frame loop can never
 * leave the navigation half-visible or unreachable.
 */

type NavItem = {
  label: string;
  href: string;
  children?: ReadonlyArray<{ label: string; href: string }>;
};

const items = nav as unknown as NavItem[];

/** Calm, static crisis strip — the standard escape hatch on mental-health
 *  charity sites. Never animated, never dismissible via JS. */
function CrisisStrip() {
  return (
    <div className="bg-tint-green text-[0.8125rem] text-ink">
      <div className="mx-auto flex w-full max-w-[92rem] flex-wrap items-center justify-center gap-x-4 gap-y-1 px-5 py-2 sm:justify-between sm:px-8">
        <p className="flex items-center gap-2">
          <Phone className="size-3.5 shrink-0 text-brand-ink" aria-hidden />
          <span className="font-semibold">{crisis.headline}.</span>
          <a
            href={crisis.us.href}
            className="font-semibold text-brand-ink underline decoration-brand-300 decoration-2 underline-offset-2 hover:decoration-brand-500"
          >
            {crisis.us.label}
          </a>
        </p>
        <Link
          href="/get-help"
          className="hidden font-semibold text-brand-ink hover:underline sm:block"
        >
          Get help
        </Link>
      </div>
    </div>
  );
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <CrisisStrip />
      <header
        className={cn(
          "sticky top-0 z-50 transition-shadow duration-300",
          scrolled
            ? "border-b border-line bg-paper/95 shadow-[0_1px_12px_rgb(38_51_43/0.06)] backdrop-blur-xl"
            : "border-b border-line/60 bg-paper",
        )}
      >
        <div className="mx-auto flex h-[4.75rem] w-full max-w-[92rem] items-center gap-6 px-5 sm:px-8">
          <Link
            href="/"
            className="flex shrink-0 items-center gap-3"
            aria-label={`${site.name} — home`}
          >
            <Image
              src="/brand/logo-mhf.png"
              alt=""
              width={140}
              height={47}
              priority
              className="h-9 w-auto sm:h-10"
            />
            <span className="hidden border-l border-line pl-3 text-[0.75rem] font-bold leading-tight text-ink lg:block">
              Mental Help
              <br />
              Foundation
            </span>
          </Link>

          <nav
            className="ml-auto hidden items-center gap-5 lg:flex"
            aria-label="Primary"
          >
            {items.map((item) => (
              <div key={item.href} className="group/nav relative">
                <Link
                  href={item.href}
                  className={cn(
                    "inline-flex items-center gap-1 py-2 text-[0.875rem] font-semibold underline-offset-[6px] transition-colors",
                    isActive(item.href)
                      ? "text-brand-ink underline decoration-brand-500 decoration-2"
                      : "text-ink-soft decoration-brand-300 decoration-2 hover:text-brand-ink hover:underline",
                  )}
                >
                  {item.label}
                  {item.children ? (
                    <ChevronDown
                      className="size-3.5 transition-transform duration-200 group-hover/nav:rotate-180"
                      aria-hidden
                    />
                  ) : null}
                </Link>

                {item.children ? (
                  <div
                    className={cn(
                      "invisible absolute left-0 top-full w-64 translate-y-1 pt-2 opacity-0 transition-all duration-200",
                      "group-hover/nav:visible group-hover/nav:translate-y-0 group-hover/nav:opacity-100",
                      "group-focus-within/nav:visible group-focus-within/nav:translate-y-0 group-focus-within/nav:opacity-100",
                    )}
                  >
                    <div className="overflow-hidden rounded-2xl border border-line bg-paper-raised p-1.5 shadow-xl shadow-black/5">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block rounded-xl px-3.5 py-2.5 text-[0.8125rem] font-medium text-ink-soft transition-colors hover:bg-tint-green hover:text-brand-ink"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-2.5 lg:ml-4">
            <Link
              href="/get-help"
              className="hidden items-center gap-1.5 rounded-full border-[1.5px] border-brand-600 px-4 py-2 text-[0.8125rem] font-bold text-brand-ink transition-colors hover:bg-tint-green sm:inline-flex"
            >
              <LifeBuoy className="size-3.5" aria-hidden />
              Get help
            </Link>
            <Link
              href="/donate#give"
              className="inline-flex h-10 items-center gap-1.5 rounded-full bg-sun px-5 text-[0.8125rem] font-bold text-forest-900 shadow-[0_1px_2px_rgb(38_51_43/0.15)] transition-all hover:-translate-y-px hover:bg-sun-500"
            >
              <Heart className="size-3.5 fill-current" aria-hidden />
              Donate
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="inline-flex size-10 items-center justify-center rounded-full border border-line text-ink lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-nav"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-nav"
        aria-hidden={!open}
        className={cn(
          // No transition on the drawer itself: its visibility must never
          // depend on an animation clock. Children slide in instead.
          "fixed inset-0 z-[60] overflow-hidden bg-paper text-ink lg:hidden",
          open ? "visible" : "pointer-events-none invisible",
        )}
      >
        <div className="flex h-[4.75rem] items-center justify-between border-b border-line px-5">
          <Image
            src="/brand/logo-mhf.png"
            alt=""
            width={120}
            height={40}
            className="h-9 w-auto"
          />
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="inline-flex size-10 items-center justify-center rounded-full border border-line"
            aria-label="Close menu"
            tabIndex={open ? 0 : -1}
          >
            <X className="size-5" />
          </button>
        </div>
        <nav
          className="h-[calc(100dvh-4.75rem)] overflow-y-auto px-5 pb-16 pt-4"
          aria-label="Mobile"
          // Close on any link activation rather than reacting to a pathname
          // change in an effect, which would cause a cascading render.
          onClick={(e) => {
            if ((e.target as HTMLElement).closest("a")) setOpen(false);
          }}
        >
          {items.map((item) => (
            <div key={item.href} className="border-b border-line py-1">
              <Link
                href={item.href}
                className="block py-3 font-display text-2xl tracking-tight text-ink"
                tabIndex={open ? 0 : -1}
              >
                {item.label}
              </Link>
              {item.children ? (
                <div className="grid grid-cols-2 gap-x-4 gap-y-1 pb-3">
                  {item.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className="py-1 text-sm font-medium text-ink-soft"
                      tabIndex={open ? 0 : -1}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>
          ))}
          <div className="mt-8 flex flex-col gap-3">
            <Link
              href="/donate#give"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-sun font-bold text-forest-900"
              tabIndex={open ? 0 : -1}
            >
              <Heart className="size-4 fill-current" aria-hidden />
              Donate
            </Link>
            <Link
              href="/get-help"
              className="inline-flex h-12 items-center justify-center rounded-full border-[1.5px] border-brand-600 font-bold text-brand-ink"
              tabIndex={open ? 0 : -1}
            >
              I need help
            </Link>
          </div>
        </nav>
      </div>
    </>
  );
}
