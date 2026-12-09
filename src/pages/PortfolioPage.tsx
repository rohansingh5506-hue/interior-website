import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Compass,
  Film,
  Layers,
  Maximize2,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PortfolioProjectItem, SERVICES_DATA, VideoPortfolioItem } from '../data/initialData';
import { ResilientImage } from '../components/ResilientImage';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { SmartVideoCard, VideoPortfolioModal } from '../components/VideoPortfolioMarquee';
import { VirtualTour360Modal } from '../components/VirtualTour360Modal';

export const PortfolioPage: React.FC = () => {
  const { lang, currentPath, navigate, services, projects, videoPortfolio } = useApp();

  const basePath = currentPath.split('?')[0];
  const isDetail = basePath.startsWith('/portfolio/');
  const projectId = isDetail ? basePath.replace('/portfolio/', '') : null;
  const selectedProject = projectId ? projects.find((p) => p.id === projectId) : null;

  const [activeFilter, setActiveFilter] = useState<string>('All Projects');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const [activeGalleryIdx, setActiveGalleryIdx] = useState<number>(0);
  const [selectedVideo, setSelectedVideo] = useState<VideoPortfolioItem | null>(null);
  const [videoCategoryFilter, setVideoCategoryFilter] = useState<string>('All');
  const [tour360Project, setTour360Project] = useState<PortfolioProjectItem | null>(null);

  const isVillaOr360Eligible = (p: PortfolioProjectItem) =>
    p.propertyType === 'Villas' ||
    p.propertyType === 'Residential' ||
    p.propertyType === 'Penthouse';

  const villaProjects = projects.filter(
    (p) => p.propertyType === 'Villas' || p.propertyType === 'Residential'
  );

  // Exact requested portfolio categories
  const filterTabs = [
    'All Projects',
    'Residential',
    'Villas',
    'Apartments',
    'Penthouse',
    'Commercial',
    'Offices',
    'Hospitality',
  ];

  const enabledVideos = videoPortfolio
    .filter((v) => v.enabled)
    .sort((a, b) => a.sortOrder - b.sortOrder);

  const videoCategories = [
    'All',
    ...Array.from(new Set(enabledVideos.map((v) => v.category))),
  ];

  const filteredVideos =
    videoCategoryFilter === 'All'
      ? enabledVideos
      : enabledVideos.filter((v) => v.category === videoCategoryFilter);

  // Project Detail Page (/portfolio/:id)
  if (selectedProject) {
    const relatedServices = services.filter((s) =>
      selectedProject.services.includes(s.slug)
    );
    const relatedProjects = projects
      .filter((p) => p.id !== selectedProject.id)
      .slice(0, 3);

    const projectGallery =
      selectedProject.gallery && selectedProject.gallery.length > 0
        ? selectedProject.gallery
        : [
            selectedProject.image,
            selectedProject.afterImage,
            selectedProject.beforeImage,
          ].filter(Boolean);

    const currentHeroImage =
      projectGallery[activeGalleryIdx] || selectedProject.image;

    const walkthroughVideoItem: VideoPortfolioItem | null = selectedProject.videoUrl
      ? enabledVideos.find((v) => v.videoUrl === selectedProject.videoUrl) || {
          id: `walkthrough-${selectedProject.id}`,
          title: `${selectedProject.title} — Architectural Walkthrough`,
          titleAr: selectedProject.titleAr,
          category: selectedProject.propertyType,
          description: selectedProject.description,
          descriptionAr: selectedProject.descriptionAr,
          videoUrl: selectedProject.videoUrl,
          posterUrl: selectedProject.image,
          featured: true,
          enabled: true,
          sortOrder: 1,
          altText: selectedProject.title,
        }
      : null;

    const isConceptStudy = selectedProject.isConceptDemo !== false;

    return (
      <div className="pt-28 pb-24 px-6 max-w-[1360px] mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <button
            type="button"
            onClick={() => {
              setActiveGalleryIdx(0);
              navigate('/portfolio');
            }}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#B69A72] hover:underline cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>
              {lang === 'ar' ? 'العودة إلى معرض المشاريع' : 'Back to XYZ Portfolio'}
            </span>
          </button>

          {/* Transparent Demo / Conceptual Material Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#EAE3D8] border border-[#252522]/15 text-[11px] uppercase tracking-widest text-[#252522]">
            <Sparkles className="w-3.5 h-3.5 text-[#B69A72]" />
            <span>
              {isConceptStudy
                ? 'Conceptual Design & Specification Study (Demo)'
                : 'Verified XYZ Commission'}
            </span>
          </div>
        </div>

        {/* Header & Metadata */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-12 items-end">
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#77736D] uppercase tracking-wider mb-3">
              <span>
                {lang === 'ar' ? selectedProject.locationAr : selectedProject.location}
              </span>
              <span aria-hidden="true">·</span>
              <span>{selectedProject.propertyType}</span>
              <span aria-hidden="true">·</span>
              <span>{selectedProject.roomCategory}</span>
              <span aria-hidden="true">·</span>
              <span>{selectedProject.style}</span>
              <span aria-hidden="true">·</span>
              <span>{selectedProject.completionDate}</span>
            </div>
            <h1 className="font-editorial text-4xl sm:text-6xl text-[#252522] mb-4">
              {lang === 'ar' ? selectedProject.titleAr : selectedProject.title}
            </h1>
            <p className="text-base text-[#77736D] leading-relaxed">
              {lang === 'ar'
                ? selectedProject.descriptionAr
                : selectedProject.description}
            </p>
          </div>

          <div className="lg:col-span-4 xyz-glass-card p-6 space-y-3 text-xs">
            <p className="uppercase tracking-widest text-[#B69A72] font-semibold">
              XYZ Project Dossier
            </p>
            <p>
              <strong>Design Style:</strong> {selectedProject.style}
            </p>
            <p>
              <strong>Location:</strong> {selectedProject.location}
            </p>
            <p>
              <strong>Property Type:</strong> {selectedProject.propertyType}
            </p>
            <p>
              <strong>Primary Scope:</strong> {selectedProject.roomCategory}
            </p>
            <div className="pt-2 space-y-2">
              <button
                type="button"
                onClick={() => setTour360Project(selectedProject)}
                className="w-full py-3.5 bg-[#B69A72] text-[#141513] uppercase tracking-widest font-semibold hover:bg-[#252522] hover:text-white transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Compass className="w-4 h-4" />
                <span>
                  {lang === 'ar'
                    ? 'افتح الجولة الافتراضية 360°'
                    : 'Launch 360° Virtual Tour'}
                </span>
              </button>
              <button
                type="button"
                onClick={() => navigate('/quotation')}
                className="w-full py-3.5 bg-[#252522] text-white uppercase tracking-widest font-semibold hover:bg-[#B69A72] transition-colors cursor-pointer"
              >
                Request a Similar Project
              </button>
              <button
                type="button"
                onClick={() => navigate('/booking')}
                className="w-full py-3 border border-[#252522] text-[#252522] uppercase tracking-widest hover:bg-[#EAE3D8] transition-colors cursor-pointer"
              >
                Book Site Consultation
              </button>
            </div>
          </div>
        </div>

        {/* Large Multi-Image Gallery with 360° Virtual Tour & Glass Lightbox Triggers */}
        <div className="mb-14 space-y-4">
          <div
            onClick={() => setLightboxImage(currentHeroImage)}
            className="relative aspect-[16/9] max-h-[620px] overflow-hidden border border-[#252522]/15 cursor-zoom-in group bg-[#20211F]"
          >
            <ResilientImage
              src={currentHeroImage}
              alt={selectedProject.title}
              priority
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-5 right-5 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setTour360Project(selectedProject);
                }}
                className="px-4 py-2.5 bg-[#B69A72] text-[#141513] hover:bg-white transition-colors text-xs uppercase tracking-widest font-semibold inline-flex items-center gap-2 cursor-pointer shadow-xl"
              >
                <Compass className="w-4 h-4" />
                <span>
                  {lang === 'ar'
                    ? 'استكشف الفيلا بزاوية 360°'
                    : 'Enter Interactive 360° Villa Tour'}
                </span>
              </button>
              <button
                type="button"
                className="px-4 py-2.5 xyz-glass-dark text-white text-xs uppercase tracking-widest inline-flex items-center gap-2 cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5 text-[#B69A72]" />
                <span>Open High-Resolution Lightbox</span>
              </button>
            </div>
          </div>

          {projectGallery.length > 1 && (
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
              {projectGallery.map((imgUrl, idx) => (
                <button
                  key={`${imgUrl}-${idx}`}
                  type="button"
                  onClick={() => setActiveGalleryIdx(idx)}
                  className={`aspect-[16/10] overflow-hidden border transition-all cursor-pointer ${
                    activeGalleryIdx === idx
                      ? 'border-[#B69A72] ring-2 ring-[#B69A72]/40'
                      : 'border-[#252522]/15 opacity-70 hover:opacity-100'
                  }`}
                >
                  <ResilientImage
                    src={imgUrl}
                    alt={`${selectedProject.title} Plate ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Materials & Finishes Executed + Project Video Walkthrough */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-16 items-start">
          <div className="lg:col-span-6 bg-white border border-[#252522]/10 p-8 space-y-5">
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#B69A72]">
              <Layers className="w-4 h-4" />
              <span>Architectural Materiality</span>
            </div>
            <h2 className="font-editorial text-3xl text-[#252522]">
              Materials & Finishes Specified
            </h2>
            <p className="text-xs text-[#77736D] leading-relaxed">
              Every textile, acoustic panel, and motorized track system is selected to harmonize with UAE natural daylight and ambient climate control.
            </p>
            <ul className="space-y-3 pt-2">
              {(
                selectedProject.materialsUsed || [
                  'Belgian Linen Ripple-Fold Sheers on Recessed Tracks',
                  '3-Pass Acoustic Blackout Lining & Thermal Interlining',
                  'Artisanal Wallcoverings & Fluted Timber Joinery',
                ]
              ).map((mat, i) => (
                <li
                  key={mat}
                  className="flex items-start gap-3 text-sm text-[#252522] pb-3 border-b border-[#252522]/10 last:border-b-0"
                >
                  <span className="font-mono text-xs text-[#B69A72] mt-0.5">
                    0{i + 1}
                  </span>
                  <span>{mat}</span>
                </li>
              ))}
            </ul>
          </div>

          {walkthroughVideoItem && (
            <div className="lg:col-span-6 bg-white border border-[#252522]/10 p-8 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#B69A72]">
                  <Film className="w-4 h-4" />
                  <span>Video Walkthrough</span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedVideo(walkthroughVideoItem)}
                  className="text-xs uppercase tracking-widest text-[#252522] hover:text-[#B69A72] font-semibold cursor-pointer"
                >
                  Expand Cinema Player →
                </button>
              </div>
              <h2 className="font-editorial text-3xl text-[#252522]">
                Motion & Lighting Study
              </h2>
              <SmartVideoCard
                item={walkthroughVideoItem}
                onSelect={setSelectedVideo}
                sizeVariant="grid"
              />
            </div>
          )}
        </div>

        {/* Interactive Before & After Comparison Section */}
        <div className="mb-16">
          <div className="mb-6">
            <p className="text-xs uppercase tracking-widest text-[#B69A72] mb-1">
              Spatial Transformation
            </p>
            <h2 className="font-editorial text-3xl text-[#252522]">
              Interactive Before & After Comparison
            </h2>
          </div>
          <BeforeAfterSlider
            beforeImage={selectedProject.beforeImage}
            afterImage={selectedProject.afterImage}
            beforeLabel="Before — Unfinished Architectural Shell"
            afterLabel={`After — XYZ Specification: ${selectedProject.title}`}
          />
        </div>

        {/* Related Services Executed */}
        {relatedServices.length > 0 && (
          <div className="pt-12 border-t border-[#252522]/10 mb-16">
            <h2 className="font-editorial text-3xl text-[#252522] mb-6">
              Services Delivered on This Project
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {relatedServices.map((srv) => (
                <button
                  key={srv.id}
                  type="button"
                  onClick={() => navigate(`/services/${srv.slug}`)}
                  className="p-5 bg-white border border-[#252522]/10 text-left hover:border-[#B69A72] transition-colors cursor-pointer"
                >
                  <span className="font-mono text-xs text-[#B69A72] block mb-1">
                    {srv.number}.
                  </span>
                  <h3 className="font-editorial text-xl text-[#252522] mb-1">
                    {srv.title}
                  </h3>
                  <span className="text-xs text-[#77736D] inline-flex items-center gap-1">
                    <span>Explore Service</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#B69A72]" />
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Related Projects */}
        {relatedProjects.length > 0 && (
          <div className="pt-12 border-t border-[#252522]/10">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-editorial text-3xl text-[#252522]">
                Related XYZ Portfolio Projects
              </h2>
              <button
                type="button"
                onClick={() => navigate('/quotation')}
                className="px-5 py-2.5 bg-[#252522] text-white text-xs uppercase tracking-widest hover:bg-[#B69A72] transition-colors cursor-pointer"
              >
                Request a Similar Project
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProjects.map((rel) => (
                <article
                  key={rel.id}
                  onClick={() => {
                    setActiveGalleryIdx(0);
                    navigate(`/portfolio/${rel.id}`);
                  }}
                  className="bg-white border border-[#252522]/10 overflow-hidden cursor-pointer group hover:border-[#B69A72] transition-colors"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-[#EAE3D8]">
                    <ResilientImage
                      src={rel.image}
                      alt={rel.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-xs text-[#77736D] mb-1">
                      {rel.location} · {rel.propertyType}
                    </p>
                    <h3 className="font-editorial text-xl text-[#252522] group-hover:text-[#B69A72] transition-colors">
                      {rel.title}
                    </h3>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* Lightbox Modal */}
        {lightboxImage && (
          <div
            onClick={() => setLightboxImage(null)}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-6"
          >
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              className="absolute top-6 right-6 p-3 bg-white/10 text-white hover:bg-white/25 cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
            <div className="max-w-6xl w-full max-h-[85vh] overflow-hidden border border-white/20">
              <ResilientImage
                src={lightboxImage}
                alt={selectedProject.title}
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        )}

        <VideoPortfolioModal
          items={enabledVideos}
          activeItem={selectedVideo}
          onClose={() => setSelectedVideo(null)}
          onSelect={setSelectedVideo}
          onNavigate={navigate}
        />

        <VirtualTour360Modal
          project={tour360Project}
          allVillaProjects={villaProjects}
          onSelectProject={setTour360Project}
          isOpen={Boolean(tour360Project)}
          onClose={() => setTour360Project(null)}
          lang={lang}
          onNavigate={navigate}
        />
      </div>
    );
  }

  // Portfolio Grid View (/portfolio)
  const filteredProjects = projects.filter((p) => {
    const matchesFilter =
      activeFilter === 'All Projects' ||
      p.propertyType.toLowerCase() === activeFilter.toLowerCase() ||
      p.roomCategory.toLowerCase() === activeFilter.toLowerCase() ||
      (activeFilter === 'Residential' &&
        (p.propertyType === 'Villas' ||
          p.propertyType === 'Apartments' ||
          p.propertyType === 'Penthouse' ||
          p.propertyType === 'Residential')) ||
      (activeFilter === 'Commercial' &&
        (p.propertyType === 'Offices' ||
          p.propertyType === 'Hospitality' ||
          p.propertyType === 'Commercial'));

    const matchesSearch =
      !searchQuery.trim() ||
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.style.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.propertyType.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="pt-28 pb-24 px-6 max-w-[1360px] mx-auto">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#B69A72] mb-3">
            {lang === 'ar'
              ? 'معرض المشاريع والدراسات المعمارية — XYZ'
              : 'XYZ Story-Driven Architectural Portfolio'}
          </p>
          <h1 className="font-editorial text-4xl sm:text-6xl text-[#252522]">
            {lang === 'ar'
              ? 'الفلل، البنتهاوس، الشقق والمشاريع التجارية'
              : 'UAE Interior & Fit-Out Case Studies'}
          </h1>
          <p className="text-xs text-[#77736D] mt-2 max-w-2xl">
            Explore our residential villas, penthouses, waterfront apartments, executive offices, and hospitality concepts across Dubai and Abu Dhabi. Conceptual demonstration studies are transparently labeled.
          </p>
        </div>

        {/* Search Input */}
        <div className="flex items-center gap-2 bg-white border border-[#252522]/15 px-4 py-2.5 w-full lg:w-80">
          <Search className="w-4 h-4 text-[#B69A72]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Palm Jumeirah, Penthouse, DIFC..."
            className="w-full text-xs bg-transparent focus:outline-none"
          />
        </div>
      </div>

      {/* Interactive 360° Luxury Villa Virtual Tour Showcase Banner */}
      {villaProjects.length > 0 && (
        <div className="mb-10 bg-[#20211F] text-white border border-[#B69A72]/40 p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 relative overflow-hidden">
          <div className="max-w-2xl relative z-10">
            <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#B69A72] mb-2">
              <Compass className="w-4 h-4 animate-spin" style={{ animationDuration: '14s' }} />
              <span>
                {lang === 'ar'
                  ? 'تجربة الواقع الافتراضي التفاعلية 360 درجة'
                  : 'INTERACTIVE 360° VILLA SPATIAL WALKTHROUGH'}
              </span>
            </div>
            <h2 className="font-editorial text-2xl sm:text-4xl text-white mb-2">
              {lang === 'ar'
                ? 'استكشف فلل دبي وأبوظبي الفاخرة بزاوية 360 درجة'
                : 'Step Inside Our Luxury UAE Villa Commissions in 360°'}
            </h2>
            <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
              {lang === 'ar'
                ? 'تجول بين صالة الاستقبال مزدوجة الارتفاع وجناح النوم الرئيسي والمجلس الرسمي، مع إمكانية تغيير الإضاءة النهارية والمسائية واستكشاف مواصفات الستائر والأخشاب.'
                : 'Pan 360° across 4 interconnected villa zones, simulate Dubai Daylight, Golden Hour, and Evening ambient lighting, and inspect material & motorized curtain specifications in 3D space.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 relative z-10 shrink-0">
            {villaProjects.slice(0, 2).map((vp) => (
              <button
                key={vp.id}
                type="button"
                onClick={() => setTour360Project(vp)}
                className="px-5 py-3 bg-[#B69A72] text-[#141513] hover:bg-white transition-colors text-xs uppercase tracking-widest font-semibold inline-flex items-center gap-2 cursor-pointer"
              >
                <Compass className="w-4 h-4" />
                <span>
                  {lang === 'ar'
                    ? `جولة 360°: ${vp.locationAr}`
                    : `360° Tour: ${vp.location.split(',')[0]}`}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Category Filter Buttons */}
      <div className="flex flex-wrap gap-2 mb-12">
        {filterTabs.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveFilter(tab)}
            className={`px-4 py-2 text-xs font-medium transition-colors cursor-pointer ${
              activeFilter === tab
                ? 'bg-[#252522] text-white'
                : 'bg-[#EAE3D8] text-[#252522] hover:bg-white'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Masonry / Asymmetric Editorial Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-24">
        {filteredProjects.map((project, idx) => {
          const spanClass =
            idx % 3 === 0
              ? 'md:col-span-7'
              : idx % 3 === 1
              ? 'md:col-span-5'
              : 'md:col-span-12 lg:col-span-6';
          const isConceptStudy = project.isConceptDemo !== false;
          const has360Tour = isVillaOr360Eligible(project);

          return (
            <article
              key={project.id}
              onClick={() => {
                setActiveGalleryIdx(0);
                navigate(`/portfolio/${project.id}`);
              }}
              className={`${spanClass} xyz-glass-card overflow-hidden flex flex-col justify-between group cursor-pointer hover:border-[#B69A72] transition-colors`}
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
              <div className="p-7 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#77736D] mb-2">
                    <span>{lang === 'ar' ? project.locationAr : project.location}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.propertyType}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.style}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.completionDate}</span>
                  </div>
                  <h2 className="font-editorial text-2xl sm:text-3xl text-[#252522] mb-2 group-hover:text-[#B69A72] transition-colors">
                    {lang === 'ar' ? project.titleAr : project.title}
                  </h2>
                  <p className="text-sm text-[#77736D] leading-relaxed mb-4">
                    {lang === 'ar' ? project.descriptionAr : project.description}
                  </p>
                  {project.materialsUsed && project.materialsUsed.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {project.materialsUsed.slice(0, 3).map((m) => (
                        <span
                          key={m}
                          className="px-2.5 py-1 bg-[#F6F3ED] text-[#252522] text-[11px] border border-[#252522]/10"
                        >
                          {m}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-[#252522]/10 flex flex-wrap items-center justify-between gap-3 text-xs uppercase tracking-widest font-semibold">
                  <span>Inspect Case Study, Video & Before/After</span>
                  <div className="flex items-center gap-3">
                    {has360Tour && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setTour360Project(project);
                        }}
                        className="px-3 py-1.5 bg-[#20211F] text-[#B69A72] hover:bg-[#B69A72] hover:text-[#141513] transition-colors text-[10px] uppercase tracking-widest inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Compass className="w-3.5 h-3.5" />
                        <span>{lang === 'ar' ? 'افتح جولة 360°' : 'Launch 360°'}</span>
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

      {/* PART 2: PROJECT VIDEO GALLERY SECTION */}
      <section className="pt-16 border-t border-[#252522]/15">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#B69A72] mb-2">
              <Film className="w-4 h-4" />
              <span>XYZ CINEMATIC REELS</span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-5xl text-[#252522]">
              Project Video Gallery
            </h2>
            <p className="text-sm text-[#77736D] mt-2 max-w-2xl">
              Watch architectural motion studies and uploaded project walkthroughs across our UAE portfolio. Click any film card to launch the full-resolution viewer.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {videoCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setVideoCategoryFilter(cat)}
                className={`px-3 py-1.5 text-xs transition-colors cursor-pointer ${
                  videoCategoryFilter === cat
                    ? 'bg-[#252522] text-white'
                    : 'bg-[#EAE3D8] text-[#252522] hover:bg-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVideos.map((videoItem) => (
            <div
              key={videoItem.id}
              className="bg-white border border-[#252522]/10 p-3 flex flex-col justify-between hover:border-[#B69A72] transition-colors"
            >
              <SmartVideoCard
                item={videoItem}
                onSelect={setSelectedVideo}
                sizeVariant="grid"
              />
              <div className="pt-3 px-1 flex items-center justify-between text-xs">
                <span className="text-[#77736D] truncate max-w-[75%]">
                  {videoItem.description}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedVideo(videoItem)}
                  className="text-[#B69A72] uppercase tracking-wider font-semibold hover:underline shrink-0 cursor-pointer"
                >
                  Watch Reel
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <VideoPortfolioModal
        items={enabledVideos}
        activeItem={selectedVideo}
        onClose={() => setSelectedVideo(null)}
        onSelect={setSelectedVideo}
        onNavigate={navigate}
      />

      <VirtualTour360Modal
        project={tour360Project}
        allVillaProjects={villaProjects}
        onSelectProject={setTour360Project}
        isOpen={Boolean(tour360Project)}
        onClose={() => setTour360Project(null)}
        lang={lang}
        onNavigate={navigate}
      />
    </div>
  );
};
