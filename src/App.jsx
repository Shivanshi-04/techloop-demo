import { lazy, Suspense, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { MarketplaceProvider, useMarketplace } from './context/MarketplaceContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import CartDrawer from './components/marketplace/CartDrawer';
import WishlistDrawer from './components/marketplace/WishlistDrawer';
import { ToastContainer } from './components/ui/Toast';
import HomePage from './pages/HomePage';

const BuyPage = lazy(() => import('./pages/BuyPage'));
const ProductDetailsPage = lazy(() => import('./pages/ProductDetailsPage'));
const SellDevicePage = lazy(() => import('./pages/SellDevicePage'));
const RepairServicesPage = lazy(() => import('./pages/RepairServicesPage'));
const StoreLocatorPage = lazy(() => import('./pages/StoreLocatorPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

function PageFallback() {
  return (
    <div className="tl-container py-16 text-center text-sm text-[var(--tl-text-secondary)]">
      Loading TechLoop view...
    </div>
  );
}

function AppShell() {
  const { toasts, dismissToast } = useMarketplace();

  return (
    <div className="flex min-h-screen flex-col bg-[var(--tl-bg-warm)] text-[var(--tl-text-primary)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[var(--tl-orange-primary)] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-white"
      >
        Skip to main content
      </a>

      <ScrollManager />
      <Navbar />

      <main id="main-content" className="flex-1">
        <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/buy" element={<BuyPage />} />
            <Route path="/product/:slug" element={<ProductDetailsPage />} />
            <Route path="/sell" element={<SellDevicePage />} />
            <Route path="/repair" element={<RepairServicesPage />} />
            <Route path="/stores" element={<StoreLocatorPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>

      <Footer />
      <CartDrawer />
      <WishlistDrawer />
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}

export default function App() {
  return (
    <MarketplaceProvider>
      <AppShell />
    </MarketplaceProvider>
  );
}
