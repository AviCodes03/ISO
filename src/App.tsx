import { MotionConfig } from 'framer-motion';
import { Navbar } from '@/components/Navbar';
import { PersistentLipstick } from '@/components/PersistentLipstick';
import { Hero } from '@/sections/Hero';
import { BrandPhilosophy } from '@/sections/BrandPhilosophy';
import { ProductFeatures } from '@/sections/ProductFeatures';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      {/* Accessible keyboard skip link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:bg-iso-ivory focus:px-4 focus:py-2 focus:font-sans focus:text-xs focus:tracking-[0.2em] focus:text-iso-burgundy focus:uppercase"
      >
        Skip to content
      </a>

      <Navbar />
      <PersistentLipstick />

      <main id="main-content" className="relative w-full bg-iso-burgundy">
        <Hero />
        <BrandPhilosophy />
        <ProductFeatures />
      </main>
    </MotionConfig>
  );
}

export default App;
