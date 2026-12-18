import { useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { StoreProvider } from './state/StoreContext';
import { SiteLayout } from './components/SiteLayout';
import { RoyalIntro } from './components/RoyalIntro';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { CollectionsPage } from './pages/CollectionsPage';
import { ProductPage } from './pages/ProductPage';
import { WishlistPage } from './pages/WishlistPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { PolicyPage } from './pages/PolicyPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { usePageMeta } from './hooks/usePageMeta';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, [pathname]);
  return null;
}

function RoutedContent() {
  usePageMeta();
  return <>
    <ScrollToTop />
    <SiteLayout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/collections" element={<CollectionsPage />} />
        <Route path="/product/:slug" element={<ProductPage />} />
        <Route path="/wishlist" element={<WishlistPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/about-us" element={<AboutPage />} />
        <Route path="/contact-us" element={<ContactPage />} />
        <Route path="/privacy-policy" element={<PolicyPage kind="privacy" />} />
        <Route path="/terms-and-conditions" element={<PolicyPage kind="terms" />} />
        <Route path="/shipping-policy" element={<PolicyPage kind="shipping" />} />
        <Route path="/return-and-refund-policy" element={<PolicyPage kind="returns" />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </SiteLayout>
  </>;
}

export function App() {
  const [showIntro] = useState(true);
  const [introComplete, setIntroComplete] = useState(false);

  return (
    <StoreProvider>
      {showIntro && !introComplete && (
        <RoyalIntro onComplete={() => setIntroComplete(true)} />
      )}
      {(!showIntro || introComplete) && <RoutedContent />}
    </StoreProvider>
  );
}
