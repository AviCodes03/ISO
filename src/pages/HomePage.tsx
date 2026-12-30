import { Hero } from '@/sections/Hero';
import { ISODifference } from '@/sections/ISODifference';
import { Collection } from '@/sections/Collection';

/**
 * Homepage (/) — Focused strictly on three signature experiences:
 *   1. Full-viewport looping campaign video Hero
 *   2. The ISO Difference (pinned 4-stage interactive lipstick turntable)
 *   3. The Collection (all five products + Custom Shade Studio)
 */
export function HomePage() {
  return (
    <main id="main-content" className="relative w-full bg-iso-burgundy">
      <Hero />
      <ISODifference />
      <Collection />
    </main>
  );
}
