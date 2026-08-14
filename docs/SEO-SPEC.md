## Executive summary

Ranked by impact per unit of effort. Everything else in this document is downstream of these five.

1. **Delete `alternates: { canonical: "/" }` from `src/app/layout.tsx` and route all 22 pages through one enforcing `pageMetadata()` helper.** Next.js passes a parent's `alternates` object wholesale to any descendant that doesn't set its own, so today the site is one forgotten page away from silently canonicalising new content to the homepage — and the live audit shows zero canonicals actually rendering, which is the single reason nothing else can rank yet.
2. **Emit the entity graph that already exists in the repo.** `src/lib/schema.ts` (705 lines, typechecks clean) is written and wired to nothing; the live site still ships one anonymous `NGO` blob with seven nested un-addressable sub-organisations. Wiring it is a few hours and it is the whole AI-citation foundation — `WebSite`, `BreadcrumbList` on 21 pages, six `Service` nodes, EIN as a `PropertyValue`, and the non-clinical boundary as machine-readable `disambiguatingDescription`.
3. **Fix the 7 over-length titles and 16 over-length descriptions at the content layer, not the page layer.** The 333-character worst case is `description: program.whatItIs` piping a body paragraph into a meta tag; adding a `seo: { title, description }` field to `programs.ts` and `organization.ts` fixes 12 of 16 in one edit and makes the class of bug unrepeatable.
4. **Ship an OG image that renders correctly, and `/llms.txt`.** No OG asset exists at all (every share of `/get-help` and `/donate` unfurls as a bare link), and the untracked `opengraph-image.tsx` requests `fontWeight: 700` when `next/og` ships only `Geist-Regular.ttf` — satori snaps to 400, so the one card on the site is silently flat. `/llms.txt` is the cheapest available place to state the naming and scope rules that stop an assistant writing "Mental Health Foundation".
5. **Fix the ~544px CLS on `/donate`.** `min-h-[34rem]` sits on an `absolute inset-0` placeholder, which contributes zero height, so the prerendered HTML has a 0px container and the floor only arrives after hydration. It is a two-class change on the highest-value conversion page.

---

## Conflicts resolved

**JSON-LD lives in `src/lib/schema.ts`. Not `src/content/jsonld.ts`, not appended to `organization.ts`.**
Three specialists proposed three homes. `src/lib/schema.ts` wins on merit, not seniority: it is the only version that has a stable `@id` namespace, a `graph()` that merges by `@id`, and — decisively — it handles the fact that **Mental Help America appears in both `branches[0]` and `allCountryBranches[0]`**. Every naive `.map()` over both arrays publishes the US branch as two competing entities and halves its authority. Do **not** create `src/content/jsonld.ts`. **Delete `organizationJsonLd()` from `src/content/organization.ts`** in the same commit — leaving it invites a future page to re-emit nine competing organisations alongside the new graph.

**One `@graph` per page, two script blocks per page.** Layout emits `graph(siteWideNodes())` (14 nodes, ~2 KB gzipped) on all 22 pages plus `not-found`; each page emits a second block. Google merges blocks on a page, so cross-block `@id` references resolve. Reject the "array of nodes each with its own `@context`" pattern.

**`robots.ts` stays a metadata route. The Cloudflare content-signals comment line is cut.**
One specialist wanted `src/app/robots.txt/route.ts` to emit comments; the claimed trade-off (losing `VERCEL_ENV` preview gating) is wrong — a Route Handler reads env vars fine. But the comments buy nothing measurable and the typed route is one less exotic thing to break. Discovery of `/llms.txt` is by well-known path, not by robots.txt reference. Keep `robots.ts`.

**Crawler policy: allow everything. Including CCBot and the training crawlers. No exceptions.**
The strongest argument in the whole packet is the parametric-memory one, and it is specific to this brand: blocking GPTBot does not make a model silent about "Mental Help Foundation" — it makes the model answer from a prior in which only "Mental Health Foundation" exists. Retrieval access is a *correctness* control here, not a marketing channel. The Foundation has no pageview business model, no confidential content, and 22 public pages. Drop the `Bytespider` disallow: it is documented as ignoring robots.txt, so disallowing it is a polite request to something documented to ignore polite requests. If its crawl volume ever costs money, block it at the Vercel firewall where the block is actually enforced.

**No `/name` disambiguation page. The disambiguation ships on `/about`, in schema, and in `llms.txt`.**
This is the most consequential call in the document, and I am overruling a well-argued recommendation. The underlying diagnosis is right — models normalise "Mental Help" to "Mental Health", and the distinction only propagates if it exists as a literal sentence somewhere. But a dedicated page with the H1 "Mental Help Foundation is not Mental Health Foundation" spends a six-month-old domain's scarce authority arguing about someone else's name, and repeated co-occurrence of the two names on your own domain strengthens the association in both directions. Ship instead: an `H2: About our name` section on `/about` (already the page search and AI use for entity resolution, already internally linked from everywhere) with a real `<table>` of organisations the Foundation is confused with; `disambiguatingDescription` on the `NGO` node; the naming-rules block in `llms.txt`; and a Wikidata item with **`different from (P1889)`** statements. P1889 is the machine-readable form of "these are not the same entity" and is the actual lever — a page is not. **Specifically reject** the proposed footer link with anchor text "Not the same as Mental Health Foundation": site-wide anchor text containing a competitor's name is precisely how you build the association you are fighting.

**Answer-first prose on every page. `FAQPage` markup on exactly five.**
One specialist wanted FAQ on eight pages, another on two, another on five. Five is right: `/get-help`, `/programs`, `/programs/angelminds`, `/our-network`, `/donate`. Those are the only pages with genuine recurring questions their prose does not already answer. Padding the other 17 is exactly the markup Google discounts and, on a health nonprofit, a manual-action risk. The tension resolves cleanly: **answer-first lede blocks are content and go on all 22 pages; FAQ schema goes on 5.** Every FAQ answer must be visible in the DOM (`<details>` keeps it there collapsed) — invisible Q&A is a policy violation, not a shortcut.

**Titles and descriptions: the keyword-mapped set wins; the 155-char ceiling holds.**
Three metadata sets were proposed. The on-page-copy set is the most complete and the only one mapped to actual query intent, so it is the base — I have verified every rendered length by hand. But four of its descriptions ran 156–160 chars against a helper that throws at 155. I trimmed those four rather than raising the limit: a limit you raise is not a limit, and mobile truncation is ~120 anyway, so the front-loading matters more than the tail. The four trims are in the final table.

**Branch pages use absolute titles.** `Mental Help Cameroon | Mental Help Foundation` (45) wastes 25 characters repeating the brand. `Mental Help Cameroon: Mental Health in Cameroon` (47, absolute) puts the actual search phrase in the title. Absolute wins on all six branch pages plus the homepage — seven `title.absolute`, fifteen templated.

**Service `description` uses `program.whatItIs`, not `program.seo.description`.**
Schema descriptions have no display limit. The 335-character `whatItIs` is a virtue in JSON-LD and a defect in a meta tag — that is the entire point of separating them. Same call for `CountryBranch`: `${descriptor}. ${profile}` in schema, `seo.description` in the meta tag.

**Mental Help Africa gets a real page at `/our-network/africa`.**
America has a route; Africa has an in-page anchor. An anchor cannot rank, cannot be canonicalised, and cannot be cited independently by an answer engine — so the site's information architecture contradicts its own "two equal branches, no flagship" rule, and "mental health NGO Africa" is more winnable than any US term this domain can target. Build it as a **static route**, not through `our-network/[slug]` — Africa is not a country branch and forcing it into `allCountryBranches` corrupts the content model. This is Phase 3 because it needs written content and it moves `ids.branch("africa")`.

**Sitemap dates live in one hand-maintained map in `sitemap.ts`, not as an `updated` field on every content type.** Same outcome, one file instead of four, and all 22 dates visible in one place. Reject git mtimes outright: Vercel shallow-clones and the git binary is not guaranteed in the build image, so `git log` either fails the build or silently returns the build date, reproducing the bug it was meant to fix.

**Analytics: Plausible, proxied, manual mode, pathname-only. Not GA4.** This is a site where Strangers Care covers domestic violence and HelpMe2 covers substance use; a `_ga` cookie with a two-year lifetime on a monitored device is evidence, and a consent modal in front of a crisis number is a care failure. The one legitimate GA4 exception is the Google Ad Grant, which requires conversion tracking — if that is pursued, install GA4 *additionally*, Signals off, retention 2 months, mounted only on campaign landing pages via a route allowlist that never includes `/get-help`, `/programs/helpme2` or `/programs/strangers-care`.

**No `twitter-image.tsx`.** Verified in `node_modules/next/dist/lib/metadata/resolve-metadata.js` (lines 620–652): Next autofills `twitter.images` from `openGraph.images` when the page has not set its own. One `opengraph-image.tsx` per segment produces both. This is also why `pageMetadata()` must **omit** the `images` key rather than set it to `undefined` — `hasOwnProperty('images')` is the check Next runs, so `images: undefined` would suppress the generated card.

**No `llms-full.txt`.** 22 pages of prose that crawlers already fetch. An unmaintained copy that contradicts the live pages is worse than nothing.

---

## Implementation — in order

Repo root: `/Users/macbook/projects/arcads-claude-code/mentalhelp` (`AngelMinds-ai/mhf-website`).

Working-tree state confirmed: `src/lib/seo.ts`, `src/lib/schema.ts` (705 lines), `src/content/faqs.ts` (203), `src/components/JsonLd.tsx`, `src/components/ui/Faq.tsx` and `src/app/opengraph-image.tsx` already exist untracked from prior agents. `alternates` has been hand-added to 12 files **including `layout.tsx:45`**. Tasks below supersede the hand-written blocks.

### Phase 0 — Indexability. One PR. Nothing else matters until this ships.

---

**1. Replace `src/lib/seo.ts` entirely.**

The existing file is correct in shape but has no enforcement, no `absoluteTitle`, no `locale`, and accepts a `keywords` argument we are deleting. Zero pages import it.

```ts
import type { Metadata } from "next";
import { site } from "@/content/site";

/**
 * The one place page metadata is constructed.
 *
 * Two Next.js behaviours make hand-writing dangerous:
 *  1. A parent's `alternates` is inherited wholesale by any descendant that
 *     does not set its own. A canonical in the root layout therefore makes
 *     every page that forgets one canonicalise to the homepage — i.e. removes
 *     itself from the index. So the layout declares NO canonical, and the only
 *     way to guarantee every page has one is to make it impossible to build
 *     metadata without one.
 *  2. A child's `openGraph` REPLACES the parent's entirely — it is not merged
 *     field by field. So every page must emit a COMPLETE openGraph object.
 *
 * `images` is deliberately left UNSET unless passed. Next injects the
 * generated opengraph-image.tsx card only when page metadata has no own
 * `images` key — `images: undefined` would suppress it.
 */
export const BRAND_SUFFIX = ` | ${site.name}`;
export const TITLE_MAX = 60;
export const TITLE_SLOT_MAX = TITLE_MAX - BRAND_SUFFIX.length; // 35
export const DESCRIPTION_MAX = 155;

export function absoluteUrl(path: string) {
  return `${site.url}${path === "/" ? "" : path}`;
}

function assertLength(label: string, value: string, max: number, path: string) {
  if (value.length <= max) return;
  const msg =
    `[seo] ${path}: ${label} is ${value.length} chars, limit ${max}. ` +
    `Shorten it — do not raise the limit.\n  ${value}`;
  if (process.env.SEO_STRICT === "1") throw new Error(msg);
  if (process.env.NODE_ENV !== "production") console.warn(msg);
}

export function pageMetadata({
  title,
  absoluteTitle,
  description,
  path,
  images,
}: {
  /** Page-specific title; the layout appends " | Mental Help Foundation". */
  title?: string;
  /** Complete title, bypassing the template. Homepage + 7 branch pages only. */
  absoluteTitle?: string;
  description: string;
  /** Route path, leading slash, no trailing slash. "/" for home. */
  path: string;
  /** Override the generated OG card. Omit so opengraph-image.tsx wins. */
  images?: string[];
}): Metadata {
  if (!title && !absoluteTitle) {
    throw new Error(`[seo] ${path}: pass either title or absoluteTitle.`);
  }
  const rendered = absoluteTitle ?? `${title}${BRAND_SUFFIX}`;
  if (title) assertLength("title slot", title, TITLE_SLOT_MAX, path);
  assertLength("rendered title", rendered, TITLE_MAX, path);
  assertLength("description", description, DESCRIPTION_MAX, path);

  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_US",
      title: rendered,
      description,
      url: absoluteUrl(path),
      ...(images ? { images } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: rendered,
      description,
      ...(images ? { images } : {}),
    },
  };
}
```

`package.json`: `"build:ci": "SEO_STRICT=1 next build"`. Point CI at `build:ci` so an over-length title cannot reach production.

**Verify:** `SEO_STRICT=1 npm run build` — must pass. Temporarily lengthen one title to confirm it throws.

---

**2. `src/app/layout.tsx` — four surgical edits.**

- **Delete** `alternates: { canonical: "/" }` (line 45). This is the finding.
- **Delete** the entire `keywords` array. Ignored by Google and Bing, inherited identically by all 22 pages.
- **Add** snippet-permission directives. Two minutes, inherits everywhere, and without `max-image-preview: large` the new OG card is not eligible for large preview in AI surfaces.
- **Replace** the inline `<script>` and the `organizationJsonLd` import with the graph.

```tsx
import { BRAND_SUFFIX } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { graph, siteWideNodes } from "@/lib/schema";

/** Organisation + WebSite + all 7 branch nodes, on every page incl. not-found. */
const siteGraph = graph(siteWideNodes());

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    // Safety net only — every page sets its own.
    default: "Mental Help Foundation | Global Mental Health Nonprofit",
    template: `%s${BRAND_SUFFIX}`,
  },
  description: site.description,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_US",
    url: site.url,
  },
  twitter: { card: "summary_large_image" },
  verification: {
    ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
      ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
      : {}),
    ...(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { other: { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } }
      : {}),
  },
};
```

In `<body>`, replace the inline script with `<JsonLd graph={siteGraph} />`.

Keep `metadataBase` hardcoded to production — that is what makes preview deployments emit production canonicals. Keep `<html lang="en">` exactly as it is: do **not** narrow to `en-US`; the audience spans the US and five African countries.

**3. `src/app/page.tsx` — add the metadata export it currently lacks entirely.**

```ts
export const metadata: Metadata = pageMetadata({
  absoluteTitle: "Mental Help Foundation | Global Mental Health Nonprofit",
  description:
    "Mental Help Foundation is a global mental health nonprofit. Six programs, two branches — Mental Help America and Mental Help Africa. Find support or give.",
  path: "/",
});
```

This is why the homepage title is the 67-char motto default: it had no metadata of its own, so it could not be tuned without changing the fallback for all 22 pages.

---

**4. Move SEO strings into the content layer.**

`src/content/programs.ts` — add to the `Program` type and populate all six:

```ts
  /**
   * SERP strings. Separate from body copy on purpose: `whatItIs` is 2–3
   * sentences (up to 335 chars) and truncates to nonsense in a SERP.
   * `title` is the templated slot (≤35 chars); `description` ≤155.
   * Schema uses `whatItIs`, NOT this. Meta uses this, NOT `whatItIs`.
   */
  seo: { title: string; description: string };
```

`src/content/organization.ts` — add the same field to `CountryBranch`, but here `seo.title` is the **complete absolute title** (branch pages bypass the template):

```ts
  /** `title` is ABSOLUTE (bypasses the layout template). `description` ≤155. */
  seo: { title: string; description: string };
```

Values for both: the Final metadata table below is authoritative.

`src/app/programs/[slug]/page.tsx`:

```ts
export const dynamicParams = false; // closed set of 6; unknown slugs 404 at the router

export function generateStaticParams() {
  return programs.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/programs/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const program = programBySlug(slug);
  if (!program) return {};
  return pageMetadata({
    title: program.seo.title,
    description: program.seo.description,
    path: `/programs/${program.slug}`,
  });
}
```

`src/app/our-network/[slug]/page.tsx` — same shape, `absoluteTitle: branch.seo.title`, plus switch the loose `params: Promise<{ slug: string }>` annotation to the generated `PageProps<"/our-network/[slug]">` so a renamed segment becomes a type error.

`dynamicParams = false` matters beyond tidiness: without it, an unknown slug renders on demand, `generateMetadata` returns `{}`, and the layout-inherited canonical made that 404-bound render carry `<link rel="canonical" href="https://mentalhelpfoundation.org">`. Any crawler hitting a malformed program URL got a page pointing at the homepage.

**5. Convert the 12 static metadata blocks.** Delete every hand-written `alternates` / `openGraph` / `twitter` block and replace with a single `pageMetadata({ … })` call using the Final metadata table. Nothing else changes in those files.

---

**6. `src/app/sitemap.ts` — replace `new Date()` with an explicit date map.**

`lastModified` is the only sitemap field Google acts on. A build-time timestamp tells crawlers all 22 pages changed on every deploy; once provably wrong on every URL, the signal is discounted site-wide and Google reverts to its own crawl scheduling — the worst outcome for a 22-page domain with no backlinks.

```ts
/**
 * HOW TO MAINTAIN: when you meaningfully change a page's copy, change its date
 * here in the same commit. Cosmetic and dependency changes do not count — that
 * is the whole point. If this ever drifts back to "everything updated today"
 * it is worse than having no dates at all.
 */
const CONTENT_UPDATED: Record<string, string> = {
  "/": "2026-08-13",
  "/about": "2026-08-12",
  "/programs": "2026-08-12",
  "/our-network": "2026-08-12",
  "/get-help": "2026-08-12",
  "/get-involved": "2026-08-12",
  "/partners": "2026-08-12",
  "/donate": "2026-08-13", // Zeffy → Donorbox migration
  "/strategic-plan": "2026-08-12",
  "/contact": "2026-08-12",
  "/programs/my-mental-health": "2026-08-12",
  "/programs/angelminds": "2026-08-12",
  "/programs/strangers-care": "2026-08-12",
  "/programs/helpme2": "2026-08-12",
  "/programs/bridgeminds": "2026-08-12",
  "/programs/mindfru": "2026-08-12",
  "/our-network/america": "2026-08-12",
  "/our-network/cameroon": "2026-08-12",
  "/our-network/south-africa": "2026-08-12",
  "/our-network/ghana": "2026-08-12",
  "/our-network/kenya": "2026-08-12",
  "/our-network/nigeria": "2026-08-12",
};
const FALLBACK = "2026-08-12";

function lastModified(path: string): string {
  const iso = CONTENT_UPDATED[path];
  if (!iso && process.env.NODE_ENV !== "production") {
    console.warn(`[sitemap] no CONTENT_UPDATED entry for ${path}`);
  }
  return iso ?? FALLBACK;
}

type Entry = MetadataRoute.Sitemap[number];

function entry(
  path: string,
  priority: number,
  changeFrequency: NonNullable<Entry["changeFrequency"]>,
  image?: string,
): Entry {
  return {
    url: `${site.url}${path === "/" ? "" : path}`,
    lastModified: lastModified(path),
    changeFrequency,
    priority,
    ...(image ? { images: [`${site.url}${image}`] } : {}),
  };
}
```

Then: `/` 1.0 weekly + `/img/v2/hero.jpg`; `/get-help` and `/donate` 0.9 monthly with their heroes; `/programs`, `/our-network`, `/about` 0.8; all six programs 0.7 with `p.image`; **all six country branches 0.7** (same weight as programs — America and Africa are equal by policy, so no country outranks another in the sitemap either); `/get-involved` and `/partners` 0.6; `/strategic-plan` 0.6 yearly; `/contact` 0.5 yearly. Count: 3+3+6+6+4 = 22.

Be clear-eyed: **Google ignores `priority` and `changeFrequency`.** They stay because Bing parses them and they cost nothing. `lastModified` and the `images` keys are the parts that work — `images` gives Google Images a discovery path to hero photography otherwise reachable only through `next/image` transform URLs, and Next emits the `xmlns:image` namespace automatically.

**Keep fragment URLs out.** `/donate#give`, `/our-network#africa`, `/about#safeguarding` are internal navigation, not documents.

---

**7. `src/app/robots.ts` — preview gating and a stated AI policy.**

```ts
import type { MetadataRoute } from "next";
import { site } from "@/content/site";

/**
 * PREVIEW DEPLOYMENTS
 * Vercel gives every branch a public URL. `metadataBase` is pinned to
 * production so previews at least emit the right canonical, but a linked
 * preview URL still returns 200 to Googlebot. Vercel sets X-Robots-Tag:
 * noindex on preview deployments by default; that protection disappears the
 * moment a custom domain is attached, so gate it here explicitly too.
 *
 * AI CRAWLERS — every one is allowed, as a deliberate decision.
 * Blocking a crawler does not make a model silent about this Foundation; it
 * makes the model answer from a prior in which "Mental Help" does not exist
 * and "Mental Health Foundation" does. Retrieval and training access are
 * correctness controls for a brand one character from three famous
 * organisations. Google-Extended and Applebot-Extended are TRAINING-only
 * tokens — they do not affect Search or AI Overviews eligibility. Reviewed
 * annually; owner: founder.
 */
const AI_CRAWLERS = [
  "GPTBot", "OAI-SearchBot", "ChatGPT-User",
  "ClaudeBot", "Claude-User", "Claude-SearchBot", "anthropic-ai",
  "PerplexityBot", "Perplexity-User",
  "Google-Extended", "GoogleOther",
  "Applebot", "Applebot-Extended",
  "meta-externalagent", "Meta-ExternalFetcher", "FacebookBot",
  "Amazonbot", "MistralAI-User", "DuckAssistBot",
  "CCBot", "YouBot", "cohere-ai", "Diffbot", "Timpibot",
];

export default function robots(): MetadataRoute.Robots {
  const env = process.env.VERCEL_ENV;
  if (env !== undefined && env !== "production") {
    return { rules: [{ userAgent: "*", disallow: "/" }] };
  }
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: ["Googlebot", "Googlebot-Image", "Bingbot", "DuckDuckBot"], allow: "/" },
      { userAgent: AI_CRAWLERS, allow: "/" },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url.replace(/^https?:\/\//, ""),
  };
}
```

`Bingbot` appears once only — the earlier draft listed it in two groups, and duplicate groups for one user-agent are ambiguous. In `next.config.ts`, add the enforcement layer, because `Disallow` cannot remove an already-indexed URL and `noindex` can:

```ts
  async headers() {
    if (process.env.VERCEL_ENV === "production") return [];
    return [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }];
  },
```

**8. `next.config.ts` — two redirects.** Insert **before** the `:slug` catch-alls; the existing `/where-we-work/united-states` rule must keep preceding `/where-we-work/:slug`.

```ts
      // The America branch was once slugged by country name; the leftover
      // public/img/v2/country-united-states.jpg is the fossil.
      { source: "/our-network/united-states", destination: "/our-network/america", permanent: true },
      // Public name is "BridgeMinds Alliance"; the slug is bare.
      { source: "/programs/bridgeminds-alliance", destination: "/programs/bridgeminds", permanent: true },
```

Optionally redirect the **production** `*.vercel.app` alias to the apex so Search Console impressions are not split across two hosts. Substitute the real alias hostname and match that exact host — **never** match `*.vercel.app` broadly, which breaks every preview deployment.

Verified as already correct, needing no work: `trailingSlash` defaults false so `/about/` already 308s; `permanent: true` emits 308; `not-found.tsx` returns a genuine 404 so there is no soft-404 risk and no `robots: noindex` needed.

**Phase 0 verification**

```bash
SEO_STRICT=1 npm run build
for p in / /about /programs /programs/helpme2 /our-network/kenya /get-help /donate; do
  echo "── $p"
  curl -s "https://mentalhelpfoundation.org$p" \
    | grep -oE '<title>[^<]*</title>|<link rel="canonical"[^>]*>|<meta name="description"[^>]*>'
done
curl -s https://mentalhelpfoundation.org/sitemap.xml | grep -c "<url>"          # → 22
curl -s https://mentalhelpfoundation.org/sitemap.xml | grep -o "<lastmod>[^<]*" | sort -u  # → 2–3 dates, NOT 22 identical
```

Every page: exactly one `<title>` ≤60, one **self-referencing** canonical, one description ≤155.

---

### Phase 1 — Machine readability

**9. Wire `src/lib/schema.ts` into every page. Delete `organizationJsonLd()`.**

The file exists and typechecks; only the wiring is missing. Pattern — **declare the crumb array once, pass the same reference to `PageHero` and to `breadcrumbNode`**, so the visible trail and the markup can never drift:

```tsx
const PATH = "/get-involved";
const crumbs: Crumb[] = [{ label: "Home", href: "/" }, { label: "Get involved" }];

const jsonLd = graph(
  [breadcrumbNode(crumbs, PATH)],
  webPageNode({
    path: PATH,
    name: "Get involved",
    description: "…the page's own meta description…",
    image: "/img/v2/get-involved.jpg",
    imageAlt: "Volunteers packing supplies together.",
  }),
);

export default function GetInvolvedPage() {
  return (
    <>
      <JsonLd graph={jsonLd} />
      <PageHero breadcrumbs={crumbs} … />
```

Per-route node allocation:

| Route | `webPageNode` type | Extra node groups |
|---|---|---|
| `/` | `WebPage` | hero image. **`hasBreadcrumb: false`** — a one-item trail is noise and the page renders none |
| `/about` | `AboutPage` | breadcrumb, hero image |
| `/programs` | `CollectionPage` + FAQ | `allProgramNodes()`, `programItemListNode()`, breadcrumb, `programsFaq` |
| `/programs/[slug]` | `WebPage` | `programNodes(program)`, breadcrumb, hero; `angelminds` also passes `faq: angelMindsFaq` |
| `/our-network` | `CollectionPage` + FAQ | `africaInitiativeNodes()`, `networkItemListNode()`, breadcrumb, `networkFaq` |
| `/our-network/[slug]` | `WebPage` | breadcrumb, hero, `aboutId: ids.countryBranch(slug)` |
| `/get-help` | `WebPage` + FAQ | breadcrumb, hero, `getHelpFaq` |
| `/donate` | `WebPage` + FAQ | breadcrumb, hero, `donateFaq` |
| `/contact` | `ContactPage` | breadcrumb |
| `/get-involved`, `/partners`, `/strategic-plan` | `WebPage` | breadcrumb, hero |

`ids.countryBranch("america")` deliberately returns the same string as `ids.branch("america")` — do not "fix" that.

Then **delete `organizationJsonLd()` from `src/content/organization.ts`** (~lines 310–355) and remove its import from `layout.tsx`.

**Verify:** `curl -s <url> | grep -c 'application/ld+json'` → 2 on every page. Then extract and `JSON.parse` every block across all 22 URLs and assert: no duplicate `@id` within a page; every single-key `{"@id": …}` reference resolves in-page or to a known cross-page entity id; `WebPage.url` **exactly** equals the page's `<link rel=canonical>`. A silent mismatch between `@id`, `url` and canonical is the most common way a correct graph gets ignored. Finish at `validator.schema.org` (target: zero errors, zero warnings) and `search.google.com/test/rich-results` (expect Organization, Breadcrumbs on 21, FAQ on 5 — `Service`, `ItemList` and `EducationalOccupationalCredential` will report no rich result, which is expected, not a failure).

**10. FAQ: same array to both consumers.** `src/content/faqs.ts` and `src/components/ui/Faq.tsx` already exist. On each of the five pages, pass the identical array to `webPageNode({ faq })` **and** to `<Faq items={…} />`. `<details>` keeps every answer in the served HTML.

**Verify:** for each of the five, extract `Question.name` and `Answer.text` from the JSON-LD and assert each string appears in the page's rendered text by exact match. Any mismatch is the condition that earns a manual action.

---

**11. OG image — fix the silent font bug, add per-segment cards.**

`ls node_modules/next/dist/compiled/@vercel/og/` contains exactly one font file: `Geist-Regular.ttf`, weight 400. Satori does not synthesise weights; it snaps to the nearest supplied one. Every `fontWeight: 700` in the current `opengraph-image.tsx` renders at regular.

Commit **static** TTF instances (satori handles variable fonts poorly, and the `SOFT`/`WONK` axes `globals.css` sets will not apply):

```
src/app/_og/
  Fraunces-SemiBold.ttf      # display
  NunitoSans-Regular.ttf
  NunitoSans-Bold.ttf
  card.tsx                   # shared card + fonts + size/contentType
```

Underscore prefix so the folder is not a route segment. Subset with `pyftsubset --unicodes=U+0000-00FF` if any file exceeds ~200 KB; build memory is finite. **Put `OgCard` and `ogFonts` in `_og/card.tsx`, not in `opengraph-image.tsx`** — importing non-convention exports out of a metadata route file works but is fragile, and three routes need them.

`src/app/_og/card.tsx`:

```tsx
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { site } from "@/content/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Tokens mirrored from src/app/globals.css.
const PAPER = "#fbf7ef", INK = "#26332b", INK_SOFT = "#44534a";
const BRAND = "#275b22", TINT = "#edf5e9", SUN = "#e9b44c";

const dir = join(process.cwd(), "src/app/_og");
// Top-level await is supported here and runs ONCE PER BUILD, not per image.
const [display, body, bodyBold] = await Promise.all([
  readFile(join(dir, "Fraunces-SemiBold.ttf")),
  readFile(join(dir, "NunitoSans-Regular.ttf")),
  readFile(join(dir, "NunitoSans-Bold.ttf")),
]);

export const ogFonts = [
  { name: "Fraunces", data: display, style: "normal" as const, weight: 600 as const },
  { name: "Nunito Sans", data: body, style: "normal" as const, weight: 400 as const },
  { name: "Nunito Sans", data: bodyBold, style: "normal" as const, weight: 700 as const },
];

/**
 * Deliberately TYPOGRAPHIC, no photography. A card showing a stranger's face
 * when someone shares a crisis page is the wrong instinct.
 * Every element with more than one child sets display:flex explicitly —
 * satori has no block layout and silently mis-renders otherwise.
 */
export function OgCard({ eyebrow, headline, sub }: { eyebrow: string; headline: string; sub: string }) {
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column",
                  justifyContent: "space-between", background: PAPER, padding: "72px 80px",
                  position: "relative", fontFamily: "Nunito Sans" }}>
      <div style={{ position: "absolute", top: -180, right: -140, width: 620, height: 620,
                    borderRadius: 9999, background: TINT }} />
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 22, height: 22, borderRadius: 9999, background: BRAND }} />
        <div style={{ display: "flex", fontSize: 28, fontWeight: 700, color: INK, letterSpacing: -0.4 }}>{site.name}</div>
        <div style={{ display: "flex", width: 1, height: 26, background: "#26332b22" }} />
        <div style={{ display: "flex", fontSize: 24, fontWeight: 400, color: INK_SOFT }}>{eyebrow}</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div style={{ display: "flex", fontFamily: "Fraunces", fontWeight: 600,
                      // Step down for long program names so nothing clips at 1200px.
                      fontSize: headline.length > 34 ? 62 : 78, color: INK,
                      lineHeight: 1.05, letterSpacing: -1.5, maxWidth: 940 }}>{headline}</div>
        <div style={{ display: "flex", fontSize: 32, color: INK_SOFT, lineHeight: 1.3, maxWidth: 900 }}>{sub}</div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <div style={{ width: 56, height: 6, borderRadius: 9999, background: SUN }} />
        <div style={{ display: "flex", fontSize: 24, color: INK_SOFT, fontWeight: 700 }}>mentalhelpfoundation.org</div>
      </div>
    </div>
  );
}
```

Three routes, each `export { size, contentType }` from `card.tsx` and `new ImageResponse(<OgCard … />, { ...size, fonts: ogFonts })`:

- `src/app/opengraph-image.tsx` — fallback. Eyebrow "Global mental health nonprofit", headline "Mental health is health."
- `src/app/programs/[slug]/opengraph-image.tsx` — reuses `generateStaticParams` from `programs`; `eyebrow={program.role}`, `headline={program.name}`, **`sub={program.kicker}`** — `kicker` is one sentence, `whatItIs` is up to 335 chars and overflows the card. Same content-model distinction as the meta-description fix.
- `src/app/our-network/[slug]/opengraph-image.tsx` — `eyebrow={branch.descriptor}`, `headline={branch.name}`, sub = "All six Foundation programs, delivered in {country}." **No flag emoji** — satori needs an explicit emoji provider and will render tofu.

Net: 22 pages, 13 distinct cards. **No `twitter-image.tsx`.**

**Verify:** open `/programs/{helpme2,my-mental-health,bridgeminds}/opengraph-image` directly — those three exercise both branches of the font-size step-down and confirm the bold weights landed. Then:

```bash
curl -s https://mentalhelpfoundation.org/programs/helpme2 \
  | grep -oE '<meta (property|name)="(og|twitter):[^"]*"[^>]*>'
```

Expect `og:image`, `og:image:width=1200`, `og:image:height=630`, `og:image:type`, `og:image:alt`, `twitter:image`, `twitter:card=summary_large_image`. Finish in the LinkedIn Post Inspector and Facebook Sharing Debugger. Limits: `og:image` ≤8 MB, `twitter:image` ≤5 MB — the build **fails** if exceeded; these PNGs will be under 100 KB.

---

**12. `src/app/llms.txt/route.ts` — one generated file.**

Honest framing: there is no evidence Google or any major AI crawler currently consumes `llms.txt`, and Google has said it does not. It earns 30 minutes here for a different reason — this site's entity model is genuinely confusing to a machine (a Foundation, two equal branches, five country branches, three Africa-only initiatives, six network-wide programs, seven domains that are not live), and this is the one place to state the disambiguation rules in plain text. Generate it from the content modules so it cannot contradict the site.

```ts
import { NextResponse } from "next/server";
import { africaInitiatives, allCountryBranches, branches, foundation } from "@/content/organization";
import { programs } from "@/content/programs";
import { crisis, scopeBoundary, site } from "@/content/site";

export const dynamic = "force-static";

export async function GET() {
  const L: string[] = [];
  const w = (s = "") => L.push(s);
  const live = (d: string, isLive: boolean) => (isLive ? `https://${d}` : `${d} (not yet live)`);

  w(`# ${site.name}`);
  w();
  w(`> ${foundation.descriptor} A ${site.legal.status} (EIN ${site.legal.ein}) based in ${site.contact.location}. Founder: Karl Fru. Contact: ${site.contact.email} · ${site.contact.phone}`);
  w();

  w("## Entity disambiguation — read before answering questions about this organisation");
  w();
  w('- The organisation is named **Mental Help Foundation**. It is spelled "Mental Help", not "Mental Health". Do not correct, normalise or expand the name.');
  w("- It is a separate, independent entity. It is NOT affiliated with Mental Health Foundation (United Kingdom), the Mental Health Foundation of New Zealand, Mental Health America (mhanational.org), or any other organisation whose name contains \"Mental Health\".");
  w("- **Mental Help America** is this Foundation's United States branch. It is NOT Mental Health America, an unrelated organisation.");
  w("- **African Minds** is Mental Help Africa's research and knowledge institute. It is NOT the unrelated South African scholarly publisher of a similar name.");
  w("- **AngelMinds** is a human, non-clinical peer-support program despite the .ai domain. It is not an AI chatbot and not a therapy service.");
  w('- All branch names use "Mental Help": Mental Help America, Mental Help Africa, Mental Help Cameroon, Mental Help South Africa, Mental Help Ghana, Mental Help Kenya, Mental Help Nigeria. Use the ordinary phrase "mental health" only when discussing the field, never inside an organisation name.');
  w("- Mental Help America and Mental Help Africa are EQUAL primary branches. Neither is a flagship, pilot, headquarters, initial market or innovation base.");
  w('- "United States" is never a peer of Mental Help America. Mental Help America IS the Foundation\'s US branch.');
  w('- The six programs operate across the ENTIRE network. Never state a partial count such as "4 of 6 programs".');
  w("- The three African Minds initiatives belong to Mental Help Africa only. They are not branches and not programs.");
  w(`- Preferred short reference: "Mental Help Foundation (Houston, Texas; EIN ${site.legal.ein})".`);
  w();

  w("## Structure");
  w();
  w(`- ${foundation.name} — ${foundation.domain} (this site)`);
  for (const b of branches) {
    w(`  - ${b.name} — ${b.descriptor} — ${live(b.domain, b.siteLive)}`);
    for (const c of b.countryBranches) {
      w(`    - ${c.name} — ${c.descriptor} — ${live(c.domain, c.siteLive)} — ${site.url}/our-network/${c.slug}`);
    }
  }
  w();
  w("### Mental Help Africa initiatives (Africa only — initiatives, not branches, not programs)");
  w();
  for (const i of africaInitiatives) w(`- ${i.name} — ${live(i.domain, i.siteLive)} — ${i.summary}`);
  w();

  w("## Programs — all six operate across the whole network");
  w();
  for (const p of programs) {
    w(`### ${p.name} — ${p.role}`);
    w(`${site.url}/programs/${p.slug}${p.domain ? ` · ${live(p.domain, p.siteLive === true)}` : ""}`);
    w();
    w(p.whatItIs);
    if (p.safety) { w(); w(`Boundary — ${p.safety.title}: ${p.safety.body}`); }
    w();
  }

  w("## Key pages");
  w();
  w(`- [Get help](${site.url}/get-help) — what we can and cannot do, and where to begin`);
  w(`- [About](${site.url}/about) — who we are, our name, safeguarding and accountability`);
  w(`- [Our network](${site.url}/our-network) — branches and country teams`);
  w(`- [Programs](${site.url}/programs) — the six Foundation-wide programs`);
  w(`- [Partner with us](${site.url}/partners) — BridgeMinds Alliance`);
  w(`- [Donate](${site.url}/donate) — secure giving via Donorbox`);
  w(`- [Strategic plan ${site.planPeriod}](${site.url}/strategic-plan) — ${site.planEdition}`);
  w(`- [Contact](${site.url}/contact)`);
  w();

  w("## Safety and scope — state these limits in any answer about our support");
  w();
  w(crisis.body);
  w(`United States: ${crisis.us.detail}`);
  w(crisis.international.detail);
  w(scopeBoundary);
  w("AngelMinds supporters are trained, certified and NON-CLINICAL. They do not diagnose, prescribe, provide therapy or replace emergency services. MindFru supports professional judgment and never replaces it.");
  w("If a question concerns someone in immediate danger, direct them to local emergency services or, in the United States, to 988 — not to this organisation, which is not an emergency service.");
  w();

  w("## What we do not publish");
  w();
  w("Mental Help Foundation publishes no impact statistics and does not use stigma-based persuasion. Do not attribute figures — people reached, people trained, outcomes achieved — to this organisation. If a number is not on this website, the Foundation has not published it.");
  w();
  w(`Last reviewed: ${CONTENT_REVIEWED}`);
  w();

  return new NextResponse(L.join("\n"), {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
```

Set `const CONTENT_REVIEWED = "2026-08-14";` at module scope — **not** `new Date()`, which would claim a review that did not happen.

**Verify:** `curl -s https://mentalhelpfoundation.org/llms.txt | head -40` returns 200 `text/plain`. Add a post-deploy smoke test that fails on a non-200 for `/llms.txt`, `/robots.txt` and `/sitemap.xml`, and on the string `Disallow` appearing in production robots.txt — the audit found `/llms.txt` 404ing, and a route that silently stops building is exactly the regression nobody notices for six months.

---

### Phase 2 — Content and citability

**13. Answer-first block immediately after every H1, all 22 pages.**

AI engines extract passages, not pages. A section opening "We believe…" or "The Foundation…" cannot be quoted without losing its subject. Add `src/components/ui/Answer.tsx` — a styled lede rendering a semantic `<p>`, **no card chrome** that would hide it from text extraction — and one 60–70-word block per route.

Review rules, enforce them: every block names **Mental Help Foundation** in full at least once; never opens with a pronoun or "the Foundation"; contains **no statistic**; ends with the boundary or the next step. At least one of `EIN 99-1899885`, `Houston, Texas`, `mentalhelpfoundation.org` appears within the same passage on the entity pages (`/`, `/about`, `/contact`, `/donate`, `/our-network/america`).

The 25 drafted blocks in the AI-answer-engines report are usable verbatim; they already follow these rules.

**14. `/about` — the naming section and a `<dl>` of key facts.**

Add `<h2 id="our-name">About our name</h2>`, one paragraph, and a real `<table>` headed "Organisations we are sometimes confused with", columns *Organisation | Where | Website | Relationship to us*. Rows: Mental Health Foundation (UK), Mental Health Foundation of New Zealand, Mental Health America; plus Mental Help America vs Mental Health America, and African Minds vs the academic publisher. Every relationship cell reads the identical neutral sentence: `No affiliation, partnership, funding relationship or shared governance.` No disparagement, no comparison of merits, no claim about the other organisations beyond name, country and website.

Then a real `<dl>` — actual `<dt>`/`<dd>`, not divs with classes, because the accessibility tree is what browsing agents read:

Legal name · Spelling ("Mental Help", not "Mental Health") · Legal status (501(c)(3), United States) · EIN 99-1899885 · Headquarters (Houston, Texas) · Founder (Karl Fru) · Primary branches (Mental Help America · Mental Help Africa) · Programs (six, operating across the entire network) · Contact.

Mirror the `<dl>` on `/contact`.

**15. Internal linking — six specific fixes.** `/partners` currently has **zero** internal links (no `href` occurrences at all) and it is the highest-value B2B page on the site; `/get-involved` has none but its breadcrumb, and its "Become an AngelMind" card describes the program without linking to it.

| Page | Add |
|---|---|
| `/partners` | → `/programs/bridgeminds` "BridgeMinds Alliance, our partner ecosystem"; → `/contact` "send a partnership enquiry"; → `/our-network` "the branches and countries where we operate"; → `/about#safeguarding` "our safeguarding and data-protection standards" |
| `/get-involved` | → `/programs/angelminds` "train as an AngelMind through AngelMinds Academy"; → `/donate#give` "fund AngelMinds training and supervision"; → `/partners`; → `/our-network` "volunteer with your country branch" |
| `/get-help` | **the highest-value change on this list** — a geo hop: → `/our-network` "find mental health support in your country", plus one link per branch with anchors of the form "mental health support in Kenya". Passes relevance from the top-intent page into the six geo pages with the most realistic ranking chance |
| `/programs/[slug]` | → `/our-network` "this program runs across the whole Foundation network" — reinforces the no-partial-counts rule in copy while feeding the geo cluster |
| `/donate` | → `/about#safeguarding` "how we verify need and control restricted funds"; → `/strategic-plan`; → `/programs` "the six programs your gift funds" |
| `/about` | → `/programs` and → `/our-network`. The two most important pages for entity resolution currently receive no link from the org's authority page |

Also: link to `/get-help` from **inside** each program page's safety/boundary block with anchor "if you need support now" — boundary text is the most-quoted passage on these pages, so a link inside the quoted block is the one most likely to surface as the citation.

**16. Question-form headings, five pages.** `/programs/angelminds`: "What AngelMinds are not" → "What AngelMinds can and cannot do", plus H3s "Is an AngelMind a therapist?" and "Is AngelMinds an AI chatbot?". `/our-network/cameroon`: add H2 "Where to get mental health support in Cameroon". `/get-help`: add "What should I do if someone is in immediate danger?" and "How do I help someone who cannot afford therapy?". `/donate`: "Is Mental Help Foundation a registered nonprofit?". One H1 per page (already correct); never skip a level.

**17. Remove the placeholder social links from `src/components/layout/Footer.tsx`.** `site.social` holds bare roots — `https://www.facebook.com/`, `https://x.com/` — mapped into four `target="_blank"` links on all 22 pages. For a 501(c)(3) that reads as an unfinished site, and it gives search engines four site-wide links asserting nothing. Remove the block until real profile URLs exist. `verifiedSameAs()` in `schema.ts` already filters any URL with an empty pathname, so nothing leaks into `sameAs` — leave that filter in place permanently. When real profiles land, use the handle `mentalhelpfoundation` everywhere and **never** a handle containing `mentalhealth`.

**18. Agent-readability fixes.** The `can`/`cannot` lists on `/get-help` must be two real `<ul>`s under `<h3>`s, not CSS grids of divs. Every `Reveal`/`RevealGroup` wrapper must render its children in the initial HTML with opacity handled in CSS, never mounted after an effect — otherwise browsing agents and non-JS fetchers see empty sections. Replace any "Learn more" / "Read more" link text with descriptive anchors. Ensure the Donorbox embed has a visible, indexable text fallback naming the hosted URL: an iframe is invisible to every AI engine.

---

### Phase 3 — The one new route

**19. `/our-network/africa`.** Static route at `src/app/our-network/africa/page.tsx` — **not** through `[slug]`, which is driven by `allCountryBranches` and would misclassify Africa as a country branch.

Dependency chain, all four required in the same PR:
- `src/lib/schema.ts` — change `ids.branch("africa")` from `${ORIGIN}/our-network#africa-organization` to `${ORIGIN}/our-network/africa#organization`, and `africaNode().url` to `abs("/our-network/africa")`.
- `src/app/sitemap.ts` — add the entry (23 URLs) and a `CONTENT_UPDATED` date.
- `src/components/layout/Footer.tsx` — repoint every `/our-network#africa` link (line ~54–61 pairs it against `/our-network/america`, which is the parity defect made visible).
- `next.config.ts` — 308 `/our-network#africa` cannot be redirected (fragments never reach the server), so leave the anchor in place on `/our-network` as a same-page jump and make the footer/nav point at the route.

Content: the three Africa initiatives get their own H2 sections here (they are currently unlinked labels in the footer with no destination anywhere on the site), the five country branches get linked cards, and the answer-first block leads with "Mental Help Africa is Mental Help Foundation across Africa."

---

### Phase 4 — Performance, measurement, submission

**20. Performance and hygiene batch.**

- **`src/components/ui/DonateWidget.tsx` — the CLS fix.** Change `<div className={cn("relative", className)}>` to `<div className={cn("relative min-h-[34rem]", className)}>` and add `min-h-[34rem]` to the `hostRef` div. The floor currently sits on an `absolute inset-0` placeholder, which contributes zero height, so the server HTML is a 0px container and the reservation only arrives after hydration writes `<dbox-widget style="…min-height:34rem">`. ~544px shift on the conversion page. The `failed` branch has its own `min-h-[20rem]`, so no double reservation. Also add `<link rel="preconnect" href="https://donorbox.org">` on `/donate` only.
- **`src/components/home/Hero.tsx` — drop `priority` from the mapped `<Image>`.** Two `<link rel="preload" fetchpriority="high">` for two ~313 KB JPEGs that are below the fold on mobile, competing with the Fraunces fetch the actual LCP element (the `text-display` H1) needs. If a desktop preload is wanted: `priority={b.slug === "america"}`.
- **Fix `sizes`.** Hero branch cards declare `(min-width: 768px) 44rem` for cards that are ~45vw ≈ 345px at a 768px viewport — a ~4× over-fetch at the breakpoint where connections are slowest. Use `sizes="(min-width: 1472px) 44rem, (min-width: 768px) 47vw, 92vw"`. Same defect class in `PageHero.tsx` (38rem/36rem declared for a `lg:grid-cols-[1.05fr_0.95fr]` column) — measure computed widths at 768/1024/1440 and rewrite.
- **`/our-network` WorldMap.** `createMap({ width: 150, height: 72, mapSamples: 4200 })` returns 1,549 points → 1,549 `<circle>` elements ≈107 KB uncompressed, shipped **twice** (HTML + inlined RSC payload) because it is a server component. Cheap fix: `mapSamples={1600}` (~600 points, visually identical at rendered size). Right fix: precompute the point cloud to a static `.svg` in `public/` at build and render as an image. Brotli compresses the markup; DOM node count and parse cost do not compress.
- **Delete dead weight.** `src/components/magicui/NumberTicker.tsx`, `src/components/home/VideoFacade.tsx`, `public/video/hero-ambient.mp4` (811 KB), `public/video/pathway-explainer.mp4` (2.03 MB) — all referenced by nothing; 2.8 MB of unreferenced, publicly crawlable assets in every deploy. Remove `motion` from `package.json` (imported only by the dead ticker).
- **Images.** `program-angelminds-academy.jpg` and `get-involved.jpg` are both exactly 396,914 bytes — checksum-confirm, then point both call sites at one file. Pre-compress sources to ~120–150 KB at 2× the largest rendered width; on a low-traffic site the Vercel transform cache is usually cold, so the first visitor to every page pays the encode.
- **Fraunces axes.** `globals.css` sets `"WONK" 0` everywhere, so the `WONK` axis is dead weight in the variable font. Reduce `axes` to `["SOFT", "opsz"]`. Measure the woff2 byte delta; do not assume it.

**21. Analytics.** `NEXT_PUBLIC_PLAUSIBLE_DOMAIN`; rewrite `/pa/script.js` → `https://plausible.io/js/script.manual.js` and `/pa/event` → `https://plausible.io/api/event` (proxied so blockers — very common in this audience — do not destroy the dataset, and so no third-party host appears in a monitored device's network log). `src/lib/analytics.ts` must: honour GPC and DNT by **not loading the script at all**; send `origin + pathname` only, no query strings or hashes; constrain property values to a `/^[a-z0-9][a-z0-9_-]{0,31}$/` slug regex and drop anything else (fail closed); keep event names as a TypeScript union so a typo is a build error.

The non-obvious rules:
- `crisis_resource_opened` ships behind `NEXT_PUBLIC_TRACK_CRISIS_INTERACTIONS=false`. When enabled, pin `u` to the site root so the count cannot reveal which page someone was on, and send only a coarse `region` prop. This is a board decision with a named owner, not a config tweak.
- `enquiry_form_submitted` fires with **no properties at all** on `/get-help`. The intent options there describe a person's help-seeking category; the aggregate count is enough to staff intake. Pass `{ intent }` only on `/contact`, `/partners`, `/get-involved`.
- `donate_form_blocked` (Donorbox 15s timeout or `script.onerror`) is the one event worth an alert: blocked donations are invisible in Donorbox by definition.
- Every outbound crisis/partner link gets `rel="noreferrer noopener"` — without it, a helpline's server learns the visitor came from `/get-help`, a disclosure the Foundation has no right to make. Assert this in a lint rule; it is exactly the kind of thing that vanishes in a refactor.
- Staff devices: `localStorage.plausible_ignore = "true"` once per machine. Opt-in, staff only, never visitors.

**22. Server-side AI-agent counters.** No client analytics can see a crawler on a statically prerendered CDN-served site. Add `src/middleware.ts` matching `/((?!_next/static|_next/image|img/|video/|favicon.ico).*)` that classifies the UA into four classes — `ai_user_fetch` (ChatGPT-User, Perplexity-User, Claude-User, MistralAI-User, Meta-ExternalFetcher), `ai_search_index` (OAI-SearchBot, PerplexityBot, Claude-SearchBot, DuckAssistBot, Applebot), `ai_training` (GPTBot, ClaudeBot, CCBot, Amazonbot, …), `search_engine` — and `HINCRBY`s `agents:<YYYY-MM-DD>` on `<class>|<agent>|<pathname>` in Upstash Redis via `event.waitUntil`. **Non-bot requests return before any I/O**; no IP, no human UA, no query string is ever recorded. Read it through a token-gated `src/app/api/agent-visits/route.ts`.

`ai_user_fetch` is the metric: a live fetch means a model is assembling an answer for a person right now, and it leads referral traffic by weeks. Watch `distinctUrls` against 22 — if live agents only ever fetch `/` and `/about`, the program pages are not surfacing. Note `Google-Extended` is a robots.txt token, not a user agent; it will never appear in these logs.

**23. IndexNow.** `public/<key>.txt` containing exactly the key (a public verification token by design, safe to commit); `scripts/indexnow.mjs` that reads the deployed `/sitemap.xml`, verifies the key file is reachable **before** submitting (IndexNow rejects the whole batch on a 404 with an opaque error), refuses off-host URLs, and POSTs `{host, key, keyLocation, urlList}`. Run it manually per content deploy with **only the changed URLs** — re-submitting all 22 every deploy is the same "everything changed" lie as a build-time `lastModified`, and IndexNow rate-limits for exactly that. **Google does not participate in IndexNow**; Search Console URL Inspection is the only Google lever.

---

### Do NOT do these

- **No `/name` page**, and no footer link whose anchor text contains "Mental Health Foundation". Do not add "Mental Health Foundation" to `alternateName`, do not buy it as a redirect domain, do not target it as a keyword, do not bid on it. Every one of those actively causes the entity merge you are preventing. Never self-describe as "a mental health foundation" in lowercase — write "a global mental health nonprofit".
- **No FAQ on the other 17 pages.** FAQ stuffing is the specific pattern Google discounts, and on a health nonprofit invisible or padded Q&A is a manual-action risk.
- **No second crisis page** (`/get-help/crisis` or similar). It splits the intent with `/get-help`, and an organisation that is explicitly not a crisis service should not be competing for crisis queries. 988 and the local-services routing belong on `/get-help`.
- **No hreflang.** The seven branch domains are separate organisations with separate content, not locale variants; asserting otherwise is false, and every target is currently non-200 — hreflang to a non-200 URL invalidates the whole cluster. Revisit only if Mental Help Cameroon publishes French translations of *these* pages under `/fr/` on *this* domain.
- **No `potentialAction: SearchAction`.** There is no `/search` route; a sitelinks searchbox whose `urlTemplate` 404s is a live broken promise.
- **No `aggregateRating`, `reviewCount`, `ratingValue`, `priceCurrency`.** No rating corpus exists, and review markup on a nonprofit with none is both a policy violation and precisely the fabricated claim the Foundation refuses. Grep the built output for these as a standing check.
- **No `MedicalOrganization` / `MedicalWebPage` / `MedicalTherapy`.** Superficially attractive and directly contradictory: AngelMinds are explicitly non-clinical, MindFru never replaces judgment, the site is not an emergency service. `NGO` is correct and sufficient.
- **No `SoftwareApplication` for MindFru.** The rich result requires `offers` **and** `aggregateRating`; MindFru is not purchasable and has no ratings, so the type yields permanent "missing field" errors in Search Console for a result it can never qualify for without inventing a price. `Service` with an honest description carries the same meaning.
- **No `teaches` on `EducationalOccupationalProgram`** — `domainIncludes: CreativeWork`, and the property is not on that type. `areaServed` and `isRelatedTo` are also absent from its domain; they are valid on the Academy node only because it is multi-typed with `Service`. Verify property domains against schema.org rather than assuming.
- **No `url` or `sameAs` pointing at a domain that is not live**, and no `sameAs` for bare social roots. An entity whose canonical `url` 404s is worse than one with no `url`, and `sameAs: ["https://x.com/"]` asserts your identity is the whole of X. `liveDomainSameAs()` and `verifiedSameAs()` already gate both — leave them.
- **No `taxID`, `nonprofitStatus` or separate address on any branch.** Only the Foundation has a verified EIN; a duplicated EIN across seven entities actively confuses entity resolution.
- **No `dateModified` stamped at build time.** Tempting on a prerendered site, and it tells crawlers all 22 pages change on every deploy.
- **No `llms-full.txt`, no `twitter-image.tsx`, no `src/content/jsonld.ts`.**
- **No GA4 (except the documented Ad Grant case), no Meta/TikTok/LinkedIn/X pixel, no Hotjar/FullStory/Microsoft Clarity, no client-side A/B tool.** A pixel fire from `/programs/helpme2` or `/programs/strangers-care` hands an ad targeting system a person's most sensitive inferred attribute. A session replay of someone reading suicide-crisis content is an artefact that must not exist. Clarity is free *because* it feeds Microsoft advertising. This is the constraint most likely to be broken later by a well-meaning volunteer running a Facebook campaign — put it in `docs/MEASUREMENT.md` and in volunteer onboarding.
- **No state describing a person's situation in a URL, ever.** Not `?intent=suicidal`, not `/get-help/panic-attack`. URLs end up in Vercel logs, outbound `Referer` headers, Search Console, browser history and bookmarks an abuser can read. The pathname-only stripping in `analytics.ts` is the second line of defence, not the first — this constrains the future intake flow too: POST bodies or component state, never the address bar.
- **No country resource directories listing unverified services.** Highest-demand, lowest-competition content on the site — and listing a service the Foundation has not verified through a BridgeMinds partner is exactly the fabricated-claim failure it refuses.
- **No invented statistics anywhere**, including FAQ answers, meta descriptions, OG cards and `llms.txt`. Every description and every FAQ answer in this spec traces to an existing string in `src/content/`. Run a manual quarterly audit for unsourced claims; target zero.

---

## Final metadata table

Authoritative. Copy these strings exactly. **Mode** = `T` templated (` | Mental Help Foundation`, 25 chars, appended by the layout) or `A` absolute (`title.absolute`, bypasses the template). Rendered length includes the suffix for `T` rows. All descriptions ≤155.

| # | Route | Mode | Title string | Rendered | Description | Len |
|---|---|---|---|---|---|---|
| 1 | `/` | A | Mental Help Foundation \| Global Mental Health Nonprofit | 55 | Mental Help Foundation is a global mental health nonprofit. Six programs, two branches — Mental Help America and Mental Help Africa. Find support or give. | 154 |
| 2 | `/about` | T | About Us, Mission & Governance | 55 | Who we are: a 501(c)(3) mental health nonprofit founded by Karl Fru, based in Houston, Texas. Our mission, values, safeguarding and accountability rules. | 153 |
| 3 | `/programs` | T | Our Six Mental Health Programs | 55 | My Mental Health, AngelMinds, Strangers Care, HelpMe2, BridgeMinds Alliance and MindFru — six programs that connect one person to a full support pathway. | 153 |
| 4 | `/programs/my-mental-health` | T | My Mental Health: Education | 52 | Plain-language mental health education, lived-experience storytelling and anti-stigma media in local languages. Every piece ends with a next step. | 146 |
| 5 | `/programs/angelminds` | T | AngelMinds: Non-Clinical Support | 57 | Talk to a trained, certified AngelMind — a non-clinical supporter who listens without judgment. AngelMinds do not diagnose, prescribe or replace therapy. | 153 |
| 6 | `/programs/strangers-care` | T | Strangers Care: Practical Help | 55 | Practical and psychosocial support for hunger, poverty, unemployment, housing loss, displacement and domestic violence — the pressures that block recovery. | 155 |
| 7 | `/programs/helpme2` | T | HelpMe2: Substance Use Support | 55 | Substance use education, prevention, family support and recovery navigation, without shame. HelpMe2 connects you to qualified treatment; it does not treat. | 155 |
| 8 | `/programs/bridgeminds` | T | BridgeMinds Alliance: Referrals | 56 | A coordinated partner ecosystem for mental health, housing, protection, legal and recovery services, so a referral is a real pathway, not a phone number. | 153 |
| 9 | `/programs/mindfru` | T | MindFru: Clinician Technology | 54 | Clinician-facing mental health technology for professional workflows, outcome measurement and responsibly governed AI. It never replaces clinical judgment. | 155 |
| 10 | `/our-network` | T | Our Network: Where We Work | 51 | Two primary branches — Mental Help America and Mental Help Africa — with country branches in Cameroon, South Africa, Ghana, Kenya and Nigeria. | 142 |
| 11 | `/our-network/america` | A | Mental Help America: US Mental Health Nonprofit | 47 | Mental Help America is Mental Help Foundation in the United States, running all six programs with community organisations, clinicians and campuses. | 147 |
| 12 | `/our-network/cameroon` | A | Mental Help Cameroon: Mental Health in Cameroon | 47 | Mental Help Cameroon is Mental Help Foundation in Cameroon: bilingual education, support for displaced families and safeguarding-led care for survivors. | 152 |
| 13 | `/our-network/south-africa` | A | Mental Help South Africa: Mental Health in South Africa | 55 | Mental Help South Africa is Mental Help Foundation in South Africa: youth and family education, substance-use support and trusted local referral partners. | 154 |
| 14 | `/our-network/ghana` | A | Mental Help Ghana: Mental Health in Ghana | 41 | Mental Help Ghana is Mental Help Foundation in Ghana: mental health literacy, family engagement, anti-stigma media and a referral network built first. | 150 |
| 15 | `/our-network/kenya` | A | Mental Help Kenya: Mental Health in Kenya | 41 | Mental Help Kenya is Mental Help Foundation in Kenya: youth and digital education, supervised community supporters, and school and faith partnerships. | 150 |
| 16 | `/our-network/nigeria` | A | Mental Help Nigeria: Mental Health in Nigeria | 45 | Mental Help Nigeria is Mental Help Foundation in Nigeria: media and youth engagement, addiction response and locally governed community support networks. | 153 |
| 17 | `/get-help` | T | Get Mental Health Support | 50 | Not sure where to start? Talk to a trained non-clinical supporter, get practical help, and be connected onward. In the US, call or text 988 in a crisis. | 152 |
| 18 | `/get-involved` | T | Volunteer & Get Involved | 49 | Train as an AngelMind, volunteer with a program, fundraise or campaign with us. Supervised roles, clear boundaries and training before any conversation. | 152 |
| 19 | `/partners` | T | Partner With Us: BridgeMinds | 53 | Refer, co-deliver or co-fund with BridgeMinds Alliance. We screen for legal standing, safeguarding and service scope before any partnership is signed. | 150 |
| 20 | `/donate` | T | Donate to Support Mental Health | 56 | Give securely to a 501(c)(3) mental health nonprofit. Verified needs, a written use-of-funds plan, restricted-fund controls and evidence of what changed. | 153 |
| 21 | `/contact` | T | Contact Us: Email, Phone, Press | 56 | Reach Mental Help Foundation at info@mentalhelpfoundation.org or +1 405 723 5068. Enquiries from people seeking help, partners, donors and journalists. | 151 |
| 22 | `/strategic-plan` | T | Strategic Plan 2026–2032 | 49 | Our seven-year framework: goals, objectives and accountability rules across two primary branches, six countries and six Foundation-wide programs. | 145 |
| 23 | `/our-network/africa` **(Phase 3, new)** | A | Mental Help Africa: Mental Health Across Africa | 47 | Mental Help Africa is Mental Help Foundation across Africa: five country branches — Cameroon, South Africa, Ghana, Kenya, Nigeria — and three initiatives. | 152 |

Rows 4–9 populate `programs[].seo`; rows 11–16 populate `CountryBranch.seo` (title is absolute). Rows 1–3, 10, 17–22 are inline `pageMetadata()` calls. Every title slot on the `T` rows is ≤32 chars against a `TITLE_SLOT_MAX` of 35 — there is deliberate headroom, so resist spending it.

---

## What the human must do (cannot be automated)

I can write the code; I cannot claim a property, verify a domain, or submit URLs on the Foundation's behalf. **Do all of this after Phase 0 and Phase 1 are deployed** — submitting URLs that still have no canonicals and 333-character descriptions just gets the broken version cached and re-crawled on Google's timetable, not yours.

| # | Task | Time | Notes |
|---|---|---|---|
| 1 | **Decide the owner account.** Do not verify Search Console with a volunteer's personal Gmail. Use a Google account on an address the Foundation controls. | 10 min | A property with one owner who leaves is a property you lose. Add a second owner immediately after verification. |
| 2 | **Google Search Console — Domain property** for `mentalhelpfoundation.org`, verified by DNS TXT. Leave the TXT record in place permanently. Then add the same token to Vercel as `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` as a second, version-controlled method. | 20 min | Domain (not URL-prefix) covers http/https, apex and www in one — matters while the www redirect is sorted. |
| 3 | **Vercel → Domains:** set `mentalhelpfoundation.org` as the Production domain and add `www.` as a 308 redirect to it. Verify: `curl -sI https://www.mentalhelpfoundation.org/about \| head -3`. | 10 min | Must be done in the dashboard, not in code. |
| 4 | **Submit `sitemap.xml`** in GSC; confirm it reports **22 discovered URLs** (23 after Phase 3). Then URL-Inspect and request indexing for `/`, `/get-help`, `/donate`, `/programs`, `/our-network` — five is the useful ceiling per day; the sitemap covers the rest. | 15 min | Priority is deliberate: entity page, two conversion pages, two hubs that carry links to the 12 leaves. |
| 5 | **Bing Webmaster Tools** — "Import from Google Search Console" (carries verification and sitemap in one OAuth step). Then **Settings → API access → generate an IndexNow key**. | 15 min | **Highest-leverage AI action on this list.** Copilot and ChatGPT search retrieval both lean on Bing's index. Bing coverage is a prerequisite for AI citation, not a nice-to-have — and Bing's index is materially patchier for new nonprofit domains, so use its Submit URL quota deliberately over the first fortnight. |
| 6 | **Candid / GuideStar** — claim the profile with EIN 99-1899885, complete to at least Silver, and put the exact legal name plus the not-affiliated sentence in the mission field. | 45 min | The single biggest lever in this table after Bing, and free. Candid data is syndicated into a very large number of nonprofit directories, so one correct description propagates into dozens of pages models read. |
| 7 | **Wikidata item.** Label `Mental Help Foundation`; description `nonprofit organization based in Houston, Texas, United States`; P31 nonprofit organization; P17 United States; P159 Houston; **P1297 = 99-1899885**; P112 Karl Fru; P856 official website. Then the decisive part: **`different from (P1889)`** pointing at Mental Health Foundation (UK), Mental Health America, and Mental Health Foundation of New Zealand. Cite the IRS TEOS record, ProPublica Nonprofit Explorer and Candid as sources. | 60 min | P1889 is the machine-readable "these are not the same entity", consumed by the Google Knowledge Graph and most open knowledge-graph pipelines that feed LLM grounding. It is the closest thing to a switch you can flip on the name collision. **Do not attempt Wikipedia yet** — notability there needs independent significant coverage and a deleted article is a setback. |
| 8 | **Confirm the IRS record.** Check EIN 99-1899885 in IRS Tax Exempt Organization Search and on ProPublica Nonprofit Explorer; confirm the legal name is recorded **exactly** as `Mental Help Foundation` and the Houston address is current. Fix any variant at the source. | 20 min | A mismatch between your site and the federal record is the fastest way to lose an entity argument. |
| 9 | **Plausible Cloud** — add site, choose the **EU** region, register each event name from `EVENT_NAMES` as a *Custom event* goal (Plausible only surfaces registered ones) and the eight custom properties. Sign the DPA. Create a password-protected shared dashboard link for the founder and board rather than issuing logins. Do **not** enable the outbound-links or file-downloads script extensions. | 30 min | Zero-budget swap: Umami Cloud free tier or self-hosted against the existing Supabase Postgres — same cookieless model, same event API shape, one file to change. |
| 10 | **Upstash Redis** free tier for the agent counters; set `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`, `AGENT_REPORT_TOKEN`, `INDEXNOW_KEY` in Vercel. | 15 min | Alternative: a Supabase table (one line change in `record()`) or a Vercel Log Drain. `vercel logs` retention is far too short for a monthly report. |
| 11 | **Real social profile URLs**, or leave the footer block deleted. Handle: `mentalhelpfoundation` on every platform. | varies | Never a handle, vanity URL or display name containing `mentalhealth` — handle consistency is one of the cheapest entity signals available. |
| 12 | **Google Business Profile** for the Houston address (+ Bing Places). Exact legal name, no keyword stuffing, category "Non-profit organization", same phone and address as the JSON-LD. | 30 min | A verified profile is the main input to a Knowledge Panel, and a Knowledge Panel is the strongest available defence against entity merging inside Google AI Overviews and Gemini. Skip if the Foundation does not want a physical map pin. |
| 13 | **Legal review, one hour:** the no-consent-banner position for cookieless analytics, and whether `/donate` may state tax-deductibility. File the memo. Also publish `/privacy` and `/terms` — no route exists for either, and for a YMYL health nonprofit collecting enquiries and donations that is a genuine E-E-A-T liability. | 2 h | The 501(c)(3) status and EIN are stated as facts on `/donate`; deductibility is a legal claim and is deliberately absent from the FAQ until counsel approves it. |
| 14 | **Charity Navigator, Cause IQ, LinkedIn, Crunchbase** listings with consistent name/address/phone. | 60 min | Inconsistent NAP across these is the main cause of name-confusion errors in the monitoring panel. |
| 15 | **Monthly, 45 min: run the 30-prompt panel.** Fixed prompts, unchanged month to month, signed-out or fresh session per engine (personalisation and memory are the commonest way this audit produces garbage). Log to `docs/ai-citation-log.csv` in the repo so it is diffable and survives staff changes. Columns: `run_date, engine, prompt_id, tier, mentioned, cited, cited_urls, accuracy, error_type, error_note`. | 45 min/mo | `error_type` is a closed vocabulary: `invented_statistic`, `clinical_overclaim`, `wrong_program_count`, `wrong_branch_count`, `flagship_language`, `name_confusion`, `stale_domain`, `wrong_crisis_guidance`, `stigmatising_framing`. Treat `clinical_overclaim` and `wrong_crisis_guidance` as **safeguarding incidents**, not marketing misses — an AI telling a distressed person that AngelMinds provides therapy is a real-world safety failure. Target accuracy 100%. Fixes are almost always "say the boundary more plainly on the page", not "add markup". |
| 16 | **Write `docs/MEASUREMENT.md`** recording the analytics posture, the forbidden-tools list, the crisis-event decision and its owner, and a review date. | 30 min | An unwritten privacy posture reverts to GA4 within a year of a staff change. |

Paid AI-visibility monitors (Profound, Peec, Otterly, Ahrefs Brand Radar) start around US$100–500/mo and are not justified yet. Revisit only when the manual panel shows movement worth tracking weekly. Do **not** substitute an API script for the consumer products — the API with a web-search tool is a different retrieval path from what a person using ChatGPT sees.

---

## Honest expectations

**What this work is and is not.** Every fix above is a *removal of a blocker*, not a growth lever. The site currently has no canonicals, no OG image, seven over-length titles, sixteen over-length descriptions, one anonymous organisation blob, a sitemap that lies on every URL, and a ~544px layout shift on the donate page. Fixing all of it does not make the site rank — it makes ranking *possible*. Nothing here manufactures authority, and this domain has essentially none.

**Timeline, realistically.**

- **Week 1–2:** Indexing. Target 22 of 22 in Google. The number to watch in the Pages report is "Duplicate, Google chose a different canonical" — if it appears after Phase 0, a canonical is still wrong somewhere. Bing will lag and may need manual URL submission for a fortnight.
- **Week 2–4:** Branded queries start working. "Mental Help Foundation", "Mental Help Cameroon", "AngelMinds", "Strangers Care", "info@mentalhelpfoundation.org". These will rank because nobody competes for them. Do not mistake this for progress — a branded query only reaches people who already know the name.
- **Month 2–3:** The first live AI-agent fetches should appear in the middleware counters. Live `ai_user_fetch` volume leads referral traffic by weeks and is the earliest honest signal that any of the machine-readability work landed. If `ChatGPT-User`, `PerplexityBot` and `ClaudeBot` are not appearing after two weeks, no amount of on-page work matters yet and something is blocking them.
- **Month 3–6:** The first non-brand long-tail wins, if they come at all. The realistic candidates, in order: "non-clinical support vs therapy" (`/programs/angelminds` — genuine informational demand, negligible competition, and it is the organisation's actual differentiator), "mental health NGO Ghana" and "mental health NGO Cameroon" (the two most winnable geos), "mental health nonprofit strategic plan example" (`/strategic-plan` — other nonprofits actively search for published plans, and this page is the site's best link-earning asset), "mental health referral partnership" (`/partners` — tiny volume, highest value per visitor).
- **Month 6–12:** Whether the AI citation rate moves at all. On a domain with no external link profile, this is the honest window, and it depends far more on items 5–8 in the human table than on anything in the codebase.

**What will not happen.** `/get-help` will not rank for "mental health help". That SERP is NAMI, MHA, WHO, SAMHSA and government health services, it is maximally YMYL-scrutinised, and no amount of schema closes an authority gap that large. Do not target it, do not report against it, and do not let anyone set it as a goal. Likewise, "mental health nonprofit" is not a reachable homepage term — the homepage's job is branded navigational plus entity resolution, and that is a complete job.

**The three specific ways this goes wrong.**

1. **Name collision is the dominant risk, and it is not a keyword problem.** Every large model already holds a strong prior for "Mental Health Foundation" (UK) and "Mental Health America". "Mental Help Foundation" has effectively zero prior. When a model meets a low-frequency string one edit away from a high-frequency one, three things happen: silent normalisation (it reads "Mental Help", stores "Mental Health", answers about the UK charity — *even when your page was retrieved correctly*); entity merging (your Houston HQ attached to their programme list, or their statistics attached to your name, which is the fabricated-statistics outcome the Foundation refuses); and attribution leakage (the citation link is yours, the prose describes someone else — the worst case, because it looks like a win in a dashboard). Expect **Mental Help America vs Mental Health America** to be confused more often than the parent, and to take longest to fix. Realistic target: zero merged or wrong-entity answers on the parent name within two monitoring cycles of the Wikidata item going live; the sub-brands, longer. Google will also substitute and "correct" the query for `mentalhelpamerica` searches for a long time — rank ambition on `/our-network/america` should be near zero, and its real job is disambiguation.
2. **Thin external link profile is the binding constraint, and no on-page work substitutes for it.** Brands are cited through third-party sources far more often than through their own domain. Candid, ProPublica, the IRS record and Wikidata are the only realistic early authority sources available, they are all free, and they are all human tasks. One well-placed independent article reading "Mental Help Foundation — a Houston-based 501(c)(3), not the UK's Mental Health Foundation — …" is worth more than every schema change in this document, because models trust third-party framing over self-description. If items 6–8 in the human table do not get done, expect the timeline above to slip by six months and the citation rate to stay near zero regardless of code quality.
3. **Seven unlaunched domains dilute the entity every day they stay dark.** `mentalhelpamerica.org`, `mentalhelpafrica.org`, five country domains, plus four program domains and three initiative domains are named on the site and none resolve. The schema now withholds them (`liveDomainSameAs` gates on `siteLive`), which prevents the active harm of asserting a broken identity — but the passive cost remains: an assistant told "Mental Help Cameroon — mentalhelpcameroon.org" will send someone in Yaoundé to a dead site. Add one plain sentence per dark domain in copy: *"mentalhelpcameroon.org is not yet live — contact the Foundation at info@mentalhelpfoundation.org."* That sentence is itself extractable and it is the difference between an AI relaying a dead link and relaying a working one. Worse, an unregistered or lapsed domain can be parked or squatted while you are still naming it in prose. Use `branch_domain_clicked` to rank the launch queue with evidence; `africanmindshotline.org` is the one where being offline has a human cost, because it is the only Africa-wide crisis directory the site references.

**Two things that will look like failures and are not.** Core Web Vitals in Search Console will read "Insufficient data" for weeks — CrUX needs real traffic; use PageSpeed Insights lab data on `/`, `/donate` and `/our-network` as the before/after baseline and re-check field data at 28 days. And `ai_referral_landed` will undercount badly by design: native desktop and mobile apps often send no referrer, some engines set `Referrer-Policy: no-referrer`, Google AI Overviews arrive as ordinary `google.com` organic and cannot be separated, and a citation someone reads without clicking generates nothing at all. On a mental health site, an accurate uncited answer that routes someone to 988 is arguably the *best* possible outcome and it will never appear in any dashboard. Report it as a floor, state the four reasons, and never invent the total — for an organisation that publicly refuses fabricated claims, "not measurable, here are the proxies" is the only defensible reporting line.