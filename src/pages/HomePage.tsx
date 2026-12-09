import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  CheckCircle2,
  ChevronDown,
  Compass,
  HeartHandshake,
  Layers,
  MapPin,
  Ruler,
  Shield,
  Sliders,
  Sparkles,
  Star,
  Wrench,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  FAQ_ITEMS,
  GENERATED_IMAGES,
  PARTNER_LOGOS,
  PortfolioProjectItem,
  PROCESS_STEPS,
  PRODUCT_COLLECTIONS_OVERVIEW,
  SERVICES_DATA,
  UAE_SERVICE_AREAS,
} from '../data/initialData';
import { ResilientImage } from '../components/ResilientImage';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { VideoPortfolioMarquee } from '../components/VideoPortfolioMarquee';
import { VirtualTour360Modal } from '../components/VirtualTour360Modal';

export const HomePage: React.FC = () => {
  const { lang, setLang, navigate, settings, services, projects, products, reviews } =
    useApp();
  const [projectFilter, setProjectFilter] = useState<string>('All Projects');
  const [activeEmirateSlug, setActiveEmirateSlug] = useState<string>('dubai');
  const [faqCategory, setFaqCategory] = useState<string>('All');
  const [faqSearch, setFaqSearch] = useState<string>('');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [tour360Project, setTour360Project] = useState<PortfolioProjectItem | null>(null);

  const projectFilters = [
    'All Projects',
    'Residential',
    'Villas',
    'Apartments',
    'Penthouse',
    'Commercial',
    'Offices',
    'Hospitality',
  ];

  const displayedProjects =
    projectFilter === 'All Projects'
      ? projects
      : projects.filter(
          (p) =>
            p.propertyType === projectFilter ||
            p.roomCategory === projectFilter ||
            (projectFilter === 'Residential' &&
              (p.propertyType === 'Villas' ||
                p.propertyType === 'Apartments' ||
                p.propertyType === 'Penthouse')) ||
            (projectFilter === 'Commercial' &&
              (p.propertyType === 'Offices' || p.propertyType === 'Hospitality'))
        );

  const approvedVerifiedReviews = reviews.filter(
    (r) => r.verified && r.permissionGranted
  );

  const activeEmirate =
    UAE_SERVICE_AREAS.find((a) => a.slug === activeEmirateSlug) ||
    UAE_SERVICE_AREAS[0];

  const faqCategories = [
    'All',
    'Interior Design',
    'Curtains',
    'Blinds',
    'Wallpaper',
    'Installation',
    'Pricing',
    'Warranty',
    'Maintenance',
  ];

  const filteredFaqs = FAQ_ITEMS.filter((item) => {
    const matchesCat = faqCategory === 'All' || item.category === faqCategory;
    const matchesQuery =
      !faqSearch.trim() ||
      item.q.toLowerCase().includes(faqSearch.toLowerCase()) ||
      item.a.toLowerCase().includes(faqSearch.toLowerCase()) ||
      item.qAr.includes(faqSearch) ||
      item.aAr.includes(faqSearch);
    return matchesCat && matchesQuery;
  });

  return (
    <div>
      {/* SECTION 1: CINEMATIC HERO (92vh) */}
      <section className="relative min-h-[90vh] flex items-end pb-16 pt-32 overflow-hidden bg-[#20211F] text-white">
        <div className="absolute inset-0">
          <ResilientImage
            src={GENERATED_IMAGES.heroVilla}
            alt="Luxury Dubai Villa Double-Height Living Room with Wave Sheer Curtains"
            className="w-full h-full object-cover scale-[1.01]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/35" />
        </div>

        <div className="relative z-10 max-w-[1360px] mx-auto px-6 w-full">
          <div className="max-w-3xl xyz-glass-dark p-7 sm:p-10">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#EAE3D8]/90 mb-5">
              <MapPin className="w-3.5 h-3.5 text-[#B69A72]" />
              <span>
                {lang === 'ar'
                  ? 'دبي · أبوظبي · الشارقة · عجمان — التصميم الداخلي والمفروشات'
                  : 'Dubai · Abu Dhabi · Sharjah · Ajman — Bespoke Interior Architecture & Furnishings'}
              </span>
            </div>

            <h1 className="font-editorial text-4xl sm:text-6xl lg:text-[4.1rem] leading-[1.08] font-normal tracking-tight text-white mb-6">
              {lang === 'ar' ? settings.heroHeadlineAr : settings.heroHeadline}
            </h1>

            <p className="text-base sm:text-lg text-[#EAE3D8]/90 leading-relaxed max-w-2xl mb-9">
              {lang === 'ar'
                ? 'نصمم وننفذ أرقى المساحات السكنية والتجارية في دبي والإمارات، مع تفصيل الستائر الكهربائية، البلايندز المعماري، ورق الجدران الحريري، والأثاث المخصص حسب الطلب.'
                : 'Bespoke villa and penthouse interior architecture, whisper-quiet motorized drapery, tailored Roman blinds, artisanal silk wallcoverings, and custom furniture crafted for discerning UAE residences.'}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => navigate('/booking')}
                className="px-7 py-4 bg-[#B69A72] text-white text-xs uppercase tracking-widest font-semibold hover:bg-white hover:text-[#252522] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {lang === 'ar' ? 'احجز استشارة مجانية في موقعك' : 'Book a Free Consultation'}
              </button>

              <button
                type="button"
                onClick={() => navigate('/catalogue')}
                className="px-7 py-4 xyz-glass-gold text-white text-xs uppercase tracking-widest font-medium hover:bg-white hover:text-[#252522] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {lang === 'ar' ? 'تصفح كتالوج المنتجات' : 'Explore Product Catalogue'}
              </button>

              <button
                type="button"
                onClick={() => navigate('/quotation')}
                className="px-5 py-4 text-xs uppercase tracking-widest text-[#EAE3D8] hover:text-[#B69A72] transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>{lang === 'ar' ? 'عرض سعر المشروع (9 خطوات)' : '9-Step Project Quotation'}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Bottom Hero Bar */}
          <div className="mt-12 pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-4 text-xs text-[#EAE3D8]/80">
            <div className="flex flex-wrap items-center gap-6">
              <span>Complimentary Laser Measurement & Home Swatch Presentation UAE-Wide</span>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
                className="text-[#B69A72] hover:underline font-medium cursor-pointer"
              >
                {lang === 'en' ? 'تصفح باللغة العربية (RTL)' : 'Switch to English (LTR)'}
              </button>
            </div>

            <a
              href="#brand-story"
              className="inline-flex items-center gap-2 uppercase tracking-widest hover:text-[#B69A72] transition-colors"
            >
              <span>{lang === 'ar' ? 'اكتشف المزيد' : 'Scroll to Explore'}</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* PART 1 & 3: PREMIUM MOVING VIDEO PORTFOLIO MARQUEE ("THE ART OF TRANSFORMATION") */}
      <VideoPortfolioMarquee onNavigate={navigate} />

      {/* SECTION 2: EDITORIAL SPLIT-SCREEN BRAND INTRODUCTION */}
      <section id="brand-story" className="py-24 px-6 max-w-[1360px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs uppercase tracking-[0.2em] text-[#B69A72]">
              {lang === 'ar' ? 'فلسفة التصميم والحرفية — XYZ' : 'The XYZ Architectural Philosophy'}
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl leading-[1.1] text-[#252522]">
              {lang === 'ar'
                ? 'حيث يلتقي التصميم المعماري بالحرفية الاستثنائية.'
                : 'Where Spatial Architecture Meets Tailored Materiality.'}
            </h2>
            <p className="text-base text-[#77736D] leading-relaxed">
              {lang === 'ar'
                ? 'في XYZ، نؤمن بأن الفخامة الحقيقية تكمن في التفاصيل المدروسة؛ من انسيابية ستائر الكتان البلجيكي على النوافذ الشاهقة إلى ملمس ورق الجدران الحريري المصنوع يدوياً.'
                : 'Conceived for the architectural scale and intense solar conditions of UAE residences, XYZ unites full-scope interior architecture with bespoke window, wall, and floor couture.'}
            </p>
            <p className="text-sm text-[#77736D] leading-relaxed">
              {lang === 'ar'
                ? 'سواء كنت تقوم بتأثيث فيلا جديدة في نخلة جميرا أو تجديد مكتب تنفيذي في مركز دبي المالي العالمي، يشرف فريقنا الهندسي على كل مرحلة بدقة متناهية.'
                : 'Rather than outsourcing fabrication to generic contractors, every ripple-fold curtain track, acoustic wall panel, herringbone oak floor, and custom bouclé sofa is surveyed with laser telemetry and installed by our in-house master fitters.'}
            </p>

            <div className="pt-4 border-t border-[#252522]/15 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => navigate('/about')}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-[#252522] hover:text-[#B69A72] transition-colors cursor-pointer"
              >
                <span>{lang === 'ar' ? 'اقرأ قصتنا الكاملة' : 'Read the XYZ Story'}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate('/customizer')}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-[#B69A72] hover:text-[#252522] transition-colors cursor-pointer"
              >
                <span>{lang === 'ar' ? 'مصمم الستائر التفاعلي' : 'Configure Curtains & Blinds'}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Editorial Asymmetric Overlap Composition (Non-boxed visual storytelling) */}
          <div className="lg:col-span-7 grid grid-cols-12 gap-4 items-end">
            <div className="col-span-12 sm:col-span-8 aspect-[4/3] overflow-hidden relative">
              <ResilientImage
                src={GENERATED_IMAGES.curtainsWave}
                alt="Bespoke Wave Sheer Curtains and Heavy Linen Drapery in a Dubai Penthouse"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-5 text-white">
                <span className="text-[10px] uppercase tracking-widest text-[#B69A72]">
                  01 · Window Couture
                </span>
                <p className="font-editorial text-lg">
                  Double-Track Motorized Belgian Linen Wave Sheers
                </p>
              </div>
            </div>
            <div className="col-span-12 sm:col-span-4 space-y-4">
              <div className="aspect-[4/5] overflow-hidden relative">
                <ResilientImage
                  src={GENERATED_IMAGES.furnitureSofa}
                  alt="Bespoke Curved Bouclé Sofa & Fluted Joinery"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="border-l-2 border-[#B69A72] pl-4 py-1">
                <span className="text-[10px] uppercase tracking-widest text-[#B69A72] block">
                  02 · Bespoke Joinery & Upholstery
                </span>
                <p className="font-editorial text-base text-[#252522]">
                  Custom furniture & acoustic panelling tailored to millimeter tolerances.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: EDITORIAL BENCHMARKS STRIP (Unboxed minimal typographic strip) */}
      <section className="bg-[#EAE3D8] border-y border-[#252522]/10 py-14 px-6">
        <div className="max-w-[1360px] mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 divide-y sm:divide-y-0 sm:divide-x divide-[#252522]/15">
            <div className="pt-4 sm:pt-0 sm:px-6 first:pl-0">
              <p className="font-editorial text-3xl sm:text-4xl text-[#252522] tabular-nums mb-1">
                {settings.statYearsLabel}
              </p>
              <p className="text-xs uppercase tracking-widest text-[#77736D]">
                {lang === 'ar' ? 'خبرة متخصصة في الإمارات' : 'UAE Architectural Expertise'}
              </p>
            </div>

            <div className="pt-4 sm:pt-0 sm:px-6">
              <p className="font-editorial text-3xl sm:text-4xl text-[#252522] tabular-nums mb-1">
                {settings.statProjectsLabel}
              </p>
              <p className="text-xs uppercase tracking-widest text-[#77736D]">
                {lang === 'ar' ? 'تفصيل حسب القياس' : 'Tailored to Exact Laser Dimensions'}
              </p>
            </div>

            <div className="pt-4 sm:pt-0 sm:px-6">
              <p className="font-editorial text-3xl sm:text-4xl text-[#252522] tabular-nums mb-1">
                {settings.statClientsLabel}
              </p>
              <p className="text-xs uppercase tracking-widest text-[#77736D]">
                {lang === 'ar' ? 'تغطية شاملة في الإمارات' : 'Service Coverage Across 4 Emirates'}
              </p>
            </div>

            <div className="pt-4 sm:pt-0 sm:px-6">
              <p className="font-editorial text-3xl sm:text-4xl text-[#252522] tabular-nums mb-1">
                {settings.statCategoriesLabel}
              </p>
              <p className="text-xs uppercase tracking-widest text-[#77736D]">
                {lang === 'ar' ? 'فئات المنتجات المخصصة' : 'Integrated Interior & Furnishing Lines'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: PRODUCT & MATERIAL DISCOVERY (SkiptonWall-inspired editorial layout) */}
      <section className="py-24 px-6 bg-[#20211F] text-[#F6F3ED]">
        <div className="max-w-[1360px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#B69A72] mb-3">
                {lang === 'ar'
                  ? 'اكتشف مجموعات المنتجات المخصصة'
                  : 'Curated Product & Material Discovery'}
              </p>
              <h2 className="font-editorial text-3xl sm:text-5xl text-white">
                {lang === 'ar'
                  ? 'الستائر، البلايندز، ورق الجدران، الأرضيات والأثاث'
                  : 'Curtains, Blinds, Wallpaper, Flooring & Bespoke Furniture'}
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => navigate('/customizer')}
                className="px-5 py-3 bg-[#B69A72] text-white text-xs uppercase tracking-widest hover:bg-white hover:text-[#20211F] transition-colors cursor-pointer"
              >
                {lang === 'ar' ? 'تخصيص الستائر والبلايندز' : 'Launch Interactive Customizer'}
              </button>
              <button
                type="button"
                onClick={() => navigate('/catalogue')}
                className="px-5 py-3 border border-white/25 text-white text-xs uppercase tracking-widest hover:bg-white hover:text-[#20211F] transition-colors cursor-pointer"
              >
                {lang === 'ar' ? 'تصفح الكتالوج الكامل' : 'Browse All 16+ Specifications'}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {PRODUCT_COLLECTIONS_OVERVIEW.map((col) => {
              const count = products.filter((p) => p.category === col.category).length;
              return (
                <div
                  key={col.id}
                  className="border-t border-white/20 pt-6 flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs text-[#EAE3D8]/70 mb-3">
                      <span className="uppercase tracking-widest text-[#B69A72]">
                        {col.subcategories.length} Subcategories
                      </span>
                      <span>{count} Atelier Specifications · Custom Quotation</span>
                    </div>

                    <div
                      onClick={() => navigate(`/catalogue?category=${col.category}`)}
                      className="aspect-[16/9] overflow-hidden mb-5 cursor-pointer relative"
                    >
                      <ResilientImage
                        src={col.image}
                        alt={col.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>

                    <h3
                      onClick={() => navigate(`/catalogue?category=${col.category}`)}
                      className="font-editorial text-3xl text-white mb-2 group-hover:text-[#B69A72] transition-colors cursor-pointer"
                    >
                      {lang === 'ar' ? col.titleAr : col.title}
                    </h3>
                    <p className="text-sm text-[#EAE3D8]/80 leading-relaxed mb-5">
                      {lang === 'ar' ? col.descriptionAr : col.description}
                    </p>

                    {/* Clickable Subcategory Links */}
                    <div className="mb-6">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs text-[#EAE3D8]/90">
                        {col.subcategories.map((sub, i) => (
                          <React.Fragment key={sub}>
                            <button
                              type="button"
                              onClick={() =>
                                navigate(
                                  `/catalogue?category=${col.category}&sub=${encodeURIComponent(
                                    sub
                                  )}`
                                )
                              }
                              className="hover:text-[#B69A72] underline-offset-4 hover:underline transition-colors cursor-pointer"
                            >
                              {sub}
                            </button>
                            {i < col.subcategories.length - 1 && (
                              <span aria-hidden="true" className="text-white/30">
                                ·
                              </span>
                            )}
                          </React.Fragment>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => navigate(`/catalogue?category=${col.category}`)}
                      className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#B69A72] font-semibold hover:text-white transition-colors cursor-pointer"
                    >
                      <span>
                        {lang === 'ar' ? 'استكشف المجموعة' : 'Explore Collection'}
                      </span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => navigate('/booking')}
                      className="text-xs text-white/75 hover:text-white underline cursor-pointer"
                    >
                      Request Home Swatch Visit
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 5: ARCHITECTURAL SERVICES (Editorial split + list layout) */}
      <section className="py-24 px-6 max-w-[1360px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#B69A72] mb-3">
              {lang === 'ar' ? 'العمارة الداخلية والتشطيب' : 'Turnkey Architectural Capabilities'}
            </p>
            <h2 className="font-editorial text-3xl sm:text-5xl text-[#252522]">
              {lang === 'ar' ? 'خدمات التصميم الداخلي المتكاملة' : 'Our Interior Design & Fit-Out Services'}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigate('/services')}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-[#252522] hover:text-[#B69A72] transition-colors cursor-pointer"
          >
            <span>{lang === 'ar' ? 'عرض جميع الخدمات (10)' : 'Explore All 10 Services'}</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {services.slice(0, 6).map((service, idx) => {
            const isWide = idx === 0 || idx === 3;
            return (
              <article
                key={service.id}
                onClick={() => navigate(`/services/${service.slug}`)}
                className={`${
                  isWide ? 'md:col-span-7' : 'md:col-span-5'
                } group xyz-glass-card p-5 flex flex-col justify-between cursor-pointer`}
              >
                <div className="aspect-[16/9] overflow-hidden bg-[#EAE3D8] mb-5 relative">
                  <ResilientImage
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <span className="absolute top-3 left-3 xyz-glass-dark text-[#B69A72] px-2.5 py-1 text-[10px] uppercase tracking-widest">
                    Service {service.number}
                  </span>
                </div>
                <div>
                  <div className="flex items-center justify-between text-xs text-[#77736D] mb-2">
                    <span className="font-mono text-[#B69A72]">
                      {service.number} · {service.styles[0]}
                    </span>
                    <span className="uppercase tracking-widest group-hover:text-[#B69A72] inline-flex items-center gap-1">
                      <span>View Scope</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                  <h3 className="font-editorial text-2xl sm:text-3xl text-[#252522] mb-2 group-hover:text-[#B69A72] transition-colors">
                    {lang === 'ar' ? service.titleAr : service.title}
                  </h3>
                  <p className="text-sm text-[#77736D] leading-relaxed">
                    {lang === 'ar' ? service.shortDescAr : service.shortDesc}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* SECTION 6: ASYMMETRIC PROJECT SHOWCASE */}
      <section className="py-24 px-6 bg-[#EAE3D8]/60 border-t border-[#252522]/10">
        <div className="max-w-[1360px] mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#B69A72] mb-3">
                {lang === 'ar' ? 'معرض المشاريع والدراسات' : 'Story-Driven Project Showcase'}
              </p>
              <h2 className="font-editorial text-3xl sm:text-5xl text-[#252522]">
                {lang === 'ar' ? 'مشاريع الفلل والبنتهاوس والمكاتب' : 'Featured UAE Design Case Studies'}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {projectFilters.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setProjectFilter(filter)}
                  className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    projectFilter === filter
                      ? 'bg-[#252522] text-white'
                      : 'bg-white text-[#252522] hover:bg-[#B69A72] hover:text-white'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {displayedProjects.slice(0, 5).map((project, index) => {
              const colSpan =
                index === 0
                  ? 'md:col-span-7'
                  : index === 1
                  ? 'md:col-span-5'
                  : 'md:col-span-4';
              const isConceptStudy = project.isConceptDemo !== false;
              const has360Tour =
                project.propertyType === 'Villas' ||
                project.propertyType === 'Residential' ||
                project.propertyType === 'Penthouse';
              return (
                <article
                  key={project.id}
                  onClick={() => navigate(`/portfolio/${project.id}`)}
                  className={`${colSpan} group xyz-glass-card overflow-hidden flex flex-col justify-between cursor-pointer hover:border-[#B69A72] transition-colors`}
                >
                  <div className="aspect-[16/10] overflow-hidden bg-[#EAE3D8] relative">
                    <ResilientImage
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 xyz-glass-dark text-white px-2.5 py-1 text-[10px] uppercase tracking-widest">
                      {project.propertyType}
                    </span>
                    {has360Tour && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setTour360Project(project);
                        }}
                        className="absolute top-3 right-3 px-3 py-1.5 bg-[#B69A72] text-[#141513] hover:bg-white transition-colors text-[10px] uppercase tracking-widest font-semibold inline-flex items-center gap-1.5 shadow-lg cursor-pointer"
                      >
                        <Compass className="w-3.5 h-3.5" />
                        <span>{lang === 'ar' ? 'جولة 360°' : '360° Virtual Tour'}</span>
                      </button>
                    )}
                    <span className="absolute bottom-3 right-3 xyz-glass-card text-[#252522] px-2.5 py-1 text-[10px] uppercase tracking-wider font-medium">
                      {isConceptStudy ? 'Concept Study (Demo)' : 'Verified Project'}
                    </span>
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#77736D] mb-2">
                        <span>{lang === 'ar' ? project.locationAr : project.location}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.style}</span>
                      </div>
                      <h3 className="font-editorial text-2xl text-[#252522] mb-2 group-hover:text-[#B69A72] transition-colors">
                        {lang === 'ar' ? project.titleAr : project.title}
                      </h3>
                      <p className="text-sm text-[#77736D] line-clamp-2 mb-4">
                        {lang === 'ar' ? project.descriptionAr : project.description}
                      </p>
                    </div>
                    <div className="pt-4 border-t border-[#252522]/10 flex items-center justify-between text-xs uppercase tracking-widest font-medium">
                      <span>{lang === 'ar' ? 'عرض تفاصيل المشروع' : 'Inspect Case Study'}</span>
                      <div className="flex items-center gap-3">
                        {has360Tour && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setTour360Project(project);
                            }}
                            className="px-2.5 py-1 bg-[#20211F] text-[#B69A72] hover:bg-[#B69A72] hover:text-[#141513] transition-colors text-[10px] uppercase tracking-widest inline-flex items-center gap-1 cursor-pointer"
                          >
                            <Compass className="w-3 h-3" />
                            <span>{lang === 'ar' ? '360°' : '360° Tour'}</span>
                          </button>
                        )}
                        <ArrowUpRight className="w-4 h-4 text-[#B69A72]" />
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 7: INTERACTIVE DRAGGABLE BEFORE & AFTER COMPARISON */}
      <section className="py-24 px-6 bg-[#EAE3D8] border-y border-[#252522]/10">
        <div className="max-w-[1360px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-4 space-y-5">
              <p className="text-xs uppercase tracking-[0.2em] text-[#B69A72]">
                {lang === 'ar' ? 'قبل وبعد التنفيذ' : 'Spatial Transformation'}
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl text-[#252522] leading-tight">
                {lang === 'ar'
                  ? 'من الهيكل الخرساني إلى ملاذ معماري متكامل.'
                  : 'From Bare Concrete Shell to Turnkey Villa Sanctuary.'}
              </h2>
              <p className="text-sm text-[#77736D] leading-relaxed">
                {lang === 'ar'
                  ? 'اسحب المؤشر لمقارنة حالة الفيلا قبل البدء بالتشطيبات وبعد تنفيذ أعمال الخشب المعماري، أرضيات الباركيه، الإضاءة المخفية، والستائر الكهربائية.'
                  : 'Drag the interactive divider to inspect our Sector E Emirates Hills spatial study — comparing the original unfinished shell against the completed American walnut joinery, herringbone European oak parquet, and recessed motorized silk-linen drapery.'}
              </p>
              <div className="pt-2 space-y-2 text-xs text-[#252522]">
                <p>· Location: Emirates Hills, Dubai</p>
                <p>· Scope: Interior Architecture, Millwork, Parquet & Motorized Drapery</p>
                <p>· Control: Integrated KNX Smart Home Shading & Coffered Lighting</p>
              </div>
              <div className="pt-4">
                <button
                  type="button"
                  onClick={() => navigate('/quotation')}
                  className="px-6 py-3.5 bg-[#252522] text-white text-xs uppercase tracking-widest hover:bg-[#B69A72] transition-colors cursor-pointer"
                >
                  {lang === 'ar' ? 'اطلب تسعير تجديد منزلك' : 'Request Renovation Quotation'}
                </button>
              </div>
            </div>

            <div className="lg:col-span-8">
              <BeforeAfterSlider
                beforeImage={GENERATED_IMAGES.projectBefore}
                afterImage={GENERATED_IMAGES.projectAfter}
                beforeLabel="Before — Unfinished Villa Shell"
                afterLabel="After — Completed XYZ Specification"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: TRUST, PROCESS & CONFIGURABLE CRAFTSMANSHIP PILLARS */}
      <section className="py-24 px-6 max-w-[1360px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
          <div className="lg:col-span-4 space-y-5">
            <p className="text-xs uppercase tracking-[0.2em] text-[#B69A72]">
              {lang === 'ar' ? 'الحرفية والمعايير الهندسية' : 'Trust & Craftsmanship Protocol'}
            </p>
            <h2 className="font-editorial text-3xl sm:text-5xl text-[#252522]">
              {lang === 'ar'
                ? 'معايير هندسية مصممة لمناخ وعمارة الإمارات.'
                : 'Six Pillars of XYZ Execution.'}
            </h2>
            <p className="text-sm text-[#77736D] leading-relaxed">
              We never publish unverified operational claims. Our six quality commitments govern every curtain, blind, wallcovering, and interior fit-out across the UAE.
            </p>
            <div className="aspect-[4/3] overflow-hidden border border-[#252522]/10">
              <ResilientImage
                src={GENERATED_IMAGES.wallpaperSilk}
                alt="Hand-Crafted Raw Silk Wallcovering and Travertine Stone Curation"
              />
            </div>
          </div>

          {/* 6 Configurable Trust Pillars requested in Section 7 */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Layers,
                title: '01. Material Quality',
                titleAr: '01. جودة الخامات والأقمشة',
                desc: 'Wide-width European linens, fire-retardant acoustic velvets, raw silk wallcoverings, and UV-stabilized solar meshes engineered for intense UAE daylight.',
              },
              {
                icon: Ruler,
                title: '02. Measurement Accuracy',
                titleAr: '02. دقة القياس بالليزر',
                desc: 'Every window recess, curved bay, and double-height drop is surveyed on site using digital laser telemetry before workshop cutting begins.',
              },
              {
                icon: Wrench,
                title: '03. Installation Standards',
                titleAr: '03. معايير التركيب الاحترافي',
                desc: 'Dust-free installation by in-house technicians, including recessed gypsum pocket anchoring, steam dressing of drapery folds, and smart-home calibration.',
              },
              {
                icon: Shield,
                title: '04. Warranty Information',
                titleAr: '04. ضمان معتمد وواضح',
                desc: 'Documented 5-year warranty on Somfy tubular & drapery motors and architectural track hardware, plus 2-year workmanship coverage on stitching and seams.',
              },
              {
                icon: HeartHandshake,
                title: '05. After-Sales Support',
                titleAr: '05. خدمة ما بعد البيع',
                desc: 'Responsive UAE-based technical care for remote reprogramming, track adjustments, seasonal dry-care guidance, and future room additions.',
              },
              {
                icon: Compass,
                title: '06. Project Coordination',
                titleAr: '06. تنسيق المشاريع المتكامل',
                desc: 'Dedicated single-point project management coordinating MEP electrical points, gypsum pocket depths, and developerNOC approvals.',
              },
            ].map((item, idx) => {
              const IconComponent = item.icon;
              return (
                <div
                  key={idx}
                  className="bg-white border border-[#252522]/10 p-6 flex flex-col justify-between hover:border-[#B69A72] transition-colors"
                >
                  <div>
                    <IconComponent className="w-5 h-5 text-[#B69A72] mb-4 stroke-[1.5]" />
                    <h3 className="font-editorial text-xl text-[#252522] mb-2">
                      {lang === 'ar' ? item.titleAr : item.title}
                    </h3>
                    <p className="text-xs text-[#77736D] leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 7-Step Architectural Process Timeline */}
        <div className="pt-14 border-t border-[#252522]/15">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#B69A72] mb-2">
                {lang === 'ar' ? 'رحلة العميل في 7 مراحل' : 'End-to-End Delivery Workflow'}
              </p>
              <h3 className="font-editorial text-3xl sm:text-4xl text-[#252522]">
                {lang === 'ar'
                  ? 'من الاستشارة الأولى إلى التسليم النهائي'
                  : 'Our Seven-Step Architectural Process'}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => navigate('/booking')}
              className="px-5 py-3 bg-[#252522] text-white text-xs uppercase tracking-widest hover:bg-[#B69A72] transition-colors self-start md:self-auto cursor-pointer"
            >
              Start at Step 01: Free Consultation
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-4">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.num}
                className="bg-white border border-[#252522]/10 p-5 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-xs text-[#B69A72] block mb-2.5">
                    STEP {step.num}
                  </span>
                  <h4 className="font-editorial text-lg text-[#252522] mb-2">
                    {lang === 'ar' ? step.titleAr : step.title}
                  </h4>
                  <p className="text-xs text-[#77736D] leading-relaxed">
                    {lang === 'ar' ? step.descAr : step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9: UAE LOCAL SERVICE AREAS (Dubai, Abu Dhabi, Sharjah, Ajman) */}
      <section className="py-24 px-6 bg-[#20211F] text-white">
        <div className="max-w-[1360px] mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#B69A72] mb-3">
                <MapPin className="w-4 h-4" />
                <span>UAE Regional Coverage & Local Advisory</span>
              </div>
              <h2 className="font-editorial text-3xl sm:text-5xl text-white">
                {lang === 'ar'
                  ? 'خدماتنا في دبي، أبوظبي، الشارقة، وعجمان'
                  : 'Tailored for Every Emirate Across the UAE'}
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {UAE_SERVICE_AREAS.map((area) => (
                <button
                  key={area.slug}
                  type="button"
                  onClick={() => setActiveEmirateSlug(area.slug)}
                  className={`px-5 py-2.5 text-xs uppercase tracking-widest font-semibold transition-colors cursor-pointer ${
                    activeEmirateSlug === area.slug
                      ? 'bg-[#B69A72] text-white'
                      : 'bg-white/10 text-white/80 hover:bg-white/20'
                  }`}
                >
                  {lang === 'ar' ? area.emirateAr : area.emirate}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-[#252522] border border-white/10 p-8 md:p-10">
            <div className="lg:col-span-5 aspect-[4/3] overflow-hidden relative">
              <ResilientImage
                src={activeEmirate.heroImage}
                alt={activeEmirate.headline}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 bg-[#20211F]/90 text-[#B69A72] px-3 py-1.5 text-[11px] uppercase tracking-widest">
                {activeEmirate.emirate}, UAE
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <h3 className="font-editorial text-3xl sm:text-4xl text-white">
                {lang === 'ar' ? activeEmirate.headlineAr : activeEmirate.headline}
              </h3>
              <p className="text-sm text-[#EAE3D8]/85 leading-relaxed">
                {lang === 'ar'
                  ? activeEmirate.architecturalFocusAr
                  : activeEmirate.architecturalFocus}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                <div>
                  <span className="text-[11px] uppercase tracking-widest text-[#B69A72] block mb-2">
                    Key Communities Served in {activeEmirate.emirate}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {activeEmirate.communities.map((comm) => (
                      <span
                        key={comm}
                        className="px-2.5 py-1 bg-white/5 border border-white/15 text-xs text-[#EAE3D8]"
                      >
                        {comm}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="text-[11px] uppercase tracking-widest text-[#B69A72] block mb-2">
                    Local Architectural & Solar Considerations
                  </span>
                  <p className="text-xs text-[#EAE3D8]/80 leading-relaxed">
                    {activeEmirate.climateAndShadingNotes}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate(`/locations/${activeEmirate.slug}`)}
                  className="px-6 py-3.5 bg-[#B69A72] text-white text-xs uppercase tracking-widest font-semibold hover:bg-white hover:text-[#20211F] transition-colors cursor-pointer"
                >
                  Explore {activeEmirate.emirate} Service Guide
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/booking')}
                  className="px-6 py-3.5 border border-white/30 text-white text-xs uppercase tracking-widest hover:bg-white hover:text-[#20211F] transition-colors cursor-pointer"
                >
                  Schedule {activeEmirate.emirate} Site Measurement
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10: CUSTOMER REVIEWS & PARTNER MILLS */}
      <section className="py-24 px-6 max-w-[1360px] mx-auto border-b border-[#252522]/10">
        {/* Approved & Verified Customer Reviews Section */}
        <div className="mb-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#B69A72] mb-2">
                <Award className="w-4 h-4" />
                <span>Verified Client Feedback</span>
              </div>
              <h2 className="font-editorial text-3xl sm:text-5xl text-[#252522]">
                {lang === 'ar'
                  ? 'تقييمات العملاء المعتمدة'
                  : 'Client Endorsements & Verified Reviews'}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/admin')}
              className="text-xs uppercase tracking-widest text-[#B69A72] hover:underline cursor-pointer"
            >
              Manage Verified Reviews in Admin Panel →
            </button>
          </div>

          {approvedVerifiedReviews.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {approvedVerifiedReviews.map((rev) => (
                <article
                  key={rev.id}
                  className="bg-white border border-[#252522]/15 p-7 flex flex-col justify-between space-y-5"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-1 text-[#B69A72]">
                        {Array.from({ length: rev.rating }).map((_, idx) => (
                          <Star
                            key={idx}
                            className="w-3.5 h-3.5 fill-[#B69A72] text-[#B69A72]"
                          />
                        ))}
                      </div>
                      <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-widest text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>Verified Client</span>
                      </span>
                    </div>
                    <p className="text-sm text-[#252522] leading-relaxed italic mb-4">
                      “{lang === 'ar' ? rev.quoteAr : rev.quote}”
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#252522]/10 text-xs">
                    <p className="font-editorial text-lg text-[#252522] font-semibold">
                      {rev.clientName}
                    </p>
                    <p className="text-[#77736D]">
                      {lang === 'ar' ? rev.clientRoleAr : rev.clientRole} ·{' '}
                      {lang === 'ar' ? rev.locationAr : rev.location}
                    </p>
                    <p className="text-[11px] text-[#B69A72] mt-1">
                      Scope: {rev.serviceCategory} · Attribution: {rev.sourceAttribution}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="bg-white border border-[#252522]/15 p-8 md:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#B69A72] mb-2">
                  <Sparkles className="w-4 h-4" />
                  <span>Zero-Fabrication Editorial Policy</span>
                </div>
                <h3 className="font-editorial text-2xl sm:text-3xl text-[#252522] mb-2">
                  Only Verified & Client-Authorized Reviews Are Published
                </h3>
                <p className="text-sm text-[#77736D] leading-relaxed">
                  In compliance with strict transparency standards, XYZ never displays fictional customer quotes or invented star ratings. Verified client reviews with explicit publication permission can be added and approved directly in the Admin Dashboard.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/admin')}
                className="px-5 py-3 bg-[#252522] text-white text-xs uppercase tracking-widest hover:bg-[#B69A72] transition-colors shrink-0 cursor-pointer"
              >
                Add Verified Review in Admin
              </button>
            </div>
          )}
        </div>

        {/* Partner Mills & Motorization Houses */}
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#77736D] mb-5">
            {lang === 'ar'
              ? 'شركاء الأقمشة والمحركات'
              : 'Specified Textile Houses, Motorization Partners & Standards'}
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {PARTNER_LOGOS.map((partner) => (
              <div
                key={partner.name}
                className="p-5 bg-white border border-[#252522]/10 flex flex-col justify-center"
              >
                <p className="font-editorial text-base font-semibold tracking-wider text-[#252522]">
                  {partner.name}
                </p>
                <p className="text-[11px] text-[#77736D] mt-1">{partner.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 11: CATEGORIZED & SEARCHABLE FAQ ACCORDION */}
      <section className="py-24 px-6 max-w-[1360px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 space-y-5">
            <p className="text-xs uppercase tracking-[0.2em] text-[#B69A72]">
              {lang === 'ar' ? 'الأسئلة الشائعة' : 'Client Advisory'}
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl text-[#252522]">
              {lang === 'ar'
                ? 'إجابات تفصيلية حول التصميم والتركيب والضمان'
                : 'Frequently Asked Questions'}
            </h2>
            <p className="text-sm text-[#77736D]">
              Filter by specialty or search specific technical questions regarding curtain pockets, Somfy automation, timelines, and warranty coverage.
            </p>

            <input
              type="text"
              value={faqSearch}
              onChange={(e) => setFaqSearch(e.target.value)}
              placeholder={
                lang === 'ar'
                  ? 'ابحث في الأسئلة الشائعة...'
                  : 'Search FAQs (e.g. Somfy, warranty, days)...'
              }
              className="w-full px-4 py-3 bg-white border border-[#252522]/15 text-sm focus:outline-none focus:border-[#B69A72]"
            />

            <div className="flex flex-wrap gap-1.5 pt-2">
              {faqCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFaqCategory(cat)}
                  className={`px-3 py-1.5 text-xs transition-colors cursor-pointer ${
                    faqCategory === cat
                      ? 'bg-[#252522] text-white'
                      : 'bg-[#EAE3D8] text-[#252522] hover:bg-[#B69A72] hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#252522]/15 border-t border-b border-[#252522]/15">
            {filteredFaqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={idx} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <div>
                      <span className="text-xs text-[#B69A72] block mb-1">
                        {faq.category}
                      </span>
                      <span className="font-editorial text-xl sm:text-2xl text-[#252522]">
                        {lang === 'ar' ? faq.qAr : faq.q}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-[#B69A72] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-sm text-[#77736D] leading-relaxed pr-8">
                      {lang === 'ar' ? faq.aAr : faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 12: FINAL HIGH-CONVERSION CONSULTATION SECTION */}
      <section className="relative py-28 px-6 bg-[#20211F] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-35">
          <ResilientImage
            src={GENERATED_IMAGES.projectAfter}
            alt="Emirates Hills Luxury Interior Fit-Out"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/65" />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <p className="text-xs uppercase tracking-[0.22em] text-[#B69A72] mb-4">
            {lang === 'ar' ? 'ابدأ رحلة التصميم معنا' : 'Private UAE Commissions'}
          </p>
          <h2 className="font-editorial text-4xl sm:text-6xl text-white mb-5">
            {lang === 'ar'
              ? 'لنبتكر معاً مساحة استثنائية.'
              : "Let's Create Something Extraordinary."}
          </h2>
          <p className="text-base sm:text-lg text-[#EAE3D8]/85 mb-10 leading-relaxed">
            {lang === 'ar'
              ? 'اكتشف كيف يمكن للتصميم المدروس والحرفية الفائقة أن تحول منزلك أو مكتبك في دبي وأبوظبي والشارقة وعجمان.'
              : 'Schedule a complimentary home swatch presentation and laser measurement across Dubai, Abu Dhabi, Sharjah, or Ajman.'}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => navigate('/booking')}
              className="px-8 py-4 bg-[#B69A72] text-white text-xs uppercase tracking-widest font-semibold hover:bg-white hover:text-[#20211F] transition-colors cursor-pointer"
            >
              {lang === 'ar' ? 'احجز استشارة مجانية' : 'Book Free Consultation'}
            </button>
            <button
              type="button"
              onClick={() => navigate('/quotation')}
              className="px-8 py-4 bg-transparent border border-white/40 text-white text-xs uppercase tracking-widest font-medium hover:bg-white hover:text-[#20211F] transition-colors inline-flex items-center gap-2 cursor-pointer"
            >
              <Sliders className="w-4 h-4" />
              <span>{lang === 'ar' ? 'عرض السعر الذكي (9 خطوات)' : '9-Step Project Quotation'}</span>
            </button>
          </div>
        </div>
      </section>

      <VirtualTour360Modal
        project={tour360Project}
        allVillaProjects={projects.filter(
          (p) =>
            p.propertyType === 'Villas' ||
            p.propertyType === 'Residential' ||
            p.propertyType === 'Penthouse'
        )}
        onSelectProject={setTour360Project}
        isOpen={Boolean(tour360Project)}
        onClose={() => setTour360Project(null)}
        lang={lang}
        onNavigate={navigate}
      />
    </div>
  );
};

export const UaeLocationsPage: React.FC = () => {
  const { lang, currentPath, navigate, submitEnquiry } = useApp();
  const slug = currentPath.replace('/locations/', '').replace('/locations', '').split('?')[0];
  const selectedArea =
    UAE_SERVICE_AREAS.find((a) => a.slug === slug) || UAE_SERVICE_AREAS[0];

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('+971 50 ');
  const [email, setEmail] = useState('');
  const [community, setCommunity] = useState(selectedArea.communities[0] || '');
  const [serviceRequired, setServiceRequired] = useState(
    'Bespoke Curtains, Blinds & Laser Measurement'
  );
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  const handleLocalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !email.trim()) return;
    const res = await submitEnquiry({
      enquiryType: 'consultation',
      fullName,
      email,
      phone,
      location: `${selectedArea.emirate} — ${community}`,
      propertyType: 'Villa / Residence',
      serviceRequired,
      preferredDate: '',
      preferredTime: 'Morning / Afternoon',
      dimensionsSummary: `Emirate: ${selectedArea.emirate} (${community})`,
      specificationSummary: `Local UAE Service Area Request for ${selectedArea.emirate}`,
      notes: '',
      referenceImageName: '',
    });
    setSubmittedId(res.id);
  };

  return (
    <div className="pt-28 pb-24 px-6 max-w-[1360px] mx-auto">
      <div className="mb-10">
        <p className="text-xs uppercase tracking-[0.2em] text-[#B69A72] mb-2">
          XYZ UAE Regional Service Areas
        </p>
        <h1 className="font-editorial text-4xl sm:text-6xl text-[#252522] mb-4">
          {lang === 'ar' ? selectedArea.headlineAr : selectedArea.headline}
        </h1>
        <div className="flex flex-wrap gap-2 pt-2">
          {UAE_SERVICE_AREAS.map((area) => (
            <button
              key={area.slug}
              type="button"
              onClick={() => {
                setCommunity(area.communities[0] || '');
                setSubmittedId(null);
                navigate(`/locations/${area.slug}`);
              }}
              className={`px-4 py-2 text-xs uppercase tracking-widest font-semibold transition-colors cursor-pointer ${
                selectedArea.slug === area.slug
                  ? 'bg-[#252522] text-white'
                  : 'bg-[#EAE3D8] text-[#252522] hover:bg-[#B69A72] hover:text-white'
              }`}
            >
              {lang === 'ar' ? area.emirateAr : area.emirate}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-7 space-y-8">
          <div className="aspect-[16/9] overflow-hidden border border-[#252522]/15">
            <ResilientImage
              src={selectedArea.heroImage}
              alt={selectedArea.headline}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-4">
            <h2 className="font-editorial text-3xl text-[#252522]">
              Architectural & Interior Specifications in {selectedArea.emirate}
            </h2>
            <p className="text-base text-[#77736D] leading-relaxed">
              {lang === 'ar'
                ? selectedArea.architecturalFocusAr
                : selectedArea.architecturalFocus}
            </p>
            <div className="bg-white border border-[#252522]/10 p-6 space-y-3">
              <h3 className="text-xs uppercase tracking-widest text-[#B69A72] font-semibold">
                Climate & Daylight Engineering for {selectedArea.emirate}
              </h3>
              <p className="text-sm text-[#252522] leading-relaxed">
                {selectedArea.climateAndShadingNotes}
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-widest text-[#B69A72] font-semibold mb-3">
              Master Communities Served in {selectedArea.emirate}
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {selectedArea.communities.map((comm) => (
                <div
                  key={comm}
                  className="bg-white border border-[#252522]/10 p-3.5 text-xs font-medium text-[#252522]"
                >
                  {comm}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Location-Aware Consultation Form */}
        <div className="lg:col-span-5 bg-white border border-[#252522]/15 p-8 space-y-6">
          <div>
            <span className="text-[11px] uppercase tracking-widest text-[#B69A72] block mb-1">
              Mobile Sample Studio — {selectedArea.emirate}
            </span>
            <h2 className="font-editorial text-3xl text-[#252522]">
              Book a Site Visit in {selectedArea.emirate}
            </h2>
            <p className="text-xs text-[#77736D] mt-1">
              Our mobile atelier brings 1,200+ fabric swatches, wallpaper books, and laser measurement instruments directly to your property in {selectedArea.emirate}.
            </p>
          </div>

          {submittedId ? (
            <div className="p-6 bg-[#F6F3ED] border border-[#B69A72] space-y-3">
              <CheckCircle2 className="w-8 h-8 text-[#B69A72]" />
              <h3 className="font-editorial text-2xl text-[#252522]">
                {selectedArea.emirate} Consultation Requested
              </h3>
              <p className="text-xs font-mono text-[#B69A72]">
                Reference ID: #{submittedId}
              </p>
              <p className="text-xs text-[#77736D]">
                Our {selectedArea.emirate} visiting architect will contact you shortly to confirm your appointment window in {community}.
              </p>
            </div>
          ) : (
            <form onSubmit={handleLocalSubmit} className="space-y-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#252522] mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#F6F3ED] border border-[#252522]/15 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#252522] mb-1">
                  UAE Mobile / WhatsApp *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#F6F3ED] border border-[#252522]/15 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#252522] mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#F6F3ED] border border-[#252522]/15 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#252522] mb-1">
                  Community / District in {selectedArea.emirate}
                </label>
                <select
                  value={community}
                  onChange={(e) => setCommunity(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#F6F3ED] border border-[#252522]/15 text-sm"
                >
                  {selectedArea.communities.map((comm) => (
                    <option key={comm} value={comm}>
                      {comm}
                    </option>
                  ))}
                  <option value="Other Community">Other Community in {selectedArea.emirate}</option>
                </select>
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#252522] mb-1">
                  Required Scope
                </label>
                <select
                  value={serviceRequired}
                  onChange={(e) => setServiceRequired(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#F6F3ED] border border-[#252522]/15 text-sm"
                >
                  <option value="Bespoke Curtains, Blinds & Laser Measurement">
                    Bespoke Curtains, Blinds & Laser Measurement
                  </option>
                  <option value="Complete Villa / Apartment Interior Design">
                    Complete Villa / Apartment Interior Design
                  </option>
                  <option value="Luxury Wallpaper, Acoustic & Wall Panels">
                    Luxury Wallpaper, Acoustic & Wall Panels
                  </option>
                  <option value="Flooring, Carpets & Custom Furniture">
                    Flooring, Carpets & Custom Furniture
                  </option>
                </select>
              </div>
              <button
                type="submit"
                className="w-full py-4 bg-[#252522] text-white text-xs uppercase tracking-widest font-semibold hover:bg-[#B69A72] transition-colors cursor-pointer"
              >
                Schedule {selectedArea.emirate} Consultation
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
