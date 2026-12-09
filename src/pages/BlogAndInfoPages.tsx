import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Phone,
  Search,
  Share2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { GENERATED_IMAGES, PROCESS_STEPS } from '../data/initialData';
import { ResilientImage } from '../components/ResilientImage';

export const BlogPage: React.FC = () => {
  const { lang, currentPath, navigate, articles } = useApp();

  const isArticleDetail =
    currentPath.startsWith('/blog/') && !currentPath.startsWith('/blog?');
  const slug = isArticleDetail ? currentPath.replace('/blog/', '').split('?')[0] : null;
  const selectedArticle = slug ? articles.find((a) => a.slug === slug) : null;

  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedShare, setCopiedShare] = useState<boolean>(false);

  if (selectedArticle) {
    const relatedArticles = articles.filter((a) => a.id !== selectedArticle.id);

    return (
      <div className="pt-28 pb-24 px-6 max-w-[1060px] mx-auto">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="text-xs text-[#77736D] mb-6 flex items-center gap-2">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="hover:text-[#252522] cursor-pointer"
          >
            Home
          </button>
          <span>/</span>
          <button
            type="button"
            onClick={() => navigate('/blog')}
            className="hover:text-[#252522] cursor-pointer"
          >
            Journal
          </button>
          <span>/</span>
          <span className="text-[#252522] truncate">{selectedArticle.title}</span>
        </nav>

        <button
          type="button"
          onClick={() => navigate('/blog')}
          className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#B69A72] mb-6 hover:underline cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Architectural Journal</span>
        </button>

        <div className="flex flex-wrap items-center gap-2 text-xs text-[#77736D] mb-3">
          <span>{selectedArticle.category}</span>
          <span aria-hidden="true">·</span>
          <span>{selectedArticle.publishedDate}</span>
          <span aria-hidden="true">·</span>
          <span>{selectedArticle.readingTime}</span>
          <span aria-hidden="true">·</span>
          <span>By {selectedArticle.author}</span>
        </div>

        <h1 className="font-editorial text-4xl sm:text-5xl text-[#252522] leading-tight mb-8">
          {lang === 'ar' ? selectedArticle.titleAr : selectedArticle.title}
        </h1>

        <div className="aspect-[16/9] overflow-hidden border border-[#252522]/15 mb-10">
          <ResilientImage src={selectedArticle.image} alt={selectedArticle.title} />
        </div>

        <div className="bg-white border border-[#252522]/10 p-8 md:p-12 space-y-6 text-base text-[#252522] leading-relaxed whitespace-pre-line">
          {lang === 'ar' ? selectedArticle.contentAr : selectedArticle.content}
        </div>

        {/* Share & SEO Metadata Box */}
        <div className="mt-8 p-6 bg-[#EAE3D8] border border-[#252522]/10 flex flex-wrap items-center justify-between gap-4 text-xs">
          <div>
            <p className="text-[#77736D]">
              <strong>SEO Title:</strong> {selectedArticle.seoTitle}
            </p>
            <p className="text-[#77736D] mt-1">
              <strong>Canonical URL:</strong> {window.location.origin}/blog/{selectedArticle.slug}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              navigator.clipboard?.writeText(window.location.href);
              setCopiedShare(true);
              setTimeout(() => setCopiedShare(false), 2500);
            }}
            className="px-4 py-2.5 bg-[#252522] text-white uppercase tracking-widest inline-flex items-center gap-2 cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5 text-[#B69A72]" />
            <span>{copiedShare ? 'Link Copied' : 'Share Article'}</span>
          </button>
        </div>

        {/* Related Posts */}
        {relatedArticles.length > 0 && (
          <div className="mt-16 pt-12 border-t border-[#252522]/10">
            <h2 className="font-editorial text-3xl text-[#252522] mb-6">
              Related Editorial Dispatches
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedArticles.map((art) => (
                <article
                  key={art.id}
                  onClick={() => navigate(`/blog/${art.slug}`)}
                  className="bg-white border border-[#252522]/10 p-6 cursor-pointer hover:border-[#B69A72] transition-colors"
                >
                  <p className="text-xs text-[#77736D] mb-2">
                    {art.category} · {art.readingTime}
                  </p>
                  <h3 className="font-editorial text-2xl text-[#252522] mb-2">
                    {lang === 'ar' ? art.titleAr : art.title}
                  </h3>
                  <p className="text-xs text-[#77736D] line-clamp-2">{art.excerpt}</p>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  const categories = ['All', 'Curtains & Shading', 'Villa Interior Design', 'Commercial & Office'];

  const filteredArticles = articles.filter((a) => {
    const matchesCat = categoryFilter === 'All' || a.category === categoryFilter;
    const matchesSearch =
      !searchQuery.trim() ||
      a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="pt-28 pb-24 px-6 max-w-[1360px] mx-auto">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#B69A72] mb-3">
            Architectural Journal & UAE Guides
          </p>
          <h1 className="font-editorial text-4xl sm:text-6xl text-[#252522]">
            {lang === 'ar'
              ? 'مجلة التصميم الداخلي والستائر في دبي'
              : 'Editorial Insights & Technical Guides'}
          </h1>
        </div>

        <div className="flex items-center gap-2 bg-white border border-[#252522]/15 px-4 py-2.5 w-full lg:w-80">
          <Search className="w-4 h-4 text-[#B69A72]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search journal guides..."
            className="w-full text-xs bg-transparent focus:outline-none"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-10">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategoryFilter(cat)}
            className={`px-4 py-2 text-xs font-medium transition-colors cursor-pointer ${
              categoryFilter === cat
                ? 'bg-[#252522] text-white'
                : 'bg-[#EAE3D8] text-[#252522] hover:bg-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {filteredArticles.map((art) => (
          <article
            key={art.id}
            onClick={() => navigate(`/blog/${art.slug}`)}
            className="bg-white border border-[#252522]/10 overflow-hidden flex flex-col justify-between group cursor-pointer hover:border-[#B69A72] transition-colors"
          >
            <div className="aspect-[16/10] overflow-hidden">
              <ResilientImage
                src={art.image}
                alt={art.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#77736D] mb-2">
                  <span>{art.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{art.publishedDate}</span>
                  <span aria-hidden="true">·</span>
                  <span>{art.readingTime}</span>
                </div>
                <h2 className="font-editorial text-2xl text-[#252522] mb-2 group-hover:text-[#B69A72]">
                  {lang === 'ar' ? art.titleAr : art.title}
                </h2>
                <p className="text-xs text-[#77736D] leading-relaxed mb-4">
                  {lang === 'ar' ? art.excerptAr : art.excerpt}
                </p>
              </div>
              <div className="pt-4 border-t border-[#252522]/10 flex items-center justify-between text-xs uppercase tracking-widest font-semibold">
                <span>Read Full Guide</span>
                <ArrowUpRight className="w-4 h-4 text-[#B69A72]" />
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export const AboutPage: React.FC = () => {
  const { lang, navigate, settings } = useApp();

  return (
    <div className="pt-28 pb-24 px-6 max-w-[1360px] mx-auto space-y-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 space-y-5">
          <p className="text-xs uppercase tracking-[0.2em] text-[#B69A72]">
            About {settings.brandName}
          </p>
          <h1 className="font-editorial text-4xl sm:text-6xl text-[#252522] leading-tight">
            {lang === 'ar'
              ? 'العمارة الداخلية وفنون النوافذ والجدران في الإمارات.'
              : 'Architectural Interior Design & Window Couture in the UAE.'}
          </h1>
          <p className="text-base text-[#77736D] leading-relaxed">
            Founded in Dubai Design District, {settings.brandName} unites architectural interior planning with dedicated soft-furnishing craftsmanship. We believe that window drapery, acoustic wallcoverings, and timber flooring are not afterthoughts — they are the primary tactile surfaces that define how light and sound move through a room.
          </p>
          <div className="pt-4 flex flex-wrap gap-4">
            <button
              type="button"
              onClick={() => navigate('/booking')}
              className="px-7 py-3.5 bg-[#252522] text-white text-xs uppercase tracking-widest hover:bg-[#B69A72] transition-colors cursor-pointer"
            >
              Arrange Studio or Home Consultation
            </button>
            <button
              type="button"
              onClick={() => navigate('/portfolio')}
              className="px-7 py-3.5 border border-[#252522] text-xs uppercase tracking-widest hover:bg-[#EAE3D8] transition-colors cursor-pointer"
            >
              Inspect Completed Commissions
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="aspect-[16/10] overflow-hidden border border-[#252522]/15">
            <ResilientImage
              src={GENERATED_IMAGES.heroVilla}
              alt="XYZ Luxury Villa Interior"
            />
          </div>
        </div>
      </div>

      <div className="bg-white border border-[#252522]/10 p-8 md:p-12">
        <h2 className="font-editorial text-3xl text-[#252522] mb-8">
          Our Seven-Stage Execution Standard
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROCESS_STEPS.map((st) => (
            <div key={st.num} className="p-5 bg-[#F6F3ED] border border-[#252522]/10">
              <span className="font-mono text-xs text-[#B69A72] block mb-2">
                {st.num}.
              </span>
              <h3 className="font-editorial text-xl mb-2">{st.title}</h3>
              <p className="text-xs text-[#77736D] leading-relaxed">{st.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const ContactPage: React.FC = () => {
  const { settings, submitEnquiry } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('+971 50 ');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleQuickContact = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!/^(\+971|00971|05)[0-9\s\-]{7,14}$/.test(phone.trim())) {
      setError('Please enter a valid UAE phone number (+971 or 05...).');
      return;
    }
    await submitEnquiry({
      enquiryType: 'product-enquiry',
      fullName: name,
      email,
      phone: phone.trim(),
      location: 'Dubai, UAE',
      propertyType: 'General Enquiry',
      serviceRequired: 'Direct Concierge Contact',
      preferredDate: '',
      preferredTime: '',
      dimensionsSummary: '',
      specificationSummary: 'Submitted via Contact Page',
      notes: message,
      referenceImageName: '',
    });
    setSent(true);
  };

  return (
    <div className="pt-28 pb-24 px-6 max-w-[1360px] mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 space-y-6">
          <p className="text-xs uppercase tracking-[0.2em] text-[#B69A72]">
            Dubai Design District & UAE-Wide Mobile Studio
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl text-[#252522]">
            Contact Our Architectural Concierge
          </h1>
          <p className="text-sm text-[#77736D] leading-relaxed">
            Visit our material archive by appointment in Dubai Design District (d3) or arrange for our mobile sample studio to visit your villa, penthouse, or office across Dubai, Abu Dhabi, and Sharjah.
          </p>

          <div className="space-y-4 text-sm xyz-glass-card p-6">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#B69A72] shrink-0 mt-1" />
              <div>
                <p className="font-semibold text-[#252522]">Dubai Flagship Studio</p>
                <p className="text-xs text-[#77736D]">{settings.addressEn}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="w-4 h-4 text-[#B69A72] shrink-0 mt-1" />
              <div>
                <p className="font-semibold text-[#252522]">Direct Telephone</p>
                <p className="text-xs text-[#77736D]">{settings.phoneDisplay}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MessageCircle className="w-4 h-4 text-[#B69A72] shrink-0 mt-1" />
              <div>
                <p className="font-semibold text-[#252522]">Email & WhatsApp</p>
                <p className="text-xs text-[#77736D]">{settings.contactEmail}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 xyz-glass-panel p-8">
          {sent ? (
            <div className="py-10 space-y-4">
              <CheckCircle2 className="w-8 h-8 text-[#B69A72]" />
              <h2 className="font-editorial text-3xl">Message Received by Our Concierge</h2>
              <p className="text-sm text-[#77736D]">
                Thank you for reaching out. A senior design consultant will respond shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleQuickContact} className="space-y-5">
              <h2 className="font-editorial text-3xl text-[#252522]">
                Send a Direct Enquiry
              </h2>
              {error && (
                <div className="p-3 bg-red-50 border border-red-300 text-xs text-red-800">
                  {error}
                </div>
              )}
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full Name *"
                className="w-full px-4 py-3 bg-[#F6F3ED] border border-[#252522]/15 text-sm"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address *"
                  className="w-full px-4 py-3 bg-[#F6F3ED] border border-[#252522]/15 text-sm"
                />
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="UAE Mobile (+971 50...) *"
                  className="w-full px-4 py-3 bg-[#F6F3ED] border border-[#252522]/15 text-sm"
                />
              </div>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="How can our interior architects and window specialists assist you? *"
                className="w-full px-4 py-3 bg-[#F6F3ED] border border-[#252522]/15 text-sm"
              />
              <button
                type="submit"
                className="w-full py-4 bg-[#252522] text-white text-xs uppercase tracking-widest font-semibold hover:bg-[#B69A72] transition-colors cursor-pointer"
              >
                Send Message to Dubai Studio
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
