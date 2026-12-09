import React, { useEffect, useState } from 'react';
import { Calendar, CheckCircle2, Clock, MessageCircle, Upload } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SERVICES_DATA } from '../data/initialData';

const UAE_PHONE_REGEX = /^(\+971|00971|05)[0-9\s\-]{7,14}$/;

export const BookingPage: React.FC = () => {
  const { lang, currentPath, submitEnquiry, settings, user, signInWithGoogle } = useApp();

  const todayIso = new Date().toISOString().split('T')[0];

  const queryPart = currentPath.includes('?')
    ? currentPath.slice(currentPath.indexOf('?'))
    : window.location.search;
  const initialServiceParam = new URLSearchParams(queryPart).get('service');

  const [fullName, setFullName] = useState(user?.displayName || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState('+971 50 ');
  const [location, setLocation] = useState('Dubai Hills Estate, Dubai');
  const [propertyType, setPropertyType] = useState('Villa');
  const [serviceRequired, setServiceRequired] = useState(
    initialServiceParam || 'Bespoke Curtains, Blinds & Window Styling'
  );

  useEffect(() => {
    const qp = currentPath.includes('?')
      ? currentPath.slice(currentPath.indexOf('?'))
      : window.location.search;
    const srv = new URLSearchParams(qp).get('service');
    if (srv) {
      setServiceRequired(srv);
    }
  }, [currentPath]);
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('10:00 AM - 12:00 PM');
  const [notes, setNotes] = useState('');
  const [referenceImageName, setReferenceImageName] = useState('');

  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<{
    id: string;
    savedToCloud: boolean;
  } | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const allowed = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];
    if (!allowed.includes(file.type)) {
      setErrorMsg('Please upload a JPG, PNG, WebP image or PDF floorplan.');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setErrorMsg('File size must be under 10 MB.');
      return;
    }
    setErrorMsg('');
    setReferenceImageName(`${file.name} (${Math.round(file.size / 1024)} KB)`);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!fullName.trim() || !email.trim() || !location.trim()) {
      setErrorMsg('Please fill in all required contact and property location fields.');
      return;
    }

    if (!UAE_PHONE_REGEX.test(phone.trim())) {
      setErrorMsg(
        'Please enter a valid UAE contact number starting with +971 or 05 (e.g., +971 50 123 4567).'
      );
      return;
    }

    if (!preferredDate) {
      setErrorMsg('Please select your preferred consultation date.');
      return;
    }

    if (preferredDate < todayIso) {
      setErrorMsg(
        'Past dates cannot be booked. Please choose today or an upcoming date.'
      );
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitEnquiry({
        enquiryType: 'consultation',
        fullName,
        email,
        phone: phone.trim(),
        location,
        propertyType,
        serviceRequired,
        preferredDate,
        preferredTime,
        dimensionsSummary: '',
        specificationSummary: `Site Visit Request · ${propertyType} in ${location}`,
        notes,
        referenceImageName,
      });
      setConfirmation(result);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Could not complete booking.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappDirectUrl = `https://wa.me/${settings.whatsappNumber.replace(
    /[^0-9]/g,
    ''
  )}?text=${encodeURIComponent(
    `Hello XYZ, I would like to book a free site consultation for my ${propertyType} in ${location} regarding ${serviceRequired}.`
  )}`;

  return (
    <div className="pt-28 pb-24 px-6 max-w-[1360px] mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Editorial Context */}
        <div className="lg:col-span-5 space-y-6">
          <p className="text-xs uppercase tracking-[0.2em] text-[#B69A72]">
            {lang === 'ar'
              ? 'استشارة مجانية ومعاينة بالليزر'
              : 'Complimentary UAE Site Visit & Sample Presentation'}
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl text-[#252522] leading-tight">
            {lang === 'ar'
              ? 'احجز زيارة استشارية مجانية في منزلك أو مكتبك'
              : 'Book a Complimentary Design & Measurement Consultation'}
          </h1>
          <p className="text-sm text-[#77736D] leading-relaxed">
            Our senior interior architects and window couture specialists visit properties across Dubai, Abu Dhabi, and Sharjah at no cost — bringing curated Belgian linen books, raw silk wallpaper swatches, oak parquet samples, and laser measurement instruments.
          </p>

          <div className="xyz-glass-card p-6 space-y-4 text-xs">
            <h3 className="font-editorial text-2xl text-[#252522]">
              What Happens During Your Appointment
            </h3>
            <p className="text-[#77736D]">
              01 · Millimeter-accurate laser measurement of all windows, ceiling pockets, or rooms.
            </p>
            <p className="text-[#77736D]">
              02 · Physical fabric, wallpaper, and flooring sample evaluation under your room’s natural light.
            </p>
            <p className="text-[#77736D]">
              03 · Technical review of electrical points for Somfy motorization & smart-home integration.
            </p>
            <p className="text-[#77736D]">
              04 · Itemized, zero-obligation architectural quotation delivered within 24 hours.
            </p>
          </div>

          <div className="xyz-glass-dark text-white p-6 space-y-4">
            <p className="text-xs uppercase tracking-widest text-[#B69A72]">
              Prefer Instant WhatsApp Scheduling?
            </p>
            <p className="text-xs text-[#EAE3D8]/80 leading-relaxed">
              Message our Dubai concierge team directly on WhatsApp to share your location pin or floorplan PDF.
            </p>
            <a
              href={whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#B69A72] text-white text-xs uppercase tracking-widest hover:bg-white hover:text-[#20211F] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Book via WhatsApp Concierge</span>
            </a>
          </div>
        </div>

        {/* Right Consultation Booking Form with Glassmorphism */}
        <div className="lg:col-span-7 xyz-glass-panel p-8 md:p-10">
          {confirmation ? (
            <div className="py-8 space-y-6">
              <div className="flex items-center gap-3 text-[#B69A72]">
                <CheckCircle2 className="w-7 h-7" />
                <span className="text-xs uppercase tracking-widest font-semibold">
                  Consultation Request Confirmed · Ref #{confirmation.id}
                </span>
              </div>
              <h2 className="font-editorial text-3xl sm:text-4xl text-[#252522]">
                Thank you, {fullName}. Your consultation request is scheduled for review.
              </h2>
              <p className="text-sm text-[#77736D] leading-relaxed">
                Our studio administrator has been notified and will confirm your appointment slot for{' '}
                <strong className="text-[#252522]">{preferredDate}</strong> ({preferredTime}) at{' '}
                <strong className="text-[#252522]">{location}</strong>.
              </p>

              <div className="p-5 bg-[#F6F3ED] border border-[#252522]/10 text-xs space-y-1.5">
                <p>
                  <strong>Service Requested:</strong> {serviceRequired}
                </p>
                <p>
                  <strong>Property Type:</strong> {propertyType}
                </p>
                <p>
                  <strong>UAE Contact Number:</strong> {phone}
                </p>
                {referenceImageName && (
                  <p>
                    <strong>Attached Reference File:</strong> {referenceImageName}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => setConfirmation(null)}
                  className="px-6 py-3 bg-[#252522] text-white text-xs uppercase tracking-widest cursor-pointer"
                >
                  Book Another Appointment
                </button>
                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 border border-[#252522] text-xs uppercase tracking-widest"
                >
                  Share Location Pin on WhatsApp
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#252522]/10">
                <h2 className="font-editorial text-3xl text-[#252522]">
                  Appointment Details
                </h2>
                {!user && (
                  <button
                    type="button"
                    onClick={signInWithGoogle}
                    className="text-xs text-[#B69A72] hover:underline cursor-pointer"
                  >
                    Sign in with Google to track booking in your account
                  </button>
                )}
              </div>

              {errorMsg && (
                <div className="p-4 bg-red-50 border border-red-300 text-xs text-red-800">
                  {errorMsg}
                </div>
              )}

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
                    placeholder="e.g. Tariq Al-Ghurair"
                    className="w-full px-4 py-3 bg-[#F6F3ED] border border-[#252522]/15 text-sm focus:outline-none focus:border-[#B69A72]"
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
                    placeholder="name@domain.ae"
                    className="w-full px-4 py-3 bg-[#F6F3ED] border border-[#252522]/15 text-sm focus:outline-none focus:border-[#B69A72]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs uppercase tracking-widest text-[#252522] mb-2">
                    UAE Contact Number * (+971 / 05...)
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+971 50 123 4567"
                    className="w-full px-4 py-3 bg-[#F6F3ED] border border-[#252522]/15 text-sm focus:outline-none focus:border-[#B69A72]"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-widest text-[#252522] mb-2">
                    Property Location (Community & Emirate) *
                  </label>
                  <input
                    type="text"
                    required
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Emirates Hills, Palm Jumeirah, Saadiyat"
                    className="w-full px-4 py-3 bg-[#F6F3ED] border border-[#252522]/15 text-sm focus:outline-none focus:border-[#B69A72]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs uppercase tracking-widest text-[#252522] mb-2">
                    Property Type *
                  </label>
                  <select
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value)}
                    className="w-full px-4 py-3 bg-[#F6F3ED] border border-[#252522]/15 text-sm focus:outline-none focus:border-[#B69A72]"
                  >
                    <option value="Villa">Private Villa / Mansion</option>
                    <option value="Penthouse">Penthouse / Duplex</option>
                    <option value="Apartment">Apartment / Residence</option>
                    <option value="Executive Office">Executive Office / DIFC Suite</option>
                    <option value="Hospitality / Boutique">Restaurant / Hospitality / Boutique</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-widest text-[#252522] mb-2">
                    Primary Service Required *
                  </label>
                  <select
                    value={serviceRequired}
                    onChange={(e) => setServiceRequired(e.target.value)}
                    className="w-full px-4 py-3 bg-[#F6F3ED] border border-[#252522]/15 text-sm focus:outline-none focus:border-[#B69A72]"
                  >
                    <option value="Bespoke Curtains, Blinds & Window Styling">
                      Bespoke Curtains, Blinds & Window Styling
                    </option>
                    <option value="Artisanal Wallpaper & Wall Panelling">
                      Artisanal Wallpaper & Wall Panelling
                    </option>
                    {SERVICES_DATA.map((srv) => (
                      <option key={srv.id} value={srv.title}>
                        {srv.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs uppercase tracking-widest text-[#252522] mb-2">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#B69A72]" />
                      <span>Preferred Consultation Date *</span>
                    </span>
                  </label>
                  <input
                    type="date"
                    required
                    min={todayIso}
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full px-4 py-3 bg-[#F6F3ED] border border-[#252522]/15 text-sm focus:outline-none focus:border-[#B69A72]"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-widest text-[#252522] mb-2">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#B69A72]" />
                      <span>Preferred Time Slot *</span>
                    </span>
                  </label>
                  <select
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value)}
                    className="w-full px-4 py-3 bg-[#F6F3ED] border border-[#252522]/15 text-sm focus:outline-none focus:border-[#B69A72]"
                  >
                    <option value="10:00 AM - 12:00 PM">Morning (10:00 AM – 12:00 PM)</option>
                    <option value="01:00 PM - 03:30 PM">Afternoon (01:00 PM – 03:30 PM)</option>
                    <option value="04:00 PM - 06:30 PM">Golden Hour (04:00 PM – 06:30 PM)</option>
                    <option value="07:00 PM - 08:30 PM">Evening Private Slot (07:00 PM – 08:30 PM)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-widest text-[#252522] mb-2">
                  Optional: Upload Room Photo or Architectural Floorplan
                </label>
                <label className="flex items-center justify-between px-4 py-3 bg-[#F6F3ED] border border-dashed border-[#252522]/30 cursor-pointer hover:border-[#B69A72]">
                  <span className="text-xs text-[#77736D] truncate">
                    {referenceImageName ||
                      'Select JPG, PNG, WebP photo or PDF floorplan (Max 10MB)'}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#252522] font-medium shrink-0">
                    <Upload className="w-3.5 h-3.5 text-[#B69A72]" />
                    <span>Browse</span>
                  </span>
                  <input
                    type="file"
                    accept="image/*,.pdf"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-widest text-[#252522] mb-2">
                  Additional Architectural Requirements or Sample Requests
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Let us know specific colour tones, number of rooms, or smart-home motorization preferences..."
                  className="w-full px-4 py-3 bg-[#F6F3ED] border border-[#252522]/15 text-sm focus:outline-none focus:border-[#B69A72]"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-4 bg-[#252522] text-white text-xs uppercase tracking-widest font-semibold hover:bg-[#B69A72] transition-colors cursor-pointer"
              >
                {submitting
                  ? 'Confirming Appointment...'
                  : 'Confirm Complimentary Consultation Booking'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
