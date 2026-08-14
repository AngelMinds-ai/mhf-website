/**
 * FAQ content — five pages only.
 *
 * RULES
 * ------------------------------------------------------------------
 *  1. Every answer here is traceable to `site.ts`, `organization.ts` or
 *     `programs.ts`. Nothing is invented: no statistics, no impact numbers, no
 *     response times, no service guarantees, no tax advice.
 *  2. `FAQPage` markup requires the same questions and answers to be VISIBLE on
 *     the page. Each of these arrays must be rendered by an `<Faq>` block on its
 *     page. Marking up Q&A that a visitor cannot see is a manual-action risk,
 *     not a shortcut.
 *  3. FAQ is deliberately absent from the other 17 pages. `/about`, `/contact`,
 *     `/partners`, `/get-involved`, `/strategic-plan`, the five country pages and
 *     the other five program pages have no genuine recurring questions that are
 *     not already answered by their prose, and padding them would be exactly the
 *     kind of markup Google discounts.
 *
 * Answers use the Foundation's own wording wherever the source files already
 * state the fact, so the visible copy and the markup cannot drift apart.
 */

import type { QuestionAnswer } from "@/lib/schema";
import { scopeBoundary } from "@/content/site";
import { africaNetworkNote } from "@/content/organization";
import { entryPrinciple } from "@/content/programs";

/* ------------------------------------------------------------------ *
 * /get-help
 *
 * The highest-value FAQ on the site: these are the questions a person in
 * distress actually types, and the answers are the Foundation's real scope
 * boundaries rather than reassurance.
 * ------------------------------------------------------------------ */

export const getHelpFaq: QuestionAnswer[] = [
  {
    question: "Is Mental Help Foundation an emergency or crisis service?",
    answer:
      "No. Mental Help Foundation is not an emergency service and cannot provide crisis response, diagnosis or treatment. If someone is in immediate danger, contact your local emergency service first.",
  },
  {
    question:
      "What number should I contact in the United States if someone is in immediate danger?",
    answer:
      "In the United States, call or text 988 to reach the 988 Suicide & Crisis Lifeline, 24 hours a day. If there is immediate physical danger, contact your local emergency service first.",
  },
  {
    question: "What should I do if I am outside the United States?",
    answer:
      "Call your local emergency number or go to your nearest health facility. Across Africa, African Minds Hotline is building a country-by-country directory of mental health, crisis and support lines. Our country teams can help you identify local services once you are safe.",
  },
  {
    question: "What can Mental Help Foundation actually help me with?",
    answer:
      "We can listen without judgment and help you name what is happening, share accurate plain-language mental health information, help you identify trusted people and supports around you, explain referral options along with their limits, eligibility and known cost, connect you to a partner service with your consent, and check back on whether that contact happened and what is still blocking you.",
  },
  {
    question: "What can Mental Help Foundation not do?",
    answer:
      "We cannot provide emergency or crisis response, diagnose a mental health or substance use condition, prescribe or change medication, provide psychotherapy or clinical treatment, guarantee that another provider will accept you or is available, or promise confidentiality where safety exceptions apply.",
  },
  {
    question: "Do I have to share my story publicly to receive support?",
    answer:
      "No. Support is never conditional on being featured publicly. You decide what you share, who is contacted and what happens next, and consent to receive support is always separate from consent to be featured.",
  },
  {
    question: "Will anyone be contacted without my permission?",
    answer:
      "Referrals are made with your consent and with a named point of contact on both sides. We will not promise confidentiality where safety exceptions apply, and we will tell you when such an exception applies rather than after.",
  },
];

/* ------------------------------------------------------------------ *
 * /programs
 * ------------------------------------------------------------------ */

export const programsFaq: QuestionAnswer[] = [
  {
    question: "How many programs does Mental Help Foundation run?",
    answer:
      "Six: My Mental Health, AngelMinds, Strangers Care, HelpMe2, BridgeMinds Alliance and MindFru.",
  },
  {
    question: "Do all six programs operate everywhere in the network?",
    answer:
      "Yes. All six programs are Foundation-wide. They operate across Mental Help America, Mental Help Africa and all five African country branches — Cameroon, South Africa, Ghana, Kenya and Nigeria. Local delivery is culturally and legally adapted, but no program is absent from a branch.",
  },
  {
    question: "Which program should I start with?",
    answer: entryPrinciple,
  },
  {
    question:
      "Do these programs replace professional, medical or emergency services?",
    answer: `No. ${scopeBoundary}`,
  },
];

/* ------------------------------------------------------------------ *
 * /programs/angelminds
 *
 * These four answers are the ones an AI assistant most needs in order to
 * describe AngelMinds without overstating it.
 * ------------------------------------------------------------------ */

export const angelMindsFaq: QuestionAnswer[] = [
  {
    question: "Do AngelMinds diagnose conditions or provide therapy?",
    answer:
      "No. AngelMinds do not diagnose, prescribe, provide therapy or replace clinicians or emergency services. They are trained, supervised, non-clinical supporters, and they are clear about that boundary in every conversation.",
  },
  {
    question: "Can I ask to be matched with a different AngelMind?",
    answer:
      "Yes. You are connected with an assigned AngelMind, and you can request a different one at any time, for any reason. No explanation is needed.",
  },
  {
    question: "Is AngelMinds certification a professional licence?",
    answer:
      "No. AngelMinds Academy certification is organisational and non-clinical. It is never professional licensure and never implies clinical authority. Foundation training does not confer professional licensure.",
  },
  {
    question: "What training does an AngelMind complete?",
    answer:
      "AngelMinds Academy provides structured training in safe listening, boundaries and scope of practice; assessment and certification before any live supportive conversation; ongoing supervision, debriefing and continuing education; and recertification on a defined cycle, adapted to local language and law.",
  },
  {
    question: "What happens after a conversation with an AngelMind?",
    answer:
      "With your consent, your AngelMind helps connect you onward — to Strangers Care when hardship is the barrier, HelpMe2 for substance-use support, a BridgeMinds Alliance partner for professional or protective services, or local emergency services if someone is in immediate danger — and then checks whether that contact actually happened.",
  },
];

/* ------------------------------------------------------------------ *
 * /our-network
 *
 * Pure entity disambiguation. This is the FAQ that stops a search engine or an
 * AI assistant treating Mental Help America as a separate organisation, or
 * treating a network applicant as an official country branch.
 * ------------------------------------------------------------------ */

export const networkFaq: QuestionAnswer[] = [
  {
    question: "How is Mental Help Foundation structured?",
    answer:
      "One Foundation with two primary branches: Mental Help America, which is Mental Help Foundation in the United States, and Mental Help Africa, which is Mental Help Foundation across Africa. Mental Help Africa coordinates five country branches — Mental Help Cameroon, Mental Help South Africa, Mental Help Ghana, Mental Help Kenya and Mental Help Nigeria.",
  },
  {
    question:
      "What is the difference between Mental Help Foundation and Mental Help America?",
    answer:
      "Mental Help America is not a separate organisation. It is Mental Help Foundation in the United States. Mental Help America and Mental Help Africa are equal primary branches of the same Foundation.",
  },
  {
    question: "Which countries does Mental Help Africa cover?",
    answer:
      "Mental Help Africa has five country branches: Cameroon, South Africa, Ghana, Kenya and Nigeria.",
  },
  {
    question:
      "Can another African organisation join the Mental Help Africa network?",
    answer: africaNetworkNote,
  },
  {
    question:
      "What are African Minds Matter, African Minds Hotline and African Minds?",
    answer:
      "They are three Africa-wide initiatives of Mental Help Africa, not branches and not Foundation programs. African Minds Matter is an Africa-focused storytelling, education and awareness platform. African Minds Hotline is an Africa-wide directory of mental health, crisis and support hotlines and resources, country by country. African Minds is Mental Help Africa's research and knowledge institute.",
  },
];

/* ------------------------------------------------------------------ *
 * /donate
 *
 * Legal status and processor only. There is deliberately no answer claiming
 * donations are tax-deductible: that is a statement for the Foundation's
 * counsel to approve, not for structured data to assert.
 * ------------------------------------------------------------------ */

export const donateFaq: QuestionAnswer[] = [
  {
    question: "Is Mental Help Foundation a registered nonprofit?",
    answer:
      "Yes. Mental Help Foundation is a 501(c)(3) nonprofit organisation based in Houston, Texas, United States. Its EIN is 99-1899885.",
  },
  {
    question: "How are donations processed?",
    answer:
      "Donations are made through the secure Donorbox form on this page, so you never leave the Foundation's own site to give.",
  },
  {
    question: "How does Mental Help Foundation account for donations?",
    answer:
      "Every Strangers Care case is verified through documented, safe sources before any public appeal. Each campaign publishes what the funds are for, who is responsible for delivery and what closure looks like before it opens. Funds are held under restricted-fund controls with vendor evidence, reconciliation and reporting, and campaign approval and financial control are kept separate from program delivery.",
  },
  {
    question: "What does a donation support?",
    answer:
      "Access to mental health and substance use resources and connection to care; verified Strangers Care responses to hunger, displacement, violence and hardship; support groups and community education; training and supervision for AngelMinds; and a safe platform for stories to be shared with consent.",
  },
];
