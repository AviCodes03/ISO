import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { CartProvider } from '@/context/CartContext';
import { ScrollManager } from '@/components/ScrollManager';
import { Navbar } from '@/components/Navbar';
import { ShoppingBagDrawer } from '@/components/ShoppingBagDrawer';
import { CustomShadeModal } from '@/components/CustomShadeModal';
import { Footer } from '@/sections/Footer';
import { HomePage } from '@/pages/HomePage';
import { OurStoryPage } from '@/pages/OurStoryPage';
import { IsoEditPage } from '@/pages/IsoEditPage';
import { ProductDetailPage } from '@/pages/ProductDetailPage';
import { CollectionPage } from '@/pages/CollectionPage';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <CartProvider>
        <BrowserRouter>
          <ScrollManager />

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

          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/collection" element={<CollectionPage />} />
            <Route path="/our-story" element={<OurStoryPage />} />
            <Route path="/the-iso-edit" element={<IsoEditPage />} />
            <Route path="/product/:slug" element={<ProductDetailPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>

          <Footer />
        </BrowserRouter>
      </CartProvider>
    </MotionConfig>
  );
}

export default App;
