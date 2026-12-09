import React, { useState } from 'react';
import { CheckCircle2, MessageCircle, Ruler, Sliders } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { GENERATED_IMAGES } from '../data/initialData';
import { ResilientImage } from '../components/ResilientImage';

const UAE_PHONE_REGEX = /^(\+971|00971|05)[0-9\s\-]{7,14}$/;

export const CustomizerPage: React.FC = () => {
  const {
    lang,
    customizerPreselect,
    submitEnquiry,
    settings,
    user,
    signInWithGoogle,
  } = useApp();

  const [productType, setProductType] = useState<'Curtains' | 'Blinds'>(
    customizerPreselect?.productType || 'Curtains'
  );
  const [fabric, setFabric] = useState<string>(
    customizerPreselect?.fabric || 'Belgian Raw Linen Sheer (320cm Wide)'
  );
  const [color, setColor] = useState<string>(
    customizerPreselect?.color || 'Warm Ivory (#F6F3ED)'
  );
  const [style, setStyle] = useState<string>(
    customizerPreselect?.style || 'Wave S-Fold (80mm Glider Spacing)'
  );
  const [widthCm, setWidthCm] = useState<number>(380);
  const [heightCm, setHeightCm] = useState<number>(340);
  const [mounting, setMounting] = useState<string>(
    'Recessed Ceiling Gypsum Pocket'
  );
  const [controlType, setControlType] = useState<string>(
    'Somfy Glydea Ultra Motorized (Smart Home Ready)'
  );

  // Customer Contact Form for Custom Quote Submission
  const [fullName, setFullName] = useState<string>(user?.displayName || '');
  const [email, setEmail] = useState<string>(user?.email || '');
  const [phone, setPhone] = useState<string>('+971 50 ');
  const [location, setLocation] = useState<string>('Palm Jumeirah, Dubai');
  const [notes, setNotes] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [submittedRef, setSubmittedRef] = useState<{
    id: string;
    savedToCloud: boolean;
  } | null>(null);

  const fabricOptions =
    productType === 'Curtains'
      ? [
          'Belgian Raw Linen Sheer (320cm Wide)',
          'Sovereign 100% Thermal Blackout Chenille',
          'Double-Layer Hotel System (Wave Sheer + Thermal Blackout)',
          'Italian Heavyweight Bouclé Drapery',
          'Raw Silk & Linen Blend',
        ]
      : [
          'Woven Timber Reed & Raw Silk Roman',
          'Helios 3% Anti-Glare Solar Screen Mesh',
          '100% Blackout Architectural Roller',
          'Zebra Day-Night Dual Layer Weave',
        ];

  const styleOptions =
    productType === 'Curtains'
      ? [
          'Wave S-Fold (80mm Glider Spacing)',
          'Double Pinch Pleat (Tailored French Heading)',
          'Triple Pinch Pleat (Classic Villa Heading)',
          'Architectural Eyelet',
        ]
      : [
          'Tailored Flat-Fold Roman with Contrast Border',
          'Concealed Fascia Cassette Roller',
          'Recessed Ceiling Pocket Roller',
          'Vertical Architectural Louvers',
        ];

  const colorOptions = [
    'Warm Ivory (#F6F3ED)',
    'Champagne Sand (#D5C5AE)',
    'Desert Travertine (#C2B29B)',
    'Cashmere Grey (#9E9A93)',
    'Deep Charcoal (#252522)',
  ];

  // Technical recommendation helper (Non-price architectural telemetry)
  const recommendedPocketWidth =
    fabric.includes('Double-Layer') ? '24 cm' : productType === 'Curtains' ? '15 cm' : '12 cm';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!fullName.trim() || !email.trim()) {
      setErrorMsg('Please enter your full name and email address.');
      return;
    }

    if (!UAE_PHONE_REGEX.test(phone.trim())) {
      setErrorMsg(
        'Please enter a valid UAE contact number starting with +971 or 05 (e.g. +971 50 123 4567).'
      );
      return;
    }

    if (widthCm < 40 || widthCm > 1500 || heightCm < 40 || heightCm > 1000) {
      setErrorMsg(
        'Please enter realistic architectural dimensions (Width 40–1500 cm, Height 40–1000 cm).'
      );
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitEnquiry({
        enquiryType: 'customization',
        fullName,
        email,
        phone: phone.trim(),
        location,
        propertyType: 'Residential / Custom Window',
        serviceRequired: `Custom ${productType} (${style})`,
        preferredDate: '',
        preferredTime: '',
        dimensionsSummary: `Width: ${widthCm} cm × Height/Drop: ${heightCm} cm | Mounting: ${mounting}`,
        specificationSummary: `Product: ${productType} | Fabric: ${fabric} | Color: ${color} | Style: ${style} | Control: ${controlType} | Rec. Pocket: ${recommendedPocketWidth}`,
        notes,
        referenceImageName: '',
      });
      setSubmittedRef(result);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Unable to submit customization request.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="pt-28 pb-24 px-6 max-w-[1360px] mx-auto">
      <div className="max-w-3xl mb-12">
        <p className="text-xs uppercase tracking-[0.2em] text-[#B69A72] mb-3">
          {lang === 'ar'
            ? 'استوديو التفصيل التفاعلي'
            : 'Bespoke Window Treatment Configurator'}
        </p>
        <h1 className="font-editorial text-4xl sm:text-6xl text-[#252522] mb-4">
          {lang === 'ar'
            ? 'صمم ستائرك والبلايندز حسب مقاسات نوافذك'
            : 'Interactive Curtain & Blind Customizer'}
        </h1>
        <p className="text-base text-[#77736D] leading-relaxed">
          Configure your exact window width, drop height, heading pleat geometry, ceiling pocket mounting, and Somfy motorization. Submit your live specification sheet to receive a tailored architect quotation and physical fabric sample book at your residence.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Configuration Controls (7 cols) */}
        <div className="lg:col-span-7 bg-white border border-[#252522]/15 p-8 space-y-8">
          {/* 1. Product Type */}
          <div>
            <label className="block text-xs uppercase tracking-widest text-[#252522] font-semibold mb-3">
              01. Select Product Category
            </label>
            <div className="grid grid-cols-2 gap-4">
              {(['Curtains', 'Blinds'] as const).map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => {
                    setProductType(type);
                    setFabric(
                      type === 'Curtains'
                        ? 'Belgian Raw Linen Sheer (320cm Wide)'
                        : 'Woven Timber Reed & Raw Silk Roman'
                    );
                    setStyle(
                      type === 'Curtains'
                        ? 'Wave S-Fold (80mm Glider Spacing)'
                        : 'Tailored Flat-Fold Roman with Contrast Border'
                    );
                  }}
                  className={`py-4 px-5 border text-left transition-colors cursor-pointer ${
                    productType === type
                      ? 'bg-[#252522] text-white border-[#252522]'
                      : 'bg-[#F6F3ED] text-[#252522] border-[#252522]/15 hover:border-[#B69A72]'
                  }`}
                >
                  <span className="font-editorial text-2xl block">{type}</span>
                  <span className="text-xs opacity-75">
                    {type === 'Curtains'
                      ? 'Floor-to-ceiling wave sheers & blackout drapery'
                      : 'Architectural Roman, Solar Screen & Blackout rollers'}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* 2. Fabric Selection */}
          <div>
            <label className="block text-xs uppercase tracking-widest text-[#252522] font-semibold mb-3">
              02. Select Textile & Lining Specification
            </label>
            <div className="grid grid-cols-1 gap-2.5">
              {fabricOptions.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setFabric(item)}
                  className={`p-3.5 border text-left text-sm transition-colors cursor-pointer ${
                    fabric === item
                      ? 'bg-[#252522] text-white border-[#252522]'
                      : 'bg-[#F6F3ED] text-[#252522] border-[#252522]/15 hover:border-[#B69A72]'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* 3. Colourway */}
          <div>
            <label className="block text-xs uppercase tracking-widest text-[#252522] font-semibold mb-3">
              03. Select Colour Palette
            </label>
            <div className="flex flex-wrap gap-2.5">
              {colorOptions.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setColor(c)}
                  className={`px-4 py-2.5 text-xs border transition-colors cursor-pointer ${
                    color === c
                      ? 'bg-[#252522] text-white border-[#252522]'
                      : 'bg-[#F6F3ED] text-[#252522] border-[#252522]/15 hover:border-[#B69A72]'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* 4. Heading / Fold Style */}
          <div>
            <label className="block text-xs uppercase tracking-widest text-[#252522] font-semibold mb-3">
              04. Select Heading & Fold Architecture
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {styleOptions.map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStyle(st)}
                  className={`p-3.5 border text-left text-xs transition-colors cursor-pointer ${
                    style === st
                      ? 'bg-[#252522] text-white border-[#252522]'
                      : 'bg-[#F6F3ED] text-[#252522] border-[#252522]/15 hover:border-[#B69A72]'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          {/* 5. Window Width & Drop Height (cm) */}
          <div>
            <label className="block text-xs uppercase tracking-widest text-[#252522] font-semibold mb-3">
              05. Approximate Dimensions (Centimeters)
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-[#F6F3ED] p-5 border border-[#252522]/10">
              <div>
                <label className="block text-xs text-[#77736D] mb-1.5">
                  Track / Window Width (cm) — <span className="font-mono text-[#252522]">{widthCm} cm</span>
                </label>
                <input
                  type="number"
                  min={40}
                  max={1500}
                  value={widthCm}
                  onChange={(e) => setWidthCm(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 bg-white border border-[#252522]/20 text-sm font-mono"
                />
              </div>
              <div>
                <label className="block text-xs text-[#77736D] mb-1.5">
                  Floor-to-Ceiling Drop Height (cm) — <span className="font-mono text-[#252522]">{heightCm} cm</span>
                </label>
                <input
                  type="number"
                  min={40}
                  max={1000}
                  value={heightCm}
                  onChange={(e) => setHeightCm(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 bg-white border border-[#252522]/20 text-sm font-mono"
                />
              </div>
            </div>
            <p className="text-xs text-[#77736D] mt-2">
              * Exact millimeter dimensions will be verified during your complimentary laser site survey.
            </p>
          </div>

          {/* 6. Mounting Preference & 7. Manual or Motorized */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs uppercase tracking-widest text-[#252522] font-semibold mb-2">
                06. Mounting Preference
              </label>
              <select
                value={mounting}
                onChange={(e) => setMounting(e.target.value)}
                className="w-full px-3.5 py-3 bg-[#F6F3ED] border border-[#252522]/20 text-xs"
              >
                <option value="Recessed Ceiling Gypsum Pocket">
                  Recessed Ceiling Gypsum Pocket
                </option>
                <option value="Direct Ceiling Surface Track">
                  Direct Ceiling Surface Track
                </option>
                <option value="Wall-Mounted Architectural Bracket">
                  Wall-Mounted Architectural Bracket
                </option>
                <option value="Inside Window Recess">
                  Inside Window Recess
                </option>
              </select>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-widest text-[#252522] font-semibold mb-2">
                07. Operation & Motorization
              </label>
              <select
                value={controlType}
                onChange={(e) => setControlType(e.target.value)}
                className="w-full px-3.5 py-3 bg-[#F6F3ED] border border-[#252522]/20 text-xs"
              >
                <option value="Somfy Glydea Ultra Motorized (Smart Home Ready)">
                  Somfy Glydea Ultra Motorized (230V / KNX)
                </option>
                <option value="Somfy WireFree Lithium-Ion Battery Motor">
                  Somfy WireFree Rechargeable Battery Motor
                </option>
                <option value="Whisper-Smooth Hand-Drawn Architectural Track">
                  Whisper-Smooth Manual Hand-Drawn Track
                </option>
              </select>
            </div>
          </div>
        </div>

        {/* Right Live Summary & Quote Submission Panel (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#20211F] text-white p-8 border border-[#252522]/15 space-y-6">
            <div className="aspect-[16/10] overflow-hidden border border-white/15">
              <ResilientImage
                src={
                  productType === 'Curtains'
                    ? GENERATED_IMAGES.curtainsWave
                    : GENERATED_IMAGES.blindsRoman
                }
                alt={`Preview of ${productType}`}
              />
            </div>

            <div>
              <p className="text-xs uppercase tracking-widest text-[#B69A72] mb-1">
                Live Specification Schedule
              </p>
              <h2 className="font-editorial text-3xl text-white">
                Bespoke {productType} Schedule
              </h2>
            </div>

            <div className="space-y-2.5 text-xs border-y border-white/15 py-5">
              <div className="flex justify-between gap-4">
                <span className="text-[#EAE3D8]/65">Product Type:</span>
                <span className="font-medium text-right">{productType}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#EAE3D8]/65">Textile Specification:</span>
                <span className="font-medium text-right">{fabric}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#EAE3D8]/65">Colourway:</span>
                <span className="font-medium text-right">{color}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#EAE3D8]/65">Heading / Fold Style:</span>
                <span className="font-medium text-right">{style}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#EAE3D8]/65">Window Dimensions:</span>
                <span className="font-mono text-right">
                  {widthCm} cm (W) × {heightCm} cm (H)
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#EAE3D8]/65">Mounting Profile:</span>
                <span className="font-medium text-right">{mounting}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#EAE3D8]/65">Rec. Gypsum Pocket Width:</span>
                <span className="font-mono text-[#B69A72] text-right">
                  {recommendedPocketWidth}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#EAE3D8]/65">Drive Mechanism:</span>
                <span className="font-medium text-right">{controlType}</span>
              </div>
              <div className="flex justify-between gap-4 pt-2 border-t border-white/10">
                <span className="text-[#EAE3D8]/65">Quotation Status:</span>
                <span className="text-[#B69A72] uppercase tracking-widest font-semibold">
                  Request Custom Quote
                </span>
              </div>
            </div>

            {submittedRef ? (
              <div className="bg-white/10 border border-[#B69A72] p-6 space-y-3">
                <div className="flex items-center gap-2 text-[#B69A72]">
                  <CheckCircle2 className="w-5 h-5" />
                  <span className="text-xs uppercase tracking-widest font-semibold">
                    Customization Request Logged ({submittedRef.id})
                  </span>
                </div>
                <p className="text-xs text-[#EAE3D8]/90 leading-relaxed">
                  Your bespoke {productType.toLowerCase()} schedule has been saved. Our senior window treatment specialist will prepare your itemized quotation and contact you to confirm your free on-site laser survey.
                </p>
                <a
                  href={`https://wa.me/${settings.whatsappNumber.replace(
                    /[^0-9]/g,
                    ''
                  )}?text=${encodeURIComponent(
                    `Hello XYZ, I submitted Customizer Ref ${submittedRef.id}: ${productType} (${fabric}, ${widthCm}x${heightCm}cm, ${controlType}).`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#B69A72] text-white text-xs uppercase tracking-widest"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send Specification via WhatsApp</span>
                </a>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="flex items-center justify-between">
                  <p className="text-xs uppercase tracking-widest text-[#B69A72]">
                    Submit For Tailored Quotation
                  </p>
                  {!user && (
                    <button
                      type="button"
                      onClick={signInWithGoogle}
                      className="text-[11px] text-[#EAE3D8]/80 underline hover:text-white cursor-pointer"
                    >
                      Optional: Sign in with Google for Cloud Sync
                    </button>
                  )}
                </div>

                {errorMsg && (
                  <div className="p-3 bg-red-950/80 border border-red-400 text-xs text-red-100">
                    {errorMsg}
                  </div>
                )}

                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your Full Name *"
                  className="w-full px-3.5 py-2.5 bg-white/10 border border-white/20 text-xs text-white placeholder:text-white/50 focus:outline-none focus:border-[#B69A72]"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email Address *"
                    className="w-full px-3.5 py-2.5 bg-white/10 border border-white/20 text-xs text-white placeholder:text-white/50 focus:outline-none focus:border-[#B69A72]"
                  />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="UAE Mobile (+971 50...) *"
                    className="w-full px-3.5 py-2.5 bg-white/10 border border-white/20 text-xs text-white placeholder:text-white/50 focus:outline-none focus:border-[#B69A72]"
                  />
                </div>

                <input
                  type="text"
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Property Community (e.g. Dubai Hills, Palm Jumeirah) *"
                  className="w-full px-3.5 py-2.5 bg-white/10 border border-white/20 text-xs text-white placeholder:text-white/50 focus:outline-none focus:border-[#B69A72]"
                />

                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Number of windows or special architectural notes..."
                  className="w-full px-3.5 py-2.5 bg-white/10 border border-white/20 text-xs text-white placeholder:text-white/50 focus:outline-none focus:border-[#B69A72]"
                />

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-4 bg-[#B69A72] text-white text-xs uppercase tracking-widest font-semibold hover:bg-white hover:text-[#20211F] transition-colors cursor-pointer"
                >
                  {submitting
                    ? 'Submitting Specification...'
                    : 'Request Custom Quote for This Configuration'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
