/**
 * SINGLE SOURCE OF TRUTH for the Mental Help Foundation organisational structure.
 *
 * Every navigation item, card, footer column, metadata string and structured-data
 * node derives from this file. Nothing about the hierarchy may be hard-coded in a
 * page or component.
 *
 * THE STRUCTURE (non-negotiable)
 * ------------------------------------------------------------------
 * Mental Help Foundation  ← the parent organisation. THIS website.
 *   ├── Mental Help America  — Mental Help Foundation in the United States
 *   └── Mental Help Africa   — Mental Help Foundation across Africa
 *         ├── Mental Help Cameroon
 *         ├── Mental Help South Africa
 *         ├── Mental Help Ghana
 *         ├── Mental Help Kenya
 *         └── Mental Help Nigeria
 *
 * Rules encoded here:
 *  - The Foundation is never rendered as a card or link inside its own site.
 *  - America and Africa are EQUAL primary branches. Neither is a flagship,
 *    pilot, initial market, fundraising base or innovation base.
 *  - "United States" is never a peer of Mental Help America; America IS the
 *    Foundation's US branch.
 *  - The three Africa initiatives belong to Mental Help Africa only.
 *  - The six programs are Foundation-wide: they operate across America, Africa
 *    and all five African country branches. Never show partial counts.
 *  - Other African organisations may apply to join the Mental Help Africa
 *    network; joining does not make them official country branches.
 */

/* ------------------------------------------------------------------ *
 * The parent organisation
 * ------------------------------------------------------------------ */

export const foundation = {
  name: "Mental Help Foundation",
  shortName: "MHF",
  domain: "mentalhelpfoundation.org",
  /** One-line description of what the Foundation is. */
  descriptor:
    "A global mental health nonprofit connecting people to understanding, human support and real care.",
  networkHeading: "One Foundation. Two Primary Branches.",
} as const;

/* ------------------------------------------------------------------ *
 * Branches
 * ------------------------------------------------------------------ */

export type BranchSlug = "america" | "africa";

export type CountryBranch = {
  slug: string;
  /** Public organisation name, e.g. "Mental Help Cameroon". */
  name: string;
  /** Public descriptor, e.g. "Mental Help Foundation in Cameroon". */
  descriptor: string;
  country: string;
  code: string;
  flag: string;
  domain: string;
  siteLive: boolean;
  /** Approximate marker position for the dotted world map. */
  coords: { lat: number; lng: number };
  /** Two or three sentences of plain, public-facing profile copy. */
  profile: string;
  /** Short list of what local delivery focuses on. Never a status label. */
  focus: string[];
  image: string;
  imageAlt: string;
  /** Search metadata. Titles here are ABSOLUTE — "Mental Help Cameroon |
   *  Mental Help Foundation" wastes 25 characters repeating the brand when the
   *  searched phrase ("mental health in Cameroon") could occupy them. */
  seo: { title: string; description: string };
  note?: string;
};

export type Branch = {
  slug: BranchSlug;
  name: string;
  descriptor: string;
  domain: string;
  siteLive: boolean;
  summary: string;
  image: string;
  imageAlt: string;
  /** Country branches operating under this branch. */
  countryBranches: CountryBranch[];
};

const americaBranch: CountryBranch = {
  slug: "america",
  name: "Mental Help America",
  descriptor: "Mental Help Foundation in the United States",
  country: "United States",
  code: "US",
  flag: "🇺🇸",
  domain: "mentalhelpamerica.org",
  siteLive: false,
  coords: { lat: 29.76, lng: -95.37 },
  profile:
    "Mental Help America delivers the Foundation's programs across the United States, working with community organisations, clinicians, campuses, faith communities and social services so that people can move from a first conversation to real care.",
  focus: [
    "Community education and anti-stigma media",
    "Trained AngelMinds supportive first contact",
    "Practical and psychosocial support through Strangers Care",
    "Addiction and recovery navigation with HelpMe2",
    "Partner referral pathways through BridgeMinds Alliance",
  ],
  image: "/img/v2/branch-america.jpg",
  imageAlt: "A support group sharing together in a warm, light-filled room.",
  seo: {
    title: "Mental Help America: US Mental Health Nonprofit",
    description:
      "Mental Help America is Mental Help Foundation in the United States, running all six programs with community organisations, clinicians, campuses and services.",
  },
};

const africaCountryBranches: CountryBranch[] = [
  {
    slug: "cameroon",
    name: "Mental Help Cameroon",
    descriptor: "Mental Help Foundation in Cameroon",
    country: "Cameroon",
    code: "CM",
    flag: "🇨🇲",
    domain: "mentalhelpcameroon.org",
    siteLive: false,
    coords: { lat: 3.85, lng: 11.5 },
    profile:
      "Mental Help Cameroon delivers the Foundation's programs in Cameroon, with deep community relationships and bilingual education, support for displaced families, and safeguarding-led responses for survivors of violence.",
    focus: [
      "Bilingual education and anti-stigma media",
      "Community support with supervision and safe referral",
      "Practical support for displacement, hunger and hardship",
      "Safeguarding for survivors of domestic and sexual violence",
    ],
    image: "/img/v2/country-cameroon.jpg",
    imageAlt: "A busy open-air market in Cameroon.",
  seo: {
    title: "Mental Help Cameroon: Mental Health in Cameroon",
    description:
      "Mental Help Cameroon is Mental Help Foundation in Cameroon: bilingual education, support for displaced families and safeguarding-led care for survivors.",
  },
    note: "Conflict-sensitive operating requirements apply: neutral humanitarian language, multi-source verification, protection of staff and partner identities, and no publication of beneficiary location or movement.",
  },
  {
    slug: "south-africa",
    name: "Mental Help South Africa",
    descriptor: "Mental Help Foundation in South Africa",
    country: "South Africa",
    code: "ZA",
    flag: "🇿🇦",
    domain: "mentalhelpsouthafrica.org",
    siteLive: false,
    coords: { lat: -26.2, lng: 28.04 },
    profile:
      "Mental Help South Africa delivers the Foundation's programs in South Africa, connecting young people, families and communities to education, substance-use support, psychosocial care and trusted referral partners.",
    focus: [
      "Youth, family and community mental health education",
      "Substance-use prevention and recovery navigation",
      "Community support with local supervision standards",
      "Violence-sensitive psychosocial support",
    ],
    image: "/img/v2/country-south-africa.jpg",
    imageAlt: "A youth brass band parading through a South African town.",
  seo: {
    title: "Mental Help South Africa: Mental Health in South Africa",
    description:
      "Mental Help South Africa is Mental Help Foundation in South Africa: youth and family education, substance-use support and trusted local referral partners.",
  },
  },
  {
    slug: "ghana",
    name: "Mental Help Ghana",
    descriptor: "Mental Help Foundation in Ghana",
    country: "Ghana",
    code: "GH",
    flag: "🇬🇭",
    domain: "mentalhelpghana.org",
    siteLive: false,
    coords: { lat: 5.6, lng: -0.19 },
    profile:
      "Mental Help Ghana delivers the Foundation's programs in Ghana, strengthening mental health literacy, family engagement and anti-stigma communication alongside a trusted network of local support services.",
    focus: [
      "Mental health literacy and family engagement",
      "Anti-stigma communication through trusted local media",
      "Community support with supervision in place first",
      "A referral network built before service promises",
    ],
    image: "/img/v2/country-ghana.jpg",
    imageAlt: "Smiling children together in Ada Foah, Ghana.",
  seo: {
    title: "Mental Help Ghana: Mental Health in Ghana",
    description:
      "Mental Help Ghana is Mental Help Foundation in Ghana: mental health literacy, family engagement, anti-stigma media and a referral network built first.",
  },
  },
  {
    slug: "kenya",
    name: "Mental Help Kenya",
    descriptor: "Mental Help Foundation in Kenya",
    country: "Kenya",
    code: "KE",
    flag: "🇰🇪",
    domain: "mentalhelpkenya.org",
    siteLive: false,
    coords: { lat: -1.29, lng: 36.82 },
    profile:
      "Mental Help Kenya delivers the Foundation's programs in Kenya, with a strong focus on young people, digital education and partnerships with schools, faith institutions, civil society and mental health professionals.",
    focus: [
      "Youth and digital mental health education",
      "Community supporter pathways with strong supervision",
      "School, faith and civil-society partnerships",
      "Referral mapping before service promises",
    ],
    image: "/img/v2/country-kenya.jpg",
    imageAlt: "Two students laughing together outdoors in Kenya.",
  seo: {
    title: "Mental Help Kenya: Mental Health in Kenya",
    description:
      "Mental Help Kenya is Mental Help Foundation in Kenya: youth and digital education, supervised community supporters, and school and faith partnerships.",
  },
  },
  {
    slug: "nigeria",
    name: "Mental Help Nigeria",
    descriptor: "Mental Help Foundation in Nigeria",
    country: "Nigeria",
    code: "NG",
    flag: "🇳🇬",
    domain: "mentalhelpnigeria.org",
    siteLive: false,
    coords: { lat: 6.52, lng: 3.38 },
    profile:
      "Mental Help Nigeria delivers the Foundation's programs in Nigeria, reaching communities at scale through media, youth engagement, addiction response and locally governed support networks.",
    focus: [
      "Large-scale, culturally reviewed media and education",
      "Youth engagement and addiction response",
      "Locally governed community support capacity",
      "Digital navigation to trusted services",
    ],
    image: "/img/v2/country-nigeria.jpg",
    imageAlt:
      "A woman in a golden traditional dress walking through a street in Benin City, Nigeria.",
  seo: {
    title: "Mental Help Nigeria: Mental Health in Nigeria",
    description:
      "Mental Help Nigeria is Mental Help Foundation in Nigeria: media and youth engagement, addiction response and locally governed community support networks.",
  },
  },
];

export const branches: Branch[] = [
  {
    slug: "america",
    name: "Mental Help America",
    descriptor: "Mental Help Foundation in the United States",
    domain: "mentalhelpamerica.org",
    siteLive: false,
    summary:
      "Our United States branch, delivering every Foundation program with local partners, clinicians and communities.",
    image: americaBranch.image,
    imageAlt: americaBranch.imageAlt,
    countryBranches: [americaBranch],
  },
  {
    slug: "africa",
    name: "Mental Help Africa",
    descriptor: "Mental Help Foundation across Africa",
    domain: "mentalhelpafrica.org",
    siteLive: false,
    summary:
      "Our continental African branch, coordinating five country branches and three Africa-wide initiatives.",
    image: "/img/v2/branch-africa.jpg",
    imageAlt: "Three friends laughing together outdoors in Accra, Ghana.",
    countryBranches: africaCountryBranches,
  },
];

export const americaBranchEntity = branches[0];
export const africaBranchEntity = branches[1];

/** Every country branch across both branches, in presentation order. */
export const allCountryBranches: CountryBranch[] = [
  americaBranch,
  ...africaCountryBranches,
];

export const countryBranchBySlug = (slug: string) =>
  allCountryBranches.find((c) => c.slug === slug);

/** How other African organisations relate to the network. */
export const africaNetworkNote =
  "Other African organisations may apply through MentalHelpAfrica.org to join the Mental Help Africa network. Joining the network does not make an organisation an official Mental Help Foundation country branch.";

/* ------------------------------------------------------------------ *
 * Africa-wide initiatives — Mental Help Africa only
 * ------------------------------------------------------------------ */

export type AfricaInitiative = {
  slug: string;
  name: string;
  domain: string;
  siteLive: boolean;
  summary: string;
  icon: "storytelling" | "hotline" | "research";
};

export const africaInitiatives: AfricaInitiative[] = [
  {
    slug: "african-minds-matter",
    name: "African Minds Matter",
    domain: "africanmindsmatter.org",
    siteLive: false,
    summary:
      "An Africa-focused storytelling, education and awareness platform sharing lived experience and challenging stigma.",
    icon: "storytelling",
  },
  {
    slug: "african-minds-hotline",
    name: "African Minds Hotline",
    domain: "africanmindshotline.org",
    siteLive: false,
    summary:
      "An Africa-wide directory of mental health, crisis and support hotlines and resources, country by country.",
    icon: "hotline",
  },
  {
    slug: "african-minds",
    name: "African Minds",
    domain: "africanminds.org",
    siteLive: false,
    summary:
      "Mental Help Africa's research and knowledge institute, bringing together research, reports, data and insights on mental health in Africa — and growing into an original research and publishing institution.",
    icon: "research",
  },
];


