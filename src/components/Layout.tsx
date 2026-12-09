import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  Globe,
  Menu,
  MessageCircle,
  Search,
  ShieldCheck,
  Sliders,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  GENERATED_IMAGES,
  PRODUCT_COLLECTIONS_OVERVIEW,
} from '../data/initialData';
import { ResilientImage } from './ResilientImage';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const {
    lang,
    setLang,
    currentPath,
    navigate,
    settings,
    services,
    products,
    projects,
    articles,
    searchOpen,
    setSearchOpen,
    user,
    isAdmin,
  } = useApp();

  const [scrolled, setScrolled] = useState(false);
  const [activeMega, setActiveMega] = useState<'services' | 'curtains' | 'blinds' | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchTypeFilter, setSearchTypeFilter] = useState<
    'all' | 'products' | 'services' | 'projects' | 'blog'
  >('all');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterConfirmed, setNewsletterConfirmed] = useState(false);

  const basePath = currentPath.split('?')[0];
  const isHomeHero = basePath === '/' && !scrolled && !activeMega;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (path: string) => {
    setActiveMega(null);
    setMobileMenuOpen(false);
    navigate(path);
  };

  const whatsappUrl = `https://wa.me/${settings.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
    'Hello XYZ, I would like to arrange an interior design / curtains & blinds consultation.'
  )}`;

  const qLower = searchQuery.trim().toLowerCase();

  const filteredProducts = qLower
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(qLower) ||
          p.nameAr.includes(searchQuery.trim()) ||
          p.subcategory.toLowerCase().includes(qLower) ||
          p.material.toLowerCase().includes(qLower) ||
          p.sku.toLowerCase().includes(qLower) ||
          p.description.toLowerCase().includes(qLower)
      )
    : [];

  const filteredServices = qLower
    ? services.filter(
        (s) =>
          s.title.toLowerCase().includes(qLower) ||
          s.titleAr.includes(searchQuery.trim()) ||
          s.shortDesc.toLowerCase().includes(qLower) ||
          s.materials.some((m) => m.toLowerCase().includes(qLower))
      )
    : [];

  const filteredProjects = qLower
    ? projects.filter(
        (pr) =>
          pr.title.toLowerCase().includes(qLower) ||
          pr.titleAr.includes(searchQuery.trim()) ||
          pr.location.toLowerCase().includes(qLower) ||
          pr.propertyType.toLowerCase().includes(qLower) ||
          pr.style.toLowerCase().includes(qLower)
      )
    : [];

  const filteredArticles = qLower
    ? articles.filter(
        (a) =>
          a.title.toLowerCase().includes(qLower) ||
          a.titleAr.includes(searchQuery.trim()) ||
          a.category.toLowerCase().includes(qLower) ||
          a.excerpt.toLowerCase().includes(qLower)
      )
    : [];

  const totalMatches =
    filteredProducts.length +
    filteredServices.length +
    filteredProjects.length +
    filteredArticles.length;

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F3ED] text-[#252522]">
      {/* Sticky Primary Top Bar — Strictly 3 Zones per Top Bar Contract + Glassmorphism */}
      <header
        onMouseLeave={() => setActiveMega(null)}
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          isHomeHero
            ? 'xyz-glass-dark text-white border-b border-white/15'
            : 'xyz-glass-nav text-[#252522]'
        }`}
      >
        <div className="max-w-[1360px] mx-auto px-6 h-20 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element Brand Wordmark */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/');
            }}
            className="font-editorial text-2xl tracking-[0.18em] font-semibold whitespace-nowrap shrink-0"
          >
            {settings.brandName}
          </a>

          {/* Zone 2: 5 Concise Single-Line Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium">
            <button
              type="button"
              onMouseEnter={() => setActiveMega('services')}
              onClick={() => handleNav('/services')}
              className="flex items-center gap-1 py-2 hover:text-[#B69A72] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{lang === 'ar' ? 'التصميم الداخلي' : 'Interior Design'}</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-70" />
            </button>

            <button
              type="button"
              onMouseEnter={() => setActiveMega('curtains')}
              onClick={() => handleNav('/catalogue?category=curtains')}
              className="flex items-center gap-1 py-2 hover:text-[#B69A72] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{lang === 'ar' ? 'الستائر' : 'Curtains'}</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-70" />
            </button>

            <button
              type="button"
              onMouseEnter={() => setActiveMega('blinds')}
              onClick={() => handleNav('/catalogue?category=blinds')}
              className="flex items-center gap-1 py-2 hover:text-[#B69A72] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{lang === 'ar' ? 'البلايندز وورق الجدران' : 'Blinds & Wallpaper'}</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-70" />
            </button>

            <button
              type="button"
              onMouseEnter={() => setActiveMega(null)}
              onClick={() => handleNav('/portfolio')}
              className="py-2 hover:text-[#B69A72] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {lang === 'ar' ? 'مشاريعنا' : 'Projects'}
            </button>

            <button
              type="button"
              onMouseEnter={() => setActiveMega(null)}
              onClick={() => handleNav('/customizer')}
              className="py-2 hover:text-[#B69A72] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {lang === 'ar' ? 'تفصيل حسب الطلب' : 'Customizer'}
            </button>
          </nav>

          {/* Zone 3: 1 Primary Action Button (+ Mobile menu button on small viewports) */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleNav('/booking')}
              className={`px-5 py-2.5 text-xs uppercase tracking-widest font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isHomeHero
                  ? 'bg-[#B69A72] text-white hover:bg-white hover:text-[#252522]'
                  : 'bg-[#252522] text-white hover:bg-[#B69A72]'
              }`}
            >
              {lang === 'ar' ? 'احجز استشارة مجانية' : 'Book Free Consultation'}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Menu"
              className="lg:hidden p-2.5 border border-current/20"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Desktop Mega Menu Flyout with Architectural Glassmorphism */}
        {activeMega && (
          <div
            onMouseEnter={() => setActiveMega(activeMega)}
            onMouseLeave={() => setActiveMega(null)}
            className="hidden lg:block xyz-glass-panel text-[#252522] border-t border-b border-[#252522]/10"
          >
            <div className="max-w-[1360px] mx-auto px-6 py-10 grid grid-cols-12 gap-8">
              {activeMega === 'services' && (
                <>
                  <div className="col-span-4 pr-6 border-r border-[#252522]/10">
                    <p className="text-xs uppercase tracking-widest text-[#B69A72] mb-2">
                      {lang === 'ar' ? 'العمارة الداخلية والتشطيب' : 'Architectural Studio'}
                    </p>
                    <h3 className="font-editorial text-2xl mb-3">
                      {lang === 'ar'
                        ? 'حلول التصميم الداخلي المتكاملة في دبي والإمارات'
                        : 'Bespoke Turnkey Interior Architecture'}
                    </h3>
                    <p className="text-sm text-[#77736D] mb-6 leading-relaxed">
                      {lang === 'ar'
                        ? 'من الفلل السكنية في نخلة جميرا إلى المكاتب التنفيذية في مركز دبي المالي العالمي.'
                        : 'From private Emirates Hills villas to DIFC executive suites, engineered and installed with architectural rigor.'}
                    </p>
                    <button
                      type="button"
                      onClick={() => handleNav('/quotation')}
                      className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#252522] font-semibold hover:text-[#B69A72] cursor-pointer"
                    >
                      <span>{lang === 'ar' ? 'طلب تسعير مشروع' : 'Launch Smart Quotation Wizard'}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="col-span-5 grid grid-cols-2 gap-x-6 gap-y-3">
                    {services.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => handleNav(`/services/${s.slug}`)}
                        className="text-left group py-1 flex items-baseline gap-2.5 hover:text-[#B69A72] transition-colors cursor-pointer"
                      >
                        <span className="text-xs font-mono text-[#B69A72]">{s.number}.</span>
                        <span className="text-sm font-medium">
                          {lang === 'ar' ? s.titleAr : s.title}
                        </span>
                      </button>
                    ))}
                  </div>
                  <div className="col-span-3">
                    <div
                      onClick={() => handleNav('/portfolio/proj-emirates-hills-villa')}
                      className="aspect-[4/3] overflow-hidden mb-3 border border-[#252522]/10 cursor-pointer"
                    >
                      <ResilientImage
                        src={GENERATED_IMAGES.projectAfter}
                        alt="Emirates Hills Villa Fit-Out"
                      />
                    </div>
                    <p className="text-xs text-[#77736D]">
                      Featured Commission · Emirates Hills Sector E Villa
                    </p>
                  </div>
                </>
              )}

              {activeMega === 'curtains' && (
                <>
                  <div className="col-span-4 pr-6 border-r border-[#252522]/10">
                    <p className="text-xs uppercase tracking-widest text-[#B69A72] mb-2">
                      {lang === 'ar' ? 'تفصيل الستائر الفاخرة' : 'Bespoke Drapery Atelier'}
                    </p>
                    <h3 className="font-editorial text-2xl mb-3">
                      {lang === 'ar'
                        ? 'ستائر ويف وبلاك أوت وأنظمة كهربائية'
                        : 'Hand-Tailored Curtains & Motorized Tracks'}
                    </h3>
                    <p className="text-sm text-[#77736D] mb-6">
                      Double-width Belgian linens, 100% thermal blackout linings, and whisper-quiet Somfy motorization up to 9-meter villa drops.
                    </p>
                    <button
                      type="button"
                      onClick={() => handleNav('/customizer')}
                      className="px-4 py-2 bg-[#252522] text-white text-xs uppercase tracking-widest hover:bg-[#B69A72] transition-colors cursor-pointer"
                    >
                      {lang === 'ar' ? 'صمم ستارتك الآن' : 'Customize Curtains Online'}
                    </button>
                  </div>
                  <div className="col-span-4 space-y-2.5">
                    <p className="text-xs uppercase tracking-widest text-[#77736D] mb-3">
                      Curtain Collections
                    </p>
                    {PRODUCT_COLLECTIONS_OVERVIEW[0].subcategories.map((sub) => (
                      <button
                        key={sub}
                        type="button"
                        onClick={() =>
                          handleNav(`/catalogue?category=curtains&sub=${encodeURIComponent(sub)}`)
                        }
                        className="block text-sm hover:text-[#B69A72] transition-colors cursor-pointer"
                      >
                        {sub}
                      </button>
                    ))}
                  </div>
                  <div className="col-span-4">
                    <div
                      onClick={() => handleNav('/catalogue/prod-curtain-wave-linen')}
                      className="aspect-[4/3] overflow-hidden mb-3 border border-[#252522]/10 cursor-pointer"
                    >
                      <ResilientImage
                        src={GENERATED_IMAGES.curtainsWave}
                        alt="Belgian Linen Wave Sheer Curtains"
                      />
                    </div>
                    <p className="text-xs text-[#77736D]">
                      Lumina 320cm Belgian Linen Wave Sheer · Made to Measure in Dubai
                    </p>
                  </div>
                </>
              )}

              {activeMega === 'blinds' && (
                <>
                  <div className="col-span-4">
                    <p className="text-xs uppercase tracking-widest text-[#B69A72] mb-3">
                      Architectural Blinds
                    </p>
                    <div className="space-y-2">
                      {PRODUCT_COLLECTIONS_OVERVIEW[1].subcategories.map((sub) => (
                        <button
                          key={sub}
                          type="button"
                          onClick={() =>
                            handleNav(`/catalogue?category=blinds&sub=${encodeURIComponent(sub)}`)
                          }
                          className="block text-sm hover:text-[#B69A72] transition-colors cursor-pointer"
                        >
                          {sub}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="col-span-4">
                    <p className="text-xs uppercase tracking-widest text-[#B69A72] mb-3">
                      Wallpaper, Flooring & Furnishings
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {PRODUCT_COLLECTIONS_OVERVIEW[2].subcategories.map((sub) => (
                        <button
                          key={sub}
                          type="button"
                          onClick={() =>
                            handleNav(
                              `/catalogue?category=wallpaper&sub=${encodeURIComponent(sub)}`
                            )
                          }
                          className="text-left text-sm hover:text-[#B69A72] transition-colors cursor-pointer"
                        >
                          {sub}
                        </button>
                      ))}
                      {PRODUCT_COLLECTIONS_OVERVIEW[3].subcategories.slice(0, 4).map((sub) => (
                        <button
                          key={sub}
                          type="button"
                          onClick={() =>
                            handleNav(
                              `/catalogue?category=flooring-furniture&sub=${encodeURIComponent(sub)}`
                            )
                          }
                          className="text-left text-sm hover:text-[#B69A72] transition-colors cursor-pointer"
                        >
                          {sub}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="col-span-4">
                    <div
                      onClick={() => handleNav('/catalogue/prod-wallpaper-silk-relief')}
                      className="aspect-[4/3] overflow-hidden mb-3 border border-[#252522]/10 cursor-pointer"
                    >
                      <ResilientImage
                        src={GENERATED_IMAGES.wallpaperSilk}
                        alt="Aurelia Hand-Embossed Raw Silk Wallpaper"
                      />
                    </div>
                    <p className="text-xs text-[#77736D]">
                      Aurelia Raw Silk & Champagne Gold Relief Wallcovering
                    </p>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 xyz-glass-dark text-white p-6 overflow-y-auto lg:hidden">
          <div className="flex items-center justify-between pb-6 border-b border-white/15">
            <span className="font-editorial text-2xl tracking-[0.18em]">
              {settings.brandName}
            </span>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 border border-white/20"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="py-6 space-y-4">
            {[
              { path: '/', label: 'Home', labelAr: 'الرئيسية' },
              { path: '/about', label: 'About Us', labelAr: 'من نحن' },
              { path: '/services', label: 'Interior Design Services', labelAr: 'خدمات التصميم الداخلي' },
              { path: '/catalogue?category=curtains', label: 'Curtains Collection', labelAr: 'الستائر' },
              { path: '/catalogue?category=blinds', label: 'Blinds Collection', labelAr: 'البلايندز' },
              { path: '/catalogue?category=wallpaper', label: 'Luxury Wallpaper', labelAr: 'ورق الجدران' },
              {
                path: '/catalogue?category=flooring-furniture',
                label: 'Flooring & Custom Furniture',
                labelAr: 'الأرضيات والأثاث',
              },
              { path: '/customizer', label: 'Curtain & Blind Customizer', labelAr: 'تفصيل حسب الطلب' },
              { path: '/portfolio', label: 'Featured Projects', labelAr: 'معرض المشاريع' },
              { path: '/quotation', label: 'Smart Quotation Wizard', labelAr: 'حاسبة عرض السعر' },
              { path: '/blog', label: 'Editorial Journal & Guides', labelAr: 'المدونة' },
              { path: '/contact', label: 'Contact & Locations', labelAr: 'اتصل بنا' },
              { path: '/admin', label: 'Admin Studio Portal', labelAr: 'لوحة التحكم' },
            ].map((item) => (
              <button
                key={item.path}
                type="button"
                onClick={() => handleNav(item.path)}
                className="block w-full text-left font-editorial text-2xl py-1.5 hover:text-[#B69A72] transition-colors"
              >
                {lang === 'ar' ? item.labelAr : item.label}
              </button>
            ))}
          </div>

          <div className="pt-6 border-t border-white/15 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
              className="px-4 py-2.5 border border-white/25 text-xs uppercase tracking-widest"
            >
              {lang === 'en' ? 'العربية (RTL)' : 'English (LTR)'}
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setSearchOpen(true);
              }}
              className="px-4 py-2.5 border border-white/25 text-xs uppercase tracking-widest flex items-center gap-2"
            >
              <Search className="w-4 h-4" />
              <span>Search</span>
            </button>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Secondary Workspace & Concierge Utility Bar */}
      <section className="bg-[#EAE3D8] border-t border-[#252522]/10 py-4 px-6">
        <div className="max-w-[1360px] mx-auto flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => handleNav('/about')}
              className="hover:text-[#B69A72] transition-colors font-medium cursor-pointer"
            >
              {lang === 'ar' ? 'قصتنا والحرفية' : 'About Our Atelier'}
            </button>
            <button
              type="button"
              onClick={() => handleNav('/catalogue')}
              className="hover:text-[#B69A72] transition-colors font-medium cursor-pointer"
            >
              {lang === 'ar' ? 'كتالوج المنتجات الكامل' : 'Full Product Catalogue'}
            </button>
            <button
              type="button"
              onClick={() => handleNav('/quotation')}
              className="hover:text-[#B69A72] transition-colors font-medium flex items-center gap-1.5 cursor-pointer"
            >
              <Sliders className="w-3.5 h-3.5 text-[#B69A72]" />
              <span>{lang === 'ar' ? 'نظام التسعير الذكي (9 خطوات)' : 'Smart Project Quotation Wizard'}</span>
            </button>
            <button
              type="button"
              onClick={() => handleNav('/blog')}
              className="hover:text-[#B69A72] transition-colors font-medium cursor-pointer"
            >
              {lang === 'ar' ? 'مجلة التصميم الداخلي' : 'Architectural Journal (Blog)'}
            </button>
            <button
              type="button"
              onClick={() => handleNav('/contact')}
              className="hover:text-[#B69A72] transition-colors font-medium cursor-pointer"
            >
              {lang === 'ar' ? 'فروعنا والاتصال' : 'Contact & Dubai Showroom'}
            </button>
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 xyz-glass-card hover:border-[#B69A72] transition-colors cursor-pointer"
            >
              <Search className="w-3.5 h-3.5 text-[#B69A72]" />
              <span>{lang === 'ar' ? 'بحث شامل' : 'Search Catalogue, Services & Projects'}</span>
            </button>

            <button
              type="button"
              onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 xyz-glass-card hover:border-[#B69A72] transition-colors cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5 text-[#B69A72]" />
              <span>{lang === 'en' ? 'العربية (AR)' : 'English (EN)'}</span>
            </button>

            <button
              type="button"
              onClick={() => handleNav('/admin')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#252522] text-white hover:bg-[#B69A72] transition-colors cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#B69A72]" />
              <span>
                {lang === 'ar' ? 'لوحة الإدارة' : 'Admin Dashboard'}
                {user && isAdmin ? ' (Verified)' : ''}
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Part 5 — Smart Global Search Modal (Products, Services, Projects, Blog Articles with Thumbnails) */}
      {searchOpen && (
        <div
          onClick={() => setSearchOpen(false)}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-start justify-center pt-16 px-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="xyz-glass-panel max-w-4xl w-full p-6 md:p-8 max-h-[82vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between pb-4 border-b border-[#252522]/15 mb-4">
              <div className="flex items-center gap-3 flex-1">
                <Search className="w-5 h-5 text-[#B69A72]" />
                <input
                  type="text"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={
                    lang === 'ar'
                      ? 'ابحث عن الستائر، ورق الجدران، الفلل، الخدمات أو المقالات...'
                      : 'Search products, services, UAE projects, or architectural guides...'
                  }
                  className="w-full bg-transparent text-lg text-[#252522] focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setSearchTypeFilter('all');
                    }}
                    className="text-xs uppercase tracking-widest text-[#B69A72] hover:underline px-2 shrink-0 cursor-pointer"
                  >
                    Clear
                  </button>
                )}
              </div>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close global search"
                className="p-2 text-[#77736D] hover:text-[#252522] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Category Filter Tabs inside Search */}
            {searchQuery.trim() && (
              <div className="flex flex-wrap items-center justify-between gap-2 mb-6 pb-3 border-b border-[#252522]/10 text-xs">
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { id: 'all', label: `All Results (${totalMatches})` },
                    { id: 'products', label: `Products (${filteredProducts.length})` },
                    { id: 'services', label: `Services (${filteredServices.length})` },
                    { id: 'projects', label: `Projects (${filteredProjects.length})` },
                    { id: 'blog', label: `Journal (${filteredArticles.length})` },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() =>
                        setSearchTypeFilter(
                          tab.id as 'all' | 'products' | 'services' | 'projects' | 'blog'
                        )
                      }
                      className={`px-3 py-1.5 transition-colors cursor-pointer ${
                        searchTypeFilter === tab.id
                          ? 'bg-[#252522] text-white'
                          : 'bg-[#EAE3D8] text-[#252522] hover:bg-[#B69A72] hover:text-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSearchTypeFilter('all');
                  }}
                  className="text-[#77736D] hover:text-[#252522] underline cursor-pointer"
                >
                  Reset Search & Filters
                </button>
              </div>
            )}

            {!searchQuery.trim() ? (
              <div className="space-y-6">
                <div>
                  <p className="text-xs uppercase tracking-widest text-[#77736D] mb-3">
                    Popular UAE Architectural Searches
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      'Wave Curtains',
                      'Motorized Curtains',
                      'Roman Blinds',
                      'Silk Wallpaper',
                      'Villa Interior Design',
                      'Herringbone Parquet',
                      'Emirates Hills',
                      'Somfy',
                    ].map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => setSearchQuery(term)}
                        className="px-3.5 py-1.5 bg-[#EAE3D8] text-xs hover:bg-[#B69A72] hover:text-white transition-colors cursor-pointer"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#252522]/10">
                  <button
                    type="button"
                    onClick={() => {
                      setSearchOpen(false);
                      handleNav('/catalogue');
                    }}
                    className="p-4 xyz-glass-card text-left hover:border-[#B69A72] cursor-pointer"
                  >
                    <span className="text-[10px] uppercase tracking-widest text-[#B69A72] block">
                      Catalogue
                    </span>
                    <span className="font-editorial text-lg text-[#252522]">
                      Browse 16+ Bespoke Specifications →
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchOpen(false);
                      handleNav('/services');
                    }}
                    className="p-4 xyz-glass-card text-left hover:border-[#B69A72] cursor-pointer"
                  >
                    <span className="text-[10px] uppercase tracking-widest text-[#B69A72] block">
                      Turnkey Studio
                    </span>
                    <span className="font-editorial text-lg text-[#252522]">
                      Explore All 10 Interior Services →
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchOpen(false);
                      handleNav('/portfolio');
                    }}
                    className="p-4 xyz-glass-card text-left hover:border-[#B69A72] cursor-pointer"
                  >
                    <span className="text-[10px] uppercase tracking-widest text-[#B69A72] block">
                      Case Studies
                    </span>
                    <span className="font-editorial text-lg text-[#252522]">
                      Inspect UAE Villa & Penthouse Projects →
                    </span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Products Results */}
                {(searchTypeFilter === 'all' || searchTypeFilter === 'products') &&
                  filteredProducts.length > 0 && (
                    <div>
                      <p className="text-xs uppercase tracking-widest text-[#B69A72] mb-3">
                        Products ({filteredProducts.length})
                      </p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {filteredProducts.map((p) => (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => {
                              setSearchOpen(false);
                              handleNav(`/catalogue/${p.id}`);
                            }}
                            className="p-3 xyz-glass-card text-left hover:border-[#B69A72] transition-colors flex items-center gap-3.5 cursor-pointer"
                          >
                            <div className="w-16 h-14 shrink-0 overflow-hidden bg-[#EAE3D8] border border-[#252522]/10">
                              <ResilientImage
                                src={p.image}
                                alt={p.name}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <span className="text-[10px] uppercase tracking-widest text-[#B69A72] block">
                                Product · {p.subcategory}
                              </span>
                              <p className="text-sm font-semibold text-[#252522] truncate">
                                {lang === 'ar' ? p.nameAr : p.name}
                              </p>
                              <p className="text-xs text-[#77736D] line-clamp-1">
                                {lang === 'ar' ? p.descriptionAr : p.description}
                              </p>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                {/* Services Results */}
                {(searchTypeFilter === 'all' || searchTypeFilter === 'services') &&
                  filteredServices.length > 0 && (
                    <div>
                      <p className="text-xs uppercase tracking-widest text-[#B69A72] mb-3">
                        Interior Design Services ({filteredServices.length})
                      </p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {filteredServices.map((s) => (
                          <button
                            key={s.id}
                            type="button"
                            onClick={() => {
                              setSearchOpen(false);
                              handleNav(`/services/${s.slug}`);
                            }}
                            className="p-3 xyz-glass-card text-left hover:border-[#B69A72] transition-colors flex items-center gap-3.5 cursor-pointer"
                          >
                            <div className="w-16 h-14 shrink-0 overflow-hidden bg-[#EAE3D8] border border-[#252522]/10">
                              <ResilientImage
                                src={s.image}
                                alt={s.title}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <span className="text-[10px] uppercase tracking-widest text-[#B69A72] block">
                                Service {s.number} · Turnkey Execution
                              </span>
                              <p className="text-sm font-semibold text-[#252522] truncate">
                                {lang === 'ar' ? s.titleAr : s.title}
                              </p>
                              <p className="text-xs text-[#77736D] line-clamp-1">
                                {lang === 'ar' ? s.shortDescAr : s.shortDesc}
                              </p>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                {/* Projects Results */}
                {(searchTypeFilter === 'all' || searchTypeFilter === 'projects') &&
                  filteredProjects.length > 0 && (
                    <div>
                      <p className="text-xs uppercase tracking-widest text-[#B69A72] mb-3">
                        Portfolio Projects ({filteredProjects.length})
                      </p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {filteredProjects.map((pr) => (
                          <button
                            key={pr.id}
                            type="button"
                            onClick={() => {
                              setSearchOpen(false);
                              handleNav(`/portfolio/${pr.id}`);
                            }}
                            className="p-3 xyz-glass-card text-left hover:border-[#B69A72] transition-colors flex items-center gap-3.5 cursor-pointer"
                          >
                            <div className="w-16 h-14 shrink-0 overflow-hidden bg-[#EAE3D8] border border-[#252522]/10">
                              <ResilientImage
                                src={pr.image}
                                alt={pr.title}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <span className="text-[10px] uppercase tracking-widest text-[#B69A72] block">
                                Project · {pr.propertyType} · {pr.location}
                              </span>
                              <p className="text-sm font-semibold text-[#252522] truncate">
                                {lang === 'ar' ? pr.titleAr : pr.title}
                              </p>
                              <p className="text-xs text-[#77736D] line-clamp-1">
                                {lang === 'ar' ? pr.descriptionAr : pr.description}
                              </p>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                {/* Blog Articles Results */}
                {(searchTypeFilter === 'all' || searchTypeFilter === 'blog') &&
                  filteredArticles.length > 0 && (
                    <div>
                      <p className="text-xs uppercase tracking-widest text-[#B69A72] mb-3">
                        Editorial Journal & Technical Guides ({filteredArticles.length})
                      </p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {filteredArticles.map((art) => (
                          <button
                            key={art.id}
                            type="button"
                            onClick={() => {
                              setSearchOpen(false);
                              handleNav(`/blog/${art.slug}`);
                            }}
                            className="p-3 xyz-glass-card text-left hover:border-[#B69A72] transition-colors flex items-center gap-3.5 cursor-pointer"
                          >
                            <div className="w-16 h-14 shrink-0 overflow-hidden bg-[#EAE3D8] border border-[#252522]/10">
                              <ResilientImage
                                src={art.image}
                                alt={art.title}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <span className="text-[10px] uppercase tracking-widest text-[#B69A72] block">
                                Journal · {art.category}
                              </span>
                              <p className="text-sm font-semibold text-[#252522] truncate">
                                {lang === 'ar' ? art.titleAr : art.title}
                              </p>
                              <p className="text-xs text-[#77736D] line-clamp-1">
                                {lang === 'ar' ? art.excerptAr : art.excerpt}
                              </p>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                {/* Empty / No Results State */}
                {totalMatches === 0 && (
                  <div className="p-8 xyz-glass-card text-center space-y-4">
                    <p className="font-editorial text-2xl text-[#252522]">
                      No Matching Items Found for "{searchQuery}"
                    </p>
                    <p className="text-xs text-[#77736D] max-w-md mx-auto">
                      Try searching for Wave Curtains, Roman Blinds, Silk Wallpaper, Somfy Motorization, or Emirates Hills Villa.
                    </p>
                    <div className="flex justify-center gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          setSearchQuery('');
                          setSearchTypeFilter('all');
                        }}
                        className="px-5 py-2.5 bg-[#252522] text-white text-xs uppercase tracking-widest cursor-pointer"
                      >
                        Clear Search
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setSearchOpen(false);
                          handleNav('/booking');
                        }}
                        className="px-5 py-2.5 border border-[#252522] text-xs uppercase tracking-widest cursor-pointer"
                      >
                        Request Custom Swatch Visit
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Floating WhatsApp Concierge Control with Glassmorphism */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact XYZ on WhatsApp"
        className="fixed bottom-5 right-5 z-30 flex items-center gap-2.5 xyz-glass-dark text-white border border-[#B69A72]/60 px-4 py-2.5 shadow-xl hover:bg-[#B69A72] hover:text-[#20211F] transition-colors"
      >
        <MessageCircle className="w-4 h-4 text-[#B69A72] shrink-0" />
        <span className="text-xs uppercase tracking-widest font-medium hidden sm:inline">
          {lang === 'ar' ? 'تواصل عبر واتساب' : 'WhatsApp Concierge'}
        </span>
      </a>

      {/* SECTION 15: LUXURY EDITORIAL FOOTER */}
      <footer className="bg-[#20211F] text-[#F6F3ED] pt-20 pb-12 border-t border-white/10">
        <div className="max-w-[1360px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
            {/* Brand Intro & Newsletter */}
            <div className="lg:col-span-4 space-y-5">
              <div className="font-editorial text-3xl tracking-[0.18em]">
                {settings.brandName}
              </div>
              <p className="text-sm text-[#EAE3D8]/75 leading-relaxed">
                {lang === 'ar'
                  ? 'استوديو العمارة الداخلية والمفروشات المخصصة في دبي. نصمم وننفذ الستائر الكهربائية، البلايندز، ورق الجدران الحريري، وتجديد الفلل الفاخرة في الإمارات.'
                  : 'Architectural interior design studio and bespoke soft-furnishing house in Dubai. Crafting tailored wave drapery, motorized blinds, hand-embossed silk wallcoverings, and turnkey villa sanctuaries across the UAE.'}
              </p>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (newsletterEmail.trim()) {
                    setNewsletterConfirmed(true);
                    setNewsletterEmail('');
                  }
                }}
                className="pt-2"
              >
                <label className="block text-xs uppercase tracking-widest text-[#B69A72] mb-2">
                  {lang === 'ar'
                    ? 'النشرة المعمارية الخاصة'
                    : 'Private Architectural Dispatch'}
                </label>
                <div className="flex border border-white/20">
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder={
                      lang === 'ar' ? 'بريدك الإلكتروني...' : 'Enter your email address...'
                    }
                    className="bg-transparent px-3.5 py-2.5 text-xs text-white flex-1 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 bg-[#B69A72] text-white text-xs uppercase tracking-widest hover:bg-white hover:text-[#20211F] transition-colors cursor-pointer"
                  >
                    {lang === 'ar' ? 'اشتراك' : 'Subscribe'}
                  </button>
                </div>
                {newsletterConfirmed && (
                  <p className="text-xs text-[#B69A72] mt-2">
                    Thank you. You are subscribed to XYZ seasonal lookbooks.
                  </p>
                )}
              </form>
            </div>

            {/* Services Column */}
            <div className="lg:col-span-3 space-y-3">
              <h4 className="text-xs uppercase tracking-widest text-[#B69A72] mb-4">
                {lang === 'ar' ? 'خدمات التصميم والتشطيب' : 'Interior Design Services'}
              </h4>
              <ul className="space-y-2 text-xs text-[#EAE3D8]/80">
                {services.slice(0, 8).map((s) => (
                  <li key={s.id}>
                    <button
                      type="button"
                      onClick={() => handleNav(`/services/${s.slug}`)}
                      className="hover:text-[#B69A72] transition-colors text-left cursor-pointer"
                    >
                      {lang === 'ar' ? s.titleAr : s.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Product Categories Column */}
            <div className="lg:col-span-2 space-y-3">
              <h4 className="text-xs uppercase tracking-widest text-[#B69A72] mb-4">
                {lang === 'ar' ? 'مجموعات المنتجات' : 'Product Collections'}
              </h4>
              <ul className="space-y-2 text-xs text-[#EAE3D8]/80">
                <li>
                  <button
                    type="button"
                    onClick={() => handleNav('/catalogue?category=curtains')}
                    className="hover:text-[#B69A72] transition-colors cursor-pointer"
                  >
                    Wave & Blackout Curtains
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNav('/catalogue?category=curtains&sub=Motorized%20Curtains')}
                    className="hover:text-[#B69A72] transition-colors cursor-pointer"
                  >
                    Somfy Motorized Systems
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNav('/catalogue?category=blinds')}
                    className="hover:text-[#B69A72] transition-colors cursor-pointer"
                  >
                    Roman & Roller Blinds
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNav('/catalogue?category=wallpaper')}
                    className="hover:text-[#B69A72] transition-colors cursor-pointer"
                  >
                    Raw Silk & Relief Wallpaper
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNav('/catalogue?category=flooring-furniture')}
                    className="hover:text-[#B69A72] transition-colors cursor-pointer"
                  >
                    Herringbone Oak Parquet
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNav('/customizer')}
                    className="hover:text-[#B69A72] transition-colors cursor-pointer"
                  >
                    Interactive Customizer
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNav('/quotation')}
                    className="hover:text-[#B69A72] transition-colors cursor-pointer"
                  >
                    Smart Quotation Wizard
                  </button>
                </li>
              </ul>
            </div>

            {/* UAE Locations & Contact Column */}
            <div className="lg:col-span-3 space-y-3 text-xs text-[#EAE3D8]/80">
              <h4 className="text-xs uppercase tracking-widest text-[#B69A72] mb-4">
                {lang === 'ar' ? 'العنوان والتواصل في الإمارات' : 'UAE Atelier & Concierge'}
              </h4>
              <p className="leading-relaxed">
                {lang === 'ar' ? settings.addressAr : settings.addressEn}
              </p>
              <p>
                <span className="text-[#B69A72]">Service Coverage:</span> Dubai (Palm Jumeirah, Emirates Hills, Downtown, DIFC, Dubai Hills) · Abu Dhabi (Saadiyat, Al Reem) · Sharjah
              </p>
              <p>
                <span className="text-[#B69A72]">Telephone:</span> {settings.phoneDisplay}
              </p>
              <p>
                <span className="text-[#B69A72]">Email:</span> {settings.contactEmail}
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs uppercase tracking-widest text-[#B69A72] hover:underline"
                >
                  WhatsApp Direct
                </a>
                <span>·</span>
                <button
                  type="button"
                  onClick={() => handleNav('/booking')}
                  className="text-xs uppercase tracking-widest text-white hover:text-[#B69A72] cursor-pointer"
                >
                  Book Site Visit
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Legal & Navigation Mirror */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#EAE3D8]/60">
            <p>
              © {new Date().getFullYear()} {settings.brandName} Interior Design & Home Furnishings LLC, Dubai, UAE. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => handleNav('/about')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Privacy Policy & Terms
              </button>
              <span>·</span>
              <button
                type="button"
                onClick={() => handleNav('/blog')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                SEO Sitemap & Journal
              </button>
              <span>·</span>
              <button
                type="button"
                onClick={() => handleNav('/admin')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Admin Studio
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
