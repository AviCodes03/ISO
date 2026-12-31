import { Hero } from '@/sections/Hero';
import { DarkFormulaExperience } from '@/sections/DarkFormulaExperience';
import { SignatureCampaign } from '@/sections/SignatureCampaign';
import { Collection } from '@/sections/Collection';
import { ClosingCampaign } from '@/sections/ClosingCampaign';

/**
 * Homepage (/) — Dark Luxury Redesign:
 *   01. Hero (looping campaign video — Almost Black #090609)
 *   02. DarkFormulaExperience (shared continuous edit-crimson-macro.jpg canvas)
 *       ├─ The ISO Difference (4-stage 3D lipstick choreography)
 *       └─ Ingredients / Formula (editorial placeholder specification)
 *   03. Signature Campaign (Signature Burgundy editorial feature — Deep Burgundy & Almost Black)
 *   04. The Collection (3x2 dark luxury storefront — Almost Black #090609)
 *   05. Closing Campaign (full-width burgundy plate — Dark)
 *   06. Footer (rendered globally in App.tsx — Wine #70152F & Almost Black #090609)
 */
export function HomePage() {
  return (
    <main id="main-content" className="relative w-full bg-[#090609] text-[#F8F1F2]">
      <Hero />
      <DarkFormulaExperience />
      <SignatureCampaign />
      <Collection />
      <ClosingCampaign />
    </main>
  );
}
