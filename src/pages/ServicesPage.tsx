import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Film,
  HelpCircle,
  PhoneCall,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PROCESS_STEPS, VideoPortfolioItem } from '../data/initialData';
import { ResilientImage } from '../components/ResilientImage';
import { SmartVideoCard, VideoPortfolioModal } from '../components/VideoPortfolioMarquee';

export const ServicesPage: React.FC = () => {
  const { lang, currentPath, navigate, services, projects, videoPortfolio, settings } =
    useApp();

  const [selectedVideo, setSelectedVideo] = useState<VideoPortfolioItem | null>(null);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const basePath = currentPath.split('?')[0];
  const slug = basePath.startsWith('/services/')
    ? basePath.replace('/services/', '').split('?')[0]
    : null;

  const selectedService = slug ? services.find((s) => s.slug === slug) : null;

  // Individual Service Detail Page (/services/:slug)
  if (selectedService) {
    const relatedProjects = projects.filter((p) =>
      p.services.includes(selectedService.slug)
    );
    const otherServices = services
      .filter((s) => s.id !== selectedService.id)
      .slice(0, 4);

    const enabledVideos = videoPortfolio
      .filter((v) => v.enabled)
      .sort((a, b) => a.sortOrder - b.sortOrder);

    const serviceVideoItem: VideoPortfolioItem =
      enabledVideos.find(
        (v) =>
          v.category.toLowerCase().includes(selectedService.title.split(' ')[0].toLowerCase()) ||
          v.title.toLowerCase().includes(selectedService.title.split(' ')[0].toLowerCase())
      ) || {
        id: `srv-video-${selectedService.id}`,
        title: `${selectedService.title} — Architectural Motion Walkthrough`,
        titleAr: selectedService.titleAr,
        category: selectedService.title,
        description: selectedService.fullIntro,
        descriptionAr: selectedService.fullIntroAr,
        videoUrl: `demo-video://${selectedService.slug}`,
        posterUrl: selectedService.image,
        featured: true,
        enabled: true,
        sortOrder: 1,
        altText: selectedService.title,
        motionPreset: 'zoom-in',
      };

    return (
      <div className="pt-20">
        {/* 1. Premium Hero Banner with Glass Content Overlay */}
        <section className="relative py-24 px-6 bg-[#20211F] text-white overflow-hidden">
          <div className="absolute inset-0 opacity-45">
            <ResilientImage
              src={selectedService.image}
              alt={selectedService.title}
              priority
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/50 to-black/35" />
          </div>

          <div className="relative z-10 max-w-[1360px] mx-auto">
            <div className="xyz-glass-dark p-8 md:p-12 max-w-4xl">
              <button
                type="button"
                onClick={() => navigate('/services')}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#B69A72] mb-6 hover:underline cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>{lang === 'ar' ? 'جميع الخدمات' : 'All Interior Design Services'}</span>
              </button>

              <p className="text-xs uppercase tracking-[0.2em] text-[#EAE3D8]/85 mb-3">
                Service {selectedService.number} · Dubai & UAE Turnkey Execution
              </p>
              <h1 className="font-editorial text-4xl sm:text-6xl text-white mb-5">
                {lang === 'ar' ? selectedService.titleAr : selectedService.title}
              </h1>
              <p className="text-base sm:text-lg text-[#EAE3D8]/90 max-w-2xl mb-8 leading-relaxed">
                {lang === 'ar' ? selectedService.shortDescAr : selectedService.shortDesc}
              </p>
              <div className="flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() =>
                    navigate(
                      `/booking?service=${encodeURIComponent(selectedService.title)}`
                    )
                  }
                  className="px-7 py-3.5 bg-[#B69A72] text-white text-xs uppercase tracking-widest font-semibold hover:bg-white hover:text-[#20211F] transition-colors cursor-pointer"
                >
                  Book Complimentary Site Visit for {selectedService.title}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    navigate(
                      `/quotation?service=${encodeURIComponent(selectedService.title)}`
                    )
                  }
                  className="px-7 py-3.5 xyz-glass-gold text-white text-xs uppercase tracking-widest hover:bg-white hover:text-[#20211F] transition-colors cursor-pointer"
                >
                  Request Custom Quotation
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 2, 3, 4, 5: Service Introduction, Benefits, Playable Video Study, Styles & Material Options */}
        <section className="py-20 px-6 max-w-[1360px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7 space-y-10">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#B69A72] mb-2">
                  Architectural Overview
                </p>
                <h2 className="font-editorial text-3xl sm:text-4xl text-[#252522] mb-4">
                  Bespoke Engineering & Material Curation
                </h2>
                <p className="text-base text-[#77736D] leading-relaxed">
                  {lang === 'ar' ? selectedService.fullIntroAr : selectedService.fullIntro}
                </p>
              </div>

              {/* Playable Architectural Motion Study / Video Walkthrough */}
              <div className="xyz-glass-card p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#B69A72]">
                    <Film className="w-4 h-4" />
                    <span>Interactive Service Video Walkthrough</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedVideo(serviceVideoItem)}
                    className="text-xs uppercase tracking-widest text-[#252522] font-semibold hover:text-[#B69A72] cursor-pointer"
                  >
                    Expand Cinema Viewer →
                  </button>
                </div>
                <SmartVideoCard
                  item={serviceVideoItem}
                  onSelect={setSelectedVideo}
                  sizeVariant="grid"
                />
              </div>

              <div>
                <h3 className="font-editorial text-2xl text-[#252522] mb-4">
                  Key Service Benefits
                </h3>
                <div className="space-y-3">
                  {(lang === 'ar'
                    ? selectedService.benefitsAr
                    : selectedService.benefits
                  ).map((b, i) => (
                    <div
                      key={i}
                      className="p-4 xyz-glass-card flex items-start gap-3"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#B69A72] shrink-0 mt-1" />
                      <span className="text-sm text-[#252522] leading-relaxed">{b}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="xyz-glass-card p-7">
                <p className="text-xs uppercase tracking-widest text-[#B69A72] mb-2">
                  Design Directions
                </p>
                <h3 className="font-editorial text-2xl mb-4">
                  Available Styles & Solutions
                </h3>
                <ul className="space-y-2 text-sm text-[#77736D]">
                  {selectedService.styles.map((st) => (
                    <li key={st}>· {st}</li>
                  ))}
                </ul>

                <div className="mt-6 pt-6 border-t border-[#252522]/10">
                  <p className="text-xs uppercase tracking-widest text-[#B69A72] mb-2">
                    Signature Palette
                  </p>
                  <h4 className="font-editorial text-xl mb-3">
                    Curated Materials & Hardware
                  </h4>
                  <ul className="space-y-2 text-sm text-[#77736D]">
                    {selectedService.materials.map((mat) => (
                      <li key={mat}>· {mat}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="xyz-glass-dark text-white p-7">
                <p className="text-xs uppercase tracking-widest text-[#B69A72] mb-2">
                  Direct Concierge
                </p>
                <h3 className="font-editorial text-2xl mb-2">
                  Speak With a Senior Interior Architect
                </h3>
                <p className="text-xs text-[#EAE3D8]/80 mb-5">
                  Arrange an on-site laser survey or visit our Dubai Design District studio.
                </p>
                <div className="space-y-2 text-xs text-[#EAE3D8] mb-5">
                  <p className="flex items-center gap-2">
                    <PhoneCall className="w-3.5 h-3.5 text-[#B69A72]" />
                    <span>{settings.phoneDisplay}</span>
                  </p>
                  <p>Email: {settings.contactEmail}</p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    navigate(
                      `/booking?service=${encodeURIComponent(selectedService.title)}`
                    )
                  }
                  className="w-full py-3 bg-[#B69A72] text-white text-xs uppercase tracking-widest font-semibold hover:bg-white hover:text-[#20211F] transition-colors cursor-pointer"
                >
                  Schedule {selectedService.title} Consultation
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 6 & 7: Related Completed Projects */}
        <section className="py-16 px-6 bg-[#EAE3D8] border-y border-[#252522]/10">
          <div className="max-w-[1360px] mx-auto">
            <h2 className="font-editorial text-3xl text-[#252522] mb-8">
              Completed UAE Commissions Featuring {selectedService.title}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {(relatedProjects.length ? relatedProjects : projects.slice(0, 3)).map(
                (proj) => (
                  <div
                    key={proj.id}
                    onClick={() => navigate(`/portfolio/${proj.id}`)}
                    className="xyz-glass-card overflow-hidden cursor-pointer group"
                  >
                    <div className="aspect-[16/10] overflow-hidden">
                      <ResilientImage
                        src={proj.image}
                        alt={proj.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-5">
                      <p className="text-xs text-[#77736D] mb-1">
                        {proj.location} · {proj.completionDate}
                      </p>
                      <h3 className="font-editorial text-xl text-[#252522] group-hover:text-[#B69A72]">
                        {proj.title}
                      </h3>
                    </div>
                  </div>
                )
              )}
            </div>
          </div>
        </section>

        {/* 8: Service Process */}
        <section className="py-16 px-6 max-w-[1360px] mx-auto">
          <h2 className="font-editorial text-3xl text-[#252522] mb-8">
            Execution & Installation Workflow
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROCESS_STEPS.slice(0, 4).map((step) => (
              <div
                key={step.num}
                className="xyz-glass-card p-6"
              >
                <span className="font-mono text-xs text-[#B69A72] block mb-2">
                  {step.num}.
                </span>
                <h3 className="font-editorial text-xl mb-2">{step.title}</h3>
                <p className="text-xs text-[#77736D] leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 9: Service-Specific FAQs */}
        {selectedService.faqs && selectedService.faqs.length > 0 && (
          <section className="py-16 px-6 max-w-[1360px] mx-auto border-t border-[#252522]/10">
            <div className="max-w-4xl">
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#B69A72] mb-2">
                <HelpCircle className="w-4 h-4" />
                <span>Technical Advisory & FAQs</span>
              </div>
              <h2 className="font-editorial text-3xl text-[#252522] mb-6">
                Frequently Asked Questions — {selectedService.title}
              </h2>
              <div className="space-y-3">
                {selectedService.faqs.map((faq, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <div key={idx} className="xyz-glass-card overflow-hidden">
                      <button
                        type="button"
                        onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                        className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                      >
                        <span className="font-editorial text-xl text-[#252522]">
                          {lang === 'ar' ? faq.qAr : faq.q}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#B69A72] shrink-0 transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-5 pt-1 text-sm text-[#77736D] leading-relaxed border-t border-[#252522]/10">
                          {lang === 'ar' ? faq.aAr : faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* 10: Related Services */}
        <section className="py-16 px-6 max-w-[1360px] mx-auto border-t border-[#252522]/10">
          <h2 className="font-editorial text-3xl text-[#252522] mb-8">
            Complementary Atelier Services
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {otherServices.map((srv) => (
              <button
                key={srv.id}
                type="button"
                onClick={() => navigate(`/services/${srv.slug}`)}
                className="p-6 xyz-glass-card text-left hover:border-[#B69A72] transition-colors cursor-pointer"
              >
                <span className="font-mono text-xs text-[#B69A72] block mb-2">
                  {srv.number}.
                </span>
                <h3 className="font-editorial text-xl text-[#252522] mb-2">
                  {srv.title}
                </h3>
                <p className="text-xs text-[#77736D] line-clamp-2 mb-4">
                  {srv.shortDesc}
                </p>
                <span className="inline-flex items-center gap-1 text-xs uppercase tracking-widest text-[#B69A72]">
                  <span>Inspect</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </button>
            ))}
          </div>
        </section>

        <VideoPortfolioModal
          items={[serviceVideoItem, ...enabledVideos]}
          activeItem={selectedVideo}
          onClose={() => setSelectedVideo(null)}
          onSelect={setSelectedVideo}
          onNavigate={navigate}
        />
      </div>
    );
  }

  // Services Directory Page (/services)
  return (
    <div className="pt-28 pb-24 px-6 max-w-[1360px] mx-auto">
      <div className="max-w-3xl mb-14">
        <p className="text-xs uppercase tracking-[0.2em] text-[#B69A72] mb-3">
          {lang === 'ar' ? 'دليل الخدمات المعمارية' : 'Dubai & UAE Turnkey Studio'}
        </p>
        <h1 className="font-editorial text-4xl sm:text-6xl text-[#252522] mb-4">
          {lang === 'ar'
            ? 'خدمات التصميم الداخلي والتشطيبات الفاخرة'
            : 'Interior Architecture & Fit-Out Services'}
        </h1>
        <p className="text-base text-[#77736D] leading-relaxed">
          Select any specialized discipline below to explore material options, architectural specifications, video walkthroughs, FAQs, completed UAE case studies, and consultation booking.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {services.map((service) => (
          <article
            key={service.id}
            onClick={() => navigate(`/services/${service.slug}`)}
            className="xyz-glass-card overflow-hidden flex flex-col justify-between group cursor-pointer hover:border-[#B69A72] transition-all"
          >
            <div className="aspect-[16/9] overflow-hidden relative">
              <ResilientImage
                src={service.image}
                alt={service.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute top-3 left-3 xyz-glass-dark text-white px-2.5 py-1 text-[10px] uppercase tracking-widest">
                Service {service.number}
              </span>
            </div>
            <div className="p-8 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-xs text-[#77736D] mb-2">
                  <span>{service.number}.</span>
                  <span className="mx-1.5">·</span>
                  <span>{service.styles.slice(0, 2).join(' · ')}</span>
                </p>
                <h2 className="font-editorial text-3xl text-[#252522] mb-3 group-hover:text-[#B69A72]">
                  {lang === 'ar' ? service.titleAr : service.title}
                </h2>
                <p className="text-sm text-[#77736D] leading-relaxed mb-6">
                  {lang === 'ar' ? service.fullIntroAr : service.fullIntro}
                </p>
              </div>
              <div className="pt-4 border-t border-[#252522]/10 flex items-center justify-between text-xs uppercase tracking-widest font-semibold">
                <span>Open Dedicated Service Page</span>
                <ArrowUpRight className="w-4 h-4 text-[#B69A72]" />
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
