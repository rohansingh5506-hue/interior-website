import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  ShieldAlert,
  Upload,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SERVICES_DATA, UAE_SERVICE_AREAS } from '../data/initialData';
import { uploadPersistentMediaFile } from '../lib/mediaStorage';

const UAE_PHONE_REGEX = /^(\+971|00971|05)[0-9\s\-]{7,14}$/;

export const QuotationWizardPage: React.FC = () => {
  const { currentPath, submitEnquiry, user, settings, navigate } = useApp();

  const [step, setStep] = useState<number>(1);

  const queryPart = currentPath.includes('?')
    ? currentPath.slice(currentPath.indexOf('?'))
    : window.location.search;
  const initialServiceParam = new URLSearchParams(queryPart).get('service');

  // Step 1: Select Service
  const [selectedServices, setSelectedServices] = useState<string[]>(() =>
    initialServiceParam
      ? [initialServiceParam]
      : [
          'Complete Interior Design & Turnkey Fit-Out',
          'Motorized Wave Curtains & Blackout Drapery',
        ]
  );

  useEffect(() => {
    const qp = currentPath.includes('?')
      ? currentPath.slice(currentPath.indexOf('?'))
      : window.location.search;
    const srv = new URLSearchParams(qp).get('service');
    if (srv) {
      setSelectedServices([srv]);
    }
  }, [currentPath]);

  // Step 2: Select Property Type
  const [propertyType, setPropertyType] = useState<string>('Signature Villa');

  // Step 3: Select Rooms or Project Areas
  const [selectedRooms, setSelectedRooms] = useState<string[]>([
    'Main Reception / Living Room',
    'Master Bedroom Suite',
  ]);

  // Step 4: Enter Approximate Area and Measurements
  const [totalAreaSqFt, setTotalAreaSqFt] = useState<string>('4,500 sq.ft');
  const [windowCount, setWindowCount] = useState<string>('6 Double-Height Windows');
  const [ceilingHeight, setCeilingHeight] = useState<string>('3.8 Meters');

  // Step 5: Choose Design Preferences
  const [designStyle, setDesignStyle] = useState<string>(
    'Minimalist Warm Luxury (Belgian Linen, Travertine, Walnut)'
  );
  const [colorPalettePref, setColorPalettePref] = useState<string>(
    'Warm Ivory, Sand, Champagne Gold & Charcoal Accents'
  );

  // Step 6: Select Motorization Requirements
  const [motorizationPref, setMotorizationPref] = useState<string>(
    'Full Somfy Smart-Home Motorization (KNX / App / Voice Control)'
  );

  // Step 7: Upload Reference Images or Floor Plan
  const [referenceFile, setReferenceFile] = useState<string>('');
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const [architecturalNotes, setArchitecturalNotes] = useState<string>('');

  // Step 8: Enter Contact Details
  const [fullName, setFullName] = useState<string>(user?.displayName || '');
  const [email, setEmail] = useState<string>(user?.email || '');
  const [phone, setPhone] = useState<string>('+971 50 ');
  const [location, setLocation] = useState<string>('Dubai — Emirates Hills / Palm Jumeirah');
  const [preferredDate, setPreferredDate] = useState<string>('');

  const [errorMsg, setErrorMsg] = useState<string>('');
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [submittedQuote, setSubmittedQuote] = useState<{
    id: string;
    savedToCloud: boolean;
  } | null>(null);

  const toggleService = (title: string) => {
    setSelectedServices((prev) =>
      prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title]
    );
  };

  const toggleRoom = (room: string) => {
    setSelectedRooms((prev) =>
      prev.includes(room) ? prev.filter((item) => item !== room) : [...prev, room]
    );
  };

  const handleReferenceFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorMsg('');
    if (file.type.startsWith('image/')) {
      try {
        setUploadProgress(5);
        const uploaded = await uploadPersistentMediaFile(
          file,
          'image',
          `enquiries-ref-${Date.now()}`,
          (pct) => setUploadProgress(pct)
        );
        setReferenceFile(
          `${file.name} (${Math.round(file.size / 1024)} KB · Stored: ${uploaded.contentHash.slice(0, 8)})`
        );
        setUploadProgress(null);
      } catch (err) {
        setUploadProgress(null);
        setReferenceFile(`${file.name} (${Math.round(file.size / 1024)} KB)`);
        if (err instanceof Error) {
          console.warn('Reference upload notice:', err.message);
        }
      }
    } else {
      setReferenceFile(`${file.name} (${Math.round(file.size / 1024)} KB)`);
    }
  };

  const handleFinalSubmit = async () => {
    setErrorMsg('');
    if (!fullName.trim() || !email.trim() || !location.trim()) {
      setErrorMsg('Please complete all customer contact fields in Step 8.');
      setStep(8);
      return;
    }
    if (!UAE_PHONE_REGEX.test(phone.trim())) {
      setErrorMsg(
        'Please enter a valid UAE phone number starting with +971 or 05 in Step 8.'
      );
      setStep(8);
      return;
    }

    setSubmitting(true);
    try {
      const res = await submitEnquiry({
        enquiryType: 'quotation',
        fullName,
        email,
        phone: phone.trim(),
        location,
        propertyType,
        serviceRequired: selectedServices.join(', ').slice(0, 140) || 'Bespoke Interior Quotation',
        preferredDate,
        preferredTime: 'Flexible — Morning or Afternoon',
        dimensionsSummary: `Rooms: ${selectedRooms.join(', ')} | Area: ${totalAreaSqFt} | Windows: ${windowCount} | Ceiling: ${ceilingHeight}`.slice(
          0,
          400
        ),
        specificationSummary: `Services: ${selectedServices.join(
          ', '
        )} | Rooms: ${selectedRooms.join(
          ', '
        )} | Style: ${designStyle} | Palette: ${colorPalettePref} | Motorization: ${motorizationPref}`.slice(
          0,
          1500
        ),
        notes: architecturalNotes,
        referenceImageName: referenceFile,
      });
      setSubmittedQuote(res);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Unable to submit quotation request.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const stepTitles = [
    '01. Select Service',
    '02. Property Type',
    '03. Rooms & Areas',
    '04. Measurements',
    '05. Design Style',
    '06. Motorization',
    '07. Reference Files',
    '08. Contact Details',
    '09. Review & Submit',
  ];

  const whatsappContinuationHref = submittedQuote
    ? `https://wa.me/${settings.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
        `Hello XYZ Estimating Team, I have submitted my 9-step quotation brief.\n• Reference ID: ${submittedQuote.id}\n• Client: ${fullName}\n• Property: ${propertyType} (${location})\n• Services: ${selectedServices.join(', ')}\n• Rooms: ${selectedRooms.join(', ')}\n• Area/Windows: ${totalAreaSqFt}, ${windowCount}`
      )}`
    : '#';

  return (
    <div className="pt-28 pb-24 px-6 max-w-[1220px] mx-auto">
      <div className="mb-10">
        <p className="text-xs uppercase tracking-[0.2em] text-[#B69A72] mb-2">
          9-Step Structured Architectural Brief — XYZ UAE
        </p>
        <h1 className="font-editorial text-4xl sm:text-5xl text-[#252522] mb-3">
          Bespoke Project Quotation & Consultation Wizard
        </h1>
        <p className="text-sm text-[#77736D] max-w-2xl">
          Follow our 9-step specification journey to configure your services, rooms, approximate dimensions, and motorization requirements. Every submission is assigned a unique reference ID and reviewed by our senior estimating team.
        </p>
      </div>

      {/* 9-Step Progress Indicator */}
      <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-2 mb-10">
        {stepTitles.map((label, idx) => {
          const stepNum = idx + 1;
          const active = step === stepNum;
          const completed = step > stepNum;
          return (
            <button
              key={label}
              type="button"
              onClick={() => setStep(stepNum)}
              className={`p-2.5 text-left border text-[11px] transition-colors cursor-pointer ${
                active
                  ? 'bg-[#252522] text-white border-[#252522]'
                  : completed
                  ? 'bg-[#EAE3D8] text-[#252522] border-[#B69A72]'
                  : 'bg-white text-[#77736D] border-[#252522]/10'
              }`}
            >
              <span className="block font-medium truncate">{label}</span>
            </button>
          );
        })}
      </div>

      <div className="xyz-glass-panel p-8 md:p-12">
        {submittedQuote ? (
          <div className="py-6 space-y-6">
            <div className="flex items-center gap-3 text-[#B69A72]">
              <CheckCircle2 className="w-8 h-8" />
              <div>
                <span className="text-xs uppercase tracking-widest font-semibold block">
                  Quotation Request Confirmed
                </span>
                <span className="font-mono text-sm text-[#252522] font-bold">
                  Unique Enquiry Reference: #{submittedQuote.id}
                </span>
              </div>
            </div>

            <h2 className="font-editorial text-3xl sm:text-4xl text-[#252522]">
              Your 9-Step Architectural Dossier Has Been Logged with XYZ.
            </h2>

            <p className="text-sm text-[#77736D] leading-relaxed max-w-2xl">
              Thank you, <strong className="text-[#252522]">{fullName}</strong>. Our senior interior architect and estimating surveyor have received your specifications for{' '}
              <strong className="text-[#252522]">{propertyType}</strong> in{' '}
              <strong className="text-[#252522]">{location}</strong> ({selectedRooms.join(', ')}).
            </p>

            {/* Explicit Indicative Disclaimer required by brief */}
            <div className="bg-[#F6F3ED] border-l-2 border-[#B69A72] p-5 flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 text-[#B69A72] shrink-0 mt-0.5" />
              <div className="text-xs text-[#252522] space-y-1">
                <p className="font-semibold uppercase tracking-wider">
                  Important Quotation & Site Measurement Notice
                </p>
                <p className="text-[#77736D] leading-relaxed">
                  Any initial budget range or scope summary is strictly indicative. Your final itemized quotation requires technical review by an XYZ project engineer, physical fabric/material selection, and complimentary on-site laser measurement at your UAE property.
                </p>
              </div>
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <a
                href={whatsappContinuationHref}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-4 bg-[#25D366] text-white text-xs uppercase tracking-widest font-semibold hover:opacity-95 transition-opacity inline-flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Continue Conversation on WhatsApp (Ref #{submittedQuote.id})</span>
              </a>

              <button
                type="button"
                onClick={() => navigate('/catalogue')}
                className="px-6 py-4 bg-[#252522] text-white text-xs uppercase tracking-widest font-semibold hover:bg-[#B69A72] transition-colors cursor-pointer"
              >
                Explore Product Catalogue
              </button>

              <button
                type="button"
                onClick={() => {
                  setSubmittedQuote(null);
                  setStep(1);
                }}
                className="px-5 py-4 border border-[#252522]/20 text-[#252522] text-xs uppercase tracking-widest hover:bg-[#EAE3D8] transition-colors cursor-pointer"
              >
                Submit Another Request
              </button>
            </div>
          </div>
        ) : (
          <div>
            {errorMsg && (
              <div className="mb-6 p-4 bg-red-50 border border-red-300 text-xs text-red-800 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* STEP 1: Select Service */}
            {step === 1 && (
              <div className="space-y-6">
                <div>
                  <span className="text-xs uppercase tracking-widest text-[#B69A72] block mb-1">
                    Step 1 of 9
                  </span>
                  <h2 className="font-editorial text-3xl text-[#252522]">
                    Select Required Services
                  </h2>
                  <p className="text-xs text-[#77736D] mt-1">
                    Select one or multiple interior architecture and furnishing disciplines for your project.
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {[
                    'Complete Interior Design & Turnkey Fit-Out',
                    'Motorized Wave Curtains & Blackout Drapery',
                    'Architectural Roller, Roman & Sunscreen Blinds',
                    'Hand-Embossed Silk, Marble & Mural Wallpaper',
                    'Herringbone Oak Parquet Flooring & Hand-Tufted Carpets',
                    'Custom Joinery, Wall Panels & Bespoke Furniture',
                    ...SERVICES_DATA.map((s) => s.title),
                  ].map((srvTitle) => {
                    const active = selectedServices.includes(srvTitle);
                    return (
                      <button
                        key={srvTitle}
                        type="button"
                        onClick={() => toggleService(srvTitle)}
                        className={`p-4 border text-left transition-colors cursor-pointer flex items-center justify-between ${
                          active
                            ? 'bg-[#252522] text-white border-[#252522]'
                            : 'bg-[#F6F3ED] text-[#252522] border-[#252522]/15 hover:border-[#B69A72]'
                        }`}
                      >
                        <span className="font-editorial text-lg">{srvTitle}</span>
                        {active && <CheckCircle2 className="w-4 h-4 text-[#B69A72] shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 2: Select Property Type */}
            {step === 2 && (
              <div className="space-y-6">
                <div>
                  <span className="text-xs uppercase tracking-widest text-[#B69A72] block mb-1">
                    Step 2 of 9
                  </span>
                  <h2 className="font-editorial text-3xl text-[#252522]">
                    Select Property Classification
                  </h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {[
                    'Signature Villa',
                    'Townhouse',
                    'Penthouse / Sky Duplex',
                    'Waterfront Apartment',
                    'Executive Office (DIFC / Downtown)',
                    'Hospitality / Majlis / VIP Lounge',
                  ].map((prop) => (
                    <button
                      key={prop}
                      type="button"
                      onClick={() => setPropertyType(prop)}
                      className={`p-5 border text-left transition-colors cursor-pointer ${
                        propertyType === prop
                          ? 'bg-[#252522] text-white border-[#252522]'
                          : 'bg-[#F6F3ED] text-[#252522] border-[#252522]/15 hover:border-[#B69A72]'
                      }`}
                    >
                      <span className="font-editorial text-xl block">{prop}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* STEP 3: Select Rooms or Project Areas */}
            {step === 3 && (
              <div className="space-y-6">
                <div>
                  <span className="text-xs uppercase tracking-widest text-[#B69A72] block mb-1">
                    Step 3 of 9
                  </span>
                  <h2 className="font-editorial text-3xl text-[#252522]">
                    Select Rooms or Project Areas
                  </h2>
                  <p className="text-xs text-[#77736D] mt-1">
                    Choose all rooms or architectural zones included in this commission.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {[
                    'Main Reception / Living Room',
                    'Formal Majlis',
                    'Master Bedroom Suite',
                    'Guest & Children Bedrooms',
                    'Formal Dining Room',
                    'Double-Height Villa Atrium',
                    'Home Cinema / Media Lounge',
                    'Executive Boardroom & Private Offices',
                    'Full Property Turnkey Scope',
                  ].map((room) => {
                    const active = selectedRooms.includes(room);
                    return (
                      <button
                        key={room}
                        type="button"
                        onClick={() => toggleRoom(room)}
                        className={`p-4 border text-left text-sm transition-colors cursor-pointer flex items-center justify-between ${
                          active
                            ? 'bg-[#252522] text-white border-[#252522]'
                            : 'bg-[#F6F3ED] text-[#252522] border-[#252522]/15 hover:border-[#B69A72]'
                        }`}
                      >
                        <span>{room}</span>
                        {active && <CheckCircle2 className="w-4 h-4 text-[#B69A72] shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 4: Enter Approximate Area and Measurements */}
            {step === 4 && (
              <div className="space-y-6">
                <div>
                  <span className="text-xs uppercase tracking-widest text-[#B69A72] block mb-1">
                    Step 4 of 9
                  </span>
                  <h2 className="font-editorial text-3xl text-[#252522]">
                    Enter Approximate Area & Window Measurements
                  </h2>
                  <p className="text-xs text-[#77736D] mt-1">
                    Provide rough dimensions if available. Our team will perform exact laser measurements during our complimentary site visit.
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-[#252522] mb-2">
                      Approximate Floor Area (sq.ft / sqm)
                    </label>
                    <input
                      type="text"
                      value={totalAreaSqFt}
                      onChange={(e) => setTotalAreaSqFt(e.target.value)}
                      placeholder="e.g. 4,500 sq.ft or 3 Rooms"
                      className="w-full px-4 py-3 bg-[#F6F3ED] border border-[#252522]/15 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-[#252522] mb-2">
                      Number of Windows / Feature Walls
                    </label>
                    <input
                      type="text"
                      value={windowCount}
                      onChange={(e) => setWindowCount(e.target.value)}
                      placeholder="e.g. 6 Large Windows + 2 Feature Walls"
                      className="w-full px-4 py-3 bg-[#F6F3ED] border border-[#252522]/15 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-[#252522] mb-2">
                      Approximate Ceiling Drop Height
                    </label>
                    <input
                      type="text"
                      value={ceilingHeight}
                      onChange={(e) => setCeilingHeight(e.target.value)}
                      placeholder="e.g. 3.6m Standard / 6.5m Double-Height"
                      className="w-full px-4 py-3 bg-[#F6F3ED] border border-[#252522]/15 text-sm"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* STEP 5: Choose Design Preferences */}
            {step === 5 && (
              <div className="space-y-6">
                <div>
                  <span className="text-xs uppercase tracking-widest text-[#B69A72] block mb-1">
                    Step 5 of 9
                  </span>
                  <h2 className="font-editorial text-3xl text-[#252522]">
                    Choose Design & Material Preferences
                  </h2>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-[#252522] mb-2">
                      Aesthetic & Architectural Direction
                    </label>
                    <select
                      value={designStyle}
                      onChange={(e) => setDesignStyle(e.target.value)}
                      className="w-full px-4 py-3 bg-[#F6F3ED] border border-[#252522]/15 text-sm"
                    >
                      <option value="Minimalist Warm Luxury (Belgian Linen, Travertine, Walnut)">
                        Minimalist Warm Luxury (Belgian Linen, Travertine, Walnut)
                      </option>
                      <option value="Contemporary Penthouse Elegance (Silk Sheers, Brushed Brass, Bouclé)">
                        Contemporary Penthouse Elegance (Silk Sheers, Brushed Brass, Bouclé)
                      </option>
                      <option value="Modern Arabian Majlis Couture (Embossed Gold-Leaf Silk, Velvet)">
                        Modern Arabian Majlis Couture (Embossed Gold-Leaf Silk, Velvet)
                      </option>
                      <option value="Executive Architectural Monolith (Solar Mesh, Acoustic Timber)">
                        Executive Architectural Monolith (Solar Mesh, Acoustic Timber)
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-widest text-[#252522] mb-2">
                      Preferred Colour & Tonal Palette
                    </label>
                    <select
                      value={colorPalettePref}
                      onChange={(e) => setColorPalettePref(e.target.value)}
                      className="w-full px-4 py-3 bg-[#F6F3ED] border border-[#252522]/15 text-sm"
                    >
                      <option value="Warm Ivory, Sand, Champagne Gold & Charcoal Accents">
                        Warm Ivory, Sand, Champagne Gold & Charcoal Accents
                      </option>
                      <option value="Oatmeal Linen, Natural Oak & Warm Stone">
                        Oatmeal Linen, Natural Oak & Warm Stone
                      </option>
                      <option value="Pearl Grey, Smoked Walnut & Brushed Bronze">
                        Pearl Grey, Smoked Walnut & Brushed Bronze
                      </option>
                      <option value="Rich Espresso, Emerald / Navy Velvet & Antique Brass">
                        Rich Espresso, Emerald / Navy Velvet & Antique Brass
                      </option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 6: Select Motorization Requirements */}
            {step === 6 && (
              <div className="space-y-6">
                <div>
                  <span className="text-xs uppercase tracking-widest text-[#B69A72] block mb-1">
                    Step 6 of 9
                  </span>
                  <h2 className="font-editorial text-3xl text-[#252522]">
                    Select Motorization & Smart-Home Requirements
                  </h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    'Full Somfy Smart-Home Motorization (KNX / Crestron / Control4 / App)',
                    'Somfy Rechargeable WireFree Battery Motors (Zero Electrical Chasing)',
                    'Hybrid Setup (Motorized Main Reception + Manual Bedrooms)',
                    'Whisper-Smooth Manual Architectural Aluminium Tracks',
                    'Not Applicable (Wallpaper / Flooring / Furniture Scope Only)',
                  ].map((mot) => (
                    <button
                      key={mot}
                      type="button"
                      onClick={() => setMotorizationPref(mot)}
                      className={`p-5 border text-left transition-colors cursor-pointer ${
                        motorizationPref === mot
                          ? 'bg-[#252522] text-white border-[#252522]'
                          : 'bg-[#F6F3ED] text-[#252522] border-[#252522]/15 hover:border-[#B69A72]'
                      }`}
                    >
                      <span className="font-editorial text-lg block">{mot}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* STEP 7: Upload Reference Images or Floor Plan */}
            {step === 7 && (
              <div className="space-y-6">
                <div>
                  <span className="text-xs uppercase tracking-widest text-[#B69A72] block mb-1">
                    Step 7 of 9
                  </span>
                  <h2 className="font-editorial text-3xl text-[#252522]">
                    Upload Reference Images or Floor Plan
                  </h2>
                </div>
                <label className="flex flex-col items-center justify-center p-10 bg-[#F6F3ED] border border-dashed border-[#252522]/30 cursor-pointer hover:border-[#B69A72]">
                  <Upload className="w-8 h-8 text-[#B69A72] mb-3" />
                  <span className="text-sm font-medium text-[#252522]">
                    {referenceFile ||
                      'Click to attach room photo, moodboard, or architectural floor plan'}
                  </span>
                  <span className="text-xs text-[#77736D] mt-1">
                    Supports JPG, PNG, WebP, or PDF up to 10MB
                  </span>
                  {uploadProgress !== null && (
                    <span className="mt-2 text-xs text-[#B69A72] font-mono">
                      Uploading reference media... {uploadProgress}%
                    </span>
                  )}
                  <input
                    type="file"
                    accept="image/*,.pdf"
                    onChange={handleReferenceFileUpload}
                    className="hidden"
                  />
                </label>

                <div>
                  <label className="block text-xs uppercase tracking-widest text-[#252522] mb-2">
                    Additional Project Notes & Target Handover Timeline
                  </label>
                  <textarea
                    rows={3}
                    value={architecturalNotes}
                    onChange={(e) => setArchitecturalNotes(e.target.value)}
                    placeholder="Describe any existing gypsum curtain pockets, target move-in date, or specific fabric requests..."
                    className="w-full px-4 py-3 bg-[#F6F3ED] border border-[#252522]/15 text-sm"
                  />
                </div>
              </div>
            )}

            {/* STEP 8: Enter Contact Details */}
            {step === 8 && (
              <div className="space-y-6">
                <div>
                  <span className="text-xs uppercase tracking-widest text-[#B69A72] block mb-1">
                    Step 8 of 9
                  </span>
                  <h2 className="font-editorial text-3xl text-[#252522]">
                    Enter Client Contact & UAE Location Details
                  </h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-[#252522] mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your Full Name"
                      className="w-full px-4 py-3 bg-[#F6F3ED] border border-[#252522]/15 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-[#252522] mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.ae"
                      className="w-full px-4 py-3 bg-[#F6F3ED] border border-[#252522]/15 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-[#252522] mb-2">
                      UAE Mobile / WhatsApp (+971 / 05...) *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+971 50 123 4567"
                      className="w-full px-4 py-3 bg-[#F6F3ED] border border-[#252522]/15 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-[#252522] mb-2">
                      Emirate & Community *
                    </label>
                    <input
                      type="text"
                      required
                      list="uae-communities-list"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="e.g. Emirates Hills, Palm Jumeirah, Saadiyat Island"
                      className="w-full px-4 py-3 bg-[#F6F3ED] border border-[#252522]/15 text-sm"
                    />
                    <datalist id="uae-communities-list">
                      {UAE_SERVICE_AREAS.flatMap((area) =>
                        area.communities.map((comm) => (
                          <option
                            key={`${area.emirate}-${comm}`}
                            value={`${area.emirate} — ${comm}`}
                          />
                        ))
                      )}
                    </datalist>
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-[#252522] mb-2">
                      Preferred Site Measurement Date (Optional)
                    </label>
                    <input
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full px-4 py-3 bg-[#F6F3ED] border border-[#252522]/15 text-sm"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* STEP 9: Review and Submit */}
            {step === 9 && (
              <div className="space-y-6">
                <div>
                  <span className="text-xs uppercase tracking-widest text-[#B69A72] block mb-1">
                    Step 9 of 9
                  </span>
                  <h2 className="font-editorial text-3xl text-[#252522]">
                    Review Structured Specification & Submit
                  </h2>
                </div>
                <div className="bg-[#F6F3ED] border border-[#252522]/15 p-6 space-y-3 text-xs">
                  <p>
                    <strong>01 · Selected Services:</strong> {selectedServices.join(' · ')}
                  </p>
                  <p>
                    <strong>02 · Property Type:</strong> {propertyType}
                  </p>
                  <p>
                    <strong>03 · Rooms / Areas:</strong> {selectedRooms.join(' · ')}
                  </p>
                  <p>
                    <strong>04 · Approximate Measurements:</strong> {totalAreaSqFt} ·{' '}
                    {windowCount} · Ceiling: {ceilingHeight}
                  </p>
                  <p>
                    <strong>05 · Design & Palette:</strong> {designStyle} · {colorPalettePref}
                  </p>
                  <p>
                    <strong>06 · Motorization:</strong> {motorizationPref}
                  </p>
                  <p>
                    <strong>07 · Reference File:</strong> {referenceFile || 'None attached'}
                  </p>
                  <p>
                    <strong>08 · Client & Location:</strong> {fullName} · {email} · {phone} ·{' '}
                    {location}
                  </p>
                </div>

                {/* Mandatory Disclaimer before Submission */}
                <div className="bg-[#EAE3D8] border-l-2 border-[#B69A72] p-4 text-xs text-[#252522]">
                  <strong>Indicative Estimate Disclaimer:</strong> Please note that any preliminary estimate or specification summary is indicative only. Final project pricing requires architectural review, physical fabric/material confirmation, and on-site laser measurement by our UAE engineering team.
                </div>

                <button
                  type="button"
                  disabled={submitting}
                  onClick={handleFinalSubmit}
                  className="w-full py-4 bg-[#252522] text-white text-xs uppercase tracking-widest font-semibold hover:bg-[#B69A72] transition-colors cursor-pointer"
                >
                  {submitting
                    ? 'Transmitting 9-Step Project Brief...'
                    : 'Submit 9-Step Quotation Request'}
                </button>
              </div>
            )}

            {/* Wizard Navigation Footer */}
            <div className="mt-10 pt-6 border-t border-[#252522]/10 flex items-center justify-between">
              <button
                type="button"
                disabled={step === 1}
                onClick={() => setStep((s) => Math.max(1, s - 1))}
                className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#252522]/20 text-xs uppercase tracking-widest disabled:opacity-40 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Previous Step</span>
              </button>

              {step < 9 && (
                <button
                  type="button"
                  onClick={() => setStep((s) => Math.min(9, s + 1))}
                  className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#252522] text-white text-xs uppercase tracking-widest hover:bg-[#B69A72] transition-colors cursor-pointer"
                >
                  <span>Continue to Step {step + 1}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
