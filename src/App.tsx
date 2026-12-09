import React from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { AppProvider, useApp } from './context/AppContext';
import { Layout } from './components/Layout';
import { HomePage, UaeLocationsPage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { CataloguePage } from './pages/CataloguePage';
import { CustomizerPage } from './pages/CustomizerPage';
import { BookingPage } from './pages/BookingPage';
import { QuotationWizardPage } from './pages/QuotationWizardPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { AboutPage, BlogPage, ContactPage } from './pages/BlogAndInfoPages';
import { AdminDashboardPage } from './pages/AdminDashboardPage';

const RouterView: React.FC = () => {
  const { currentPath, navigate } = useApp();
  const baseRoute = currentPath.split('?')[0];

  if (baseRoute === '/' || baseRoute === '') {
    return <HomePage />;
  }
  if (baseRoute === '/services' || baseRoute.startsWith('/services/')) {
    return <ServicesPage />;
  }
  if (baseRoute === '/catalogue' || baseRoute.startsWith('/catalogue/')) {
    return <CataloguePage />;
  }
  if (baseRoute === '/customizer') {
    return <CustomizerPage />;
  }
  if (baseRoute === '/booking') {
    return <BookingPage />;
  }
  if (baseRoute === '/quotation') {
    return <QuotationWizardPage />;
  }
  if (
    baseRoute === '/portfolio' ||
    baseRoute.startsWith('/portfolio/') ||
    baseRoute === '/videos'
  ) {
    return <PortfolioPage />;
  }
  if (baseRoute === '/locations' || baseRoute.startsWith('/locations/')) {
    return <UaeLocationsPage />;
  }
  if (baseRoute === '/blog' || baseRoute.startsWith('/blog/')) {
    return <BlogPage />;
  }
  if (baseRoute === '/about') {
    return <AboutPage />;
  }
  if (baseRoute === '/contact') {
    return <ContactPage />;
  }
  if (baseRoute === '/admin') {
    return <AdminDashboardPage />;
  }

  // Dedicated 404 Not Found Page
  return (
    <div className="pt-36 pb-28 px-6 max-w-2xl mx-auto text-center">
      <p className="text-xs uppercase tracking-[0.2em] text-[#B69A72] mb-3">
        404 · Architectural Page Not Found
      </p>
      <h1 className="font-editorial text-5xl text-[#252522] mb-4">
        The Requested Suite Could Not Be Located.
      </h1>
      <p className="text-sm text-[#77736D] mb-8">
        Return to the XYZ homepage or explore our custom curtains, blinds, and interior design services.
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="px-6 py-3 bg-[#252522] text-white text-xs uppercase tracking-widest hover:bg-[#B69A72] transition-colors cursor-pointer"
        >
          Return Home
        </button>
        <button
          type="button"
          onClick={() => navigate('/catalogue')}
          className="px-6 py-3 border border-[#252522] text-xs uppercase tracking-widest hover:bg-[#EAE3D8] transition-colors cursor-pointer"
        >
          Browse Catalogue
        </button>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <ErrorBoundary>
      <AppProvider>
        <Layout>
          <RouterView />
        </Layout>
      </AppProvider>
    </ErrorBoundary>
  );
}
