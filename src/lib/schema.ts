/**
 * Structured data — one connected entity graph, not a pile of disconnected blobs.
 *
 * DESIGN
 * ------------------------------------------------------------------
 * Every node has a stable `@id`. Relationships are expressed as `@id`
 * references, so a crawler that reads any single page can reconstruct:
 *
 *   Mental Help Foundation (NGO)
 *     ├── Mental Help America   (NGO, parentOrganization → Foundation)
 *     └── Mental Help Africa    (NGO, parentOrganization → Foundation)
 *           ├── Mental Help Cameroon / South Africa / Ghana / Kenya / Nigeria
 *           └── African Minds Matter / Hotline / African Minds (Project)
 *   Six Services (provider → Foundation, areaServed → all six countries)
 *   WebSite → publisher → Foundation
 *   Every WebPage → isPartOf WebSite, about → the entity it describes
 *
 * NON-NEGOTIABLE RULES ENCODED HERE
 * ------------------------------------------------------------------
 *  1. No fabricated data. A property with no verified value is omitted, never
 *     guessed. There are no ratings, no impact numbers, no founding date, no
 *     street address, no prices and no opening hours in this file.
 *  2. `url` never points at a domain that is not live. Future branch and
 *     program domains are held back until `siteLive` flips to true, and then
 *     they surface as `sameAs`, never as the canonical `url`.
 *  3. `sameAs` social profiles are emitted only when the URL has a real path.
 *     A bare `https://www.facebook.com/` is a placeholder, not an identity.
 *  4. The Foundation is an `NGO`, never a `MedicalOrganization`. Nothing here
 *     claims clinical capability, because the Foundation does not have one.
 *  5. Mental Help America is ONE entity with ONE `@id`, even though it appears
 *     in both `branches` and `allCountryBranches`.
 *  6. Programs are Foundation-wide: every Service lists all six countries in
 *     `areaServed`. Partial coverage is never expressed.
 */

import {
  africaInitiatives,
  allCountryBranches,
  branches,
  foundation,
  type CountryBranch,
} from "@/content/organization";
import { programs, type Program } from "@/content/programs";
import { site } from "@/content/site";

/* ------------------------------------------------------------------ *
 * Primitives
 * ------------------------------------------------------------------ */

/** A JSON-LD node. Loose by design: schema.org is open-world. */
export type JsonLdNode = Record<string, unknown>;

/** A reference to another node in the graph. */
type Ref = { "@id": string };

const ORIGIN = site.url.replace(/\/$/, "");

/** Absolute URL from a route path or in-page anchor. */
export function abs(path: string): string {
  if (path.startsWith("http")) return path;
  if (path === "/" || path === "") return ORIGIN;
  return `${ORIGIN}${path.startsWith("/") ? path : `/${path}`}`;
}

const ref = (id: string): Ref => ({ "@id": id });

/** Drops undefined/null/empty-array properties so no empty keys ship. */
function compact<T extends JsonLdNode>(node: T): T {
  const out: JsonLdNode = {};
  for (const [key, value] of Object.entries(node)) {
    if (value === undefined || value === null) continue;
    if (Array.isArray(value) && value.length === 0) continue;
    if (typeof value === "string" && value.trim() === "") continue;
    out[key] = value;
  }
  return out as T;
}

/* ------------------------------------------------------------------ *
 * Stable @id namespace
 *
 * Convention: the entity's `@id` is a fragment on the canonical URL of the
 * page where that entity is primarily described. Fragments keep entity ids
 * distinct from page ids, so `.../programs/angelminds` (the page) and
 * `.../programs/angelminds#program` (the service) never collide.
 * ------------------------------------------------------------------ */

export const ids = {
  organization: `${ORIGIN}/#organization`,
  website: `${ORIGIN}/#website`,
  logo: `${ORIGIN}/#logo`,
  founder: `${ORIGIN}/about#founder`,
  contactGeneral: `${ORIGIN}/#contact-general`,

  /**
   * Mental Help America has no separate branch node: the branch and the
   * country branch are the same organisation, so they share one `@id`.
   */
  branch: (slug: "america" | "africa") =>
    slug === "america"
      ? `${ORIGIN}/our-network/america#organization`
      : `${ORIGIN}/our-network#africa-organization`,

  countryBranch: (slug: string) =>
    `${ORIGIN}/our-network/${slug}#organization`,

  initiative: (slug: string) => `${ORIGIN}/our-network#${slug}`,

  program: (slug: string) => `${ORIGIN}/programs/${slug}#program`,
  angelMindsAcademy: `${ORIGIN}/programs/angelminds#academy`,
  angelMindsCredential: `${ORIGIN}/programs/angelminds#certification`,

  webPage: (path: string) => `${abs(path)}#webpage`,
  breadcrumb: (path: string) => `${abs(path)}#breadcrumb`,
  primaryImage: (path: string) => `${abs(path)}#primaryimage`,
} as const;

/* ------------------------------------------------------------------ *
 * Shared value objects
 * ------------------------------------------------------------------ */

const countryNode = (name: string): JsonLdNode => ({
  "@type": "Country",
  name,
});

/**
 * Every country the Foundation operates in, in presentation order. Used as
 * `areaServed` on all six programs — they are Foundation-wide by definition.
 */
const allCountriesServed = allCountryBranches.map((c) => countryNode(c.country));

/**
 * Social profiles are only an identity claim if they resolve to a profile.
 * `https://x.com/` is a placeholder left in the content file; emitting it as
 * `sameAs` would assert an identity that does not exist.
 */
function verifiedSameAs(): string[] {
  return Object.values(site.social).filter((url) => {
    try {
      return new URL(url).pathname.replace(/\/$/, "").length > 0;
    } catch {
      return false;
    }
  });
}

/**
 * A branch or program domain becomes an identity claim only once it resolves.
 * Until then it is omitted entirely — a `sameAs` to a parked or NXDOMAIN host
 * is a broken entity signal, not a helpful one.
 */
const liveDomainSameAs = (domain: string | undefined, live: boolean | undefined) =>
  live && domain ? [`https://${domain}`] : undefined;

/* ------------------------------------------------------------------ *
 * 1. Site-wide nodes — rendered in the root layout on all 22 pages
 * ------------------------------------------------------------------ */

function logoNode(): JsonLdNode {
  return {
    "@type": "ImageObject",
    "@id": ids.logo,
    url: `${ORIGIN}/brand/logo-mhf.png`,
    contentUrl: `${ORIGIN}/brand/logo-mhf.png`,
    // Measured from public/brand/logo-mhf.png. Not guessed.
    width: 1199,
    height: 412,
    caption: foundation.name,
  };
}

function founderNode(): JsonLdNode {
  return {
    "@type": "Person",
    "@id": ids.founder,
    name: "Karl Fru",
    jobTitle: "Founder",
    worksFor: ref(ids.organization),
  };
}

function contactPointNode(): JsonLdNode {
  return {
    "@type": "ContactPoint",
    "@id": ids.contactGeneral,
    contactType: "general enquiries",
    email: site.contact.email,
    telephone: site.contact.phone,
    availableLanguage: ["en"],
    areaServed: allCountryBranches.map((c) => c.code),
  };
}

function foundationNode(): JsonLdNode {
  return compact({
    "@type": "NGO",
    "@id": ids.organization,
    name: foundation.name,
    alternateName: foundation.shortName,
    url: ORIGIN,
    logo: ref(ids.logo),
    image: ref(ids.logo),
    slogan: site.motto,
    description: site.description,
    disambiguatingDescription:
      "Mental Help Foundation (spelled \"Mental Help\", not \"Mental Health\") " +
      "is an independent 501(c)(3) nonprofit based in Houston, Texas, United " +
      "States. It is not affiliated with Mental Health Foundation (United " +
      "Kingdom), Mental Health America, or Mental Health Foundation of New " +
      "Zealand.",
    // 501(c)(3) status and EIN are both verified public facts.
    nonprofitStatus: "https://schema.org/Nonprofit501c3",
    taxID: site.legal.ein,
    identifier: {
      "@type": "PropertyValue",
      propertyID: "EIN",
      value: site.legal.ein,
    },
    email: site.contact.email,
    telephone: site.contact.phone,
    contactPoint: ref(ids.contactGeneral),
    // Houston, Texas is verified. No street address or postal code exists in
    // the source of truth, so neither is invented and the org is NOT typed as
    // a LocalBusiness or Place.
    address: {
      "@type": "PostalAddress",
      addressLocality: "Houston",
      addressRegion: "TX",
      addressCountry: "US",
    },
    founder: ref(ids.founder),
    areaServed: allCountriesServed,
    knowsAbout: [
      "mental health awareness",
      "mental health education",
      "psychosocial support",
      "anti-stigma campaigning",
      "non-clinical peer support",
      "substance use prevention and recovery navigation",
      "care navigation and referral coordination",
      "safeguarding",
    ],
    subOrganization: [ref(ids.branch("america")), ref(ids.branch("africa"))],
    potentialAction: {
      "@type": "DonateAction",
      name: "Donate to Mental Help Foundation",
      recipient: ref(ids.organization),
      target: {
        "@type": "EntryPoint",
        urlTemplate: abs("/donate#give"),
        actionPlatform: [
          "https://schema.org/DesktopWebPlatform",
          "https://schema.org/MobileWebPlatform",
        ],
      },
    },
    sameAs: verifiedSameAs(),
  });
}

function webSiteNode(): JsonLdNode {
  return {
    "@type": "WebSite",
    "@id": ids.website,
    url: ORIGIN,
    name: foundation.name,
    description: site.description,
    publisher: ref(ids.organization),
    inLanguage: "en",
    // No `potentialAction: SearchAction`. The site has no /search route, and
    // declaring a sitelinks searchbox that 404s is worse than declaring none.
  };
}

/** Mental Help America — a branch AND the United States country branch. */
function americaNode(): JsonLdNode {
  const branch = branches[0];
  const country = allCountryBranches[0];
  return compact({
    "@type": "NGO",
    "@id": ids.branch("america"),
    name: branch.name,
    // "Mental Help Foundation in the United States" — never "flagship".
    description: `${branch.descriptor}. ${country.profile}`,
    disambiguatingDescription: branch.descriptor,
    url: abs("/our-network/america"),
    parentOrganization: ref(ids.organization),
    areaServed: countryNode("United States"),
    knowsAbout: country.focus,
    sameAs: liveDomainSameAs(branch.domain, branch.siteLive),
  });
}

/** Mental Help Africa — the continental branch, parent of five countries. */
function africaNode(): JsonLdNode {
  const branch = branches[1];
  return compact({
    "@type": "NGO",
    "@id": ids.branch("africa"),
    name: branch.name,
    description: `${branch.descriptor}. ${branch.summary}`,
    disambiguatingDescription: branch.descriptor,
    // No dedicated page exists for Africa; it is a section of /our-network.
    url: abs("/our-network#africa"),
    parentOrganization: ref(ids.organization),
    areaServed: { "@type": "Continent", name: "Africa" },
    subOrganization: branch.countryBranches.map((c) =>
      ref(ids.countryBranch(c.slug)),
    ),
  });
}

/** One of the five African country branches. */
function countryBranchNode(country: CountryBranch): JsonLdNode {
  return compact({
    "@type": "NGO",
    "@id": ids.countryBranch(country.slug),
    name: country.name,
    description: `${country.descriptor}. ${country.profile}`,
    disambiguatingDescription: country.descriptor,
    url: abs(`/our-network/${country.slug}`),
    parentOrganization: ref(ids.branch("africa")),
    areaServed: countryNode(country.country),
    knowsAbout: country.focus,
    sameAs: liveDomainSameAs(country.domain, country.siteLive),
  });
}

/**
 * The nodes that belong on every page: the organisation, its website, and the
 * full branch network. ~4 KB of HTML, and it means any single page an AI
 * crawler happens to fetch carries the complete entity structure.
 */
export function siteWideNodes(): JsonLdNode[] {
  const africanCountries = branches[1].countryBranches;
  return [
    foundationNode(),
    logoNode(),
    founderNode(),
    contactPointNode(),
    webSiteNode(),
    americaNode(),
    africaNode(),
    ...africanCountries.map(countryBranchNode),
  ];
}

/* ------------------------------------------------------------------ *
 * 2. Breadcrumbs — reusable, driven by the same array as the visible trail
 * ------------------------------------------------------------------ */

/** Exactly the shape `PageHero` already takes for its visible breadcrumbs. */
export type Crumb = { label: string; href?: string };

/**
 * Build a BreadcrumbList from the same array passed to `<PageHero>`, so the
 * markup can never drift from the trail a visitor actually sees.
 *
 * The final crumb has no `href` in the visible UI (you are on that page), so
 * its `item` resolves to the page's own canonical URL.
 */
export function breadcrumbNode(crumbs: Crumb[], path: string): JsonLdNode {
  return {
    "@type": "BreadcrumbList",
    "@id": ids.breadcrumb(path),
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.label,
      item: abs(crumb.href ?? path),
    })),
  };
}

/* ------------------------------------------------------------------ *
 * 3. WebPage nodes
 * ------------------------------------------------------------------ */

type PageType =
  | "WebPage"
  | "AboutPage"
  | "ContactPage"
  | "CollectionPage";

export function webPageNode(opts: {
  path: string;
  name: string;
  description: string;
  /** The entity this page describes, e.g. a program Service. */
  aboutId?: string;
  type?: PageType;
  /** Set when the page renders a visible breadcrumb trail. */
  hasBreadcrumb?: boolean;
  /** Hero image path, e.g. "/img/v2/program-angelminds.jpg". */
  image?: string;
  imageAlt?: string;
  /** Visible Q&A on the page. Adds FAQPage to `@type`. */
  faq?: QuestionAnswer[];
}): JsonLdNode[] {
  const {
    path,
    name,
    description,
    aboutId,
    type = "WebPage",
    hasBreadcrumb = true,
    image,
    imageAlt,
    faq,
  } = opts;

  const nodes: JsonLdNode[] = [];

  const page = compact({
    "@type": faq?.length ? [type, "FAQPage"] : type,
    "@id": ids.webPage(path),
    url: abs(path),
    name,
    description,
    isPartOf: ref(ids.website),
    inLanguage: "en",
    about: aboutId ? ref(aboutId) : ref(ids.organization),
    breadcrumb: hasBreadcrumb ? ref(ids.breadcrumb(path)) : undefined,
    primaryImageOfPage: image ? ref(ids.primaryImage(path)) : undefined,
    // `mainEntity` is reserved for FAQ questions so Google's FAQ parser sees
    // an unambiguous list. The subject entity is linked via `about`, and the
    // entity points back with `mainEntityOfPage`.
    mainEntity: faq?.length ? faq.map(questionNode) : undefined,
    // No `dateModified`. Stamping it at build time would claim freshness the
    // content does not have.
  });
  nodes.push(page);

  if (image) {
    nodes.push(
      compact({
        "@type": "ImageObject",
        "@id": ids.primaryImage(path),
        url: abs(image),
        contentUrl: abs(image),
        caption: imageAlt,
      }),
    );
  }

  return nodes;
}

/* ------------------------------------------------------------------ *
 * 4. Programs
 * ------------------------------------------------------------------ */

/**
 * Every program is a `Service` provided by the Foundation.
 *
 * Why `Service` and not something more specific:
 *  - `MedicalOrganization` / `MedicalWebPage` would claim clinical capability
 *    the Foundation explicitly disclaims. Never used.
 *  - MindFru is clinician-facing software, but `SoftwareApplication` earns a
 *    rich result only with `offers` and `aggregateRating`. Neither exists, and
 *    inventing them is out of the question, so MindFru stays a `Service` whose
 *    description says plainly that it is a technology platform.
 *  - AngelMinds Academy is the one genuine exception: it trains, assesses and
 *    certifies, so it is additionally an `EducationalOccupationalProgram`.
 */
export function programNodes(program: Program): JsonLdNode[] {
  const path = `/programs/${program.slug}`;
  const nodes: JsonLdNode[] = [];

  nodes.push(
    compact({
      "@type": "Service",
      "@id": ids.program(program.slug),
      name: program.name,
      serviceType: program.role,
      description: program.whatItIs,
      // The scope boundary, machine-readable. This is the single most useful
      // property on the page for an AI answering "can AngelMinds diagnose?".
      disambiguatingDescription: program.safety?.body,
      url: abs(path),
      mainEntityOfPage: ref(ids.webPage(path)),
      provider: ref(ids.organization),
      // Foundation-wide. All six countries, always — never a partial count.
      areaServed: allCountriesServed,
      audience: {
        "@type": "Audience",
        audienceType: program.whoItHelps,
      },
      availableChannel: {
        "@type": "ServiceChannel",
        name: `${program.name} on mentalhelpfoundation.org`,
        serviceUrl: abs(path),
      },
      isRelatedTo: [
        ...program.connects.map((slug) => ref(ids.program(slug))),
        ...(program.includes ? [ref(ids.angelMindsAcademy)] : []),
      ],
      sameAs: liveDomainSameAs(program.domain, program.siteLive),
    }),
  );

  if (program.includes) {
    nodes.push(...angelMindsAcademyNodes(program));
  }

  // Self-describing stubs for the sibling programs this one connects to. A
  // bare `{"@id": …}` reference is legal JSON-LD, but it tells a crawler that
  // only ever fetches this one page nothing about the target. The full node
  // lives on the sibling's own page; same `@id`, so consumers merge them.
  nodes.push(...program.connects.map(programStubNode));

  return nodes;
}

/** Minimal, accurate node for a program described in full on another page. */
function programStubNode(slug: string): JsonLdNode {
  const sibling = programs.find((p) => p.slug === slug);
  return compact({
    "@type": "Service",
    "@id": ids.program(slug),
    name: sibling?.name,
    serviceType: sibling?.role,
    url: abs(`/programs/${slug}`),
    provider: ref(ids.organization),
  });
}

/**
 * AngelMinds Academy. Multi-typed as `EducationalOccupationalProgram` and
 * `Service`: the first carries `educationalCredentialAwarded`, the second keeps
 * `isRelatedTo` type-valid against the AngelMinds service.
 *
 * No `offers`, `timeToComplete`, `startDate` or `numberOfCredits` — none of
 * those are published, so none are asserted.
 */
function angelMindsAcademyNodes(program: Program): JsonLdNode[] {
  const includes = program.includes;
  if (!includes) return [];

  return [
    compact({
      "@type": ["EducationalOccupationalProgram", "Service"],
      "@id": ids.angelMindsAcademy,
      name: includes.name,
      description: includes.summary,
      disambiguatingDescription: includes.boundary,
      url: abs(`/programs/${program.slug}`),
      provider: ref(ids.organization),
      programType: "Certification",
      educationalCredentialAwarded: ref(ids.angelMindsCredential),
      // `areaServed` and `isRelatedTo` are valid here only because the node is
      // also a `Service` — neither is in `EducationalOccupationalProgram`'s
      // domain. `teaches` is in neither domain, so the training content lives
      // on the credential as `competencyRequired` instead.
      areaServed: allCountriesServed,
      isRelatedTo: ref(ids.program(program.slug)),
    }),
    {
      "@type": "EducationalOccupationalCredential",
      "@id": ids.angelMindsCredential,
      name: "AngelMinds certification",
      credentialCategory: "certificate",
      // The boundary is part of the credential's definition, not a footnote.
      description: includes.boundary,
      competencyRequired: includes.points,
      recognizedBy: ref(ids.organization),
    },
  ];
}

/* ------------------------------------------------------------------ *
 * 5. Africa-wide initiatives
 *
 * Not branches and not programs. `Project` is a subtype of `Organization`, so
 * `subOrganization` stays type-valid while the type itself keeps them clearly
 * distinct from the five country-branch NGOs.
 * ------------------------------------------------------------------ */

export function africaInitiativeNodes(): JsonLdNode[] {
  return africaInitiatives.map((initiative) =>
    compact({
      "@type":
        initiative.slug === "african-minds"
          ? ["Project", "ResearchProject"]
          : "Project",
      "@id": ids.initiative(initiative.slug),
      name: initiative.name,
      description: initiative.summary,
      parentOrganization: ref(ids.branch("africa")),
      areaServed: { "@type": "Continent", name: "Africa" },
      sameAs: liveDomainSameAs(initiative.domain, initiative.siteLive),
    }),
  );
}

/* ------------------------------------------------------------------ *
 * 6. FAQ
 * ------------------------------------------------------------------ */

export type QuestionAnswer = { question: string; answer: string };

function questionNode(qa: QuestionAnswer): JsonLdNode {
  return {
    "@type": "Question",
    name: qa.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: qa.answer,
    },
  };
}

/* ------------------------------------------------------------------ *
 * 7. Assembly
 * ------------------------------------------------------------------ */

/**
 * Wrap page nodes into one `@graph` document, merging any nodes that share an
 * `@id` so exactly one node per entity ships.
 *
 * Two things make this necessary rather than decorative:
 *  - Mental Help America appears in both `branches` and `allCountryBranches`.
 *    A naive `.map()` over both emits the same organisation twice, which
 *    presents one branch as two entities.
 *  - `/programs` emits all six full Service nodes plus the sibling stubs each
 *    of them references. Order must not decide whether a page gets the full
 *    node or the stub, so the richer node always wins.
 */
export function graph(...nodeGroups: JsonLdNode[][]): JsonLdNode {
  const byId = new Map<string, JsonLdNode>();
  const anonymous: JsonLdNode[] = [];

  for (const node of nodeGroups.flat()) {
    const id = node["@id"];
    if (typeof id !== "string") {
      anonymous.push(node);
      continue;
    }
    const existing = byId.get(id);
    if (!existing) {
      byId.set(id, node);
      continue;
    }
    // Richer node is the base; the leaner one only fills gaps.
    const [base, extra] =
      Object.keys(node).length > Object.keys(existing).length
        ? [node, existing]
        : [existing, node];
    byId.set(id, { ...extra, ...base });
  }

  return {
    "@context": "https://schema.org",
    "@graph": [...byId.values(), ...anonymous],
  };
}

/** Every program Service, for the /programs collection page. */
export function allProgramNodes(): JsonLdNode[] {
  return programs.flatMap(programNodes);
}

/** All seven branch/country nodes, for the /our-network collection page. */
export function networkItemListNode(): JsonLdNode {
  const items = [
    { name: branches[0].name, id: ids.branch("america") },
    { name: branches[1].name, id: ids.branch("africa") },
    ...branches[1].countryBranches.map((c) => ({
      name: c.name,
      id: ids.countryBranch(c.slug),
    })),
  ];

  return {
    "@type": "ItemList",
    "@id": `${abs("/our-network")}#network-list`,
    name: foundation.networkHeading,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: ref(item.id),
    })),
  };
}

/** The six programs as an ordered list, for the /programs collection page. */
export function programItemListNode(): JsonLdNode {
  return {
    "@type": "ItemList",
    "@id": `${abs("/programs")}#program-list`,
    name: "The six Mental Help Foundation programs",
    numberOfItems: programs.length,
    itemListElement: programs.map((program, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: program.name,
      item: ref(ids.program(program.slug)),
    })),
  };
}

/**
 * Serialise for `dangerouslySetInnerHTML`. `<` is escaped per the Next.js
 * JSON-LD guide so a stray tag in content cannot break out of the script.
 */
export function serialize(node: JsonLdNode): string {
  return JSON.stringify(node).replace(/</g, "\\u003c");
}
