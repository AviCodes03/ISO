import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { CartProvider } from '@/context/CartContext';
import { IntroVideo, hasSeenIntro } from '@/components/IntroVideo';
import { Navbar } from '@/components/Navbar';
import { ShoppingBagDrawer } from '@/components/ShoppingBagDrawer';
import { CustomShadeModal } from '@/components/CustomShadeModal';
import { PersistentLipstick } from '@/components/PersistentLipstick';
import { Hero } from '@/sections/Hero';
import { BrandPhilosophy } from '@/sections/BrandPhilosophy';
import { ProductFeatures } from '@/sections/ProductFeatures';
import { Collection } from '@/sections/Collection';
import { OurStory } from '@/sections/OurStory';
import { Campaign } from '@/sections/Campaign';
import { FinalStatement } from '@/sections/FinalStatement';
import { Footer } from '@/sections/Footer';

/**
 * Temporarily paused while completing the full page structure (Phase 4+).
 * PersistentLipstick and all its PNG assets remain preserved untouched.
 */
const ENABLE_PERSISTENT_LIPSTICK = false;

export function App() {
  const [isIntroActive, setIsIntroActive] = useState<boolean>(() => !hasSeenIntro());

  return (
    <MotionConfig reducedMotion="user">
      <CartProvider>
        <IntroVideo onComplete={() => setIsIntroActive(false)} />

        {/* Accessible keyboard skip link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:bg-iso-ivory focus:px-4 focus:py-2 focus:font-sans focus:text-xs focus:tracking-[0.2em] focus:text-iso-burgundy focus:uppercase"
        >
          Skip to content
        </a>

        <Navbar />
        <ShoppingBagDrawer />
        <CustomShadeModal />
        {ENABLE_PERSISTENT_LIPSTICK && <PersistentLipstick />}

        <main id="main-content" className="relative w-full bg-iso-burgundy">
          <Hero isIntroActive={isIntroActive} />
          <BrandPhilosophy />
          <ProductFeatures />
          <Collection />
          <OurStory />
          <Campaign />
          <FinalStatement />
        </main>

        <Footer />
      </CartProvider>
    </MotionConfig>
  );
}

export default App;
