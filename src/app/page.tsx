import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { GetHelpStrip } from "@/components/home/Directory";
import { GlobalNetwork } from "@/components/home/Network";
import {
  ActRow,
  HowItConnects,
  ProgramsSection,
  TrustSection,
  WhoWeAre,
} from "@/components/home/Sections";

/**
 * The homepage declares its own canonical. It is NOT inherited from the root
 * layout: Next.js hands a parent's `alternates` down to every descendant that
 * does not set its own, so a layout-level canonical of "/" would quietly
 * canonicalise any future page to the homepage and de-index it.
 */
export const metadata: Metadata = {
  title: { absolute: "Mental Help Foundation | Global Mental Health Nonprofit" },
  description:
    "Mental Help Foundation is a global mental health nonprofit. Six programs, two branches \u2014 Mental Help America and Mental Help Africa. Find support or give.",
  alternates: { canonical: "/" },
};

/**
 * Homepage sequence (fixed by the client brief):
 *  1. Hero — mission + Get Support / Explore Programs / Donate + the two branches
 *  2. Who we are (short)
 *  3. Our Global Network — one Foundation, two primary branches
 *  4.–6. Two branch cards → five African country branches → three Africa initiatives
 *  7. Foundation-wide programs
 *  8. How the programs connect
 *  9. Get Help / Get Involved / Partner / Donate
 * 10. Trust, safeguarding and accountability
 * 11. Footer (in the layout)
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <GetHelpStrip />
      <WhoWeAre />
      <GlobalNetwork />
      <ProgramsSection />
      <HowItConnects />
      <ActRow />
      <TrustSection />
    </>
  );
}
