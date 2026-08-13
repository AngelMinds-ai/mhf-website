/**
 * Organisation-level facts and navigation.
 *
 * Sources:
 *  - Mental Help Foundation Strategic Plan 2026–2032, Master Edition (v4.0, July 2026)
 *  - mentalhelpfoundation.org (contact details, legal status, donation form)
 */

export const site = {
  name: "Mental Help Foundation",
  shortName: "MHF",
  motto: "It's simple. Mental health is health.",
  secondMotto: "We can't help everyone, but everyone can help someone.",
  tagline: "From crisis to care. From strangers to community.",
  url: "https://mentalhelpfoundation.org",
  description:
    "Mental Help Foundation is a global mental health nonprofit working through two primary branches — Mental Help America in the United States and Mental Help Africa across Africa, with country branches in Cameroon, South Africa, Ghana, Kenya and Nigeria.",
  positioning:
    "An integrated mental health and psychosocial action network that turns awareness into support, social crisis into coordinated relief and community compassion into pathways to care.",
  coreOffer:
    "Mental Help Foundation helps people and communities move from distress and social crisis toward practical support, recovery and appropriate care.",
  planPeriod: "2026–2032",
  planEdition: "Version 4.0 · Master Edition · July 2026",
  legal: {
    status: "501(c)(3) nonprofit",
    ein: "99-1899885",
  },
  contact: {
    email: "info@mentalhelpfoundation.org",
    phone: "+1 405 723 5068",
    phoneHref: "tel:+14057235068",
    location: "Houston, Texas, United States",
  },
  /** Donation processing — see `donation` below. */
  social: {
    facebook: "https://www.facebook.com/",
    instagram: "https://www.instagram.com/",
    twitter: "https://x.com/",
    youtube: "https://www.youtube.com/",
  },
} as const;

/**
 * Donation processing — Donorbox (replaced Zeffy on 2026-08-13; the old Zeffy
 * form returned 410 Gone).
 *
 * The embedded form lives on /donate. Every donate call-to-action anywhere on
 * the site points at `/donate#give`, so there is exactly one giving surface to
 * maintain and the visitor never leaves the Foundation's own site to give.
 */
export const donation = {
  processor: "Donorbox",
  donorboxCampaign: "mental-help-foundation",
  /** Hosted Donorbox page — the fallback if the embed script is blocked. */
  hostedUrl: "https://donorbox.org/mental-help-foundation",
  /** The single internal destination for every donate CTA on the site. */
  ctaHref: "/donate#give",
} as const;

/** Compassion | Clarity | Dignity | Evidence | Accountability */
export const values = [
  {
    name: "Compassion",
    body: "We meet people in the reality they are living, not the reality that is convenient to describe.",
  },
  {
    name: "Clarity",
    body: "Every audience should be able to say what we do, who it is for and what happens next.",
  },
  {
    name: "Dignity",
    body: "Survivors and people in crisis keep voice, privacy, choice and control over how their stories are used.",
  },
  {
    name: "Evidence",
    body: "We measure outcomes, not views, events, donations or people trained.",
  },
  {
    name: "Accountability",
    body: "Funds are handled transparently, referrals are closed out and failures are reported honestly.",
  },
] as const;

/** The five-step pathway. A person may enter anywhere; the system must still connect. */
export const pathway = [
  {
    step: "01",
    title: "See and understand",
    body: "A story, lesson or campaign makes an issue recognisable and reduces stigma.",
    program: "my-mental-health",
    verb: "Understand",
  },
  {
    step: "02",
    title: "Reach a trusted person",
    body: "An AngelMind, partner or team member listens and helps identify the safest next step.",
    program: "angelminds",
    verb: "Reach",
  },
  {
    step: "03",
    title: "Stabilise urgent barriers",
    body: "Strangers Care helps address immediate material and psychosocial pressures.",
    program: "strangers-care",
    verb: "Stabilise",
  },
  {
    step: "04",
    title: "Connect to services",
    body: "BridgeMinds partners provide protection, clinical, legal, housing, recovery or other support.",
    program: "bridgeminds",
    verb: "Connect",
  },
  {
    step: "05",
    title: "Strengthen continuity",
    body: "Follow-up, outcome tracking and professional tools support a more coordinated journey.",
    program: "mindfru",
    verb: "Strengthen",
  },
] as const;

/** The message house — five messages repeated consistently. */
export const messages = [
  {
    n: "01",
    headline: "Mental health is health.",
    body: "It is not weakness, punishment or a luxury concern.",
  },
  {
    n: "02",
    headline: "Life conditions matter.",
    body: "Poverty, violence, displacement and addiction can create or intensify distress.",
  },
  {
    n: "03",
    headline: "The first step should feel safe.",
    body: "Trusted people, privacy and clear next actions increase the chance of help-seeking.",
  },
  {
    n: "04",
    headline: "Practical help can be psychosocial help.",
    body: "Safety, food, shelter, transport and social connection can reduce stress and restore agency.",
  },
  {
    n: "05",
    headline: "No program should stand alone.",
    body: "The whole system is stronger when information, people, resources, partners and care connect.",
  },
] as const;

/** Social determinants the Foundation refuses to separate from mental health. */
export const determinants = [
  {
    name: "Poverty",
    body: "Financial insecurity increases stress, limits treatment access, disrupts housing and food security, and makes recovery harder.",
  },
  {
    name: "Hunger",
    body: "Food insecurity affects safety, family functioning, child development and the ability to focus on longer-term care.",
  },
  {
    name: "Displacement",
    body: "Forced movement brings loss, fear, separation, unsafe conditions and barriers to health, education and livelihood.",
  },
  {
    name: "Violence",
    body: "Intimate partner and sexual violence carry serious short- and long-term physical and mental health consequences.",
  },
  {
    name: "Addiction",
    body: "Alcohol and drug-related harm affects health, family relationships, safety, income and community well-being.",
  },
  {
    name: "Isolation",
    body: "Loss of connection, belonging and community support weakens coping and makes distress harder to manage.",
  },
] as const;

/** Offer architecture by audience. */
export const audiences = [
  {
    who: "For people and families",
    promise:
      "A trusted first step, practical stabilisation, accurate information and connection to the right level of support — without shame and without being treated as a problem to be displayed.",
    proof: ["Safety", "Choice", "Referral", "Follow-through"],
  },
  {
    who: "For communities",
    promise:
      "Culturally relevant education, trained local supporters, crisis-informed programs and stronger links to services and resources.",
    proof: ["Capacity", "Trust", "Prevention"],
  },
  {
    who: "For donors",
    promise:
      "Verified needs, a specific plan, transparent use of funds, dignified storytelling, responsible updates and evidence of what changed.",
    proof: ["Clarity", "Transparency", "Impact"],
  },
  {
    who: "For partners",
    promise:
      "A credible cross-border platform for community reach, referrals, education, workforce development, humanitarian support and joint learning.",
    proof: ["Reach", "Coordination", "Evidence"],
  },
  {
    who: "For professionals",
    promise:
      "Community-informed referral pathways and technology designed to reduce administrative friction, strengthen outcome tracking and support better decisions.",
    proof: ["Workflow", "Outcomes", "Ethics"],
  },
  {
    who: "For volunteers and advocates",
    promise:
      "A safe, supervised and meaningful way to help — with clear boundaries, training, campaigns and calls to action.",
    proof: ["Belonging", "Purpose", "Standards"],
  },
] as const;

/** Strategic choices and trade-offs. */
export const choices = {
  choose: [
    "Connected pathways over isolated activities.",
    "Dignity-centred storytelling over shock and humiliation.",
    "Local partnership over parachute delivery.",
    "Verified support over unstructured crowdfunding.",
    "Clear boundaries over exaggerated claims.",
    "Human oversight over automated clinical authority.",
    "Measurable value over vanity metrics.",
    "Focused country readiness over premature expansion.",
  ],
  refuse: [
    "To turn suffering into content without informed consent.",
    "To promise clinical outcomes we cannot control.",
    "To train volunteers without supervision and referral systems.",
    "To confuse social media visibility with real impact.",
    "To use addiction stigma as a fundraising device.",
    "To expose survivors, refugees or children to additional risk.",
    "To deploy AI because it is fashionable rather than useful.",
    "To scale faster than safety, finance and quality systems can support.",
  ],
} as const;

/** What is meaningfully different by 2032. */
export const ambition2032 = [
  {
    word: "Trusted",
    body: "Communities know what the Foundation stands for and where to begin when they need support.",
  },
  {
    word: "Dignified",
    body: "Survivors and people in crisis retain voice, privacy, choice and control over how their stories are used.",
  },
  {
    word: "Connected",
    body: "Every program has referral relationships, shared safeguards and a documented contribution to the whole pathway.",
  },
  {
    word: "Sustainable",
    body: "Funding, leadership, data systems, supervision and partnerships are strong enough to outlast individual campaigns.",
  },
  {
    word: "Local",
    body: "Country teams and community partners adapt services to language, culture, law and available resources.",
  },
  {
    word: "Responsible",
    body: "MindFru and all digital systems operate within approved safety, privacy, equity and human-oversight controls.",
  },
  {
    word: "Measurable",
    body: "The Foundation reports outcomes, not just views, events, donations or people trained.",
  },
  {
    word: "Scalable",
    body: "Proven approaches move from established communities to additional settings through evidence and disciplined implementation.",
  },
] as const;

/** The shared infrastructure that makes the programs trustworthy. */
export const sharedSystems = [
  {
    name: "Safeguarding",
    body: "Protection of children, survivors, people in crisis, displaced communities, volunteers and staff.",
  },
  {
    name: "Care navigation",
    body: "Country-specific service maps, eligibility checks, consent, warm referrals and feedback.",
  },
  {
    name: "Case management",
    body: "Structured intake, triage, action plans, responsibilities, documentation and closure.",
  },
  {
    name: "Finance and donor trust",
    body: "Restricted-fund controls, campaign approval, vendor evidence, reconciliation and reporting.",
  },
  {
    name: "Data and privacy",
    body: "Minimum necessary data, access controls, retention, incident response and lawful sharing.",
  },
  {
    name: "Monitoring and learning",
    body: "Outcome measures, participant feedback, partner review, audits and improvement cycles.",
  },
] as const;

/** The handoff standard — a referral is not complete because a phone number was shared. */
export const handoff = [
  {
    verb: "Explain",
    body: "Describe the option, purpose, limits, eligibility and known cost.",
  },
  {
    verb: "Choose",
    body: "Respect the person's decision and preferred communication.",
  },
  {
    verb: "Connect",
    body: "Use a warm referral where possible and authorised.",
  },
  {
    verb: "Confirm",
    body: "Check whether contact occurred and identify remaining barriers.",
  },
] as const;

export const nav = [
  {
    label: "About",
    href: "/about",
    children: [
      { label: "Who we are", href: "/about" },
      { label: "How our programs connect", href: "/about#how-it-connects" },
      { label: "Strategic plan 2026–2032", href: "/strategic-plan" },
      { label: "Safeguarding & accountability", href: "/about#safeguarding" },
    ],
  },
  {
    label: "Programs",
    href: "/programs",
    children: [
      { label: "My Mental Health", href: "/programs/my-mental-health" },
      { label: "AngelMinds", href: "/programs/angelminds" },
      { label: "Strangers Care", href: "/programs/strangers-care" },
      { label: "HelpMe2", href: "/programs/helpme2" },
      { label: "BridgeMinds Alliance", href: "/programs/bridgeminds" },
      { label: "MindFru", href: "/programs/mindfru" },
    ],
  },
  {
    label: "Our Network",
    href: "/our-network",
    children: [
      { label: "Mental Help America — United States", href: "/our-network/america" },
      { label: "Mental Help Africa", href: "/our-network#africa" },
      { label: "Mental Help Cameroon", href: "/our-network/cameroon" },
      { label: "Mental Help South Africa", href: "/our-network/south-africa" },
      { label: "Mental Help Ghana", href: "/our-network/ghana" },
      { label: "Mental Help Kenya", href: "/our-network/kenya" },
      { label: "Mental Help Nigeria", href: "/our-network/nigeria" },
    ],
  },
  { label: "Get Involved", href: "/get-involved" },
  { label: "Partner With Us", href: "/partners" },
  { label: "Contact", href: "/contact" },
] as const;

/**
 * Crisis guidance.
 *
 * Deliberately conservative: we publish only the number we can verify, and
 * otherwise route people to local emergency services. Publishing an unverified
 * helpline number is exactly the failure the plan's handoff standard forbids.
 */
export const crisis = {
  headline: "If someone is in immediate danger",
  body: "Contact your local emergency service first. Mental Help Foundation is not an emergency service and cannot provide crisis response, diagnosis or treatment.",
  /** The one helpline we can verify and publish directly. */
  us: {
    label: "United States — 988 Suicide & Crisis Lifeline",
    detail: "Call or text 988, 24 hours a day.",
    href: "tel:988",
  },
  /** Everywhere else: route to local services and the Africa-wide directory. */
  international: {
    label: "Outside the United States",
    detail:
      "Call your local emergency number or go to your nearest health facility. Across Africa, African Minds Hotline is building a country-by-country directory of mental health, crisis and support lines.",
    hotlineName: "African Minds Hotline",
    hotlineDomain: "africanmindshotline.org",
    hotlineLive: false,
  },
  elsewhere:
    "Our country teams can help you identify local services once you are safe.",
} as const;

/** Scope boundary that must appear wherever we describe support. */
export const scopeBoundary =
  "Foundation training does not confer professional licensure. Psychosocial support, crowdfunding and digital tools do not replace emergency, legal, protection, medical or licensed mental health services.";
