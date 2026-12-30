import { Hero } from '@/sections/Hero';
import { ISODifference } from '@/sections/ISODifference';
import { SignatureCampaign } from '@/sections/SignatureCampaign';
import { Collection } from '@/sections/Collection';
import { ClosingCampaign } from '@/sections/ClosingCampaign';

/**
 * Homepage (/) — Compact six-section luxury D2C beauty storefront:
 *   01. Hero (looping campaign video — Dark)
 *   02. The ISO Difference (4-stage 3D lipstick showcase — Warm Ivory)
 *   03. Signature Campaign (Signature Burgundy editorial feature — Deep Burgundy)
 *   04. The Collection (3x2 storefront — Warm Ivory)
 *   05. Closing Campaign (full-width burgundy plate — Dark)
 *   06. Footer (rendered globally in App.tsx — Wine Rose & Deep Burgundy)
 */
export function HomePage() {
  return (
    <main id="main-content" className="relative w-full bg-iso-ivory">
      <Hero />
      <ISODifference />
      <SignatureCampaign />
      <Collection />
      <ClosingCampaign />
    </main>
  );
}
