import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import {
  FacebookIcon,
  InstagramIcon,
  XIcon,
  YoutubeIcon,
} from "@/components/ui/SocialIcons";
import { Container } from "@/components/ui/Section";
import { programs } from "@/content/programs";
import {
  africaBranchEntity,
  africaInitiatives,
  americaBranchEntity,
} from "@/content/organization";
import { scopeBoundary, site } from "@/content/site";

type FooterLink = {
  label: string;
  href?: string;
  /** Branded domain shown after the label; linked only when live. */
  domain?: string;
  live?: boolean;
};

type FooterGroup = { heading: string | null; links: FooterLink[] };

const columns: Array<{ title: string; groups: FooterGroup[] }> = [
  {
    title: "The Foundation",
    groups: [
      {
        heading: null,
        links: [
          { label: "About us", href: "/about" },
          { label: "Our network", href: "/our-network" },
          { label: "Strategic plan 2026–2032", href: "/strategic-plan" },
          { label: "Safeguarding & accountability", href: "/about#safeguarding" },
          { label: "Get involved", href: "/get-involved" },
          { label: "Partner with us", href: "/partners" },
          { label: "Contact", href: "/contact" },
        ],
      },
    ],
  },
  {
    title: "Our branches",
    groups: [
      {
        heading: "Primary branches",
        links: [
          {
            label: americaBranchEntity.name,
            href: "/our-network/america",
            domain: americaBranchEntity.domain,
            live: americaBranchEntity.siteLive,
          },
          {
            label: africaBranchEntity.name,
            href: "/our-network#africa",
            domain: africaBranchEntity.domain,
            live: africaBranchEntity.siteLive,
          },
        ],
      },
      {
        heading: "African country branches",
        links: africaBranchEntity.countryBranches.map((c) => ({
          label: c.name,
          href: `/our-network/${c.slug}`,
          domain: c.domain,
          live: c.siteLive,
        })),
      },
    ],
  },
  {
    title: "Foundation-wide programs",
    groups: [
      {
        heading: null,
        links: programs.map((p) => ({
          label: p.name,
          href: `/programs/${p.slug}`,
          domain: p.domain,
          live: p.siteLive,
        })),
      },
    ],
  },
  {
    title: "Mental Help Africa initiatives",
    groups: [
      {
        heading: null,
        links: africaInitiatives.map((i) => ({
          label: i.name,
          domain: i.domain,
          live: i.siteLive,
        })),
      },
    ],
  },
];

const socials = [
  { icon: FacebookIcon, href: site.social.facebook, label: "Facebook" },
  { icon: InstagramIcon, href: site.social.instagram, label: "Instagram" },
  { icon: XIcon, href: site.social.twitter, label: "X" },
  { icon: YoutubeIcon, href: site.social.youtube, label: "YouTube" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-deep text-on-deep">
      <Container size="wide" className="relative z-10 py-20">
        <div className="grid gap-14 lg:grid-cols-[1fr_2.4fr]">
          <div>
            <Image
              src="/brand/logo-mhf.png"
              alt={site.name}
              width={180}
              height={60}
              className="h-10 w-auto brightness-0 invert"
            />
            <p className="mt-6 max-w-sm font-display text-2xl leading-snug tracking-tight">
              {site.motto}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-on-deep-muted">
              {site.secondMotto}
            </p>

            <ul className="mt-8 space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${site.contact.email}`}
                  className="inline-flex items-center gap-2.5 text-on-deep-muted transition-colors hover:text-on-deep"
                >
                  <Mail className="size-4 shrink-0 text-brand-300" aria-hidden />
                  {site.contact.email}
                </a>
              </li>
              <li>
                <a
                  href={site.contact.phoneHref}
                  className="inline-flex items-center gap-2.5 text-on-deep-muted transition-colors hover:text-on-deep"
                >
                  <Phone className="size-4 shrink-0 text-brand-300" aria-hidden />
                  {site.contact.phone}
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5 text-on-deep-muted">
                <MapPin className="size-4 shrink-0 text-brand-300" aria-hidden />
                {site.contact.location}
              </li>
            </ul>

            <div className="mt-8 flex gap-2">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex size-10 items-center justify-center rounded-full border border-deep-line text-on-deep-muted transition-colors hover:border-brand-300 hover:text-brand-300"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {columns.map((col) => (
              <div key={col.title}>
                <h3 className="eyebrow text-brand-300">{col.title}</h3>
                {col.groups.map((group, gi) => (
                  <div key={group.heading ?? gi}>
                    {group.heading ? (
                      <p className="mt-5 text-[0.8125rem] font-bold text-on-deep">
                        {group.heading}
                      </p>
                    ) : null}
                    <ul className={group.heading ? "mt-2 space-y-2.5" : "mt-5 space-y-2.5"}>
                      {group.links.map((l) => (
                        <li key={l.label} className="text-sm leading-snug">
                          {l.href ? (
                            <Link
                              href={l.href}
                              className="text-on-deep-muted transition-colors hover:text-on-deep"
                            >
                              {l.label}
                            </Link>
                          ) : l.live && l.domain ? (
                            <a
                              href={`https://${l.domain}`}
                              target="_blank"
                              rel="noreferrer noopener"
                              className="text-on-deep-muted transition-colors hover:text-on-deep"
                            >
                              {l.label}
                            </a>
                          ) : (
                            <span className="text-on-deep-muted">{l.label}</span>
                          )}
                          {l.domain ? (
                            <span className="ml-1.5 text-[0.6875rem] lowercase text-on-deep-muted/60">
                              {l.domain}
                            </span>
                          ) : null}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 rounded-2xl border border-deep-line bg-white/[0.03] p-6">
          <p className="text-xs leading-relaxed text-on-deep-muted">
            <span className="font-semibold text-on-deep">Scope boundary. </span>
            {scopeBoundary}
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-deep-line pt-8 text-xs text-on-deep-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.{" "}
            {site.legal.status} · EIN {site.legal.ein}
          </p>
          <p className="flex gap-5">
            <Link href="/strategic-plan" className="hover:text-on-deep">
              Strategic plan
            </Link>
            <Link href="/about#safeguarding" className="hover:text-on-deep">
              Safeguarding
            </Link>
            <Link href="/contact" className="hover:text-on-deep">
              Contact
            </Link>
          </p>
        </div>
      </Container>
    </footer>
  );
}
