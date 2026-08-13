import type { Metadata } from "next";
import { Fraunces, Nunito_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { site } from "@/content/site";
import { organizationJsonLd } from "@/content/organization";
import { SpeedInsights } from "@vercel/speed-insights/next";

/**
 * Organization JSON-LD: makes the Foundation → America/Africa → country
 * hierarchy machine-readable for search and AI answer engines. Domains are
 * declared here even before their sites go live — activating a domain later
 * requires no markup change.
 */
const orgJsonLd = organizationJsonLd({
  siteUrl: site.url,
  description: site.description,
  motto: site.motto,
  ein: site.legal.ein,
  email: site.contact.email,
  telephone: site.contact.phone,
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  // SOFT rounds the serifs (set in globals.css); opsz keeps small sizes sturdy.
  axes: ["SOFT", "WONK", "opsz"],
});

const nunitoSans = Nunito_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.motto}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "mental health",
    "psychosocial support",
    "MHPSS",
    "AngelMinds",
    "Strangers Care",
    "HelpMe2",
    "MindFru",
    "BridgeMinds",
    "Cameroon",
    "Nigeria",
    "Kenya",
    "Ghana",
    "South Africa",
    "United States",
  ],
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name} — ${site.motto}`,
    description: site.description,
    url: site.url,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.motto}`,
    description: site.description,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${nunitoSans.variable} h-full`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col bg-paper text-ink">
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-brand focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-on-brand"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <SpeedInsights />
      </body>
    </html>
  );
}
