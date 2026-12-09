import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Compass,
  Eye,
  Layers,
  Maximize2,
  Minimize2,
  Moon,
  Move,
  Pause,
  Play,
  RotateCcw,
  Ruler,
  Sliders,
  Sparkles,
  Sun,
  Sunrise,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { GENERATED_IMAGES, PortfolioProjectItem } from '../data/initialData';
import { Language } from '../context/AppContext';
import { resolvePersistentMediaUrl } from '../lib/mediaStorage';

export interface TourHotspot {
  id: string;
  yaw: number; // -180 to 180 degrees
  pitch: number; // -30 to 30 degrees
  kind: 'material' | 'portal' | 'dimension';
  title: string;
  titleAr: string;
  category: string;
  specification: string;
  specificationAr: string;
  metricLabel: string;
  targetRoomId?: string;
  catalogueLink?: string;
}

export interface TourDimensionLine {
  id: string;
  yaw: number;
  pitch: number;
  label: string;
  labelAr: string;
  value: string;
}

export interface TourRoomNode {
  id: string;
  code: string;
  name: string;
  nameAr: string;
  subtitle: string;
  subtitleAr: string;
  imageUrl: string;
  alternateDraperyImageUrl?: string;
  floorplanX: number; // percentage 0..100 on mini-map
  floorplanY: number; // percentage 0..100 on mini-map
  defaultYaw: number;
  ceilingHeightLabel: string;
  acousticsRatingLabel: string;
  hotspots: TourHotspot[];
  dimensions: TourDimensionLine[];
}

type LightingMode = 'daylight' | 'golden' | 'evening';
type DraperyState = 'open-sheer' | 'solar-filter' | 'blackout-closed';

interface VirtualTour360ModalProps {
  project: PortfolioProjectItem | null;
  allVillaProjects?: PortfolioProjectItem[];
  onSelectProject?: (project: PortfolioProjectItem) => void;
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  onNavigate: (path: string) => void;
}

function normalizeYaw(deg: number): number {
  let d = (deg + 180) % 360;
  if (d < 0) d += 360;
  return d - 180;
}

function buildVillaTourRooms(project: PortfolioProjectItem): TourRoomNode[] {
  const isPalm = project.id.includes('palm');
  const isEmiratesHills =
    project.id.includes('emirates') || project.propertyType === 'Villas';

  const primaryReceptionImg =
    project.afterImage || project.image || GENERATED_IMAGES.heroVilla;

  return [
    {
      id: 'room-reception',
      code: '01',
      name: isPalm
        ? 'Double-Height Waterfront Reception Salon'
        : 'Grand Villa Reception & Formal Living Hall',
      nameAr: isPalm
        ? 'صالة الاستقبال المطلة على الواجهة البحرية مزدوجة الارتفاع'
        : 'صالة الاستقبال والمعيشة الرئيسية في الفيلا',
      subtitle: '6.5m Recessed Motorized Ripple-Fold Drapery & Bespoke Bouclé Lounge',
      subtitleAr: 'ستائر ويف كهربائية بارتفاع 6.5 متر وكنب بوكليه إيطالي مفصل',
      imageUrl: primaryReceptionImg,
      alternateDraperyImageUrl: GENERATED_IMAGES.curtainsWave,
      floorplanX: 28,
      floorplanY: 36,
      defaultYaw: 0,
      ceilingHeightLabel: '6.50m Double-Height Glazing',
      acousticsRatingLabel: 'RT60 0.42s · Whisper-Quiet Somfy KNX',
      dimensions: [
        {
          id: 'dim-drop',
          yaw: -38,
          pitch: 18,
          label: 'Motorized Curtain Drop Height',
          labelAr: 'ارتفاع سقوط الستائر الكهربائية',
          value: '6,500 mm (Laser Verified)',
        },
        {
          id: 'dim-pocket',
          yaw: -14,
          pitch: 24,
          label: 'Recessed Gypsum Dual-Track Pocket',
          labelAr: 'عمق تجويف الجبس للمسار المزدوج',
          value: '220 mm × 160 mm',
        },
        {
          id: 'dim-sofa',
          yaw: 24,
          pitch: -14,
          label: 'Bespoke Curved Bouclé Sofa Arc',
          labelAr: 'نصف قطر الكنب المنحني المفصل',
          value: '5,200 mm Continuous Radius',
        },
      ],
      hotspots: [
        {
          id: 'hs-drapery-track',
          yaw: -42,
          pitch: 12,
          kind: 'material',
          title: 'Lumina 320cm Belgian Linen Wave Sheers',
          titleAr: 'ستائر شيفون كتان بلجيكي بنظام ويف (Lumina 320cm)',
          category: 'Motorized Window Architecture',
          specification:
            'Recessed ceiling pocket track with Somfy Glydea Ultra RTS/KNX whisper motorization and UV-stabilized open-weave linen.',
          specificationAr:
            'مسار سقف مخفي مع محرك سومفي فائق الهدوء وقماش كتان بلجيكي مقاوم لأشعة الشمس.',
          metricLabel: 'Solar Glare Reduction: 74% · Acoustic NRC 0.55',
          catalogueLink: '/catalogue?category=curtains',
        },
        {
          id: 'hs-boucle-sofa',
          yaw: 18,
          pitch: -10,
          kind: 'material',
          title: 'Serpentine Curved Italian Bouclé Sofa',
          titleAr: 'كنب سيربنتين المنحني بقماش البوكليه الإيطالي',
          category: 'Bespoke Villa Furniture',
          specification:
            'Kiln-dried beech hardwood frame sculpted to a 5.2-meter radius, upholstered in stain-protected alabaster wool-cotton bouclé.',
          specificationAr:
            'هيكل خشب زان مجفف منحني بطول 5.2 متر ومنجد بقماش بوكليه صوف وقطن معالج ضد البقع.',
          metricLabel: 'Martindale Abrasion: 85,000 Rubs · Custom Radius',
          catalogueLink: '/catalogue?category=flooring-furniture',
        },
        {
          id: 'hs-oak-parquet',
          yaw: 68,
          pitch: -18,
          kind: 'material',
          title: 'Versailles Prime European Oak Herringbone',
          titleAr: 'باركيه بلوط أوروبي طبيعي بنمط هيرينغبون',
          category: 'Architectural Flooring',
          specification:
            'Multi-ply climate-stabilized engineered oak finished with raw UV-cured matte oil for UAE humidity & underfloor cooling stability.',
          specificationAr:
            'خشب بلوط أوروبي هندسي معالج لتحمل تغيرات الرطوبة والتكييف في الإمارات بتشطيب مطفي طبيعي.',
          metricLabel: '4mm Wear Layer · Low-VOC Matte Oil',
          catalogueLink: '/catalogue?category=flooring-furniture',
        },
        {
          id: 'portal-to-master',
          yaw: 115,
          pitch: -2,
          kind: 'portal',
          title: 'Enter Master Suite Sanctuary',
          titleAr: 'الانتقال إلى جناح النوم الرئيسي',
          category: 'Spatial Waypoint',
          specification:
            'Move into the private upper-level master bedroom & acoustic blackout gallery.',
          specificationAr: 'استكشف جناح النوم الرئيسي المزود بستائر التعتيم الصوتي.',
          metricLabel: 'Zone 02 →',
          targetRoomId: 'room-master-suite',
        },
      ],
    },
    {
      id: 'room-master-suite',
      code: '02',
      name: 'Master Suite & Acoustic Blackout Sanctuary',
      nameAr: 'جناح النوم الرئيسي ومنظومة التعتيم الصوتي',
      subtitle: 'Dual-Track 100% Thermal Blackout Velvet + Daytime Silk-Linen Voile',
      subtitleAr: 'مسار مزدوج يجمع بين مخمل التعتيم الكامل وشيفون الحرير والكتان النهاري',
      imageUrl: GENERATED_IMAGES.masterBedroom,
      alternateDraperyImageUrl: GENERATED_IMAGES.curtainsPinchPleat,
      floorplanX: 72,
      floorplanY: 30,
      defaultYaw: -10,
      ceilingHeightLabel: '3.80m Coffered Acoustic Ceiling',
      acousticsRatingLabel: '38 dB Exterior Sound Attenuation · Zero Light Leak',
      dimensions: [
        {
          id: 'dim-master-window',
          yaw: -30,
          pitch: 14,
          label: 'Full-Wall Dual Curtain Span',
          labelAr: 'عرض واجهة الستائر المزدوجة',
          value: '7,400 mm × 3,800 mm',
        },
        {
          id: 'dim-headboard',
          yaw: 26,
          pitch: 2,
          label: 'Bespoke Acoustic Suede Wall Panel',
          labelAr: 'لوح الجدار المنجد العازل للصوت',
          value: '4,600 mm Custom Joinery',
        },
      ],
      hotspots: [
        {
          id: 'hs-blackout-velvet',
          yaw: -35,
          pitch: 8,
          kind: 'material',
          title: 'Sovereign 3-Pass Thermal Blackout Drapery',
          titleAr: 'ستائر بلاك أوت مخملية عازلة للحرارة والصوت بنسبة 100%',
          category: 'Master Suite Drapery',
          specification:
            'Hand-sewn triple pinch pleat matte velvet with 3-pass zero-light blackout lining and side light-trap returns.',
          specificationAr:
            'خياطة يدوية بثنيات ثلاثية مع بطانة تعتيم ثلاثية الطبقات لمنع تسرب الضوء والحرارة تماماً.',
          metricLabel: '100% Light Blockout · -4.2°C Thermal Gain Reduction',
          catalogueLink: '/catalogue?category=curtains',
        },
        {
          id: 'hs-acoustic-headboard',
          yaw: 28,
          pitch: -4,
          kind: 'material',
          title: 'Upholstered Suede & Raw Silk Wall Panelling',
          titleAr: 'تكسيات جدارية من الشامواه والحرير الطبيعي العازل للصوت',
          category: 'Wall Treatments',
          specification:
            'Bespoke acoustic wall upholstery with brass shadow-gap inlays and high-density sound-absorbing core.',
          specificationAr:
            'ألواح جدارية منجدة حسب الطلب مع فواصل نحاسية وحشوة داخلية عالية الكثافة لامتصاص الصدى.',
          metricLabel: 'Acoustic Absorption: Class B · Flame Retardant',
          catalogueLink: '/catalogue?category=wallpaper',
        },
        {
          id: 'portal-to-kitchen',
          yaw: -120,
          pitch: -5,
          kind: 'portal',
          title: 'Enter Travertine Culinary Pavilion',
          titleAr: 'الانتقال إلى جناح المطبخ وصالة الطعام',
          category: 'Spatial Waypoint',
          specification:
            'Inspect the monolithic Roman travertine island and tailored Roman window blinds.',
          specificationAr: 'استكشف جزيرة الترافرتين الروماني والستائر الرومانية المفصلة.',
          metricLabel: 'Zone 03 →',
          targetRoomId: 'room-culinary-pavilion',
        },
      ],
    },
    {
      id: 'room-culinary-pavilion',
      code: '03',
      name: 'Monolithic Travertine Culinary & Dining Pavilion',
      nameAr: 'صالة الطعام والمطبخ المعماري بحجر الترافرتين',
      subtitle: 'Honed Navona Travertine Island, Fluted Walnut Joinery & Roman Blinds',
      subtitleAr: 'جزيرة من حجر الترافرتين الطبيعي، خزائن جوز أمريكي مضلعة وستائر رومانية',
      imageUrl: GENERATED_IMAGES.architecturalKitchen,
      alternateDraperyImageUrl: GENERATED_IMAGES.blindsRoman,
      floorplanX: 68,
      floorplanY: 72,
      defaultYaw: 15,
      ceilingHeightLabel: '4.10m Architectural Soffit',
      acousticsRatingLabel: 'Fluted Walnut Sound Diffusers · UV Solar Control',
      dimensions: [
        {
          id: 'dim-island',
          yaw: 30,
          pitch: -16,
          label: 'Monolithic Roman Travertine Island',
          labelAr: 'جزيرة حجر الترافرتين الروماني',
          value: '4,200 mm × 1,350 mm Mitred',
        },
        {
          id: 'dim-roman',
          yaw: -22,
          pitch: 14,
          label: 'Recessed Tailored Roman Blind Bay',
          labelAr: 'نافذة الستائر الرومانية المفصلة',
          value: '2,850 mm × 2,600 mm',
        },
      ],
      hotspots: [
        {
          id: 'hs-roman-blinds',
          yaw: -25,
          pitch: 12,
          kind: 'material',
          title: 'Architectural Tailored Linen Roman Blinds',
          titleAr: 'ستائر رومانية معمارية مفصلة من الكتان الطبيعي',
          category: 'Bespoke Blinds',
          specification:
            'Concealed fiberglass batten structure with precision chain-drive or Somfy battery-motor lift.',
          specificationAr:
            'هيكل داخلي مخفي يضمن طيات أفقية متناسقة مع إمكانية التشغيل اليدوي السلس أو الكهربائي.',
          metricLabel: 'Moisture & UV Resistant · Custom Recess Fit',
          catalogueLink: '/catalogue?category=blinds',
        },
        {
          id: 'hs-travertine-joinery',
          yaw: 35,
          pitch: -14,
          kind: 'material',
          title: 'Honed Navona Travertine & Fluted Walnut',
          titleAr: 'حجر ترافرتين نافونا مصقول مع خشب الجوز الأمريكي المضلع',
          category: 'Interior Fit-Out & Joinery',
          specification:
            'Mitred 45-degree stone waterfall edges paired with crown-cut American walnut cabinetry and integrated LED grazing.',
          specificationAr:
            'حواف حجرية مشطوفة بزاوية 45 درجة مع خزائن من خشب الجوز الأمريكي وإضاءة مخفية دافئة.',
          metricLabel: 'Heat & Stain Sealed Stone · Soft-Close Hardware',
          catalogueLink: '/services/interior-fit-out',
        },
        {
          id: 'portal-to-majlis',
          yaw: 132,
          pitch: -3,
          kind: 'portal',
          title: 'Enter Formal Majlis & Silk Wall Gallery',
          titleAr: 'الانتقال إلى المجلس الرسمي ومعرض الجدران الحريرية',
          category: 'Spatial Waypoint',
          specification:
            'Experience the formal guest majlis with gold-leaf silk wallpaper & wool-silk carpets.',
          specificationAr:
            'استكشف المجلس الرسمي المكسو بورق الجدران الحريري وسجاد الصوف والحرير.',
          metricLabel: 'Zone 04 →',
          targetRoomId: 'room-majlis-gallery',
        },
      ],
    },
    {
      id: 'room-majlis-gallery',
      code: '04',
      name: isEmiratesHills
        ? 'Formal Majlis Salon & Silk Wallcovering Gallery'
        : 'Private Lounge & Acoustic Wall Panelling Suite',
      nameAr: 'المجلس الرسمي وصالة تكسيات الحرير الطبيعي',
      subtitle: 'Hand-Embossed Raw Silk Wallcovering & New Zealand Wool-Silk Carpet',
      subtitleAr: 'ورق جدران من الحرير الطبيعي الموشى بالذهب وسجاد صوف وحرير نيوزيلندي',
      imageUrl: GENERATED_IMAGES.abuDhabiMajlis,
      alternateDraperyImageUrl: GENERATED_IMAGES.wallpaperSilk,
      floorplanX: 26,
      floorplanY: 74,
      defaultYaw: 0,
      ceilingHeightLabel: '4.80m Formal Majlis Coffer',
      acousticsRatingLabel: 'Zero-Seam Silk Acoustic Backing · NRC 0.65',
      dimensions: [
        {
          id: 'dim-majlis-wall',
          yaw: -44,
          pitch: 12,
          label: 'Zero-Seam Raw Silk Wall Span',
          labelAr: 'امتداد جدار الحرير الطبيعي بدون فواصل',
          value: '9,200 mm Continuous Drop',
        },
        {
          id: 'dim-majlis-carpet',
          yaw: 20,
          pitch: -18,
          label: 'Hand-Tufted Wool & Silk Majlis Carpet',
          labelAr: 'سجاد المجلس من الصوف والحرير المفصل',
          value: '6,000 mm × 4,500 mm Single-Piece',
        },
      ],
      hotspots: [
        {
          id: 'hs-silk-wallpaper',
          yaw: -48,
          pitch: 10,
          kind: 'material',
          title: 'Aurelia Hand-Embossed Raw Silk Wallcovering',
          titleAr: 'ورق جدران أوريليا من الحرير الطبيعي الموشى بالذهب',
          category: 'Luxury Wallpaper',
          specification:
            'Artisanal metallic champagne-gold relief on breathable non-woven acoustic backing, installed with zero-seam laser alignment.',
          specificationAr:
            'نقوش بارزة بلون الذهب الشامبانيا على بطانة غير منسوجة قابلة للتنفس مع تركيب احترافي بدون فواصل مرئية.',
          metricLabel: 'Zero-Seam Installation · Washable & Antimicrobial',
          catalogueLink: '/catalogue?category=wallpaper',
        },
        {
          id: 'hs-wool-carpet',
          yaw: 22,
          pitch: -18,
          kind: 'material',
          title: 'Sahara Hand-Tufted Wool & Botanical Silk Rug',
          titleAr: 'سجاد صحارى المفصل يدوياً من الصوف والحرير النباتي',
          category: 'Bespoke Carpets',
          specification:
            'High-density 14mm pile sculpted in warm travertine and sand tones to anchor expansive villa majlis seating.',
          specificationAr:
            'وبر كثيف بارتفاع 14 ملم محفور يدوياً بدرجات البيج والترافرتين الدافئة لتحديد جلسات المجالس الواسعة.',
          metricLabel: 'Custom Villa Dimensions · Natural Stain Resistance',
          catalogueLink: '/catalogue?category=flooring-furniture',
        },
        {
          id: 'portal-to-reception',
          yaw: -140,
          pitch: -2,
          kind: 'portal',
          title: 'Return to Grand Reception Salon',
          titleAr: 'العودة إلى صالة الاستقبال الرئيسية',
          category: 'Spatial Waypoint',
          specification: 'Return to Zone 01 main double-height reception hall.',
          specificationAr: 'العودة إلى المنطقة 01 في صالة الاستقبال الرئيسية.',
          metricLabel: 'Zone 01 →',
          targetRoomId: 'room-reception',
        },
      ],
    },
  ];
}

export const VirtualTour360Modal: React.FC<VirtualTour360ModalProps> = ({
  project,
  allVillaProjects = [],
  onSelectProject,
  isOpen,
  onClose,
  lang,
  onNavigate,
}) => {
  const rooms = useMemo(() => (project ? buildVillaTourRooms(project) : []), [project]);

  const [activeRoomId, setActiveRoomId] = useState<string>('room-reception');
  const [yaw, setYaw] = useState<number>(0);
  const [pitch, setPitch] = useState<number>(0);
  const [zoom, setZoom] = useState<number>(1.15);
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [lightingMode, setLightingMode] = useState<LightingMode>('daylight');
  const [draperyState, setDraperyState] = useState<DraperyState>('open-sheer');
  const [showLaserDimensions, setShowLaserDimensions] = useState<boolean>(true);
  const [selectedHotspot, setSelectedHotspot] = useState<TourHotspot | null>(null);
  const [showFloorplan, setShowFloorplan] = useState<boolean>(true);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [resolvedRoomUrl, setResolvedRoomUrl] = useState<string>('');
  const [isTransitioningRoom, setIsTransitioningRoom] = useState<boolean>(false);

  const dragStartRef = useRef<{ x: number; y: number; startYaw: number; startPitch: number }>({
    x: 0,
    y: 0,
    startYaw: 0,
    startPitch: 0,
  });
  const modalContainerRef = useRef<HTMLDivElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);

  const activeRoom = useMemo(
    () => rooms.find((r) => r.id === activeRoomId) || rooms[0],
    [rooms, activeRoomId]
  );

  // Reset state when project opens
  useEffect(() => {
    if (isOpen && rooms.length > 0) {
      setActiveRoomId(rooms[0].id);
      setYaw(rooms[0].defaultYaw);
      setPitch(0);
      setZoom(1.15);
      setSelectedHotspot(null);
      setAutoRotate(true);
      setDraperyState('open-sheer');
    }
  }, [isOpen, project?.id, rooms]);

  // Resolve persistent URL for current room image
  useEffect(() => {
    let mounted = true;
    if (!activeRoom) return;
    const targetSrc =
      draperyState === 'blackout-closed' && activeRoom.alternateDraperyImageUrl
        ? activeRoom.alternateDraperyImageUrl
        : activeRoom.imageUrl;

    resolvePersistentMediaUrl(targetSrc).then((url) => {
      if (mounted) {
        setResolvedRoomUrl(url || targetSrc);
      }
    });
    return () => {
      mounted = false;
    };
  }, [activeRoom, draperyState]);

  // Smooth auto-orbit animation loop
  useEffect(() => {
    if (!isOpen || !autoRotate || isDragging || selectedHotspot) return;
    let rafId: number;
    let lastTime = performance.now();

    const animate = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;
      setYaw((prev) => normalizeYaw(prev + dt * 5.2));
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [isOpen, autoRotate, isDragging, selectedHotspot]);

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (selectedHotspot) {
          setSelectedHotspot(null);
        } else {
          onClose();
        }
      } else if (e.key === 'ArrowLeft') {
        setAutoRotate(false);
        setYaw((prev) => normalizeYaw(prev - 12));
      } else if (e.key === 'ArrowRight') {
        setAutoRotate(false);
        setYaw((prev) => normalizeYaw(prev + 12));
      } else if (e.key === 'ArrowUp') {
        setAutoRotate(false);
        setPitch((prev) => Math.max(-28, Math.min(28, prev + 6)));
      } else if (e.key === 'ArrowDown') {
        setAutoRotate(false);
        setPitch((prev) => Math.max(-28, Math.min(28, prev - 6)));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, selectedHotspot, onClose]);

  const handleSwitchRoom = useCallback(
    (roomId: string) => {
      const target = rooms.find((r) => r.id === roomId);
      if (!target || target.id === activeRoom?.id) return;
      setIsTransitioningRoom(true);
      setSelectedHotspot(null);
      setTimeout(() => {
        setActiveRoomId(target.id);
        setYaw(target.defaultYaw);
        setPitch(0);
        setIsTransitioningRoom(false);
      }, 240);
    },
    [rooms, activeRoom]
  );

  const handleFocusHotspot = (hs: TourHotspot) => {
    setAutoRotate(false);
    setYaw(hs.yaw);
    setPitch(Math.max(-22, Math.min(22, hs.pitch)));
    setSelectedHotspot(hs);
  };

  const handleStepHotspot = (direction: 1 | -1) => {
    const materialHotspots = activeRoom.hotspots;
    if (materialHotspots.length === 0) return;
    const currentIdx = selectedHotspot
      ? materialHotspots.findIndex((h) => h.id === selectedHotspot.id)
      : -1;
    const nextIdx =
      (currentIdx + direction + materialHotspots.length) % materialHotspots.length;
    handleFocusHotspot(materialHotspots[nextIdx]);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    setIsDragging(true);
    setAutoRotate(false);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      startYaw: yaw,
      startPitch: pitch,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    const sensitivity = 0.24 / Math.max(1, zoom * 0.75);
    const nextYaw = normalizeYaw(dragStartRef.current.startYaw - dx * sensitivity);
    const nextPitch = Math.max(
      -28,
      Math.min(28, dragStartRef.current.startPitch + dy * sensitivity * 0.75)
    );
    setYaw(nextYaw);
    setPitch(nextPitch);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setIsDragging(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? -0.12 : 0.12;
    setZoom((prev) => Math.max(1.0, Math.min(2.4, Number((prev + delta).toFixed(2)))));
  };

  const toggleFullscreen = async () => {
    if (!modalContainerRef.current) return;
    try {
      if (!document.fullscreenElement) {
        await modalContainerRef.current.requestFullscreen();
        setIsFullscreen(true);
      } else {
        await document.exitFullscreen();
        setIsFullscreen(false);
      }
    } catch {
      setIsFullscreen((prev) => !prev);
    }
  };

  if (!isOpen || !project || !activeRoom) return null;

  const normalizedProgress = (yaw + 180) / 360; // 0 .. 1

  // Combine ambient lighting + motorized drapery simulation filter
  const baseLightFilter =
    lightingMode === 'daylight'
      ? 'brightness(1.03) contrast(1.04) saturate(1.04)'
      : lightingMode === 'golden'
      ? 'sepia(0.18) saturate(1.22) brightness(0.96) contrast(1.06)'
      : 'brightness(0.76) contrast(1.14) saturate(0.92)';

  const draperyFilterAdjust =
    draperyState === 'solar-filter'
      ? ' brightness(0.91) contrast(1.05)'
      : draperyState === 'blackout-closed'
      ? ' brightness(0.84) contrast(1.08)'
      : '';

  const combinedFilter = `${baseLightFilter}${draperyFilterAdjust}`;

  const compassHeading = Math.round(((yaw % 360) + 360) % 360);
  const cardinalLabel =
    compassHeading >= 315 || compassHeading < 45
      ? 'N'
      : compassHeading >= 45 && compassHeading < 135
      ? 'E'
      : compassHeading >= 135 && compassHeading < 225
      ? 'S'
      : 'W';

  return (
    <div
      ref={modalContainerRef}
      className="fixed inset-0 z-50 bg-[#141513]/95 backdrop-blur-xl flex flex-col justify-between select-none overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-label={`360 Virtual Tour — ${project.title}`}
    >
      {/* Interactive 360° Equirectangular / Cylindrical Viewport */}
      <div
        ref={viewportRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onWheel={handleWheel}
        className={`relative flex-1 w-full h-full overflow-hidden ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        {/* 360° Seamless 3-Segment Wrap-Around Panorama Layer */}
        <div
          className={`absolute inset-0 transition-opacity duration-300 ${
            isTransitioningRoom ? 'opacity-25' : 'opacity-100'
          }`}
          style={{
            filter: combinedFilter,
            transform: `scale(${zoom}) translateY(${pitch * 1.15}%)`,
            transformOrigin: 'center center',
            transition: isDragging
              ? 'filter 0.4s ease'
              : 'transform 0.12s ease-out, filter 0.4s ease',
          }}
        >
          <div
            className="flex h-[126%] -top-[13%] relative"
            style={{
              width: '360vw',
              transform: `translate3d(${-(normalizedProgress * 120 + 60)}vw, 0, 0)`,
            }}
          >
            {/* Segment 1: Left Mirror/Wrap */}
            <div className="w-[120vw] h-full shrink-0 overflow-hidden relative">
              <img
                src={resolvedRoomUrl || activeRoom.imageUrl}
                alt={activeRoom.name}
                draggable={false}
                className="w-full h-full object-cover scale-x-[-1]"
              />
            </div>
            {/* Segment 2: Center Primary Frame */}
            <div className="w-[120vw] h-full shrink-0 overflow-hidden relative">
              <img
                src={resolvedRoomUrl || activeRoom.imageUrl}
                alt={activeRoom.name}
                draggable={false}
                className="w-full h-full object-cover"
              />
            </div>
            {/* Segment 3: Right Mirror/Wrap */}
            <div className="w-[120vw] h-full shrink-0 overflow-hidden relative">
              <img
                src={resolvedRoomUrl || activeRoom.imageUrl}
                alt={activeRoom.name}
                draggable={false}
                className="w-full h-full object-cover scale-x-[-1]"
              />
            </div>
          </div>
        </div>

        {/* Subtle Architectural Spherical Horizon & Perspective Vignette Overlay */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#141513]/75 via-transparent to-[#141513]/85" />

        {/* Ambient Lighting Tint Layer */}
        {lightingMode === 'golden' && (
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#B69A72]/20 via-amber-500/10 to-transparent mix-blend-screen" />
        )}
        {lightingMode === 'evening' && (
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0b0e17]/45 via-transparent to-[#B69A72]/15" />
        )}

        {/* Laser Telemetry Dimension Callouts in 3D Space */}
        {showLaserDimensions && (
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {activeRoom.dimensions.map((dim) => {
              const deltaYaw = normalizeYaw(dim.yaw - yaw);
              const fovHalfAngle = 58 / Math.max(1, zoom * 0.85);
              if (Math.abs(deltaYaw) > fovHalfAngle + 12) return null;

              const screenX = 50 + (deltaYaw / fovHalfAngle) * 42;
              const screenY = 50 - ((dim.pitch - pitch) / 38) * 40;

              return (
                <div
                  key={dim.id}
                  style={{
                    left: `${Math.max(8, Math.min(92, screenX))}%`,
                    top: `${Math.max(18, Math.min(82, screenY))}%`,
                  }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 z-10"
                >
                  <div className="px-2.5 py-1 bg-[#141513]/85 border border-dashed border-[#B69A72]/75 text-[10px] font-mono text-[#EAE3D8] shadow-lg backdrop-blur-md">
                    <span className="text-[#B69A72] block uppercase tracking-wider">
                      {lang === 'ar' ? dim.labelAr : dim.label}
                    </span>
                    <span className="text-white font-semibold">{dim.value}</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* 3D Projected Hotspots & Spatial Portals */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {activeRoom.hotspots.map((hs) => {
            const deltaYaw = normalizeYaw(hs.yaw - yaw);
            const fovHalfAngle = 58 / Math.max(1, zoom * 0.85);
            const isVisible = Math.abs(deltaYaw) <= fovHalfAngle + 15;
            if (!isVisible) return null;

            const screenX = 50 + (deltaYaw / fovHalfAngle) * 42;
            const screenY = 50 - ((hs.pitch - pitch) / 38) * 40;
            const isSelected = selectedHotspot?.id === hs.id;

            return (
              <div
                key={hs.id}
                style={{
                  left: `${Math.max(6, Math.min(94, screenX))}%`,
                  top: `${Math.max(14, Math.min(84, screenY))}%`,
                }}
                className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-auto z-20"
              >
                {hs.kind === 'portal' ? (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (hs.targetRoomId) {
                        handleSwitchRoom(hs.targetRoomId);
                      }
                    }}
                    className="group flex items-center gap-2.5 px-3.5 py-2 xyz-glass-dark border border-[#B69A72]/60 text-white hover:border-[#B69A72] hover:bg-[#20211F] transition-all cursor-pointer shadow-2xl"
                  >
                    <span className="w-2.5 h-2.5 rounded-full bg-[#B69A72] animate-ping" />
                    <Compass className="w-4 h-4 text-[#B69A72]" />
                    <div className="text-left">
                      <span className="block text-[10px] uppercase tracking-widest text-[#B69A72]">
                        {hs.metricLabel}
                      </span>
                      <span className="block text-xs font-medium text-white whitespace-nowrap">
                        {lang === 'ar' ? hs.titleAr : hs.title}
                      </span>
                    </div>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#B69A72] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setAutoRotate(false);
                      setSelectedHotspot(isSelected ? null : hs);
                    }}
                    className={`group flex items-center gap-2 px-3 py-1.5 transition-all cursor-pointer shadow-xl ${
                      isSelected
                        ? 'bg-[#B69A72] text-[#141513] ring-4 ring-[#B69A72]/35'
                        : 'xyz-glass-dark text-white hover:border-[#B69A72]'
                    }`}
                  >
                    <span
                      className={`w-2.5 h-2.5 rounded-full ${
                        isSelected ? 'bg-[#141513]' : 'bg-[#B69A72] animate-pulse'
                      }`}
                    />
                    <Layers
                      className={`w-3.5 h-3.5 ${
                        isSelected ? 'text-[#141513]' : 'text-[#B69A72]'
                      }`}
                    />
                    <span className="text-xs font-medium whitespace-nowrap">
                      {lang === 'ar' ? hs.titleAr : hs.title}
                    </span>
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {/* TOP BAR: Project Title, In-Modal Villa Switcher, Lighting & Motorized Curtain Simulator */}
        <div className="absolute top-0 inset-x-0 p-4 sm:p-6 flex flex-wrap items-start justify-between gap-4 z-30 pointer-events-none">
          {/* Left: Project Info, Villa Project Switcher & Active Zone Telemetry */}
          <div className="xyz-glass-dark px-5 py-3.5 pointer-events-auto max-w-xl border border-white/15 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-[#B69A72]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>
                  {lang === 'ar'
                    ? 'جولة افتراضية تفاعلية 360 درجة — XYZ'
                    : 'XYZ 360° ARCHITECTURAL VIRTUAL TOUR'}
                </span>
                <span aria-hidden="true">·</span>
                <span>{project.location}</span>
              </div>

              {allVillaProjects.length > 1 && onSelectProject && (
                <select
                  value={project.id}
                  onChange={(e) => {
                    const found = allVillaProjects.find((p) => p.id === e.target.value);
                    if (found) onSelectProject(found);
                  }}
                  className="bg-[#141513] text-white border border-[#B69A72]/50 px-2.5 py-1 text-[11px] focus:outline-none cursor-pointer"
                  aria-label="Switch Luxury Villa Project"
                >
                  {allVillaProjects.map((vp) => (
                    <option key={vp.id} value={vp.id}>
                      {lang === 'ar' ? vp.titleAr : vp.title}
                    </option>
                  ))}
                </select>
              )}
            </div>

            <div>
              <h2 className="font-editorial text-xl sm:text-2xl text-white leading-snug">
                {lang === 'ar' ? project.titleAr : project.title}
              </h2>
              <p className="text-xs text-white/80 mt-0.5">
                <span className="text-[#B69A72] font-mono mr-1.5">
                  ZONE {activeRoom.code}:
                </span>
                {lang === 'ar' ? activeRoom.nameAr : activeRoom.name}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1 border-t border-white/10 text-[10px] font-mono text-white/70">
              <span>{activeRoom.ceilingHeightLabel}</span>
              <span>·</span>
              <span className="text-[#B69A72]">{activeRoom.acousticsRatingLabel}</span>
            </div>
          </div>

          {/* Right: Motorized Drapery State Simulator, Lighting Mood Switcher, Compass & Modal Controls */}
          <div className="flex flex-wrap items-center gap-2 pointer-events-auto">
            {/* Motorized Curtain / Shading Position Simulator */}
            <div className="xyz-glass-dark p-1 flex items-center gap-1 border border-white/15">
              <span className="px-2 text-[10px] uppercase tracking-widest text-[#B69A72] hidden xl:inline-flex items-center gap-1">
                <Sliders className="w-3 h-3" />
                <span>{lang === 'ar' ? 'الستائر:' : 'Shading:'}</span>
              </span>
              <button
                type="button"
                onClick={() => setDraperyState('open-sheer')}
                className={`px-2.5 py-1.5 text-[11px] uppercase tracking-wider transition-colors cursor-pointer ${
                  draperyState === 'open-sheer'
                    ? 'bg-[#B69A72] text-[#141513] font-semibold'
                    : 'text-white/80 hover:text-white'
                }`}
                title="Daytime Wave Sheers Open"
              >
                {lang === 'ar' ? 'شيفون مفتوح' : 'Wave Sheers'}
              </button>
              <button
                type="button"
                onClick={() => setDraperyState('solar-filter')}
                className={`px-2.5 py-1.5 text-[11px] uppercase tracking-wider transition-colors cursor-pointer ${
                  draperyState === 'solar-filter'
                    ? 'bg-[#B69A72] text-[#141513] font-semibold'
                    : 'text-white/80 hover:text-white'
                }`}
                title="Solar Glare Filtering (74% UV Cut)"
              >
                {lang === 'ar' ? 'فلتر شمسي' : 'Solar Filter'}
              </button>
              <button
                type="button"
                onClick={() => setDraperyState('blackout-closed')}
                className={`px-2.5 py-1.5 text-[11px] uppercase tracking-wider transition-colors cursor-pointer ${
                  draperyState === 'blackout-closed'
                    ? 'bg-[#B69A72] text-[#141513] font-semibold'
                    : 'text-white/80 hover:text-white'
                }`}
                title="100% Acoustic Blackout Drapery Closed"
              >
                {lang === 'ar' ? 'تعتيم كامل' : '100% Blackout'}
              </button>
            </div>

            {/* Ambient Lighting Simulation Switcher */}
            <div className="xyz-glass-dark p-1 flex items-center gap-1 border border-white/15">
              <button
                type="button"
                onClick={() => setLightingMode('daylight')}
                className={`px-2.5 py-1.5 text-[11px] uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                  lightingMode === 'daylight'
                    ? 'bg-[#B69A72] text-[#141513] font-semibold'
                    : 'text-white/80 hover:text-white'
                }`}
                title="Dubai Daylight (5500K)"
              >
                <Sun className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">
                  {lang === 'ar' ? 'نهاري' : 'Daylight'}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setLightingMode('golden')}
                className={`px-2.5 py-1.5 text-[11px] uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                  lightingMode === 'golden'
                    ? 'bg-[#B69A72] text-[#141513] font-semibold'
                    : 'text-white/80 hover:text-white'
                }`}
                title="UAE Golden Hour (3800K)"
              >
                <Sunrise className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">
                  {lang === 'ar' ? 'الغروب' : 'Golden Hour'}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setLightingMode('evening')}
                className={`px-2.5 py-1.5 text-[11px] uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                  lightingMode === 'evening'
                    ? 'bg-[#B69A72] text-[#141513] font-semibold'
                    : 'text-white/80 hover:text-white'
                }`}
                title="Warm Evening Coffered Lighting (2700K)"
              >
                <Moon className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">
                  {lang === 'ar' ? 'مسائي' : 'Evening'}
                </span>
              </button>
            </div>

            {/* Laser Dimensions Overlay Toggle */}
            <button
              type="button"
              onClick={() => setShowLaserDimensions((prev) => !prev)}
              className={`px-3 py-2 text-xs uppercase tracking-widest border inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                showLaserDimensions
                  ? 'bg-[#B69A72] text-[#141513] border-[#B69A72] font-semibold'
                  : 'xyz-glass-dark text-white border-white/15 hover:border-[#B69A72]'
              }`}
              title="Toggle Architectural Laser Dimensions"
            >
              <Ruler className="w-3.5 h-3.5" />
              <span className="hidden md:inline">
                {lang === 'ar' ? 'الأبعاد' : 'Dimensions'}
              </span>
            </button>

            {/* Live 360 Compass Readout */}
            <div className="xyz-glass-dark px-3.5 py-2 text-xs text-white font-mono flex items-center gap-2 border border-white/15">
              <Compass
                className="w-4 h-4 text-[#B69A72] transition-transform duration-150"
                style={{ transform: `rotate(${-yaw}deg)` }}
              />
              <span>
                {compassHeading}° {cardinalLabel}
              </span>
            </div>

            {/* Floorplan Mini-Map Toggle */}
            <button
              type="button"
              onClick={() => setShowFloorplan((prev) => !prev)}
              className={`px-3 py-2 text-xs uppercase tracking-widest border transition-colors cursor-pointer ${
                showFloorplan
                  ? 'bg-[#B69A72] text-[#141513] border-[#B69A72] font-semibold'
                  : 'xyz-glass-dark text-white border-white/15 hover:border-[#B69A72]'
              }`}
            >
              {lang === 'ar' ? 'مخطط الفيلا' : 'Villa Map'}
            </button>

            {/* Fullscreen Toggle */}
            <button
              type="button"
              onClick={toggleFullscreen}
              className="p-2.5 xyz-glass-dark text-white hover:text-[#B69A72] border border-white/15 cursor-pointer"
              title="Toggle Fullscreen"
            >
              {isFullscreen ? (
                <Minimize2 className="w-4 h-4" />
              ) : (
                <Maximize2 className="w-4 h-4" />
              )}
            </button>

            {/* Close Modal */}
            <button
              type="button"
              onClick={onClose}
              className="p-2.5 bg-white/15 hover:bg-[#B69A72] text-white hover:text-[#141513] transition-colors cursor-pointer"
              title="Close 360° Virtual Tour (Esc)"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* INTERACTIVE ARCHITECTURAL FLOORPLAN MINI-MAP & RADAR CONE */}
        {showFloorplan && (
          <div className="absolute top-32 right-4 sm:right-6 z-30 w-64 xyz-glass-dark p-4 border border-white/15 pointer-events-auto">
            <div className="flex items-center justify-between text-[10px] uppercase tracking-widest text-[#B69A72] mb-2.5">
              <span>
                {lang === 'ar' ? 'مخطط المساحات التفاعلي' : 'Spatial Villa Floorplan'}
              </span>
              <span className="font-mono text-white/70">4 ZONES</span>
            </div>

            <div className="relative aspect-[4/3] bg-[#141513]/90 border border-white/15 overflow-hidden p-2">
              <svg
                viewBox="0 0 200 150"
                className="w-full h-full stroke-white/20 fill-none"
              >
                <rect x="12" y="12" width="176" height="126" strokeWidth="1.5" />
                <line x1="100" y1="12" x2="100" y2="138" strokeWidth="1" />
                <line x1="12" y1="75" x2="188" y2="75" strokeWidth="1" />
                <rect
                  x="35"
                  y="32"
                  width="130"
                  height="86"
                  strokeDasharray="3 3"
                  strokeWidth="0.75"
                />
              </svg>

              {rooms.map((rm) => {
                const isCurrent = rm.id === activeRoom.id;
                return (
                  <button
                    key={rm.id}
                    type="button"
                    onClick={() => handleSwitchRoom(rm.id)}
                    style={{
                      left: `${rm.floorplanX}%`,
                      top: `${rm.floorplanY}%`,
                    }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer"
                    title={rm.name}
                  >
                    {isCurrent && (
                      <div
                        className="w-12 h-12 -inset-4 absolute pointer-events-none transition-transform duration-100"
                        style={{
                          transform: `rotate(${yaw}deg)`,
                          background:
                            'conic-gradient(from -32deg at 50% 50%, rgba(182, 154, 114, 0.48) 0deg, rgba(182, 154, 114, 0.48) 64deg, transparent 65deg)',
                          borderRadius: '9999px',
                        }}
                      />
                    )}
                    <span
                      className={`relative z-10 flex items-center justify-center w-6 h-6 text-[10px] font-mono transition-all ${
                        isCurrent
                          ? 'bg-[#B69A72] text-[#141513] font-bold ring-4 ring-[#B69A72]/30'
                          : 'bg-[#20211F] text-white/80 border border-white/30 hover:border-[#B69A72]'
                      }`}
                    >
                      {rm.code}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between text-[11px] text-white/80">
              <span>{lang === 'ar' ? 'تصفح النقاط:' : 'Guided Hotspots:'}</span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => handleStepHotspot(-1)}
                  className="p-1 bg-white/10 hover:bg-[#B69A72] hover:text-[#141513] transition-colors cursor-pointer"
                  title="Previous Specification Pin"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleStepHotspot(1)}
                  className="p-1 bg-white/10 hover:bg-[#B69A72] hover:text-[#141513] transition-colors cursor-pointer"
                  title="Next Specification Pin"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* SELECTED ARCHITECTURAL HOTSPOT SPECIFICATION DRAWER */}
        {selectedHotspot && (
          <div className="absolute bottom-36 left-4 sm:left-6 z-30 max-w-md w-[calc(100%-2rem)] xyz-glass-dark p-6 border border-[#B69A72]/60 text-white pointer-events-auto shadow-2xl">
            <div className="flex items-start justify-between gap-3 mb-2">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#B69A72] mb-1">
                  {selectedHotspot.category}
                </p>
                <h3 className="font-editorial text-2xl text-white">
                  {lang === 'ar' ? selectedHotspot.titleAr : selectedHotspot.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedHotspot(null)}
                className="p-1.5 text-white/70 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-white/80 leading-relaxed mb-3">
              {lang === 'ar'
                ? selectedHotspot.specificationAr
                : selectedHotspot.specification}
            </p>

            <div className="px-3 py-2 bg-white/5 border border-white/10 text-[11px] text-[#B69A72] font-mono mb-4">
              {selectedHotspot.metricLabel}
            </div>

            <div className="flex flex-wrap gap-2">
              {selectedHotspot.kind === 'portal' && selectedHotspot.targetRoomId ? (
                <button
                  type="button"
                  onClick={() => handleSwitchRoom(selectedHotspot.targetRoomId!)}
                  className="w-full py-2.5 px-4 bg-[#B69A72] text-[#141513] text-xs uppercase tracking-widest font-semibold hover:bg-white transition-colors cursor-pointer"
                >
                  {lang === 'ar' ? 'انتقل إلى هذه المنطقة الآن' : 'Enter Zone Now →'}
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onNavigate('/booking?service=villa-interior-design');
                    }}
                    className="flex-1 py-2.5 px-4 bg-[#B69A72] text-[#141513] text-xs uppercase tracking-widest font-semibold hover:bg-white transition-colors cursor-pointer"
                  >
                    {lang === 'ar' ? 'اطلب عينة مجانية للموقع' : 'Book Sample Visit'}
                  </button>
                  {selectedHotspot.catalogueLink && (
                    <button
                      type="button"
                      onClick={() => {
                        const target = selectedHotspot.catalogueLink!;
                        onClose();
                        onNavigate(target);
                      }}
                      className="py-2.5 px-4 border border-white/25 text-white text-xs uppercase tracking-widest hover:border-[#B69A72] hover:text-[#B69A72] transition-colors cursor-pointer"
                    >
                      {lang === 'ar' ? 'عرض في الكتالوج' : 'Inspect Material'}
                    </button>
                  )}
                </>
              )}
            </div>
          </div>
        )}

        {/* Drag Instruction Bar (Center-Bottom Hint) */}
        <div className="pointer-events-none absolute bottom-32 left-1/2 -translate-x-1/2 z-20 hidden md:flex items-center gap-2 px-4 py-1.5 xyz-glass-dark text-[11px] uppercase tracking-widest text-white/80 border border-white/10">
          <Move className="w-3.5 h-3.5 text-[#B69A72]" />
          <span>
            {lang === 'ar'
              ? 'اسحب في أي اتجاه للاستكشاف بزاوية 360° · انقر على النقاط الذهبية لعرض المواصفات'
              : 'Drag to look 360° · Scroll to zoom · Click gold pins for material specs'}
          </span>
        </div>
      </div>

      {/* BOTTOM CONTROL DOCK: Room Selector Thumbnails + Camera Controls + Consultation CTA */}
      <div className="xyz-glass-dark border-t border-white/15 px-4 sm:px-6 py-3.5 z-30">
        <div className="max-w-[1440px] mx-auto flex flex-col lg:flex-row items-center justify-between gap-4">
          {/* Room Switcher Carousel */}
          <div className="flex items-center gap-2.5 overflow-x-auto w-full lg:w-auto pb-1 lg:pb-0">
            {rooms.map((rm) => {
              const isCurrent = rm.id === activeRoom.id;
              return (
                <button
                  key={rm.id}
                  type="button"
                  onClick={() => handleSwitchRoom(rm.id)}
                  className={`flex items-center gap-3 p-2 pr-4 border transition-all shrink-0 cursor-pointer text-left ${
                    isCurrent
                      ? 'bg-[#B69A72]/20 border-[#B69A72] text-white'
                      : 'bg-white/5 border-white/10 text-white/70 hover:text-white hover:border-white/30'
                  }`}
                >
                  <div className="w-14 h-10 overflow-hidden bg-[#20211F] shrink-0 relative">
                    <img
                      src={rm.imageUrl}
                      alt={rm.name}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute bottom-0.5 left-0.5 px-1 bg-[#141513]/85 text-[#B69A72] font-mono text-[9px]">
                      {rm.code}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase tracking-widest text-[#B69A72]">
                      {lang === 'ar' ? `منطقة ${rm.code}` : `Zone ${rm.code}`}
                    </span>
                    <span className="block text-xs font-medium line-clamp-1 max-w-[170px]">
                      {lang === 'ar' ? rm.nameAr : rm.name}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* 360° Camera & Action Controls */}
          <div className="flex flex-wrap items-center justify-between lg:justify-end gap-2 w-full lg:w-auto">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setAutoRotate((prev) => !prev)}
                className={`px-3 py-2 text-xs uppercase tracking-wider inline-flex items-center gap-1.5 border transition-colors cursor-pointer ${
                  autoRotate
                    ? 'bg-[#B69A72] text-[#141513] border-[#B69A72] font-semibold'
                    : 'bg-white/5 text-white border-white/15 hover:border-[#B69A72]'
                }`}
                title="Toggle 360° Auto-Orbit"
              >
                {autoRotate ? (
                  <Pause className="w-3.5 h-3.5" />
                ) : (
                  <Play className="w-3.5 h-3.5" />
                )}
                <span>{lang === 'ar' ? 'دوران تلقائي' : '360° Orbit'}</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  setZoom((z) => Math.max(1.0, Number((z - 0.2).toFixed(2))))
                }
                className="p-2 bg-white/5 text-white border border-white/15 hover:border-[#B69A72] cursor-pointer"
                title="Zoom Out"
              >
                <ZoomOut className="w-4 h-4" />
              </button>

              <span className="px-2 text-xs font-mono text-white/80">
                {Math.round(zoom * 100)}%
              </span>

              <button
                type="button"
                onClick={() =>
                  setZoom((z) => Math.min(2.4, Number((z + 0.2).toFixed(2))))
                }
                className="p-2 bg-white/5 text-white border border-white/15 hover:border-[#B69A72] cursor-pointer"
                title="Zoom In"
              >
                <ZoomIn className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => {
                  setYaw(activeRoom.defaultYaw);
                  setPitch(0);
                  setZoom(1.15);
                  setSelectedHotspot(null);
                }}
                className="p-2 bg-white/5 text-white border border-white/15 hover:border-[#B69A72] cursor-pointer"
                title="Reset Camera View"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                onClose();
                onNavigate('/quotation?service=villa-interior-design');
              }}
              className="px-4 py-2.5 bg-[#B69A72] text-[#141513] text-xs uppercase tracking-widest font-semibold hover:bg-white transition-colors inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>
                {lang === 'ar'
                  ? 'اطلب تسعير فيلا مماثلة'
                  : 'Request Villa Specification'}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
