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
