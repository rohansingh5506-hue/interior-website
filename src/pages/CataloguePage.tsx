import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  CheckCircle2,
  MessageCircle,
  Ruler,
  Search,
  Send,
  Sliders,
  Sparkles,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ResilientImage } from '../components/ResilientImage';
import { PRODUCT_COLLECTIONS_OVERVIEW } from '../data/initialData';

const SUBCATEGORY_TAXONOMY: Record<string, string[]> = {
  curtains: [
    'Ripple Fold',
    'Pinch Pleat',
    'Pencil Pleat',
    'Eyelet',
    'Blackout',
    'Sheer',
    'Decorative',
    'Motorized Curtains',
  ],
  blinds: [
    'Roller Blinds',
    'Blackout Roller Blinds',
    'Sunscreen Blinds',
    'Roman Blinds',
    'Zebra Blinds',
    'Venetian Blinds',
    'Vertical Blinds',
    'Motorized Blinds',
  ],
  wallpaper: [
    'Textured Wallpaper',
    'Silk Wallpaper',
    'Marble Wallpaper',
    'Floral Wallpaper',
    'Geometric Wallpaper',
    'Mural Wallpaper',
    '3D Wallpaper',
  ],
  'flooring-furniture': ['Flooring', 'Carpets', 'Custom Furniture', 'Wall Panels'],
};

const ROOM_FILTERS = [
  'All Rooms',
  'Living Room',
  'Master Bedroom',
  'Majlis',
  'Dining Room',
  'Executive Office',
  'Penthouse',
  'Villa',
];

export const CataloguePage: React.FC = () => {
  const {
    lang,
    currentPath,
    navigate,
    products,
    settings,
    setCustomizerPreselect,
    submitEnquiry,
  } = useApp();

  // Check if we are on a Product Detail Page (/catalogue/:id)
  const basePath = currentPath.split('?')[0];
  const isDetailRoute = basePath.startsWith('/catalogue/');
  const detailId = isDetailRoute ? basePath.replace('/catalogue/', '') : null;
  const selectedProduct = detailId ? products.find((p) => p.id === detailId) : null;

  // Parse optional query params from currentPath or window.location.search
  const queryPart = currentPath.includes('?')
    ? currentPath.slice(currentPath.indexOf('?'))
    : window.location.search;
  const urlParams = new URLSearchParams(queryPart);
  const initialCat = urlParams.get('category') || 'all';
  const initialSub = urlParams.get('sub') || 'all';
  const initialRoom = urlParams.get('room') || 'All Rooms';

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [categoryFilter, setCategoryFilter] = useState<string>(initialCat);
  const [subFilter, setSubFilter] = useState<string>(initialSub);
  const [roomFilter, setRoomFilter] = useState<string>(initialRoom);
  const [styleFilter, setStyleFilter] = useState<string>('all');
  const [materialFilter, setMaterialFilter] = useState<string>('all');
  const [colorFilter, setColorFilter] = useState<string>('all');
  const [availabilityFilter, setAvailabilityFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'newest' | 'alpha'>('featured');

  // Keep category, subcategory, and room filters synchronized whenever a header/footer link updates currentPath
  useEffect(() => {
    const qp = currentPath.includes('?')
      ? currentPath.slice(currentPath.indexOf('?'))
      : window.location.search;
    const params = new URLSearchParams(qp);
    const catParam = params.get('category');
    const subParam = params.get('sub');
    const roomParam = params.get('room');

    if (catParam || subParam || roomParam) {
      setCategoryFilter(catParam || 'all');
      setSubFilter(subParam || 'all');
      setRoomFilter(roomParam || 'All Rooms');
    } else if (basePath === '/catalogue' && !qp) {
      setCategoryFilter('all');
      setSubFilter('all');
      setRoomFilter('All Rooms');
    }
  }, [currentPath, basePath]);

  // Product Detail state
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [activeGalleryIdx, setActiveGalleryIdx] = useState<number>(0);

  // Inline Product Enquiry Modal state
  const [enquiryModalOpen, setEnquiryModalOpen] = useState(false);
  const [enqName, setEnqName] = useState('');
  const [enqEmail, setEnqEmail] = useState('');
  const [enqPhone, setEnqPhone] = useState('+971 50 ');
  const [enqLocation, setEnqLocation] = useState('Dubai — Palm Jumeirah / Hills');
  const [enqDimensions, setEnqDimensions] = useState('');
  const [enqNotes, setEnqNotes] = useState('');
  const [enqSubmitting, setEnqSubmitting] = useState(false);
  const [enqReferenceId, setEnqReferenceId] = useState<string | null>(null);

  // Unique lists for dynamic filters
  const uniqueStyles = useMemo(() => {
    const s = new Set<string>();
    products.forEach((p) => {
      if (p.style) s.add(p.style);
    });
    return Array.from(s);
  }, [products]);

  const uniqueMaterials = useMemo(() => {
    const m = new Set<string>();
    products.forEach((p) => {
      if (p.material) m.add(p.material);
    });
    return Array.from(m);
  }, [products]);

  const uniqueColors = useMemo(() => {
    const c = new Set<string>();
    products.forEach((p) => {
      p.colors.forEach((col) => c.add(col));
    });
    return Array.from(c);
  }, [products]);

  const availableSubcategories = useMemo(() => {
    if (categoryFilter !== 'all' && SUBCATEGORY_TAXONOMY[categoryFilter]) {
      return SUBCATEGORY_TAXONOMY[categoryFilter];
    }
    return Object.values(SUBCATEGORY_TAXONOMY).flat();
  }, [categoryFilter]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = products.filter((p) => {
      if (categoryFilter !== 'all' && p.category !== categoryFilter) return false;
      if (subFilter !== 'all') {
        const subLower = subFilter.toLowerCase();
        const prodSubLower = p.subcategory.toLowerCase();
        const prodNameLower = p.name.toLowerCase();
        if (
          prodSubLower !== subLower &&
          !prodSubLower.includes(subLower) &&
          !prodNameLower.includes(subLower)
        ) {
          return false;
        }
      }
      if (roomFilter !== 'All Rooms') {
        const roomLower = roomFilter.toLowerCase();
        const matchesRoomList = (p.rooms || []).some((r) =>
          r.toLowerCase().includes(roomLower)
        );
        const matchesText =
          p.description.toLowerCase().includes(roomLower) ||
          p.specifications.toLowerCase().includes(roomLower);
        if (!matchesRoomList && !matchesText) return false;
      }
      if (styleFilter !== 'all' && p.style !== styleFilter) return false;
      if (materialFilter !== 'all' && p.material !== materialFilter) return false;
      if (
        colorFilter !== 'all' &&
        !p.colors.some((c) => c.toLowerCase() === colorFilter.toLowerCase())
      ) {
        return false;
      }
      if (availabilityFilter !== 'all' && p.availability !== availabilityFilter)
        return false;

      if (q) {
        const haystack = `${p.name} ${p.nameAr} ${p.subcategory} ${p.sku} ${p.material} ${p.style} ${p.description} ${p.colors.join(' ')}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });

    if (sortBy === 'alpha') {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    if (sortBy === 'featured') {
      return [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
    }
    return list;
  }, [
    products,
    searchQuery,
    categoryFilter,
    subFilter,
    roomFilter,
    styleFilter,
    materialFilter,
    colorFilter,
    availabilityFilter,
    sortBy,
  ]);

  const resetAllFilters = () => {
    setSearchQuery('');
    setCategoryFilter('all');
    setSubFilter('all');
    setRoomFilter('All Rooms');
    setStyleFilter('all');
    setMaterialFilter('all');
    setColorFilter('all');
    setAvailabilityFilter('all');
  };

  // Product Detail Page View (SkiptonWall-inspired multi-image & custom quotation workflow)
  if (selectedProduct) {
    const relatedProducts = products
      .filter(
        (p) =>
          p.category === selectedProduct.category && p.id !== selectedProduct.id
      )
      .slice(0, 3);

    const activeColor = selectedColor || selectedProduct.colors[0];
    const activeSize = selectedSize || selectedProduct.sizes[0];
    const productGallery =
      selectedProduct.gallery && selectedProduct.gallery.length > 0
        ? selectedProduct.gallery
        : [selectedProduct.image];
    const displayedImage =
      productGallery[activeGalleryIdx] || selectedProduct.image;

    const productFullUrl = `${window.location.origin}/catalogue/${selectedProduct.id}`;
    const whatsappMessage = encodeURIComponent(
      `Hello XYZ Atelier, I would like to request a custom quotation & sample visit for:\n• Product: ${selectedProduct.name} (${selectedProduct.subcategory})\n• SKU: ${selectedProduct.sku}\n• Preferred Finish: ${activeColor}\n• Format: ${activeSize}\n• Link: ${productFullUrl}`
    );
    const whatsappHref = `https://wa.me/${settings.whatsappNumber.replace(/[^0-9]/g, '')}?text=${whatsappMessage}`;

    const handleProductEnquirySubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      if (!enqName.trim() || !enqEmail.trim() || !enqPhone.trim()) return;
      setEnqSubmitting(true);
      const res = await submitEnquiry({
        enquiryType: 'product-enquiry',
        fullName: enqName,
        email: enqEmail,
        phone: enqPhone,
        location: enqLocation,
        propertyType: 'Residential / Villa',
        serviceRequired: `${selectedProduct.name} (${selectedProduct.sku})`,
        preferredDate: '',
        preferredTime: '',
        dimensionsSummary: enqDimensions || activeSize,
        specificationSummary: `Product: ${selectedProduct.name} | SKU: ${selectedProduct.sku} | Subcategory: ${selectedProduct.subcategory} | Colorway: ${activeColor} | Format: ${activeSize} | URL: ${productFullUrl}`,
        notes: enqNotes,
        referenceImageName: '',
      });
      setEnqSubmitting(false);
      setEnqReferenceId(res.id);
    };

    return (
      <div className="pt-28 pb-24 px-6 max-w-[1360px] mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <button
            type="button"
            onClick={() => {
              setActiveGalleryIdx(0);
              navigate('/catalogue');
            }}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#B69A72] hover:underline cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>
              {lang === 'ar' ? 'العودة إلى الكتالوج' : 'Back to Product Catalogue'}
            </span>
          </button>

          <div className="flex items-center gap-2 text-xs text-[#77736D]">
            <span>Catalogue</span>
            <span>/</span>
            <span className="capitalize">{selectedProduct.category.replace('-', ' & ')}</span>
            <span>/</span>
            <span className="text-[#252522] font-medium">{selectedProduct.subcategory}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Multi-Image Gallery & Architectural Attributes */}
          <div className="lg:col-span-7 space-y-4">
            <div className="aspect-[4/3] overflow-hidden border border-[#252522]/10 bg-white relative">
              <ResilientImage
                src={displayedImage}
                alt={selectedProduct.name}
                priority
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 xyz-glass-dark text-white px-3 py-1.5 text-[11px] uppercase tracking-widest">
                {selectedProduct.subcategory}
              </div>
            </div>

            {/* Interactive Multi-Image Gallery Thumbnails */}
            <div className="grid grid-cols-4 gap-3">
              {productGallery.map((imgUrl, idx) => (
                <button
                  key={`${imgUrl}-${idx}`}
                  type="button"
                  onClick={() => setActiveGalleryIdx(idx)}
                  className={`aspect-[4/3] overflow-hidden border transition-all cursor-pointer ${
                    activeGalleryIdx === idx
                      ? 'border-[#B69A72] ring-2 ring-[#B69A72]/40'
                      : 'border-[#252522]/15 opacity-75 hover:opacity-100'
                  }`}
                >
                  <ResilientImage
                    src={imgUrl}
                    alt={`${selectedProduct.name} View ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
              <div className="bg-[#EAE3D8] p-3.5 flex flex-col justify-center border border-[#252522]/10">
                <span className="text-[10px] uppercase tracking-widest text-[#B69A72]">
                  Texture & Weave
                </span>
                <span className="font-editorial text-base text-[#252522] mt-0.5 leading-snug">
                  {selectedProduct.texture}
                </span>
              </div>
            </div>

            {/* Recommended Rooms & Architectural Fit */}
            <div className="bg-white border border-[#252522]/10 p-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <span className="text-[11px] uppercase tracking-widest text-[#B69A72] block mb-2">
                  Recommended Spaces
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {(
                    selectedProduct.rooms || [
                      'Living Room',
                      'Master Bedroom',
                      'Majlis',
                    ]
                  ).map((rm) => (
                    <span
                      key={rm}
                      className="px-2.5 py-1 bg-[#F6F3ED] text-[#252522] text-xs border border-[#252522]/10"
                    >
                      {rm}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <span className="text-[11px] uppercase tracking-widest text-[#B69A72] block mb-2">
                  Design Direction
                </span>
                <p className="font-editorial text-lg text-[#252522]">
                  {selectedProduct.style}
                </p>
                <p className="text-xs text-[#77736D] mt-1">
                  Complimentary swatch book presentation across Dubai, Abu Dhabi, Sharjah & Ajman.
                </p>
              </div>
            </div>
          </div>

          {/* Right Contiguous Quote & Specification Module with Glassmorphism */}
          <div className="lg:col-span-5 xyz-glass-card p-8 space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#77736D] uppercase tracking-wider mb-2">
                <span>{selectedProduct.subcategory}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono">SKU: {selectedProduct.sku}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#B69A72] font-medium">
                  {selectedProduct.availability}
                </span>
              </div>

              <h1 className="font-editorial text-3xl sm:text-4xl text-[#252522] mb-3">
                {lang === 'ar' ? selectedProduct.nameAr : selectedProduct.name}
              </h1>

              {/* Explicit non-fabricated custom quotation notice */}
              <div className="bg-[#F6F3ED] border-l-2 border-[#B69A72] px-4 py-3">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#252522]">
                  Custom Quotation Required — Made to Measure
                </p>
                <p className="text-xs text-[#77736D] mt-0.5">
                  Tailored to your exact architectural dimensions, lining selection, and track hardware. No generic off-the-shelf pricing.
                </p>
              </div>
            </div>

            <p className="text-sm text-[#77736D] leading-relaxed">
              {lang === 'ar'
                ? selectedProduct.descriptionAr
                : selectedProduct.description}
            </p>

            {/* Color Selection */}
            <div>
              <label className="block text-xs uppercase tracking-widest text-[#252522] mb-2">
                Available Finishes / Colorways ({selectedProduct.colors.length}):{' '}
                <span className="text-[#B69A72] font-medium">{activeColor}</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {selectedProduct.colors.map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setSelectedColor(color)}
                    className={`px-3 py-1.5 text-xs border transition-colors cursor-pointer ${
                      activeColor === color
                        ? 'bg-[#252522] text-white border-[#252522]'
                        : 'bg-[#F6F3ED] text-[#252522] border-[#252522]/15 hover:border-[#B69A72]'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Size / Dimension Presets */}
            <div>
              <label className="block text-xs uppercase tracking-widest text-[#252522] mb-2">
                Dimension Format: <span className="text-[#B69A72] font-medium">{activeSize}</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {selectedProduct.sizes.map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setSelectedSize(sz)}
                    className={`px-3 py-1.5 text-xs border transition-colors cursor-pointer ${
                      activeSize === sz
                        ? 'bg-[#252522] text-white border-[#252522]'
                        : 'bg-[#F6F3ED] text-[#252522] border-[#252522]/15 hover:border-[#B69A72]'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* Technical Specifications & Maintenance */}
            <div className="space-y-3 pt-4 border-t border-[#252522]/10 text-xs">
              <div>
                <span className="uppercase tracking-widest text-[#B69A72] block mb-1">
                  Material Composition
                </span>
                <p className="text-[#252522] font-medium">{selectedProduct.material}</p>
              </div>
              <div>
                <span className="uppercase tracking-widest text-[#B69A72] block mb-1">
                  Architectural Specifications
                </span>
                <p className="text-[#77736D] leading-relaxed">
                  {selectedProduct.specifications}
                </p>
              </div>
              <div>
                <span className="uppercase tracking-widest text-[#B69A72] block mb-1">
                  Care & Maintenance Instructions
                </span>
                <p className="text-[#77736D] leading-relaxed">
                  {selectedProduct.maintenance}
                </p>
              </div>
            </div>

            {/* Primary Conversion CTAs: Product Enquiry, Request Measurement, WhatsApp with Product Name + URL, & Customizer */}
            <div className="pt-4 space-y-3">
              <button
                type="button"
                onClick={() => {
                  setEnqReferenceId(null);
                  setEnquiryModalOpen(true);
                }}
                className="w-full py-4 bg-[#252522] text-white text-xs uppercase tracking-widest font-semibold hover:bg-[#B69A72] transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5 text-[#B69A72]" />
                <span>Product Enquiry & Custom Quote</span>
              </button>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => navigate('/booking')}
                  className="py-3.5 bg-[#EAE3D8] text-[#252522] text-xs uppercase tracking-widest font-semibold hover:bg-[#B69A72] hover:text-white transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Ruler className="w-3.5 h-3.5" />
                  <span>Request Measurement</span>
                </button>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3.5 bg-[#25D366]/15 border border-[#25D366]/40 text-[#252522] text-xs uppercase tracking-widest font-semibold hover:bg-[#25D366] hover:text-white transition-colors flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>

              {(selectedProduct.category === 'curtains' ||
                selectedProduct.category === 'blinds') && (
                <button
                  type="button"
                  onClick={() => {
                    setCustomizerPreselect({
                      productType:
                        selectedProduct.category === 'curtains'
                          ? 'Curtains'
                          : 'Blinds',
                      fabric: selectedProduct.name,
                      color: activeColor,
                      style: selectedProduct.subcategory,
                    });
                    navigate('/customizer');
                  }}
                  className="w-full py-3.5 border border-[#252522] text-[#252522] text-xs uppercase tracking-widest font-medium hover:bg-[#EAE3D8] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Sliders className="w-3.5 h-3.5 text-[#B69A72]" />
                  <span>Configure Exact Width, Drop & Motorization</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Inline Product Enquiry Modal with Glassmorphism */}
        {enquiryModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="xyz-glass-panel max-w-lg w-full p-8 relative space-y-6">
              <button
                type="button"
                onClick={() => setEnquiryModalOpen(false)}
                className="absolute top-5 right-5 text-[#77736D] hover:text-[#252522] cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              {enqReferenceId ? (
                <div className="space-y-4 py-4 text-center">
                  <CheckCircle2 className="w-12 h-12 text-[#B69A72] mx-auto" />
                  <h3 className="font-editorial text-3xl text-[#252522]">
                    Product Enquiry Received
                  </h3>
                  <p className="text-xs uppercase tracking-widest text-[#B69A72]">
                    Reference ID: {enqReferenceId}
                  </p>
                  <p className="text-sm text-[#77736D] leading-relaxed">
                    Thank you, {enqName}. Our XYZ specification specialist will review your request for{' '}
                    <strong className="text-[#252522]">{selectedProduct.name}</strong> ({activeColor}) and coordinate a sample presentation & laser measurement.
                  </p>
                  <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-3 bg-[#25D366] text-white text-xs uppercase tracking-widest font-semibold inline-flex items-center justify-center gap-2"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Continue on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setEnquiryModalOpen(false)}
                      className="px-6 py-3 bg-[#252522] text-white text-xs uppercase tracking-widest font-semibold cursor-pointer"
                    >
                      Done
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[#B69A72] mb-1">
                      Direct Product Specification Request
                    </p>
                    <h3 className="font-editorial text-2xl text-[#252522]">
                      {selectedProduct.name}
                    </h3>
                    <p className="text-xs text-[#77736D] mt-1">
                      SKU: {selectedProduct.sku} · Finish: {activeColor} · Format: {activeSize}
                    </p>
                  </div>

                  <form onSubmit={handleProductEnquirySubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[#252522] mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={enqName}
                        onChange={(e) => setEnqName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full px-3.5 py-2.5 bg-[#F6F3ED] border border-[#252522]/15 text-sm"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs uppercase tracking-wider text-[#252522] mb-1">
                          UAE Mobile / WhatsApp *
                        </label>
                        <input
                          type="tel"
                          required
                          value={enqPhone}
                          onChange={(e) => setEnqPhone(e.target.value)}
                          placeholder="+971 50 123 4567"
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
                          value={enqEmail}
                          onChange={(e) => setEnqEmail(e.target.value)}
                          placeholder="client@domain.ae"
                          className="w-full px-3.5 py-2.5 bg-[#F6F3ED] border border-[#252522]/15 text-sm"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs uppercase tracking-wider text-[#252522] mb-1">
                          Emirate & Community
                        </label>
                        <input
                          type="text"
                          value={enqLocation}
                          onChange={(e) => setEnqLocation(e.target.value)}
                          className="w-full px-3.5 py-2.5 bg-[#F6F3ED] border border-[#252522]/15 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs uppercase tracking-wider text-[#252522] mb-1">
                          Approx. Dimensions / Windows
                        </label>
                        <input
                          type="text"
                          value={enqDimensions}
                          onChange={(e) => setEnqDimensions(e.target.value)}
                          placeholder="e.g., 450cm x 320cm (2 windows)"
                          className="w-full px-3.5 py-2.5 bg-[#F6F3ED] border border-[#252522]/15 text-sm"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[#252522] mb-1">
                        Additional Notes / Swatch Request
                      </label>
                      <textarea
                        rows={2}
                        value={enqNotes}
                        onChange={(e) => setEnqNotes(e.target.value)}
                        placeholder="Tell us about your room, lining preference, or preferred visit day..."
                        className="w-full px-3.5 py-2 bg-[#F6F3ED] border border-[#252522]/15 text-sm"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={enqSubmitting}
                      className="w-full py-3.5 bg-[#252522] text-white text-xs uppercase tracking-widest font-semibold hover:bg-[#B69A72] transition-colors cursor-pointer"
                    >
                      {enqSubmitting
                        ? 'Submitting Enquiry...'
                        : 'Submit Product Enquiry'}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        )}

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-20 pt-14 border-t border-[#252522]/10">
            <h2 className="font-editorial text-3xl text-[#252522] mb-8">
              Related Atelier Specifications
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedProducts.map((rp) => (
                <article
                  key={rp.id}
                  onClick={() => {
                    setActiveGalleryIdx(0);
                    navigate(`/catalogue/${rp.id}`);
                  }}
                  className="bg-white border border-[#252522]/10 overflow-hidden cursor-pointer group"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <ResilientImage
                      src={rp.image}
                      alt={rp.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6">
                    <p className="text-xs text-[#77736D] uppercase mb-1">
                      {rp.subcategory} · {rp.sku}
                    </p>
                    <h3 className="font-editorial text-xl text-[#252522] mb-2">
                      {lang === 'ar' ? rp.nameAr : rp.name}
                    </h3>
                    <span className="text-xs uppercase tracking-widest text-[#B69A72]">
                      Request Custom Quote →
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  // Main Product Catalogue Grid View (/catalogue)
  return (
    <div className="pt-28 pb-24 px-6 max-w-[1360px] mx-auto">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#B69A72] mb-3">
            {lang === 'ar'
              ? 'كتالوج الأقمشة والمفروشات المعمارية — XYZ'
              : 'XYZ Architectural Material & Furnishing Catalogue'}
          </p>
          <h1 className="font-editorial text-4xl sm:text-6xl text-[#252522]">
            {lang === 'ar'
              ? 'الستائر، البلايندز، ورق الجدران، والأثاث المخصص'
              : 'Curtains, Blinds, Wallpaper & Bespoke Finishes'}
          </h1>
          <p className="text-sm text-[#77736D] mt-3 max-w-2xl">
            Discover made-to-measure window treatments, artisanal wallcoverings, European herringbone parquet, hand-tufted carpets, and custom furniture tailored for UAE residences.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto">
          <button
            type="button"
            onClick={() => navigate('/customizer')}
            className="px-5 py-3.5 bg-[#252522] text-white text-xs uppercase tracking-widest hover:bg-[#B69A72] transition-colors inline-flex items-center gap-2 cursor-pointer"
          >
            <Sliders className="w-4 h-4 text-[#B69A72]" />
            <span>
              {lang === 'ar' ? 'مصمم الستائر التفاعلي' : 'Curtain & Blind Customizer'}
            </span>
          </button>
          <button
            type="button"
            onClick={() => navigate('/booking')}
            className="px-5 py-3.5 border border-[#252522] text-[#252522] text-xs uppercase tracking-widest hover:bg-[#EAE3D8] transition-colors inline-flex items-center gap-2 cursor-pointer"
          >
            <Ruler className="w-4 h-4 text-[#B69A72]" />
            <span>Book Home Sample Visit</span>
          </button>
        </div>
      </div>

      {/* Featured Collections Overview Cards (SkiptonWall-inspired) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
        {PRODUCT_COLLECTIONS_OVERVIEW.map((col) => {
          const isActive = categoryFilter === col.category;
          return (
            <div
              key={col.category}
              onClick={() => {
                setCategoryFilter(isActive ? 'all' : col.category);
                setSubFilter('all');
              }}
              className={`group relative overflow-hidden border transition-all cursor-pointer ${
                isActive
                  ? 'border-[#B69A72] ring-2 ring-[#B69A72]/40'
                  : 'border-[#252522]/10 hover:border-[#B69A72]'
              }`}
            >
              <div className="aspect-[16/10] overflow-hidden bg-[#20211F]">
                <ResilientImage
                  src={col.image}
                  alt={col.title}
                  className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#20211F]/90 via-[#20211F]/35 to-transparent" />
              </div>
              <div className="absolute inset-0 p-5 flex flex-col justify-end text-white">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#B69A72] mb-1">
                  {col.subcategories.length} Subcategories
                </span>
                <h2 className="font-editorial text-2xl">{col.title}</h2>
                <p className="text-[11px] text-white/75 line-clamp-1 mt-1">
                  {col.subcategories.join(' · ')}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Shop by Room Bar */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-2.5">
          <Sparkles className="w-3.5 h-3.5 text-[#B69A72]" />
          <span className="text-[11px] uppercase tracking-[0.2em] text-[#77736D] font-semibold">
            Shop by Room / Architectural Space
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          {ROOM_FILTERS.map((room) => (
            <button
              key={room}
              type="button"
              onClick={() => setRoomFilter(room)}
              className={`px-3.5 py-1.5 text-xs border transition-colors cursor-pointer ${
                roomFilter === room
                  ? 'bg-[#252522] text-white border-[#252522]'
                  : 'bg-white text-[#252522] border-[#252522]/15 hover:border-[#B69A72]'
              }`}
            >
              {room}
            </button>
          ))}
        </div>
      </div>

      {/* Primary Category & Subcategory Taxonomy Bar */}
      <div className="bg-white border border-[#252522]/10 p-6 mb-10 space-y-5">
        {/* Search + Primary Category Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[#252522]/10">
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'all', label: 'All Categories' },
              { id: 'curtains', label: 'Curtains (8)' },
              { id: 'blinds', label: 'Blinds (8)' },
              { id: 'wallpaper', label: 'Wallpaper (7)' },
              { id: 'flooring-furniture', label: 'Flooring, Carpets & Furniture (4)' },
            ].map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setCategoryFilter(cat.id);
                  setSubFilter('all');
                }}
                className={`px-4 py-2 text-xs font-medium transition-colors cursor-pointer ${
                  categoryFilter === cat.id
                    ? 'bg-[#252522] text-white'
                    : 'bg-[#F6F3ED] text-[#252522] hover:bg-[#EAE3D8]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative min-w-[260px] sm:min-w-[320px]">
            <Search className="w-4 h-4 text-[#77736D] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search ripple fold, Somfy, silk wallpaper, oak..."
              className="w-full pl-10 pr-8 py-2 bg-[#F6F3ED] border border-[#252522]/15 text-xs focus:outline-none focus:border-[#B69A72]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#77736D] hover:text-[#252522] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Subcategory Pills */}
        <div>
          <span className="text-[11px] uppercase tracking-widest text-[#77736D] block mb-2">
            Subcategory Specification:
          </span>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setSubFilter('all')}
              className={`px-3 py-1.5 text-xs transition-colors cursor-pointer ${
                subFilter === 'all'
                  ? 'bg-[#B69A72] text-white font-medium'
                  : 'bg-[#F6F3ED] text-[#252522] hover:bg-[#EAE3D8]'
              }`}
            >
              All Subcategories
            </button>
            {availableSubcategories.map((sub) => (
              <button
                key={sub}
                type="button"
                onClick={() => setSubFilter(sub)}
                className={`px-3 py-1.5 text-xs transition-colors cursor-pointer ${
                  subFilter.toLowerCase() === sub.toLowerCase()
                    ? 'bg-[#B69A72] text-white font-medium'
                    : 'bg-[#F6F3ED] text-[#252522] hover:bg-[#EAE3D8]'
                }`}
              >
                {sub}
              </button>
            ))}
          </div>
        </div>

        {/* Shop by Style, Material, Colour, Availability & Sort Dropdowns */}
        <div className="pt-4 border-t border-[#252522]/10 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-3">
            <select
              value={styleFilter}
              onChange={(e) => setStyleFilter(e.target.value)}
              aria-label="Shop by style"
              className="px-3 py-2 bg-[#F6F3ED] border border-[#252522]/15 focus:outline-none"
            >
              <option value="all">Shop by Style: All Styles</option>
              {uniqueStyles.map((st) => (
                <option key={st} value={st}>
                  Style: {st}
                </option>
              ))}
            </select>

            <select
              value={materialFilter}
              onChange={(e) => setMaterialFilter(e.target.value)}
              aria-label="Filter by material"
              className="px-3 py-2 bg-[#F6F3ED] border border-[#252522]/15 focus:outline-none max-w-[230px]"
            >
              <option value="all">Material: All Compositions</option>
              {uniqueMaterials.map((mat) => (
                <option key={mat} value={mat}>
                  {mat}
                </option>
              ))}
            </select>

            <select
              value={colorFilter}
              onChange={(e) => setColorFilter(e.target.value)}
              aria-label="Filter by colour"
              className="px-3 py-2 bg-[#F6F3ED] border border-[#252522]/15 focus:outline-none"
            >
              <option value="all">Colour Palette: All Finishes</option>
              {uniqueColors.map((col) => (
                <option key={col} value={col}>
                  {col}
                </option>
              ))}
            </select>

            <select
              value={availabilityFilter}
              onChange={(e) => setAvailabilityFilter(e.target.value)}
              aria-label="Filter by availability"
              className="px-3 py-2 bg-[#F6F3ED] border border-[#252522]/15 focus:outline-none"
            >
              <option value="all">All Availability</option>
              <option value="Made to Measure">Made to Measure</option>
              <option value="In Stock - Dubai Atelier">In Stock - Dubai Atelier</option>
              <option value="Bespoke Commission">Bespoke Commission</option>
            </select>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-[#77736D]">
              Showing <strong className="text-[#252522]">{filteredProducts.length}</strong> specifications
            </span>
            <select
              value={sortBy}
              onChange={(e) =>
                setSortBy(e.target.value as 'featured' | 'newest' | 'alpha')
              }
              aria-label="Sort products"
              className="px-3 py-2 bg-[#F6F3ED] border border-[#252522]/15 focus:outline-none"
            >
              <option value="featured">Sort: Featured</option>
              <option value="newest">Sort: Newest Specifications</option>
              <option value="alpha">Sort: Alphabetical (A–Z)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Empty Filter State */}
      {filteredProducts.length === 0 ? (
        <div className="bg-white border border-[#252522]/10 p-12 text-center space-y-4">
          <h3 className="font-editorial text-3xl text-[#252522]">
            No Matching Specifications Found
          </h3>
          <p className="text-sm text-[#77736D] max-w-md mx-auto">
            We tailor over 2,000 fabrics, wallcoverings, and custom finishes in our Dubai atelier. Reset your filters or book a home swatch consultation.
          </p>
          <div className="flex justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={resetAllFilters}
              className="px-6 py-3 bg-[#252522] text-white text-xs uppercase tracking-widest font-semibold cursor-pointer"
            >
              Reset All Filters
            </button>
            <button
              type="button"
              onClick={() => navigate('/booking')}
              className="px-6 py-3 border border-[#252522] text-[#252522] text-xs uppercase tracking-widest font-semibold cursor-pointer"
            >
              Request Custom Swatch Visit
            </button>
          </div>
        </div>
      ) : (
        /* 3-Column Product Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <article
              key={product.id}
              onClick={() => {
                setActiveGalleryIdx(0);
                navigate(`/catalogue/${product.id}`);
              }}
              className="xyz-glass-card overflow-hidden flex flex-col justify-between group cursor-pointer hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#EAE3D8] relative">
                <ResilientImage
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {product.featured && (
                  <span className="absolute top-3 left-3 xyz-glass-dark text-[#B69A72] px-2.5 py-1 text-[10px] uppercase tracking-widest font-medium">
                    Featured Specification
                  </span>
                )}
                <span className="absolute bottom-3 right-3 xyz-glass-card text-[#252522] px-2.5 py-1 text-[10px] uppercase tracking-wider font-medium">
                  Custom Quote Required
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#77736D] mb-2">
                    <span>{product.subcategory}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono">{product.sku}</span>
                  </div>

                  <h2 className="text-lg font-editorial font-semibold text-[#252522] mb-2 group-hover:text-[#B69A72] transition-colors">
                    {lang === 'ar' ? product.nameAr : product.name}
                  </h2>

                  <p className="text-xs text-[#77736D] line-clamp-2 mb-4 leading-relaxed">
                    {lang === 'ar' ? product.descriptionAr : product.description}
                  </p>

                  <div className="text-xs text-[#77736D] space-y-1.5 mb-5">
                    <p>
                      <span className="text-[#252522] font-medium">Material:</span>{' '}
                      {product.material}
                    </p>
                    <p>
                      <span className="text-[#252522] font-medium">Style:</span>{' '}
                      {product.style}
                    </p>
                    <p>
                      <span className="text-[#252522] font-medium">Finishes:</span>{' '}
                      {product.colors.join(' · ')}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#252522]/10 flex items-center justify-between">
                  <span className="text-xs font-medium text-[#252522] flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-[#B69A72]" />
                    <span>{product.availability}</span>
                  </span>

                  <span className="inline-flex items-center gap-1 text-xs uppercase tracking-widest font-semibold text-[#B69A72]">
                    <span>View & Enquire</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
