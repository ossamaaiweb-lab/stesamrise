import { lazy, Suspense, useEffect, useState } from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { QuoteDrawer } from './components/QuoteDrawer';
import { AppRouteKey, SeoManager } from './components/SeoManager';
import { AuthProvider } from './context/AuthContext';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { QuoteProvider } from './context/QuoteContext';
import { SiteDataProvider, useSiteData } from './context/SiteDataContext';
import { AboutPage } from './pages/AboutPage';
const AdminLoginPage = lazy(() =>
  import('./pages/AdminLoginPage').then((m) => ({ default: m.AdminLoginPage }))
);
const AdminPage = lazy(() =>
  import('./pages/AdminPage').then((m) => ({ default: m.AdminPage }))
);
import { BrandsPage } from './pages/BrandsPage';
import { CategoriesPage } from './pages/CategoriesPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ProductsPage } from './pages/ProductsPage';

function AppShell() {
  const [locationPath, setLocationPath] = useState<string>(
    () => window.location.pathname + window.location.search
  );
  const { products, companySettings } = useSiteData();
  const { language } = useLanguage();

  useEffect(() => {
    const handlePop = () => {
      setLocationPath(window.location.pathname + window.location.search);
    };
    window.addEventListener('popstate', handlePop);
    return () => window.removeEventListener('popstate', handlePop);
  }, []);

  const navigate = (nextPath: string) => {
    if (nextPath !== window.location.pathname + window.location.search) {
      window.history.pushState({}, '', nextPath);
      setLocationPath(nextPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const url = new URL(locationPath, 'http://localhost');
  const pathname = url.pathname;
  const categoryQuery = url.searchParams.get('category') || 'all';

  let routeKey: AppRouteKey = 'products';
  let activeSlug = '';

  if (pathname === '/home') routeKey = 'home';
  else if (pathname === '/about') routeKey = 'about';
  else if (pathname === '/products' || pathname === '/') routeKey = 'products';
  else if (pathname.startsWith('/products/')) {
    routeKey = 'productDetail';
    activeSlug = pathname.replace('/products/', '').trim();
  } else if (pathname === '/categories') routeKey = 'categories';
  else if (pathname === '/brands') routeKey = 'brands';
  else if (pathname === '/contact') routeKey = 'contact';
  else if (pathname === '/admin/login') routeKey = 'adminLogin';
  else if (pathname === '/admin') routeKey = 'admin';

  const isAdminRoute = routeKey === 'admin' || routeKey === 'adminLogin';

  const activeProduct = activeSlug
    ? products.find((p) => p.slug === activeSlug)
    : undefined;

  if (routeKey === 'adminLogin') {
    return (
      <>
        <SeoManager route={routeKey} />
        <Suspense fallback={<div className="min-h-screen bg-[#F4F6F8]" />}>
          <AdminLoginPage onNavigate={navigate} />
        </Suspense>
      </>
    );
  }

  if (routeKey === 'admin') {
    return (
      <>
        <SeoManager route={routeKey} />
        <Suspense fallback={<div className="min-h-screen bg-[#F4F6F8]" />}>
          <AdminPage onNavigate={navigate} />
        </Suspense>
      </>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#10243A]">
      <SeoManager route={routeKey} product={activeProduct} />
      {companySettings.maintenanceMode && !isAdminRoute && (
        <div className="bg-[#F28C28] text-white text-center text-xs font-semibold py-2 px-4">
          {language === 'fr'
            ? 'Site en cours de mise à jour catalogue — notre équipe reste joignable par téléphone et WhatsApp.'
            : 'الموقع قيد التحديث حالياً — فريقنا رهن إشارتكم عبر الهاتف وواتساب.'}
        </div>
      )}
      <Header currentPath={pathname} onNavigate={navigate} />

      <main className="flex-1">
        {routeKey === 'home' && <HomePage onNavigate={navigate} />}
        {routeKey === 'about' && <AboutPage onNavigate={navigate} />}
        {routeKey === 'products' && (
          <ProductsPage initialCategory={categoryQuery} onNavigate={navigate} />
        )}
        {routeKey === 'productDetail' && (
          <ProductDetailPage slug={activeSlug} onNavigate={navigate} />
        )}
        {routeKey === 'categories' && <CategoriesPage onNavigate={navigate} />}
        {routeKey === 'brands' && <BrandsPage />}
        {routeKey === 'contact' && <ContactPage />}
      </main>

      <Footer onNavigate={navigate} />
      <QuoteDrawer onNavigate={navigate} />
      <FloatingWhatsApp />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <LanguageProvider>
          <SiteDataProvider>
            <QuoteProvider>
              <AppShell />
            </QuoteProvider>
          </SiteDataProvider>
        </LanguageProvider>
      </AuthProvider>
    </ErrorBoundary>
  );
}
