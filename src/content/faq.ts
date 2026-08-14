import type { QuestionAnswer } from "@/lib/schema";

/**
 * FAQ content. The SAME array feeds the visible <details> block and the
 * FAQPage schema on a page — if these ever diverge, the markup becomes a
 * policy violation rather than an enhancement.
 *
 * Answers are factual and contain no impact statistics. Only pages with
 * genuine recurring questions carry FAQ schema; padding every page with Q&A is
 * exactly the markup Google discounts.
 */

export const getHelpFaq: QuestionAnswer[] = [
  {
    question: "What should I do if someone is in immediate danger?",
    answer:
      "Contact your local emergency service first. Mental Help Foundation is not an emergency service and cannot provide crisis response, diagnosis or treatment. In the United States, call or text 988 to reach the Suicide & Crisis Lifeline, available 24 hours a day. Outside the United States, call your local emergency number or go to your nearest health facility. Country teams can help identify local services once the person is safe.",
  },
  {
    question: "What can Mental Help Foundation do, and what can it not do?",
    answer:
      "We can listen without judgment, share accurate plain-language information, help identify trusted supports, explain referral options with their limits, eligibility and known cost, connect people to a partner service with consent, and check back on whether contact happened. We cannot provide emergency or crisis response, diagnose conditions, prescribe or change medication, provide psychotherapy, guarantee another provider's availability, or promise confidentiality where safety exceptions apply.",
  },
  {
    question: "How do I help someone who cannot afford therapy?",
    answer:
      "Start with support that does not depend on paying for treatment. AngelMinds offers trained, non-clinical supportive contact. Strangers Care addresses the hardship — hunger, housing, unemployment, displacement — that blocks recovery. BridgeMinds Alliance partners provide onward services with eligibility and known costs explained before a referral. Ask what is actually in the way first, then connect one step at a time.",
  },
];

export const angelMindsFaq: QuestionAnswer[] = [
  {
    question: "Is an AngelMind a therapist or counsellor?",
    answer:
      "No. An AngelMind is a trained, certified, supervised non-clinical supporter, not a licensed clinician. AngelMinds do not diagnose conditions, prescribe or change medication, provide psychotherapy, or deliver emergency or crisis response. They listen, share accurate information, explain referral options and their limits, and — with your consent — connect you to a partner service and check whether that contact actually happened.",
  },
  {
    question: "Is AngelMinds an AI chatbot?",
    answer:
      "No. Despite the angelminds.ai domain, AngelMinds is a human program: people are matched with trained, certified, supervised non-clinical supporters called AngelMinds. AngelMinds Academy trains and certifies every supporter. The Foundation's technology program is separate — MindFru — which is clinician-facing and never replaces professional judgment.",
  },
  {
    question: "What is AngelMinds Academy?",
    answer:
      "AngelMinds Academy is the training arm of the AngelMinds program. It trains, assesses, certifies, supervises and recertifies every AngelMind operating anywhere in the Mental Help Foundation network. Certification is organisational and non-clinical — never professional licensure and never clinical authority.",
  },
  {
    question: "Can I change my AngelMind?",
    answer:
      "Yes, at any time and for any reason, with no explanation needed. You are matched with an assigned AngelMind, and you can request a different one whenever you want.",
  },
];
