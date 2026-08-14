/**
 * The SIX Foundation-wide programs.
 *
 * These programs operate across the whole Mental Help Foundation ecosystem —
 * Mental Help America, Mental Help Africa and all five African country
 * branches. Local delivery is culturally and legally adapted, but no program
 * is ever presented as absent from a branch, and partial counts
 * ("4 of 6 programs") must never appear anywhere on the site.
 *
 * Copy here is PUBLIC-FACING: what it is, who it helps, how it works, how it
 * connects, and safety boundaries. Internal strategy language (goals,
 * objectives, mechanisms, evidence) lives in `strategy` and is rendered only
 * on the Strategic Plan page.
 */

export type ProgramSlug =
  | "my-mental-health"
  | "angelminds"
  | "strangers-care"
  | "helpme2"
  | "bridgeminds"
  | "mindfru";

export type Program = {
  slug: ProgramSlug;
  name: string;
  /** Short public label, e.g. "Awareness and education". */
  role: string;
  /** One-sentence summary used on cards. */
  kicker: string;
  /** "What it is" — two or three sentences. */
  whatItIs: string;
  /** "Who it helps" */
  whoItHelps: string;
  /** "How it works" — plain steps, no strategy jargon. */
  howItWorks: string[];
  /** "How it connects to support" */
  howItConnects: string;
  /** Safety and boundaries, where relevant. */
  safety?: { title: string; body: string };
  may?: string[];
  mayNot?: string[];
  /** A named part of this program, e.g. AngelMinds Academy. */
  includes?: {
    name: string;
    summary: string;
    points: string[];
    boundary: string;
  };
  connects: ProgramSlug[];
  /** Official program website. Rendered as a chip; links only when siteLive. */
  domain?: string;
  siteLive?: boolean;
  image: string;
  imageAlt: string;
  /** Search metadata. Kept separate from body copy: `whatItIs` is 300+ chars,
   *  which is a virtue in JSON-LD and a truncated defect in a meta tag. */
  seo: { title: string; description: string };
  accent: "green" | "clay" | "indigo" | "amber" | "teal" | "plum";
  /** Internal strategy detail — Strategic Plan page only. */
  strategy: { goal: string; objectives: string[] };
};

export const programs: Program[] = [
  {
    slug: "my-mental-health",
    name: "My Mental Health",
    role: "Awareness and education",
    kicker:
      "Mental health education, media and storytelling that replace silence and stigma with understanding.",
    whatItIs:
      "My Mental Health is the Foundation's awareness, education and media program. It creates mental health literacy content, lived-experience storytelling and anti-stigma campaigns in the languages and formats communities actually use — from radio and television to social media, schools, workplaces and faith communities.",
    whoItHelps:
      "Anyone trying to understand what they or someone they love is going through: young people, families, students, workers, faith communities and the wider public.",
    howItWorks: [
      "Plain-language education about mental health, warning signs, support options and recovery.",
      "Lived-experience stories shared with informed consent, dignity and follow-up support.",
      "Anti-stigma campaigns produced with local creators, journalists and community media.",
      "Every piece of content ends with a safe next step, never with distress alone.",
    ],
    howItConnects:
      "Content always points somewhere real: to an AngelMind for a supportive conversation, to HelpMe2 for substance-use questions, to a BridgeMinds partner service, or to local crisis resources when someone needs help now.",
    safety: {
      title: "Editorial care",
      body: "We do not sensationalise distress, suicide, trauma or addiction, and no one's story is published without separate, informed consent. Support is never conditional on being featured publicly.",
    },
    connects: ["angelminds", "helpme2", "strangers-care", "bridgeminds"],
    image: "/img/v2/program-my-mental-health.jpg",
    imageAlt:
      "A woman recording community education content on her phone in a bright kitchen.",
    accent: "indigo",
    seo: {
      title: "My Mental Health: Education",
      description:
        "Plain-language mental health education, lived-experience storytelling and anti-stigma media in the languages communities use. Every piece ends with a next step.",
    },
    strategy: {
      goal: "Increase mental health literacy, normalise help-seeking, reduce harmful stereotypes and equip people with practical knowledge about well-being, warning signs, support, care options and recovery.",
      objectives: [
        "Build a recognisable, trusted and multilingual education platform across the Foundation network.",
        "Produce culturally relevant content for youth, families, schools, workplaces, faith communities and the general public.",
        "Challenge stigma without sensationalising distress, suicide, trauma, addiction or personal stories.",
        "Use lived-experience storytelling ethically, with informed consent, choice, privacy and post-publication support.",
        "Measure changes in understanding, attitudes and use of support pathways — not reach alone.",
      ],
    },
  },
  {
    slug: "angelminds",
    name: "AngelMinds",
    role: "Supportive first contact",
    kicker:
      "Trained, certified AngelMinds who listen without judgment and help you find a safe next step.",
    whatItIs:
      "AngelMinds connects people with trained and certified AngelMinds — non-clinical supporters who listen without judgment, offer supportive first contact and help you identify safe next steps and resources. You are connected with an assigned AngelMind, and you can request a different one at any time, for any reason.",
    whoItHelps:
      "Anyone who needs to talk to a real person before, alongside or instead of a formal service — including people who are unsure whether what they are feeling 'counts', and people who have been let down by services before.",
    howItWorks: [
      "You are matched with an assigned AngelMind who listens and helps you name what is happening.",
      "Together you identify practical, safe next steps and the resources available near you.",
      "You can request a different AngelMind whenever you want — no explanation needed.",
      "If you agree to it, your AngelMind helps connect you onward and checks whether the contact actually happened.",
    ],
    howItConnects:
      "AngelMinds is the human doorway into the rest of the Foundation: onward to Strangers Care when hardship is the barrier, HelpMe2 for substance-use support, a BridgeMinds partner for professional or protective services, or local emergency services when someone is in immediate danger.",
    safety: {
      title: "What AngelMinds are not",
      body: "AngelMinds do not diagnose, prescribe, provide therapy or replace clinicians or emergency services. They are trained, supervised, non-clinical supporters — and they are clear about that boundary in every conversation.",
    },
    may: [
      "Listen without judgment and help you name what is happening",
      "Share accurate, plain-language mental health information",
      "Help you identify trusted people and supports around you",
      "Explain referral options, their limits and known costs",
      "Connect you to a partner service with your consent",
      "Check back on whether the contact happened",
    ],
    mayNot: [
      "Diagnose a mental health or substance use condition",
      "Prescribe or change medication",
      "Provide psychotherapy or clinical treatment",
      "Provide emergency or crisis response",
      "Promise confidentiality where safety exceptions apply",
    ],
    includes: {
      name: "AngelMinds Academy",
      summary:
        "AngelMinds Academy is the training arm of the AngelMinds program. It trains, assesses, certifies, supervises and recertifies every AngelMind operating anywhere in the Foundation network.",
      points: [
        "Structured training in safe listening, boundaries and scope of practice",
        "Assessment and certification before any live supportive conversation",
        "Ongoing supervision, debriefing and continuing education",
        "Recertification on a defined cycle, adapted to local language and law",
      ],
      boundary:
        "Certification is organisational and non-clinical. It is never professional licensure and never implies clinical authority.",
    },
    connects: ["my-mental-health", "strangers-care", "helpme2", "bridgeminds"],
    domain: "angelminds.ai",
    siteLive: false,
    image: "/img/v2/program-angelminds.jpg",
    imageAlt: "Two people in a calm, unhurried conversation on a park bench.",
    accent: "green",
    seo: {
      title: "AngelMinds: Non-Clinical Support",
      description:
        "Talk to a trained, certified AngelMind \u2014 a non-clinical supporter who listens without judgment. AngelMinds do not diagnose, prescribe or replace therapy.",
    },
    strategy: {
      goal: "Provide a safe, trained and supervised layer of human support that reduces isolation, improves help-seeking and connects people onward — without ever substituting for clinical care.",
      objectives: [
        "Certify every active AngelMind through AngelMinds Academy before live support.",
        "Maintain supervision, debriefing and recertification across every branch.",
        "Keep scope-of-practice boundaries explicit in training, tooling and public copy.",
        "Track boundary compliance and referral quality as the primary evidence of success.",
      ],
    },
  },
  {
    slug: "strangers-care",
    name: "Strangers Care",
    role: "Practical and psychosocial support",
    kicker:
      "Support for the pressures that cause and worsen distress — hunger, hardship, housing, displacement and violence.",
    whatItIs:
      "Strangers Care provides psychosocial and practical support for the external pressures that cause or worsen mental distress: poverty, hunger, unemployment, housing instability, displacement, domestic violence and other hardship. Fundraising helps make this work possible, but the program is a support service, not a crowdfunding page.",
    whoItHelps:
      "People whose circumstances are the barrier to recovery — someone who cannot focus on their mental health because they do not know where they will sleep, eat, or be safe tonight.",
    howItWorks: [
      "A need is understood and verified with care, through documented and safe sources.",
      "A specific support plan is agreed: what is needed, who delivers it, and what closure looks like.",
      "Psychosocial support runs alongside practical relief — never instead of it.",
      "Every case is followed up, reconciled and closed out with evidence of what changed.",
    ],
    howItConnects:
      "Strangers Care works hand in hand with AngelMinds for ongoing human support and with BridgeMinds Alliance partners for shelter, protection, legal help, food security and clinical care.",
    safety: {
      title: "Dignity first",
      body: "Consent to receive support is separate from consent to be featured. We never publish location, movement or identifying details that could put someone at risk, and we never use hardship as a fundraising spectacle.",
    },
    connects: ["angelminds", "bridgeminds", "my-mental-health"],
    image: "/img/v2/program-strangers-care.jpg",
    imageAlt:
      "Two volunteers handing over a food parcel with care and eye contact.",
    accent: "clay",
    seo: {
      title: "Strangers Care: Practical Help",
      description:
        "Practical and psychosocial support for hunger, poverty, unemployment, housing loss, displacement and domestic violence \u2014 the pressures that block recovery.",
    },
    strategy: {
      goal: "Reduce the material and social barriers that block recovery, with verification, safeguarding and financial controls strong enough to protect both people and donors.",
      objectives: [
        "Verify every case through documented, safe and where necessary multiple sources.",
        "Publish a specific use-of-funds plan before a campaign opens.",
        "Hold funds under restricted-fund controls with vendor evidence and reconciliation.",
        "Separate campaign approval and financial control from program delivery.",
        "Report outcomes honestly, including where a referral failed and why.",
      ],
    },
  },
  {
    slug: "helpme2",
    name: "HelpMe2",
    role: "Substance use and recovery support",
    kicker:
      "Education, prevention, family support and recovery navigation for people affected by substance use.",
    whatItIs:
      "HelpMe2 is the Foundation's substance-use and recovery support program. It offers education and prevention, support for families, recovery navigation, and connection to qualified treatment and recovery resources — in language that respects people rather than shaming them.",
    whoItHelps:
      "People living with substance use, people in recovery, and the families, partners and friends who are carrying it with them.",
    howItWorks: [
      "Accurate, non-judgmental education about substance use, risk and recovery.",
      "Prevention work with young people, families, schools and communities.",
      "Family support, so relatives are not left to cope alone.",
      "Recovery navigation: helping people find and reach qualified treatment and recovery services.",
    ],
    howItConnects:
      "HelpMe2 works with AngelMinds for supportive first contact, BridgeMinds Alliance partners for treatment, detox, housing and recovery services, and Strangers Care where hardship stands in the way of treatment.",
    safety: {
      title: "Language and care",
      body: "We use person-centred language and refuse to use stigma, shock or humiliation as motivation or as a fundraising device. HelpMe2 does not provide clinical treatment or medical detox; it connects people to services that do.",
    },
    connects: ["angelminds", "bridgeminds", "my-mental-health"],
    domain: "helpme2.org",
    siteLive: false,
    image: "/img/v2/program-helpme2.jpg",
    imageAlt: "A recovery support circle meeting together in a bright hall.",
    accent: "amber",
    seo: {
      title: "HelpMe2: Substance Use Support",
      description:
        "Substance use education, prevention, family support and recovery navigation \u2014 without shame. HelpMe2 connects you to qualified treatment, it does not treat.",
    },
    strategy: {
      goal: "Reduce substance-related harm through prevention, family support and reliable navigation into qualified treatment and recovery services.",
      objectives: [
        "Deliver prevention and education that is accurate, local and non-stigmatising.",
        "Build family support pathways alongside individual support.",
        "Map and maintain qualified treatment and recovery referral options in every branch.",
        "Measure sustained engagement with recovery services, not campaign reach.",
      ],
    },
  },
  {
    slug: "bridgeminds",
    name: "BridgeMinds Alliance",
    role: "Partner support ecosystem",
    kicker:
      "A coordinated partner network so people receive a complete support pathway, not a list of phone numbers.",
    whatItIs:
      "BridgeMinds Alliance is the Foundation's coordinated partner ecosystem. It connects mental health providers, NGOs, domestic-violence organisations, housing and social services, community and faith organisations, recovery services and other resources so that a person receives one joined-up pathway of support.",
    whoItHelps:
      "People who need more than one kind of help at once — and the organisations that want to work together properly instead of handing out disconnected referrals.",
    howItWorks: [
      "Partners agree clear responsibilities, safeguarding standards and data-sharing terms.",
      "Referrals are made with consent and with a named point of contact on both sides.",
      "Feedback closes the loop: we confirm whether contact happened and what came next.",
      "Gaps in the network are mapped and addressed before promises are made to people.",
    ],
    howItConnects:
      "BridgeMinds is where the whole Foundation reaches outward. Every other program can route a person into a partner service — and partners can route people back into AngelMinds, HelpMe2 or Strangers Care.",
    safety: {
      title: "Accountable referral",
      body: "A referral is not complete because a phone number was shared. Partners accept responsibility and provide feedback, and no partnership proceeds without safeguarding and data-protection review.",
    },
    connects: ["angelminds", "strangers-care", "helpme2", "mindfru"],
    domain: "bmalliance.org",
    siteLive: false,
    image: "/img/v2/program-bridgeminds.jpg",
    imageAlt:
      "Two professionals from different organisations shaking hands across a meeting table.",
    accent: "teal",
    seo: {
      title: "BridgeMinds Alliance: Referrals",
      description:
        "A coordinated partner ecosystem for mental health, housing, protection, legal and recovery services, so a referral is a real pathway, not a phone number.",
    },
    strategy: {
      goal: "Turn partnership into practical access, with coordinated referrals, shared safeguarding standards and measurable follow-through.",
      objectives: [
        "Establish referral, safeguarding, data-sharing and accountability agreements with every partner.",
        "Maintain a live map of services, gaps and eligibility in each branch.",
        "Close every referral loop with confirmation and feedback.",
        "Report partner performance honestly, including failed handovers.",
      ],
    },
  },
  {
    slug: "mindfru",
    name: "MindFru",
    role: "Technology for professionals",
    kicker:
      "Clinician-facing technology that supports professional workflows, measurement and responsibly governed AI.",
    whatItIs:
      "MindFru is the Foundation's clinician-facing mental health technology platform. It supports professional workflows, measurement and outcome tracking, structured information, and responsibly governed use of technology and AI. MindFru operates across the whole Foundation network.",
    whoItHelps:
      "Mental health professionals, counsellors and partner clinical teams — and, through them, the people in their care.",
    howItWorks: [
      "Supports professional workflows and reduces administrative friction.",
      "Structures information so care decisions rest on clear, current records.",
      "Tracks measurement and outcomes over time rather than one-off snapshots.",
      "Applies AI and automation only inside explicit governance, privacy and safety limits.",
    ],
    howItConnects:
      "MindFru strengthens the professional end of the pathway: BridgeMinds partners and clinical services can hold continuity of care for the people that AngelMinds, HelpMe2 and Strangers Care have supported.",
    safety: {
      title: "Human judgment stays human",
      body: "MindFru never replaces professional judgment and is never used to make clinical decisions on its own. Every feature passes responsible-AI, privacy, clinical-safety and user-value review before release.",
    },
    connects: ["bridgeminds", "angelminds"],
    domain: "mindfru.org",
    siteLive: false,
    image: "/img/v2/program-mindfru.jpg",
    imageAlt:
      "A counsellor using a tablet during a session with a client present.",
    accent: "plum",
    seo: {
      title: "MindFru: Clinician Technology",
      description:
        "Clinician-facing mental health technology for professional workflows, outcome measurement and responsibly governed AI. It never replaces clinical judgment.",
    },
    strategy: {
      goal: "Give professionals technology that reduces friction, strengthens outcome tracking and supports better decisions under strong governance.",
      objectives: [
        "Ship features only through responsible-AI, privacy, clinical-safety and user-value gates.",
        "Support measurement and outcome tracking across partner services.",
        "Keep human oversight explicit in every workflow that touches a person's care.",
        "Validate with authorised professionals before any wider release.",
      ],
    },
  },
];

export const programBySlug = (slug: string) =>
  programs.find((p) => p.slug === slug);

/** Public heading used wherever the program set is introduced. */
export const programsHeading = "Six Programs. One Connected Support Ecosystem.";

/** How the programs fit together, in plain language. */
export const howProgramsConnect = [
  {
    title: "Understanding comes first",
    body: "My Mental Health helps someone recognise what they are experiencing and learn that support exists.",
  },
  {
    title: "Then a real person",
    body: "An AngelMind listens without judgment and helps identify the safest next step — with AngelMinds Academy standing behind every supporter's training.",
  },
  {
    title: "Then the barriers",
    body: "Strangers Care addresses hunger, hardship, housing and safety, and HelpMe2 supports substance use and recovery, so care becomes reachable.",
  },
  {
    title: "Then the services",
    body: "BridgeMinds Alliance partners provide protection, clinical, legal, housing and recovery support as one joined-up pathway.",
  },
  {
    title: "And continuity",
    body: "MindFru gives professionals the tools to track outcomes and hold continuity of care over time.",
  },
];

/** A person may enter anywhere in the ecosystem. */
export const entryPrinciple =
  "A person may enter through any program. Whichever door they use, the rest of the ecosystem is designed to connect them onward — with their consent, and at their pace.";
