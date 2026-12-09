import React, { useEffect, useRef, useState } from 'react';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Sparkles,
  Gauge,
  Grid,
  Film,
  CheckCircle2,
} from 'lucide-react';
import { VideoPortfolioItem } from '../data/initialData';
import {
  getOrSynthesizeArchitecturalVideoUrl,
  isConceptualDemoVideoUrl,
} from '../lib/architecturalVideoEngine';
import { resolvePersistentMediaUrl } from '../lib/mediaStorage';
import { useApp } from '../context/AppContext';

interface SmartVideoCardProps {
  item: VideoPortfolioItem;
  onSelect: (item: VideoPortfolioItem) => void;
  sizeVariant?: 'marquee' | 'grid';
}

export const SmartVideoCard: React.FC<SmartVideoCardProps> = ({
  item,
  onSelect,
  sizeVariant = 'marquee',
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [resolvedSrc, setResolvedSrc] = useState<string>('');
  const [resolvedPoster, setResolvedPoster] = useState<string>(item.posterUrl);
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const [videoError, setVideoError] = useState<boolean>(false);

  const isDemoMotion = isConceptualDemoVideoUrl(item.videoUrl);

  useEffect(() => {
    let cancelled = false;
    setVideoError(false);
    resolvePersistentMediaUrl(item.posterUrl).then((pUrl) => {
      if (!cancelled && pUrl) {
        setResolvedPoster(pUrl);
      }
    });

    getOrSynthesizeArchitecturalVideoUrl(
      item.id,
      item.videoUrl,
      item.posterUrl,
      item.motionPreset || 'zoom-in'
    ).then((url) => {
      if (!cancelled && url) {
        setResolvedSrc(url);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [item.id, item.videoUrl, item.posterUrl, item.motionPreset]);

  // IntersectionObserver: Play only when visible in viewport, pause when outside
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsVisible(entry.isIntersecting);
        });
      },
      { threshold: 0.12, rootMargin: '60px' }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl || !resolvedSrc || videoError) return;

    if (isVisible) {
      const playPromise = videoEl.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Autoplay policy fallback handled silently since video is muted
        });
      }
    } else {
      videoEl.pause();
    }
  }, [isVisible, resolvedSrc, videoError]);

  const handleVideoError = () => {
    // Graceful fallback if an external or custom video URL becomes inaccessible
    if (!isDemoMotion) {
      getOrSynthesizeArchitecturalVideoUrl(
        `${item.id}-fallback`,
        `demo-video://${item.id}`,
        item.posterUrl,
        item.motionPreset || 'zoom-in'
      ).then((fallbackUrl) => {
        if (fallbackUrl) {
          setResolvedSrc(fallbackUrl);
        } else {
          setVideoError(true);
        }
      });
    } else {
      setVideoError(true);
    }
  };

  const dimensionClasses =
    sizeVariant === 'marquee'
      ? 'w-[196px] h-[110px] sm:w-[238px] sm:h-[134px] md:w-[292px] md:h-[164px] shrink-0'
      : 'w-full aspect-video';

  return (
    <div
      ref={containerRef}
      role="button"
      tabIndex={0}
      aria-label={`Play project video: ${item.title} (${item.category})`}
      onClick={() => onSelect(item)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(item);
        }
      }}
      className={`group relative ${dimensionClasses} rounded-[6px] overflow-hidden bg-[#20211F] border border-[#252522]/15 shadow-sm cursor-pointer select-none transition-all duration-500 ease-out hover:scale-[1.035] hover:z-20 hover:shadow-xl hover:border-[#B69A72] focus:outline-none focus:ring-2 focus:ring-[#B69A72]`}
    >
      {!videoError ? (
        <video
          ref={videoRef}
          src={resolvedSrc || undefined}
          poster={resolvedPoster}
          muted
          loop
          playsInline
          autoPlay
          preload="metadata"
          onError={handleVideoError}
          aria-label={item.altText || item.title}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      ) : (
        <img
          src={resolvedPoster}
          alt={item.altText || item.title}
          loading="lazy"
          className="w-full h-full object-cover"
        />
      )}

      {/* Subtle cinematic dark gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#161715]/90 via-[#161715]/25 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300" />

      {/* Top bar: Category + Distinction between Uploaded Video Footage vs Demo Motion Study */}
      <div className="absolute top-2.5 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
        <div className="flex items-center gap-1.5 max-w-[80%]">
          <span className="inline-block text-[9px] sm:text-[10px] uppercase tracking-[0.18em] text-[#F6F3ED] xyz-glass-dark px-2 py-0.5 rounded-[3px] truncate">
            {item.category}
          </span>
          <span
            className={`hidden md:inline-block text-[8px] uppercase tracking-wider px-1.5 py-0.5 rounded-[2px] ${
              isDemoMotion
                ? 'xyz-glass-dark text-[#EAE3D8]/85'
                : 'bg-[#B69A72] text-[#20211F] font-semibold'
            }`}
          >
            {isDemoMotion ? 'Demo Concept' : 'Real Video'}
          </span>
        </div>
        <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full xyz-glass-dark border border-[#B69A72]/60 text-[#F6F3ED] flex items-center justify-center transition-all duration-300 group-hover:bg-[#B69A72] group-hover:text-[#20211F] group-hover:scale-110">
          <Play className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-current ml-0.5" />
        </span>
      </div>

      {/* Bottom project title & hover reveal subtitle */}
      <div className="absolute bottom-2.5 left-3 right-3 pointer-events-none">
        <h3 className="font-serif text-xs sm:text-sm md:text-[15px] text-[#F6F3ED] font-medium leading-snug tracking-wide line-clamp-1 group-hover:text-[#B69A72] transition-colors">
          {item.title}
        </h3>
        <p className="hidden sm:block text-[10px] text-[#EAE3D8]/75 line-clamp-1 mt-0.5 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          {item.description}
        </p>
      </div>
    </div>
  );
};

interface VideoPortfolioModalProps {
  items: VideoPortfolioItem[];
  activeItem: VideoPortfolioItem | null;
  onClose: () => void;
  onSelect: (item: VideoPortfolioItem) => void;
  onNavigate?: (path: string) => void;
}

export const VideoPortfolioModal: React.FC<VideoPortfolioModalProps> = ({
  items,
  activeItem,
  onClose,
  onSelect,
  onNavigate,
}) => {
  const modalVideoRef = useRef<HTMLVideoElement | null>(null);
  const playerWrapperRef = useRef<HTMLDivElement | null>(null);
  const [resolvedSrc, setResolvedSrc] = useState<string>('');
  const [resolvedPoster, setResolvedPoster] = useState<string>('');
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [isMuted, setIsMuted] = useState<boolean>(true);

  const currentIndex = activeItem ? items.findIndex((i) => i.id === activeItem.id) : -1;

  const handlePrev = () => {
    if (items.length === 0 || currentIndex === -1) return;
    const prevIdx = (currentIndex - 1 + items.length) % items.length;
    onSelect(items[prevIdx]);
  };

  const handleNext = () => {
    if (items.length === 0 || currentIndex === -1) return;
    const nextIdx = (currentIndex + 1) % items.length;
    onSelect(items[nextIdx]);
  };

  useEffect(() => {
    if (!activeItem) return;
    let cancelled = false;
    setIsPlaying(true);

    resolvePersistentMediaUrl(activeItem.posterUrl).then((pUrl) => {
      if (!cancelled) {
        setResolvedPoster(pUrl || activeItem.posterUrl);
      }
    });

    getOrSynthesizeArchitecturalVideoUrl(
      activeItem.id,
      activeItem.videoUrl,
      activeItem.posterUrl,
      activeItem.motionPreset || 'zoom-in'
    ).then((url) => {
      if (!cancelled) {
        setResolvedSrc(url);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [activeItem]);

  useEffect(() => {
    if (!activeItem) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeItem, currentIndex, items]);

  if (!activeItem) return null;

  const isDemoMotion = isConceptualDemoVideoUrl(activeItem.videoUrl);

  const togglePlayPause = () => {
    const v = modalVideoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setIsPlaying(true);
    } else {
      v.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const v = modalVideoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setIsMuted(v.muted);
  };

  const handleFullscreen = () => {
    const wrapper = playerWrapperRef.current;
    if (!wrapper) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else if (wrapper.requestFullscreen) {
      wrapper.requestFullscreen().catch(() => {});
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="xyz-video-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141513]/90 backdrop-blur-md p-4 sm:p-6 md:p-10 animate-fadeIn"
      onClick={onClose}
    >
      <div
        ref={playerWrapperRef}
        className="relative w-full max-w-5xl bg-[#20211F] border border-[#B69A72]/35 rounded-[6px] overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 bg-[#191A18] border-b border-white/10">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#B69A72] font-semibold">
              XYZ — {activeItem.category}
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded-[3px] border border-white/15 text-[#EAE3D8]/80 inline-flex items-center gap-1">
              {isDemoMotion ? (
                <span>Conceptual Architectural Motion Study (Demo)</span>
              ) : (
                <>
                  <CheckCircle2 className="w-3 h-3 text-[#B69A72]" />
                  <span>Uploaded Video Footage</span>
                </>
              )}
            </span>
            <span className="text-xs text-[#77736D]">
              {currentIndex + 1} / {items.length}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close video viewer"
            className="p-1.5 text-[#EAE3D8]/80 hover:text-white hover:bg-white/10 rounded-[4px] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Video stage */}
        <div className="relative aspect-video bg-[#111210] flex items-center justify-center">
          <video
            ref={modalVideoRef}
            src={resolvedSrc || undefined}
            poster={resolvedPoster || activeItem.posterUrl}
            autoPlay
            loop
            muted={isMuted}
            playsInline
            onClick={togglePlayPause}
            className="w-full h-full object-cover cursor-pointer"
          />

          {/* Left / Right project navigation buttons */}
          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous project video"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#20211F]/80 hover:bg-[#B69A72] text-[#F6F3ED] hover:text-[#20211F] border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next project video"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#20211F]/80 hover:bg-[#B69A72] text-[#F6F3ED] hover:text-[#20211F] border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          {/* Custom Video Control Bar with Glassmorphism */}
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between px-4 py-2.5 xyz-glass-dark rounded-[4px]">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={togglePlayPause}
                aria-label={isPlaying ? 'Pause video' : 'Play video'}
                className="flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#F6F3ED] hover:text-[#B69A72] transition-colors cursor-pointer"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                <span>{isPlaying ? 'Pause' : 'Play'}</span>
              </button>

              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
                className="flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#EAE3D8]/80 hover:text-[#B69A72] transition-colors cursor-pointer ml-2"
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                <span className="hidden sm:inline">{isMuted ? 'Muted' : 'Audio On'}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={handleFullscreen}
              aria-label="Toggle fullscreen"
              className="flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#EAE3D8]/80 hover:text-[#B69A72] transition-colors cursor-pointer"
            >
              <Maximize2 className="w-4 h-4" />
              <span className="hidden sm:inline">Fullscreen</span>
            </button>
          </div>
        </div>

        {/* Project Details & CTA Footer */}
        <div className="p-5 sm:p-6 bg-[#20211F] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3
              id="xyz-video-modal-title"
              className="font-serif text-xl sm:text-2xl text-[#F6F3ED] tracking-wide"
            >
              {activeItem.title}
            </h3>
            <p className="text-xs sm:text-sm text-[#EAE3D8]/80 mt-1 max-w-2xl leading-relaxed">
              {activeItem.description}
            </p>
          </div>

          {onNavigate && (
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigate('/booking');
                }}
                className="px-4 py-2.5 bg-[#B69A72] hover:bg-[#a3875f] text-[#20211F] text-xs uppercase tracking-[0.18em] font-semibold transition-colors cursor-pointer"
              >
                Book Similar Design
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

interface VideoPortfolioMarqueeProps {
  onNavigate: (path: string) => void;
}

export const VideoPortfolioMarquee: React.FC<VideoPortfolioMarqueeProps> = ({ onNavigate }) => {
  const { videoPortfolio, lang } = useApp();
  const [selectedVideo, setSelectedVideo] = useState<VideoPortfolioItem | null>(null);
  const [speedMultiplier, setSpeedMultiplier] = useState<'normal' | 'slow' | 'fast'>('normal');
  const [staticMode, setStaticMode] = useState<boolean>(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
      if (mq.matches) {
        setStaticMode(true);
      }
    }
  }, []);

  const enabledVideos = videoPortfolio
    .filter((v) => v.enabled)
    .sort((a, b) => a.sortOrder - b.sortOrder);

  if (enabledVideos.length === 0) return null;

  const ensureLength = (list: VideoPortfolioItem[], minCount = 7): VideoPortfolioItem[] => {
    const result: VideoPortfolioItem[] = [];
    while (result.length < minCount) {
      result.push(...list);
    }
    return result.slice(0, Math.max(minCount, list.length));
  };

  const row1Base = ensureLength(enabledVideos, 7);
  const row2Base = ensureLength(
    [...enabledVideos.slice(3), ...enabledVideos.slice(0, 3)],
    7
  );
  const row3Base = ensureLength(
    [...enabledVideos.slice(6), ...enabledVideos.slice(0, 6)],
    7
  );

  const speedConfig = {
    normal: { r1: '48s', r2: '58s', r3: '68s' },
    slow: { r1: '62s', r2: '72s', r3: '82s' },
    fast: { r1: '38s', r2: '46s', r3: '54s' },
  }[speedMultiplier];

  return (
    <section
      aria-labelledby="art-of-transformation-heading"
      className="relative py-16 sm:py-24 bg-[#F6F3ED] border-b border-[#252522]/10 overflow-hidden"
    >
      {/* Editorial Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 sm:mb-12">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-[#B69A72] font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>
              {lang === 'ar' ? 'فن التحول المعماري — XYZ' : 'THE ART OF TRANSFORMATION'}
            </span>
          </div>

          <div className="w-16 h-[1px] bg-[#B69A72] mb-5" />

          <h2
            id="art-of-transformation-heading"
            className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#252522] tracking-tight leading-[1.15]"
          >
            {lang === 'ar'
              ? 'مساحات تتحدث. وتصاميم تلهم.'
              : 'Spaces That Speak. Designs That Inspire.'}
          </h2>

          <p className="mt-4 text-sm sm:text-base text-[#77736D] leading-relaxed max-w-2xl">
            {lang === 'ar'
              ? 'استكشف مجموعة من التصميمات الداخلية المدروسة والمفروشات المفصلة والتحولات المعمارية. كل مساحة تروي قصة مختلفة.'
              : 'Explore a collection of thoughtfully designed interiors, bespoke furnishings and architectural transformations. Every space tells a different story.'}
          </p>

          {/* Subtle Marquee Speed & Accessibility Controls with Glassmorphism */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-xs text-[#77736D]">
            <div className="inline-flex items-center gap-1.5 xyz-glass-card px-3 py-1.5 rounded-[4px]">
              <Gauge className="w-3.5 h-3.5 text-[#B69A72]" />
              <span className="uppercase tracking-widest text-[10px] text-[#252522] font-medium mr-1">
                Reel Speed:
              </span>
              {(['slow', 'normal', 'fast'] as const).map((spd) => (
                <button
                  key={spd}
                  type="button"
                  onClick={() => {
                    setStaticMode(false);
                    setSpeedMultiplier(spd);
                  }}
                  className={`px-2 py-0.5 text-[10px] uppercase tracking-wider rounded-[3px] transition-colors cursor-pointer ${
                    !staticMode && speedMultiplier === spd
                      ? 'bg-[#252522] text-[#F6F3ED]'
                      : 'text-[#77736D] hover:text-[#252522]'
                  }`}
                >
                  {spd}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setStaticMode((prev) => !prev)}
              className="inline-flex items-center gap-1.5 xyz-glass-card px-3 py-1.5 rounded-[4px] text-[10px] uppercase tracking-widest text-[#252522] transition-colors cursor-pointer"
            >
              {staticMode ? (
                <>
                  <Film className="w-3.5 h-3.5 text-[#B69A72]" />
                  <span>Resume Motion Strip</span>
                </>
              ) : (
                <>
                  <Grid className="w-3.5 h-3.5 text-[#B69A72]" />
                  <span>Static Grid View</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Moving Video Portfolio Rows OR Static Grid fallback */}
      {staticMode ? (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {enabledVideos.map((item) => (
              <SmartVideoCard
                key={item.id}
                item={item}
                onSelect={setSelectedVideo}
                sizeVariant="grid"
              />
            ))}
          </div>
        </div>
      ) : (
        <div className="relative w-full space-y-3.5 sm:space-y-4" dir="ltr">
          {/* Soft Left & Right Edge Gradient Masks */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 md:w-32 z-10 bg-gradient-to-r from-[#F6F3ED] via-[#F6F3ED]/70 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 md:w-32 z-10 bg-gradient-to-l from-[#F6F3ED] via-[#F6F3ED]/70 to-transparent"
          />

          {/* ROW 1: Continuous Right to Left */}
          <div className="xyz-marquee-row overflow-hidden py-1">
            <div
              className="xyz-marquee-track-rtl gap-3.5 sm:gap-4 pr-3.5 sm:pr-4"
              style={{ '--marquee-duration': speedConfig.r1 } as React.CSSProperties}
            >
              {[...row1Base, ...row1Base].map((item, idx) => (
                <SmartVideoCard
                  key={`r1-${item.id}-${idx}`}
                  item={item}
                  onSelect={setSelectedVideo}
                />
              ))}
            </div>
          </div>

          {/* ROW 2: Continuous Left to Right */}
          <div className="xyz-marquee-row overflow-hidden py-1">
            <div
              className="xyz-marquee-track-ltr gap-3.5 sm:gap-4 pr-3.5 sm:pr-4"
              style={{ '--marquee-duration': speedConfig.r2 } as React.CSSProperties}
            >
              {[...row2Base, ...row2Base].map((item, idx) => (
                <SmartVideoCard
                  key={`r2-${item.id}-${idx}`}
                  item={item}
                  onSelect={setSelectedVideo}
                />
              ))}
            </div>
          </div>

          {/* ROW 3: Continuous Right to Left (Desktop & Tablet) */}
          <div className="xyz-marquee-row hidden sm:block overflow-hidden py-1">
            <div
              className="xyz-marquee-track-rtl gap-3.5 sm:gap-4 pr-3.5 sm:pr-4"
              style={{ '--marquee-duration': speedConfig.r3 } as React.CSSProperties}
            >
              {[...row3Base, ...row3Base].map((item, idx) => (
                <SmartVideoCard
                  key={`r3-${item.id}-${idx}`}
                  item={item}
                  onSelect={setSelectedVideo}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* CTA Button Below the Video Strip */}
      <div className="mt-10 sm:mt-12 text-center px-4">
        <button
          type="button"
          onClick={() => onNavigate('/portfolio')}
          className="inline-flex items-center gap-3 px-8 py-4 bg-[#252522] hover:bg-[#B69A72] text-[#F6F3ED] hover:text-[#20211F] text-xs uppercase tracking-[0.22em] font-semibold transition-all duration-300 cursor-pointer group"
        >
          <span>{lang === 'ar' ? 'استكشف جميع المشاريع' : 'Explore All Projects'}</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </button>
      </div>

      {/* Fullscreen / Large Interactive Video Modal Viewer */}
      <VideoPortfolioModal
        items={enabledVideos}
        activeItem={selectedVideo}
        onClose={() => setSelectedVideo(null)}
        onSelect={setSelectedVideo}
        onNavigate={onNavigate}
      />
    </section>
  );
};
