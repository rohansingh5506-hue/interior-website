import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  BarChart3,
  Calendar,
  CheckCircle2,
  CloudUpload,
  Database,
  Download,
  Edit3,
  Film,
  Image as ImageIcon,
  LogIn,
  LogOut,
  Mail,
  MessageCircle,
  Plus,
  RefreshCw,
  ShieldCheck,
  Star,
  Trash2,
  Upload,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  CustomerReviewItem,
  GENERATED_IMAGES,
  PortfolioProjectItem,
  ProductItem,
  VideoPortfolioItem,
} from '../data/initialData';
import { ResilientImage } from '../components/ResilientImage';
import { SmartVideoCard } from '../components/VideoPortfolioMarquee';
import {
  countMediaAssetReferences,
  isPubliclyDeployableMediaUrl,
  retryCloudUploadFromDraft,
  uploadPersistentMediaFile,
} from '../lib/mediaStorage';
import { isConceptualDemoVideoUrl } from '../lib/architecturalVideoEngine';

export const AdminDashboardPage: React.FC = () => {
  const {
    user,
    isAdmin,
    signInWithGoogle,
    signOutUser,
    enquiries,
    services,
    products,
    projects,
    videoPortfolio,
    reviews,
    articles,
    mediaAssets,
    settings,
    updateEnquiryAdmin,
    deleteEnquiryAdmin,
    saveProduct,
    deleteProduct,
    saveProject,
    deleteProject,
    saveVideoPortfolioItem,
    deleteVideoPortfolioItem,
    saveReview,
    deleteReview,
    saveArticle,
    deleteArticle,
    saveMediaAsset,
    deleteMediaAsset,
    assignMediaAssetToEntity,
    saveSiteSettings,
    seedInitialDataToCloud,
  } = useApp();

  const [activeTab, setActiveTab] = useState<
    | 'overview'
    | 'enquiries'
    | 'bookings'
    | 'media'
    | 'products'
    | 'portfolio'
    | 'videos'
    | 'reviews'
    | 'blog'
    | 'settings'
  >('overview');
  const [enquiryServiceFilter, setEnquiryServiceFilter] = useState<string>('all');
  const [enquiryStatusFilter, setEnquiryStatusFilter] = useState<string>('all');
  const [enquirySearch, setEnquirySearch] = useState<string>('');
  const [seedSuccess, setSeedSuccess] = useState<boolean>(false);
  const [settingsSaved, setSettingsSaved] = useState<boolean>(false);

  // Product Form State (Add & Edit)
  const [editingProdId, setEditingProdId] = useState<string | null>(null);
  const [prodName, setProdName] = useState('');
  const [prodCategory, setProdCategory] = useState<ProductItem['category']>('curtains');
  const [prodSub, setProdSub] = useState('Ripple Fold');
  const [prodSku, setProdSku] = useState('XYZ-CRT-NEW01');
  const [prodMaterial, setProdMaterial] = useState('100% Belgian Flax Linen');
  const [prodColors, setProdColors] = useState('Warm Ivory, Champagne Sand, Charcoal');
  const [prodSizes, setProdSizes] = useState('Made to Measure, Max Drop 650cm');
  const [prodStyle, setProdStyle] = useState('Contemporary Architectural');
  const [prodAvailability, setProdAvailability] =
    useState<ProductItem['availability']>('Made to Measure');
  const [prodFeatured, setProdFeatured] = useState(true);
  const [prodImage, setProdImage] = useState(GENERATED_IMAGES.curtainsWave);
  const [prodSpecs, setProdSpecs] = useState(
    'Custom made-to-measure specification with precision laser measurement.'
  );
  const [prodDesc, setProdDesc] = useState('');
  const [prodUploadProgress, setProdUploadProgress] = useState<number | null>(null);

  // Project Form State (Add & Edit)
  const [editingProjId, setEditingProjId] = useState<string | null>(null);
  const [projTitle, setProjTitle] = useState('');
  const [projLocation, setProjLocation] = useState('Palm Jumeirah, Dubai');
  const [projType, setProjType] = useState<PortfolioProjectItem['propertyType']>('Villas');
  const [projRoomCat, setProjRoomCat] =
    useState<PortfolioProjectItem['roomCategory']>('Full Property');
  const [projStyle, setProjStyle] = useState('Minimalist Warm Luxury');
  const [projImage, setProjImage] = useState(GENERATED_IMAGES.projectAfter);
  const [projBeforeImage, setProjBeforeImage] = useState(GENERATED_IMAGES.projectBefore);
  const [projAfterImage, setProjAfterImage] = useState(GENERATED_IMAGES.projectAfter);
  const [projVideoUrl, setProjVideoUrl] = useState('demo-video://villa-interior');
  const [projMaterials, setProjMaterials] = useState(
    'Belgian Linen Wave Sheers, American Walnut Fluted Panelling, Herringbone Oak Parquet'
  );
  const [projIsConceptDemo, setProjIsConceptDemo] = useState(false);
  const [projFeatured, setProjFeatured] = useState(true);
  const [projDesc, setProjDesc] = useState('');
  const [projUploadProgress, setProjUploadProgress] = useState<number | null>(null);

  // Video Portfolio Form State (Add & Edit with Persistent Firebase Storage / IndexedDB)
  const [editingVideoId, setEditingVideoId] = useState<string | null>(null);
  const [vidTitle, setVidTitle] = useState('');
  const [vidCategory, setVidCategory] = useState('Villa Interior Design');
  const [vidDesc, setVidDesc] = useState('');
  const [vidUrl, setVidUrl] = useState('demo-video://villa-interior');
  const [vidPosterUrl, setVidPosterUrl] = useState(GENERATED_IMAGES.heroVilla);
  const [vidStoragePath, setVidStoragePath] = useState<string>('');
  const [vidPosterStoragePath, setVidPosterStoragePath] = useState<string>('');
  const [vidFileHash, setVidFileHash] = useState<string>('');
  const [vidAltText, setVidAltText] = useState('');
  const [vidFeatured, setVidFeatured] = useState(true);
  const [vidEnabled, setVidEnabled] = useState(true);
  const [vidSortOrder, setVidSortOrder] = useState<number>(videoPortfolio.length + 1);
  const [vidMotionPreset, setVidMotionPreset] =
    useState<NonNullable<VideoPortfolioItem['motionPreset']>>('zoom-in');
  const [vidUploadProgress, setVidUploadProgress] = useState<number | null>(null);
  const [vidUploadStatusText, setVidUploadStatusText] = useState<string>('');
  const [vidUploadError, setVidUploadError] = useState<string>('');

  // Customer Reviews Form State
  const [editingReviewId, setEditingReviewId] = useState<string | null>(null);
  const [revClientName, setRevClientName] = useState('');
  const [revClientRole, setRevClientRole] = useState('Private Villa Owner');
  const [revLocation, setRevLocation] = useState('Emirates Hills, Dubai');
  const [revServiceCategory, setRevServiceCategory] = useState(
    'Motorized Wave Curtains & Villa Interior'
  );
  const [revRating, setRevRating] = useState<number>(5);
  const [revQuote, setRevQuote] = useState('');
  const [revSource, setRevSource] = useState(
    'Signed Project Handover & Client Authorization'
  );
  const [revVerified, setRevVerified] = useState<boolean>(true);
  const [revPermissionGranted, setRevPermissionGranted] = useState<boolean>(true);

  // Blog Form State
  const [newArtTitle, setNewArtTitle] = useState('');
  const [newArtSlug, setNewArtSlug] = useState('');
  const [newArtCategory, setNewArtCategory] = useState('Curtains & Shading');
  const [newArtExcerpt, setNewArtExcerpt] = useState('');
  const [newArtContent, setNewArtContent] = useState('');
  const [newArtSeoTitle, setNewArtSeoTitle] = useState('');
  const [newArtSeoDesc, setNewArtSeoDesc] = useState('');

  // Editable Settings State
  const [formSettings, setFormSettings] = useState(settings);

  // Media & Images Control Center State
  const [mediaTitle, setMediaTitle] = useState('');
  const [mediaAltText, setMediaAltText] = useState('');
  const [mediaAssignType, setMediaAssignType] = useState<'none' | 'product' | 'project' | 'service'>('none');
  const [mediaAssignId, setMediaAssignId] = useState<string>('');
  const [mediaUploadProgress, setMediaUploadProgress] = useState<number | null>(null);
  const [mediaNotice, setMediaNotice] = useState<string>('');
  const [mediaError, setMediaError] = useState<string>('');

  // Real Analytics Computations strictly from actual stored enquiries
  const analyticsData = useMemo(() => {
    const totalEnquiries = enquiries.length;
    const newEnquiries = enquiries.filter((e) => e.status === 'new').length;
    const consultationsRequested = enquiries.filter(
      (e) => e.enquiryType === 'consultation'
    ).length;
    const quotationsRequested = enquiries.filter(
      (e) => e.enquiryType === 'quotation'
    ).length;
    const productEnquiries = enquiries.filter(
      (e) =>
        e.enquiryType === 'product-enquiry' || e.enquiryType === 'customization'
    ).length;

    const byServiceMap = new Map<string, number>();
    const byLocationMap = new Map<string, number>();
    const byStatusMap = new Map<string, number>();

    enquiries.forEach((e) => {
      const srv = (e.serviceRequired || 'General Consultation').split('(')[0].trim();
      byServiceMap.set(srv, (byServiceMap.get(srv) || 0) + 1);

      const loc = (e.location || 'Dubai').split('—')[0].split(',')[0].trim();
      byLocationMap.set(loc, (byLocationMap.get(loc) || 0) + 1);

      byStatusMap.set(e.status, (byStatusMap.get(e.status) || 0) + 1);
    });

    const byService = Array.from(byServiceMap.entries()).sort((a, b) => b[1] - a[1]);
    const byLocation = Array.from(byLocationMap.entries()).sort((a, b) => b[1] - a[1]);
    const byStatus = Array.from(byStatusMap.entries());

    return {
      totalEnquiries,
      newEnquiries,
      consultationsRequested,
      quotationsRequested,
      productEnquiries,
      byService,
      byLocation,
      byStatus,
    };
  }, [enquiries]);

  const exportEnquiriesToCsv = () => {
    const headers = [
      'ID',
      'Type',
      'FullName',
      'Email',
      'Phone',
      'Location',
      'PropertyType',
      'ServiceRequired',
      'PreferredDate',
      'FollowUpDate',
      'Status',
      'AssignedRep',
      'Dimensions',
      'Specifications',
      'InternalNotes',
    ];
    const rows = enquiries.map((e) =>
      [
        e.id,
        e.enquiryType,
        e.fullName,
        e.email,
        e.phone,
        e.location,
        e.propertyType,
        e.serviceRequired,
        e.preferredDate,
        e.followUpDate || '',
        e.status,
        e.assignedRep,
        e.dimensionsSummary,
        e.specificationSummary,
        e.internalNotes,
      ]
        .map((v) => `"${String(v || '').replace(/"/g, '""')}"`)
        .join(',')
    );
    const csvContent =
      'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute(
      'download',
      `xyz_enquiries_${new Date().toISOString().slice(0, 10)}.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filteredEnquiries = enquiries.filter((e) => {
    const matchesType =
      enquiryServiceFilter === 'all' || e.enquiryType === enquiryServiceFilter;
    const matchesStatus =
      enquiryStatusFilter === 'all' || e.status === enquiryStatusFilter;
    const matchesSearch =
      !enquirySearch.trim() ||
      e.fullName.toLowerCase().includes(enquirySearch.toLowerCase()) ||
      e.phone.includes(enquirySearch) ||
      e.email.toLowerCase().includes(enquirySearch.toLowerCase()) ||
      e.location.toLowerCase().includes(enquirySearch.toLowerCase()) ||
      e.serviceRequired.toLowerCase().includes(enquirySearch.toLowerCase()) ||
      e.id.toLowerCase().includes(enquirySearch.toLowerCase());
    return matchesType && matchesStatus && matchesSearch;
  });

  const consultationBookings = enquiries.filter((e) => e.enquiryType === 'consultation');

  // Persistent Video File Upload Handler (Firebase Storage + IndexedDB Mirror)
  const handleVideoFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setVidUploadError('');
    setVidUploadStatusText('Validating and hashing video file...');
    setVidUploadProgress(2);

    try {
      const targetId = editingVideoId || `vid-${Date.now()}`;
      const result = await uploadPersistentMediaFile(
        file,
        'video',
        targetId,
        (pct) => {
          setVidUploadProgress(pct);
          setVidUploadStatusText(`Uploading video (${pct}%)...`);
        }
      );

      const duplicateItem = videoPortfolio.find(
        (v) => v.fileHash && v.fileHash === result.contentHash && v.id !== editingVideoId
      );
      if (duplicateItem) {
        setVidUploadStatusText(
          `Note: Matches existing video "${duplicateItem.title}" (SHA-256: ${result.contentHash.slice(0, 10)}).`
        );
      } else if (result.isPubliclyHosted) {
        setVidUploadStatusText(
          'Video uploaded & verified on Firebase Cloud Storage (publicly deployable URL).'
        );
      } else {
        setVidUploadStatusText(
          `Firebase Cloud Storage upload failed (${result.cloudErrorMessage || 'Storage unavailable'}). Saved as local IndexedDB draft only — use "Retry Cloud Upload" before publishing across devices.`
        );
      }

      setVidUrl(result.permanentUrl);
      setVidStoragePath(result.storagePath);
      setVidFileHash(result.contentHash);
      setVidUploadProgress(100);
    } catch (err) {
      setVidUploadProgress(null);
      setVidUploadStatusText('');
      setVidUploadError(
        err instanceof Error ? err.message : 'Failed to upload video file.'
      );
    }
  };

  // Persistent Poster Thumbnail Upload Handler
  const handlePosterFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setVidUploadError('');
    setVidUploadStatusText('Uploading poster thumbnail...');
    setVidUploadProgress(10);

    try {
      const targetId = editingVideoId || `vid-${Date.now()}`;
      const result = await uploadPersistentMediaFile(
        file,
        'image',
        `${targetId}_poster`,
        (pct) => setVidUploadProgress(pct)
      );
      setVidPosterUrl(result.permanentUrl);
      setVidPosterStoragePath(result.storagePath);
      setVidUploadStatusText(
        result.isPubliclyHosted
          ? 'Poster thumbnail uploaded & verified on Firebase Cloud Storage.'
          : 'Poster saved as local IndexedDB draft only — click Retry Cloud Upload to publish.'
      );
      setVidUploadProgress(100);
    } catch (err) {
      setVidUploadProgress(null);
      setVidUploadError(
        err instanceof Error ? err.message : 'Failed to upload poster image.'
      );
    }
  };

  // Dedicated Media & Images Control Center Upload Handler
  const handleMediaCenterUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setMediaError('');
    setMediaNotice('');
    setMediaUploadProgress(5);

    try {
      const assetId = `media-${Date.now()}`;
      const res = await uploadPersistentMediaFile(
        file,
        'image',
        assetId,
        (pct) => setMediaUploadProgress(pct)
      );

      const newAsset = {
        id: assetId,
        title: mediaTitle.trim() || file.name.replace(/\.[^/.]+$/, ''),
        altText:
          mediaAltText.trim() ||
          `${mediaTitle.trim() || file.name} — XYZ Interior Design Dubai`,
        url: res.permanentUrl,
        storagePath: res.storagePath,
        mimeType: res.mimeType,
        sizeBytes: res.sizeBytes,
        contentHash: res.contentHash,
        kind: 'image' as const,
        sortOrder: mediaAssets.length + 1,
        isPubliclyHosted: res.isPubliclyHosted,
        localDraftUrl: res.localDraftUrl,
        createdAt: new Date().toISOString().slice(0, 10),
      };

      await saveMediaAsset(newAsset);

      if (mediaAssignType !== 'none' && mediaAssignId) {
        await assignMediaAssetToEntity(assetId, mediaAssignType, mediaAssignId);
      }

      setMediaUploadProgress(null);
      setMediaTitle('');
      setMediaAltText('');
      setMediaNotice(
        res.isPubliclyHosted
          ? `Uploaded & verified on Firebase Cloud Storage (${Math.round(res.sizeBytes / 1024)} KB · SHA-256: ${res.contentHash.slice(0, 10)}).`
          : `Cloud Storage unavailable (${res.cloudErrorMessage || 'network/rules'}). Preserved as local IndexedDB draft only. Use "Retry Cloud Upload" below.`
      );
    } catch (err) {
      setMediaUploadProgress(null);
      setMediaError(err instanceof Error ? err.message : 'Media upload failed.');
    }
  };

  return (
    <div className="pt-28 pb-24 px-6 max-w-[1360px] mx-auto">
      {/* Top Admin Authentication Banner with Glassmorphism */}
      <div className="xyz-glass-dark text-white p-6 md:p-8 mb-8 border border-[#B69A72]/40 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#B69A72] mb-2">
            <ShieldCheck className="w-4 h-4" />
            <span>XYZ · Enterprise Business Management & CRM Suite</span>
          </div>
          <h1 className="font-editorial text-3xl sm:text-4xl">
            Studio Management, Persistent Media & Analytics Panel
          </h1>
          <p className="text-xs text-[#EAE3D8]/75 mt-1">
            {user
              ? `Signed in as ${user.email} · Role: ${
                  isAdmin
                    ? 'Verified Administrator (Full Firestore & Storage Write Access)'
                    : 'Authenticated Viewer'
                }`
              : 'Sign in with your Google Admin account to sync changes to Cloud Firestore & Firebase Storage.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {user && isAdmin && (
            <button
              type="button"
              onClick={async () => {
                await seedInitialDataToCloud();
                setSeedSuccess(true);
                setTimeout(() => setSeedSuccess(false), 3000);
              }}
              className="px-4 py-2.5 border border-[#B69A72] text-[#B69A72] text-xs uppercase tracking-widest hover:bg-[#B69A72] hover:text-white transition-colors inline-flex items-center gap-2 cursor-pointer"
            >
              <Database className="w-3.5 h-3.5" />
              <span>
                {seedSuccess ? 'Synced to Firestore!' : 'Sync Default Catalogue to Firestore'}
              </span>
            </button>
          )}

          {!user ? (
            <button
              type="button"
              onClick={signInWithGoogle}
              className="px-5 py-3 bg-[#B69A72] text-white text-xs uppercase tracking-widest font-semibold hover:bg-white hover:text-[#20211F] transition-colors inline-flex items-center gap-2 cursor-pointer"
            >
              <LogIn className="w-4 h-4" />
              <span>Admin Sign In with Google</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={signOutUser}
              className="px-5 py-3 border border-white/25 text-white text-xs uppercase tracking-widest hover:bg-white hover:text-[#20211F] transition-colors inline-flex items-center gap-2 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </button>
          )}
        </div>
      </div>

      {/* Admin Module Navigation Tabs */}
      <div className="flex flex-wrap gap-2 mb-8 border-b border-[#252522]/15 pb-4">
        {[
          { id: 'overview', label: 'Analytics & KPIs' },
          { id: 'enquiries', label: `Enquiries CRM (${enquiries.length})` },
          { id: 'bookings', label: `Bookings (${consultationBookings.length})` },
          { id: 'media', label: `Images & Media (${mediaAssets.length})` },
          { id: 'products', label: `Products (${products.length})` },
          { id: 'portfolio', label: `Projects (${projects.length})` },
          { id: 'videos', label: `Video Portfolio (${videoPortfolio.length})` },
          { id: 'reviews', label: `Verified Reviews (${reviews.length})` },
          { id: 'blog', label: `Blog & SEO (${articles.length})` },
          { id: 'settings', label: 'Site Settings' },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setActiveTab(t.id as typeof activeTab)}
            className={`px-4 py-2.5 text-xs uppercase tracking-wider font-medium transition-colors cursor-pointer ${
              activeTab === t.id
                ? 'bg-[#252522] text-white'
                : 'xyz-glass-card text-[#252522] hover:border-[#B69A72]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* TAB 0: REAL ANALYTICS & OVERVIEW (Strictly computed from stored data) */}
      {activeTab === 'overview' && (
        <div className="space-y-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { label: 'Total Enquiries', value: analyticsData.totalEnquiries },
              { label: 'New Enquiries', value: analyticsData.newEnquiries },
              {
                label: 'Consultations Requested',
                value: analyticsData.consultationsRequested,
              },
              {
                label: 'Quotations Requested',
                value: analyticsData.quotationsRequested,
              },
              {
                label: 'Catalogue Products',
                value: products.length,
              },
              {
                label: 'Video Portfolio Items',
                value: videoPortfolio.length,
              },
            ].map((kpi) => (
              <div
                key={kpi.label}
                className="bg-white border border-[#252522]/10 p-5"
              >
                <p className="font-editorial text-4xl text-[#252522] tabular-nums mb-1">
                  {kpi.value}
                </p>
                <p className="text-xs text-[#77736D] uppercase tracking-wider">
                  {kpi.label}
                </p>
              </div>
            ))}
          </div>

          {/* Real Data Breakdown Charts: Enquiries by Service & Enquiries by Location */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white border border-[#252522]/10 p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#B69A72]">
                  <BarChart3 className="w-4 h-4" />
                  <span>Live Stored Metric</span>
                </div>
                <span className="text-xs text-[#77736D]">
                  Computed from {enquiries.length} stored records
                </span>
              </div>
              <h3 className="font-editorial text-2xl text-[#252522]">
                Enquiries by Service Category
              </h3>

              {analyticsData.byService.length === 0 ? (
                <p className="text-xs text-[#77736D] py-6">
                  No enquiries recorded yet. Submit an enquiry via the Consultation Booking page, Product Catalogue, or 9-Step Quotation Wizard to populate real service analytics.
                </p>
              ) : (
                <div className="space-y-3">
                  {analyticsData.byService.map(([serviceName, count]) => {
                    const pct = Math.round(
                      (count / Math.max(1, analyticsData.totalEnquiries)) * 100
                    );
                    return (
                      <div key={serviceName} className="space-y-1 text-xs">
                        <div className="flex justify-between">
                          <span className="font-medium text-[#252522] truncate max-w-[75%]">
                            {serviceName}
                          </span>
                          <span className="font-mono text-[#77736D]">
                            {count} ({pct}%)
                          </span>
                        </div>
                        <div className="h-2 bg-[#F6F3ED] overflow-hidden">
                          <div
                            className="h-full bg-[#B69A72]"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="bg-white border border-[#252522]/10 p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#B69A72]">
                  <BarChart3 className="w-4 h-4" />
                  <span>Live Geographic Metric</span>
                </div>
                <span className="text-xs text-[#77736D]">
                  UAE Emirate & Community Distribution
                </span>
              </div>
              <h3 className="font-editorial text-2xl text-[#252522]">
                Enquiries by Location
              </h3>

              {analyticsData.byLocation.length === 0 ? (
                <p className="text-xs text-[#77736D] py-6">
                  No location records stored yet. As clients submit enquiries from Dubai, Abu Dhabi, Sharjah, or Ajman, their distribution appears here in real time.
                </p>
              ) : (
                <div className="space-y-3">
                  {analyticsData.byLocation.map(([locName, count]) => {
                    const pct = Math.round(
                      (count / Math.max(1, analyticsData.totalEnquiries)) * 100
                    );
                    return (
                      <div key={locName} className="space-y-1 text-xs">
                        <div className="flex justify-between">
                          <span className="font-medium text-[#252522]">{locName}</span>
                          <span className="font-mono text-[#77736D]">
                            {count} ({pct}%)
                          </span>
                        </div>
                        <div className="h-2 bg-[#F6F3ED] overflow-hidden">
                          <div
                            className="h-full bg-[#252522]"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          <div className="bg-white border border-[#252522]/10 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-editorial text-2xl text-[#252522]">
                Recent Client Enquiries & Activity Log
              </h2>
              <button
                type="button"
                onClick={exportEnquiriesToCsv}
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#252522] text-white text-xs uppercase tracking-widest cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-[#B69A72]" />
                <span>Export CSV</span>
              </button>
            </div>

            {enquiries.length === 0 ? (
              <p className="text-sm text-[#77736D] py-6">
                No customer enquiries submitted yet. Submit a consultation booking, product enquiry, or 9-step quotation brief to see live records here.
              </p>
            ) : (
              <div className="divide-y divide-[#252522]/10 text-xs">
                {enquiries.slice(0, 8).map((enq) => (
                  <div
                    key={enq.id}
                    className="py-3.5 flex flex-wrap items-center justify-between gap-4"
                  >
                    <div>
                      <span className="font-semibold text-[#252522]">{enq.fullName}</span>
                      <span className="mx-2 text-[#77736D]">·</span>
                      <span className="text-[#B69A72] uppercase">{enq.enquiryType}</span>
                      <span className="mx-2 text-[#77736D]">·</span>
                      <span>{enq.serviceRequired}</span>
                      <span className="mx-2 text-[#77736D]">·</span>
                      <span className="text-[#77736D]">{enq.location}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="uppercase tracking-wider text-[#252522] font-medium">
                        Status: {enq.status}
                      </span>
                      <button
                        type="button"
                        onClick={() => setActiveTab('enquiries')}
                        className="underline text-[#B69A72] cursor-pointer"
                      >
                        Manage →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* MODULE A: ENQUIRY CRM MANAGEMENT */}
      {activeTab === 'enquiries' && (
        <div className="space-y-6">
          <div className="bg-white border border-[#252522]/10 p-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <select
                value={enquiryServiceFilter}
                onChange={(e) => setEnquiryServiceFilter(e.target.value)}
                className="px-3.5 py-2 bg-[#F6F3ED] border border-[#252522]/15 text-xs"
              >
                <option value="all">All Enquiry Types</option>
                <option value="consultation">Consultation Bookings</option>
                <option value="customization">Curtain & Blind Customizations</option>
                <option value="quotation">9-Step Project Quotations</option>
                <option value="product-enquiry">Direct Product Enquiries</option>
              </select>

              <select
                value={enquiryStatusFilter}
                onChange={(e) => setEnquiryStatusFilter(e.target.value)}
                className="px-3.5 py-2 bg-[#F6F3ED] border border-[#252522]/15 text-xs"
              >
                <option value="all">All Statuses</option>
                <option value="new">New</option>
                <option value="pending">Pending</option>
                <option value="approved">Approved</option>
                <option value="rescheduled">Rescheduled</option>
                <option value="completed">Completed</option>
                <option value="rejected">Rejected</option>
              </select>

              <input
                type="text"
                value={enquirySearch}
                onChange={(e) => setEnquirySearch(e.target.value)}
                placeholder="Search name, phone, email, ref ID, location..."
                className="px-3.5 py-2 bg-[#F6F3ED] border border-[#252522]/15 text-xs w-72"
              />
            </div>

            <button
              type="button"
              onClick={exportEnquiriesToCsv}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#252522] text-white text-xs uppercase tracking-widest cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-[#B69A72]" />
              <span>Export Enquiries to CSV</span>
            </button>
          </div>

          <div className="space-y-4">
            {filteredEnquiries.length === 0 ? (
              <div className="bg-white border border-[#252522]/10 p-8 text-sm text-[#77736D]">
                No matching enquiries found.
              </div>
            ) : (
              filteredEnquiries.map((enq) => {
                const cleanWhatsappPhone = enq.phone.replace(/[^0-9]/g, '');
                const waText = encodeURIComponent(
                  `Hello ${enq.fullName}, this is XYZ Interior Architecture regarding your ${enq.enquiryType} request (Ref #${enq.id}) for ${enq.serviceRequired}.`
                );
                const mailSubject = encodeURIComponent(
                  `XYZ UAE — Your ${enq.enquiryType} Request (Ref #${enq.id})`
                );

                return (
                  <div
                    key={enq.id}
                    className="bg-white border border-[#252522]/15 p-6 space-y-4 text-xs"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#252522]/10 pb-4">
                      <div>
                        <p className="text-[#B69A72] uppercase tracking-widest font-semibold mb-1">
                          {enq.enquiryType} · Ref #{enq.id} · Logged: {enq.createdAtDisplay}
                        </p>
                        <h3 className="font-editorial text-2xl text-[#252522]">
                          {enq.fullName} — {enq.location} ({enq.propertyType})
                        </h3>
                        <p className="text-[#77736D] mt-1">
                          Phone: {enq.phone} · Email: {enq.email} · Scope: {enq.serviceRequired}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5">
                        {/* Direct WhatsApp & Email Actions */}
                        <a
                          href={`https://wa.me/${cleanWhatsappPhone}?text=${waText}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-2 bg-[#25D366]/15 border border-[#25D366]/40 text-[#252522] uppercase tracking-wider font-semibold hover:bg-[#25D366] hover:text-white transition-colors inline-flex items-center gap-1.5"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span>WhatsApp</span>
                        </a>

                        <a
                          href={`mailto:${enq.email}?subject=${mailSubject}`}
                          className="px-3 py-2 bg-[#EAE3D8] text-[#252522] uppercase tracking-wider font-semibold hover:bg-[#252522] hover:text-white transition-colors inline-flex items-center gap-1.5"
                        >
                          <Mail className="w-3.5 h-3.5" />
                          <span>Email</span>
                        </a>

                        <select
                          value={enq.status}
                          onChange={(e) =>
                            updateEnquiryAdmin(enq.id, {
                              status: e.target.value as typeof enq.status,
                            })
                          }
                          className="px-3 py-2 bg-[#F6F3ED] border border-[#252522]/20 text-xs font-medium uppercase"
                        >
                          <option value="new">Status: New</option>
                          <option value="pending">Status: Pending</option>
                          <option value="approved">Status: Approved</option>
                          <option value="rescheduled">Status: Rescheduled</option>
                          <option value="rejected">Status: Rejected</option>
                          <option value="completed">Status: Completed</option>
                        </select>

                        <button
                          type="button"
                          onClick={() => deleteEnquiryAdmin(enq.id)}
                          className="p-2 text-red-700 hover:bg-red-50 border border-red-200 cursor-pointer"
                          title="Delete Enquiry"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {(enq.dimensionsSummary ||
                      enq.specificationSummary ||
                      enq.notes ||
                      enq.referenceImageName) && (
                      <div className="bg-[#F6F3ED] p-4 space-y-1.5">
                        {enq.dimensionsSummary && (
                          <p>
                            <strong>Dimensions:</strong> {enq.dimensionsSummary}
                          </p>
                        )}
                        {enq.specificationSummary && (
                          <p>
                            <strong>Specifications:</strong> {enq.specificationSummary}
                          </p>
                        )}
                        {enq.notes && (
                          <p>
                            <strong>Customer Notes:</strong> {enq.notes}
                          </p>
                        )}
                        {enq.referenceImageName && (
                          <p>
                            <strong>Uploaded Reference File:</strong> {enq.referenceImageName}
                          </p>
                        )}
                      </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                      <div>
                        <label className="block text-[11px] uppercase tracking-wider text-[#77736D] mb-1">
                          Assigned Sales Representative / Architect
                        </label>
                        <input
                          type="text"
                          defaultValue={enq.assignedRep}
                          onBlur={(e) =>
                            updateEnquiryAdmin(enq.id, { assignedRep: e.target.value })
                          }
                          placeholder="Assign architect (e.g. Tariq Al-Mansoor)..."
                          className="w-full px-3 py-2 bg-[#F6F3ED] border border-[#252522]/15"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] uppercase tracking-wider text-[#77736D] mb-1">
                          Follow-Up Date
                        </label>
                        <div className="relative">
                          <input
                            type="date"
                            defaultValue={enq.followUpDate || ''}
                            onChange={(e) =>
                              updateEnquiryAdmin(enq.id, {
                                followUpDate: e.target.value,
                              })
                            }
                            className="w-full px-3 py-2 bg-[#F6F3ED] border border-[#252522]/15"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] uppercase tracking-wider text-[#77736D] mb-1">
                          Internal CRM & Quotation Notes (Saves on Blur)
                        </label>
                        <input
                          type="text"
                          defaultValue={enq.internalNotes}
                          onBlur={(e) =>
                            updateEnquiryAdmin(enq.id, {
                              internalNotes: e.target.value,
                            })
                          }
                          placeholder="Add internal survey or pricing notes..."
                          className="w-full px-3 py-2 bg-[#F6F3ED] border border-[#252522]/15"
                        />
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* MODULE B: BOOKING MANAGEMENT */}
      {activeTab === 'bookings' && (
        <div className="space-y-4">
          {consultationBookings.length === 0 ? (
            <div className="bg-white border border-[#252522]/10 p-8 text-sm text-[#77736D]">
              No site consultation bookings found yet.
            </div>
          ) : (
            consultationBookings.map((bk) => (
              <div
                key={bk.id}
                className="bg-white border border-[#252522]/15 p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6 text-xs"
              >
                <div className="space-y-1">
                  <p className="text-[#B69A72] uppercase tracking-widest font-semibold flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>
                      Appointment Date: {bk.preferredDate || 'Flexible'} · {bk.preferredTime}
                    </span>
                  </p>
                  <h3 className="font-editorial text-2xl text-[#252522]">
                    {bk.fullName} — {bk.location} ({bk.propertyType})
                  </h3>
                  <p className="text-[#77736D]">
                    Service: {bk.serviceRequired} · Phone: {bk.phone} · Status:{' '}
                    <strong className="uppercase text-[#252522]">{bk.status}</strong>
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => updateEnquiryAdmin(bk.id, { status: 'approved' })}
                    className="px-3.5 py-2 bg-[#252522] text-white uppercase tracking-wider hover:bg-[#B69A72] cursor-pointer"
                  >
                    Approve Booking
                  </button>
                  <button
                    type="button"
                    onClick={() => updateEnquiryAdmin(bk.id, { status: 'rescheduled' })}
                    className="px-3.5 py-2 border border-[#252522] uppercase tracking-wider hover:bg-[#EAE3D8] cursor-pointer"
                  >
                    Mark Rescheduled
                  </button>
                  <button
                    type="button"
                    onClick={() => updateEnquiryAdmin(bk.id, { status: 'completed' })}
                    className="px-3.5 py-2 border border-[#252522] uppercase tracking-wider hover:bg-[#EAE3D8] cursor-pointer"
                  >
                    Mark Completed
                  </button>
                  <button
                    type="button"
                    onClick={() => updateEnquiryAdmin(bk.id, { status: 'rejected' })}
                    className="px-3.5 py-2 border border-red-300 text-red-700 uppercase tracking-wider hover:bg-red-50 cursor-pointer"
                  >
                    Reject
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* MODULE B2: DEDICATED IMAGES & MEDIA CONTROL CENTER (Part 2 & Part 6) */}
      {activeTab === 'media' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 xyz-glass-panel p-6 space-y-4 text-xs self-start">
            <div className="flex items-center gap-2 text-[#B69A72] uppercase tracking-widest font-semibold">
              <ImageIcon className="w-4 h-4" />
              <span>Firebase Cloud Media & Asset Control</span>
            </div>
            <h3 className="font-editorial text-2xl text-[#252522]">
              Upload, Assign & Verify Image Assets
            </h3>
            <p className="text-[#77736D] leading-relaxed">
              Images are validated (JPG, PNG, WebP, AVIF up to 10MB), hashed with SHA-256, and uploaded to Firebase Cloud Storage. If Cloud Storage is temporarily unreachable, a local IndexedDB draft is preserved with a 1-click <strong>Retry Cloud Upload</strong> option.
            </p>

            {mediaError && (
              <div className="p-3 bg-red-50 border border-red-300 text-red-800 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{mediaError}</span>
              </div>
            )}

            {mediaNotice && (
              <div className="p-3 bg-[#F6F3ED] border border-[#B69A72] text-[#252522]">
                {mediaNotice}
              </div>
            )}

            <div>
              <label className="block uppercase tracking-wider text-[#77736D] mb-1">
                Asset Title
              </label>
              <input
                type="text"
                value={mediaTitle}
                onChange={(e) => setMediaTitle(e.target.value)}
                placeholder="e.g. Palm Jumeirah Master Bedroom Drapery"
                className="w-full px-3.5 py-2.5 bg-[#F6F3ED] border border-[#252522]/15"
              />
            </div>

            <div>
              <label className="block uppercase tracking-wider text-[#77736D] mb-1">
                Descriptive Alt Text (Accessibility & SEO)
              </label>
              <input
                type="text"
                value={mediaAltText}
                onChange={(e) => setMediaAltText(e.target.value)}
                placeholder="Describe the interior room, material, and lighting..."
                className="w-full px-3.5 py-2.5 bg-[#F6F3ED] border border-[#252522]/15"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block uppercase tracking-wider text-[#77736D] mb-1">
                  Assign directly to:
                </label>
                <select
                  value={mediaAssignType}
                  onChange={(e) => {
                    const t = e.target.value as typeof mediaAssignType;
                    setMediaAssignType(t);
                    if (t === 'product' && products[0]) setMediaAssignId(products[0].id);
                    else if (t === 'project' && projects[0]) setMediaAssignId(projects[0].id);
                    else if (t === 'service' && services[0]) setMediaAssignId(services[0].id);
                    else setMediaAssignId('');
                  }}
                  className="w-full px-3.5 py-2.5 bg-[#F6F3ED] border border-[#252522]/15"
                >
                  <option value="none">Media Library Only</option>
                  <option value="product">Assign to Product</option>
                  <option value="project">Assign to Project</option>
                  <option value="service">Assign to Service</option>
                </select>
              </div>

              {mediaAssignType !== 'none' && (
                <div>
                  <label className="block uppercase tracking-wider text-[#77736D] mb-1">
                    Target Item
                  </label>
                  <select
                    value={mediaAssignId}
                    onChange={(e) => setMediaAssignId(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#F6F3ED] border border-[#252522]/15"
                  >
                    {mediaAssignType === 'product' &&
                      products.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name}
                        </option>
                      ))}
                    {mediaAssignType === 'project' &&
                      projects.map((pr) => (
                        <option key={pr.id} value={pr.id}>
                          {pr.title}
                        </option>
                      ))}
                    {mediaAssignType === 'service' &&
                      services.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.title}
                        </option>
                      ))}
                  </select>
                </div>
              )}
            </div>

            <label className="flex flex-col items-center justify-center p-6 bg-[#F6F3ED] border border-dashed border-[#252522]/30 hover:border-[#B69A72] cursor-pointer">
              <CloudUpload className="w-6 h-6 text-[#B69A72] mb-2" />
              <span className="font-semibold text-[#252522]">
                Select Image File to Upload (JPG, PNG, WebP, AVIF ≤ 10MB)
              </span>
              {mediaUploadProgress !== null && (
                <span className="mt-2 font-mono text-[#B69A72]">
                  Uploading & verifying URL... {mediaUploadProgress}%
                </span>
              )}
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp,image/avif"
                onChange={handleMediaCenterUpload}
                className="hidden"
              />
            </label>
          </div>

          <div className="lg:col-span-7 space-y-3">
            {mediaAssets.map((asset) => {
              const isPublic = isPubliclyDeployableMediaUrl(asset.url);
              const refCount = countMediaAssetReferences(asset.url, {
                products,
                projects,
                services,
                articles,
                videos: videoPortfolio,
              });

              return (
                <div
                  key={asset.id}
                  className="xyz-glass-card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="w-24 h-20 shrink-0 overflow-hidden bg-[#EAE3D8] border border-[#252522]/10">
                      <ResilientImage
                        src={asset.url}
                        alt={asset.altText}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[#B69A72]">
                          Order #{asset.sortOrder}
                        </span>
                        <span
                          className={`px-2 py-0.5 text-[10px] uppercase tracking-wider ${
                            isPublic
                              ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                              : 'bg-amber-50 text-amber-800 border border-amber-300'
                          }`}
                        >
                          {isPublic
                            ? 'Publicly Deployable (Cloud / Studio)'
                            : 'Local Draft Only (IndexedDB)'}
                        </span>
                        <span className="text-[11px] text-[#77736D]">
                          Referenced by {refCount} item(s)
                        </span>
                      </div>
                      <h4 className="font-editorial text-lg text-[#252522] truncate">
                        {asset.title}
                      </h4>
                      <input
                        type="text"
                        defaultValue={asset.altText}
                        onBlur={(e) =>
                          saveMediaAsset({
                            ...asset,
                            altText: e.target.value,
                          })
                        }
                        placeholder="Edit alt text (saves on blur)..."
                        className="w-full px-2.5 py-1 bg-[#F6F3ED] border border-[#252522]/15 text-[11px]"
                      />
                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        <select
                          defaultValue=""
                          onChange={(e) => {
                            const val = e.target.value;
                            if (!val) return;
                            const [tType, tId] = val.split('::');
                            if (
                              (tType === 'product' ||
                                tType === 'project' ||
                                tType === 'service') &&
                              tId
                            ) {
                              assignMediaAssetToEntity(asset.id, tType, tId);
                              setMediaNotice(
                                `Assigned "${asset.title}" to ${tType} (${tId}).`
                              );
                            }
                          }}
                          className="px-2 py-1 bg-[#F6F3ED] border border-[#252522]/15 text-[11px]"
                        >
                          <option value="">Assign image to Product / Project / Service...</option>
                          <optgroup label="Services">
                            {services.map((s) => (
                              <option key={s.id} value={`service::${s.id}`}>
                                Service: {s.title}
                              </option>
                            ))}
                          </optgroup>
                          <optgroup label="Products">
                            {products.map((p) => (
                              <option key={p.id} value={`product::${p.id}`}>
                                Product: {p.name}
                              </option>
                            ))}
                          </optgroup>
                          <optgroup label="Projects">
                            {projects.map((pr) => (
                              <option key={pr.id} value={`project::${pr.id}`}>
                                Project: {pr.title}
                              </option>
                            ))}
                          </optgroup>
                        </select>

                        {!isPublic && (
                          <button
                            type="button"
                            onClick={async () => {
                              setMediaError('');
                              setMediaNotice('Retrying Firebase Cloud Storage upload...');
                              try {
                                const retried = await retryCloudUploadFromDraft(
                                  asset.localDraftUrl || asset.url,
                                  'image',
                                  asset.id
                                );
                                await saveMediaAsset({
                                  ...asset,
                                  url: retried.permanentUrl,
                                  storagePath: retried.storagePath,
                                  isPubliclyHosted: true,
                                });
                                setMediaNotice(
                                  'Cloud upload succeeded! Asset now has a permanent public Firebase Storage URL.'
                                );
                              } catch (err) {
                                setMediaError(
                                  err instanceof Error
                                    ? err.message
                                    : 'Cloud upload retry failed.'
                                );
                              }
                            }}
                            className="px-2.5 py-1 bg-[#B69A72] text-white text-[10px] uppercase tracking-wider inline-flex items-center gap-1 cursor-pointer"
                          >
                            <RefreshCw className="w-3 h-3" />
                            <span>Retry Cloud Upload</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 self-end sm:self-center shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        saveMediaAsset({
                          ...asset,
                          sortOrder: Math.max(1, asset.sortOrder - 1),
                        })
                      }
                      className="px-2 py-1 border border-[#252522]/15 hover:bg-[#EAE3D8] cursor-pointer"
                      title="Move Order Up"
                    >
                      ↑
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        saveMediaAsset({
                          ...asset,
                          sortOrder: asset.sortOrder + 1,
                        })
                      }
                      className="px-2 py-1 border border-[#252522]/15 hover:bg-[#EAE3D8] cursor-pointer"
                      title="Move Order Down"
                    >
                      ↓
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        setMediaError('');
                        const res = await deleteMediaAsset(asset.id);
                        if (!res.deleted && res.reason) {
                          setMediaError(res.reason);
                        } else {
                          setMediaNotice('Media asset safely deleted.');
                        }
                      }}
                      className="p-2 text-red-700 hover:bg-red-50 border border-red-200 cursor-pointer"
                      title="Safe Delete Media Asset"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* MODULE C: PRODUCT CATALOGUE MANAGEMENT (Add, Edit, Delete, Persistent Image Upload) */}
      {activeTab === 'products' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              if (!prodName.trim()) return;
              const idToSave = editingProdId || `prod-${Date.now()}`;
              await saveProduct({
                id: idToSave,
                name: prodName.trim(),
                nameAr: prodName.trim(),
                category: prodCategory,
                subcategory: prodSub.trim() || 'Ripple Fold',
                sku: prodSku.trim() || 'XYZ-CRT-01',
                description:
                  prodDesc.trim() ||
                  'Bespoke architectural product crafted to measure in Dubai.',
                descriptionAr:
                  prodDesc.trim() || 'منتج معماري مفصل حسب الطلب في دبي.',
                image: prodImage,
                gallery: [prodImage],
                material: prodMaterial.trim() || 'Belgian Linen',
                texture: 'Architectural Weave',
                style: prodStyle.trim() || 'Contemporary Architectural',
                colors: prodColors
                  .split(',')
                  .map((c) => c.trim())
                  .filter(Boolean),
                sizes: prodSizes
                  .split(',')
                  .map((s) => s.trim())
                  .filter(Boolean),
                rooms: ['Living Room', 'Master Bedroom', 'Majlis'],
                specifications: prodSpecs,
                maintenance: 'Professional dry care recommended.',
                availability: prodAvailability,
                featured: prodFeatured,
              });
              setEditingProdId(null);
              setProdName('');
              setProdDesc('');
            }}
            className="lg:col-span-5 bg-white border border-[#252522]/15 p-6 space-y-3.5 text-xs self-start"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-editorial text-2xl text-[#252522]">
                {editingProdId ? 'Edit Catalogue Product' : 'Add New Catalogue Product'}
              </h3>
              {editingProdId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingProdId(null);
                    setProdName('');
                    setProdDesc('');
                  }}
                  className="text-xs text-[#B69A72] underline cursor-pointer"
                >
                  Cancel Edit
                </button>
              )}
            </div>

            <input
              type="text"
              required
              value={prodName}
              onChange={(e) => setProdName(e.target.value)}
              placeholder="Product Name *"
              className="w-full px-3.5 py-2.5 bg-[#F6F3ED] border border-[#252522]/15"
            />

            <div className="grid grid-cols-2 gap-3">
              <select
                value={prodCategory}
                onChange={(e) =>
                  setProdCategory(e.target.value as ProductItem['category'])
                }
                className="w-full px-3.5 py-2.5 bg-[#F6F3ED] border border-[#252522]/15"
              >
                <option value="curtains">Curtains</option>
                <option value="blinds">Blinds</option>
                <option value="wallpaper">Wallpaper</option>
                <option value="flooring-furniture">Flooring, Carpets & Furniture</option>
              </select>

              <input
                type="text"
                required
                value={prodSub}
                onChange={(e) => setProdSub(e.target.value)}
                placeholder="Subcategory (e.g. Ripple Fold) *"
                className="w-full px-3.5 py-2.5 bg-[#F6F3ED] border border-[#252522]/15"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                required
                value={prodSku}
                onChange={(e) => setProdSku(e.target.value)}
                placeholder="SKU Code (e.g. XYZ-CRT-09) *"
                className="w-full px-3.5 py-2.5 bg-[#F6F3ED] border border-[#252522]/15"
              />

              <select
                value={prodAvailability}
                onChange={(e) =>
                  setProdAvailability(e.target.value as ProductItem['availability'])
                }
                className="w-full px-3.5 py-2.5 bg-[#F6F3ED] border border-[#252522]/15"
              >
                <option value="Made to Measure">Made to Measure</option>
                <option value="In Stock - Dubai Atelier">In Stock - Dubai Atelier</option>
                <option value="Bespoke Commission">Bespoke Commission</option>
              </select>
            </div>

            <input
              type="text"
              required
              value={prodMaterial}
              onChange={(e) => setProdMaterial(e.target.value)}
              placeholder="Material Composition *"
              className="w-full px-3.5 py-2.5 bg-[#F6F3ED] border border-[#252522]/15"
            />

            <input
              type="text"
              value={prodColors}
              onChange={(e) => setProdColors(e.target.value)}
              placeholder="Colours (comma-separated: Warm Ivory, Sand, Charcoal)"
              className="w-full px-3.5 py-2.5 bg-[#F6F3ED] border border-[#252522]/15"
            />

            <input
              type="text"
              value={prodSizes}
              onChange={(e) => setProdSizes(e.target.value)}
              placeholder="Dimensions (comma-separated: Made to Measure, Max Drop 650cm)"
              className="w-full px-3.5 py-2.5 bg-[#F6F3ED] border border-[#252522]/15"
            />

            <div>
              <label className="block uppercase tracking-wider text-[#77736D] mb-1">
                Upload Persistent Product Image OR Select Preset
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={async (e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  setProdUploadProgress(10);
                  try {
                    const res = await uploadPersistentMediaFile(
                      file,
                      'image',
                      editingProdId || `prod-${Date.now()}`,
                      (pct) => setProdUploadProgress(pct)
                    );
                    setProdImage(res.permanentUrl);
                    setProdUploadProgress(null);
                  } catch {
                    setProdUploadProgress(null);
                  }
                }}
                className="w-full px-3 py-2 bg-[#F6F3ED] border border-[#252522]/15 mb-2"
              />
              {prodUploadProgress !== null && (
                <p className="text-[11px] text-[#B69A72] font-mono mb-1">
                  Uploading product image... {prodUploadProgress}%
                </p>
              )}
              <select
                value={prodImage}
                onChange={(e) => setProdImage(e.target.value)}
                className="w-full px-3.5 py-2 bg-[#F6F3ED] border border-[#252522]/15"
              >
                <option value={GENERATED_IMAGES.curtainsWave}>
                  Preset: Belgian Linen Ripple-Fold Wave Curtains
                </option>
                <option value={GENERATED_IMAGES.curtainsPinchPleat}>
                  Preset: Pinch Pleat Blackout Velvet Curtains
                </option>
                <option value={GENERATED_IMAGES.blindsRoman}>
                  Preset: Tailored Roman & Bamboo Blinds
                </option>
                <option value={GENERATED_IMAGES.blindsSunscreen}>
                  Preset: Motorized Sunscreen Roller Blinds
                </option>
                <option value={GENERATED_IMAGES.wallpaperSilk}>
                  Preset: Hand-Embossed Raw Silk Wallpaper
                </option>
                <option value={GENERATED_IMAGES.wallPanelsMural}>
                  Preset: Panoramic Mural & Fluted Wall Panels
                </option>
                <option value={GENERATED_IMAGES.flooringOak}>
                  Preset: Herringbone European Oak Parquet Flooring
                </option>
                <option value={GENERATED_IMAGES.carpetWoolSilk}>
                  Preset: Hand-Tufted Wool & Botanical Silk Carpet
                </option>
                <option value={GENERATED_IMAGES.furnitureSofa}>
                  Preset: Bespoke Curved Bouclé Sofa & Joinery
                </option>
              </select>
            </div>

            <textarea
              rows={2}
              value={prodSpecs}
              onChange={(e) => setProdSpecs(e.target.value)}
              placeholder="Technical specifications..."
              className="w-full px-3.5 py-2 bg-[#F6F3ED] border border-[#252522]/15"
            />

            <textarea
              rows={2}
              value={prodDesc}
              onChange={(e) => setProdDesc(e.target.value)}
              placeholder="Architectural product description..."
              className="w-full px-3.5 py-2 bg-[#F6F3ED] border border-[#252522]/15"
            />

            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={prodFeatured}
                onChange={(e) => setProdFeatured(e.target.checked)}
              />
              <span className="font-medium text-[#252522]">
                Featured Specification in Catalogue
              </span>
            </label>

            <button
              type="submit"
              className="w-full py-3 bg-[#252522] text-white uppercase tracking-widest inline-flex items-center justify-center gap-2 hover:bg-[#B69A72] cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>{editingProdId ? 'Save Product Changes' : 'Publish Product'}</span>
            </button>
          </form>

          <div className="lg:col-span-7 space-y-3">
            {products.map((prod) => (
              <div
                key={prod.id}
                className="bg-white border border-[#252522]/10 p-5 flex items-center justify-between gap-4 text-xs"
              >
                <div>
                  <p className="text-[#B69A72] uppercase">
                    {prod.category} · {prod.subcategory} · {prod.sku} · {prod.availability}
                  </p>
                  <h4 className="font-editorial text-xl text-[#252522]">{prod.name}</h4>
                  <p className="text-[#77736D]">
                    {prod.material} · Colours: {prod.colors.join(', ')}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setEditingProdId(prod.id);
                      setProdName(prod.name);
                      setProdCategory(prod.category);
                      setProdSub(prod.subcategory);
                      setProdSku(prod.sku);
                      setProdMaterial(prod.material);
                      setProdColors(prod.colors.join(', '));
                      setProdSizes(prod.sizes.join(', '));
                      setProdStyle(prod.style);
                      setProdAvailability(prod.availability);
                      setProdFeatured(prod.featured);
                      setProdImage(prod.image);
                      setProdSpecs(prod.specifications);
                      setProdDesc(prod.description);
                    }}
                    className="p-2 text-[#252522] hover:bg-[#EAE3D8] border border-[#252522]/20 cursor-pointer"
                    title="Edit Product"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteProduct(prod.id)}
                    className="p-2 text-red-700 hover:bg-red-50 border border-red-200 cursor-pointer"
                    title="Delete Product"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MODULE D: PORTFOLIO PROJECT MANAGEMENT (Add, Edit, Delete, Before/After & Video Walkthrough) */}
      {activeTab === 'portfolio' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              if (!projTitle.trim()) return;
              const idToSave = editingProjId || `proj-${Date.now()}`;
              await saveProject({
                id: idToSave,
                title: projTitle.trim(),
                titleAr: projTitle.trim(),
                location: projLocation.trim(),
                locationAr: projLocation.trim(),
                propertyType: projType,
                roomCategory: projRoomCat,
                style: projStyle.trim() || 'Minimalist Warm Luxury',
                completionDate: '2026',
                description:
                  projDesc.trim() ||
                  'Bespoke interior architecture and motorized window treatment commission in the UAE.',
                descriptionAr:
                  projDesc.trim() ||
                  'مشروع تصميم داخلي وستائر كهربائية مخصصة في الإمارات.',
                image: projImage,
                beforeImage: projBeforeImage,
                afterImage: projAfterImage,
                gallery: [projImage, projAfterImage, projBeforeImage],
                videoUrl: projVideoUrl,
                materialsUsed: projMaterials
                  .split(',')
                  .map((m) => m.trim())
                  .filter(Boolean),
                isConceptDemo: projIsConceptDemo,
                services: ['villa-interior-design', 'residential-interior-design'],
                featured: projFeatured,
              });
              setEditingProjId(null);
              setProjTitle('');
              setProjDesc('');
            }}
            className="lg:col-span-5 bg-white border border-[#252522]/15 p-6 space-y-3.5 text-xs self-start"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-editorial text-2xl text-[#252522]">
                {editingProjId ? 'Edit Portfolio Case Study' : 'Add Portfolio Case Study'}
              </h3>
              {editingProjId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingProjId(null);
                    setProjTitle('');
                    setProjDesc('');
                  }}
                  className="text-xs text-[#B69A72] underline cursor-pointer"
                >
                  Cancel Edit
                </button>
              )}
            </div>

            <input
              type="text"
              required
              value={projTitle}
              onChange={(e) => setProjTitle(e.target.value)}
              placeholder="Project Title *"
              className="w-full px-3.5 py-2.5 bg-[#F6F3ED] border border-[#252522]/15"
            />

            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                required
                value={projLocation}
                onChange={(e) => setProjLocation(e.target.value)}
                placeholder="Location (e.g. Emirates Hills, Dubai) *"
                className="w-full px-3.5 py-2.5 bg-[#F6F3ED] border border-[#252522]/15"
              />

              <select
                value={projType}
                onChange={(e) =>
                  setProjType(
                    e.target.value as PortfolioProjectItem['propertyType']
                  )
                }
                className="w-full px-3.5 py-2.5 bg-[#F6F3ED] border border-[#252522]/15"
              >
                <option value="Villas">Villas</option>
                <option value="Apartments">Apartments</option>
                <option value="Penthouse">Penthouse</option>
                <option value="Residential">Residential</option>
                <option value="Offices">Offices</option>
                <option value="Commercial">Commercial</option>
                <option value="Hospitality">Hospitality</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <select
                value={projRoomCat}
                onChange={(e) =>
                  setProjRoomCat(
                    e.target.value as PortfolioProjectItem['roomCategory']
                  )
                }
                className="w-full px-3.5 py-2.5 bg-[#F6F3ED] border border-[#252522]/15"
              >
                <option value="Full Property">Full Property</option>
                <option value="Living Rooms">Living Rooms</option>
                <option value="Bedrooms">Bedrooms</option>
                <option value="Kitchens">Kitchens</option>
                <option value="Executive Suite">Executive Suite</option>
              </select>

              <input
                type="text"
                value={projStyle}
                onChange={(e) => setProjStyle(e.target.value)}
                placeholder="Design Style"
                className="w-full px-3.5 py-2.5 bg-[#F6F3ED] border border-[#252522]/15"
              />
            </div>

            <div>
              <label className="block uppercase tracking-wider text-[#77736D] mb-1">
                Upload Project Main / After Image
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={async (e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  setProjUploadProgress(15);
                  try {
                    const res = await uploadPersistentMediaFile(
                      file,
                      'image',
                      editingProjId || `proj-${Date.now()}`,
                      (pct) => setProjUploadProgress(pct)
                    );
                    setProjImage(res.permanentUrl);
                    setProjAfterImage(res.permanentUrl);
                    setProjUploadProgress(null);
                  } catch {
                    setProjUploadProgress(null);
                  }
                }}
                className="w-full px-3 py-2 bg-[#F6F3ED] border border-[#252522]/15"
              />
              {projUploadProgress !== null && (
                <p className="text-[11px] text-[#B69A72] font-mono mt-1">
                  Uploading project image... {projUploadProgress}%
                </p>
              )}
            </div>

            <input
              type="text"
              value={projVideoUrl}
              onChange={(e) => setProjVideoUrl(e.target.value)}
              placeholder="Video Walkthrough URL (or demo-video://...)"
              className="w-full px-3.5 py-2 bg-[#F6F3ED] border border-[#252522]/15"
            />

            <input
              type="text"
              value={projMaterials}
              onChange={(e) => setProjMaterials(e.target.value)}
              placeholder="Materials Used (comma-separated)"
              className="w-full px-3.5 py-2 bg-[#F6F3ED] border border-[#252522]/15"
            />

            <textarea
              rows={3}
              value={projDesc}
              onChange={(e) => setProjDesc(e.target.value)}
              placeholder="Scope of work and architectural narrative..."
              className="w-full px-3.5 py-2 bg-[#F6F3ED] border border-[#252522]/15"
            />

            <div className="flex flex-wrap items-center gap-5">
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={projFeatured}
                  onChange={(e) => setProjFeatured(e.target.checked)}
                />
                <span className="font-medium text-[#252522]">Featured Project</span>
              </label>

              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={projIsConceptDemo}
                  onChange={(e) => setProjIsConceptDemo(e.target.checked)}
                />
                <span className="font-medium text-[#252522]">
                  Label as Conceptual Design Study (Demo)
                </span>
              </label>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-[#252522] text-white uppercase tracking-widest hover:bg-[#B69A72] cursor-pointer"
            >
              {editingProjId ? 'Save Project Updates' : 'Publish Portfolio Project'}
            </button>
          </form>

          <div className="lg:col-span-7 space-y-3">
            {projects.map((pr) => (
              <div
                key={pr.id}
                className="bg-white border border-[#252522]/10 p-5 flex items-center justify-between gap-4 text-xs"
              >
                <div>
                  <p className="text-[#B69A72] uppercase">
                    {pr.location} · {pr.propertyType} · {pr.completionDate} ·{' '}
                    {pr.isConceptDemo !== false ? 'Concept Study (Demo)' : 'Verified Project'}
                  </p>
                  <h4 className="font-editorial text-xl text-[#252522]">{pr.title}</h4>
                  <p className="text-[#77736D] line-clamp-1">{pr.description}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setEditingProjId(pr.id);
                      setProjTitle(pr.title);
                      setProjLocation(pr.location);
                      setProjType(pr.propertyType);
                      setProjRoomCat(pr.roomCategory);
                      setProjStyle(pr.style);
                      setProjImage(pr.image);
                      setProjBeforeImage(pr.beforeImage);
                      setProjAfterImage(pr.afterImage);
                      setProjVideoUrl(pr.videoUrl || '');
                      setProjMaterials((pr.materialsUsed || []).join(', '));
                      setProjIsConceptDemo(pr.isConceptDemo !== false);
                      setProjFeatured(pr.featured);
                      setProjDesc(pr.description);
                    }}
                    className="p-2 text-[#252522] hover:bg-[#EAE3D8] border border-[#252522]/20 cursor-pointer"
                    title="Edit Project"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteProject(pr.id)}
                    className="p-2 text-red-700 hover:bg-red-50 border border-red-200 cursor-pointer"
                    title="Delete Project"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MODULE E: PERSISTENT VIDEO PORTFOLIO MANAGEMENT (Firebase Storage + IndexedDB) */}
      {activeTab === 'videos' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              if (!vidTitle.trim()) return;
              const idToSave = editingVideoId || `vid-${Date.now()}`;
              const isRealUpload = !isConceptualDemoVideoUrl(vidUrl.trim());
              await saveVideoPortfolioItem({
                id: idToSave,
                title: vidTitle.trim(),
                titleAr: vidTitle.trim(),
                category: vidCategory,
                description:
                  vidDesc.trim() ||
                  'Bespoke interior design and architectural transformation by XYZ.',
                descriptionAr:
                  vidDesc.trim() ||
                  'تصميم داخلي وتحول معماري مخصص من XYZ.',
                videoUrl: vidUrl.trim() || 'demo-video://villa-interior',
                posterUrl: vidPosterUrl || GENERATED_IMAGES.heroVilla,
                storagePath: vidStoragePath || undefined,
                posterStoragePath: vidPosterStoragePath || undefined,
                fileHash: vidFileHash || undefined,
                isUploadedVideo: isRealUpload,
                altText: vidAltText.trim() || `${vidTitle.trim()} — XYZ`,
                featured: vidFeatured,
                enabled: vidEnabled,
                sortOrder: Number(vidSortOrder) || 1,
                motionPreset: vidMotionPreset,
              });
              setEditingVideoId(null);
              setVidTitle('');
              setVidDesc('');
              setVidAltText('');
              setVidUploadProgress(null);
              setVidUploadStatusText('');
              setVidSortOrder(videoPortfolio.length + 1);
            }}
            className="lg:col-span-5 bg-white border border-[#252522]/15 p-6 space-y-4 text-xs self-start"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-editorial text-2xl text-[#252522]">
                {editingVideoId
                  ? 'Edit Video Portfolio Item'
                  : 'Upload Persistent Video to Portfolio'}
              </h3>
              {editingVideoId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingVideoId(null);
                    setVidTitle('');
                    setVidDesc('');
                    setVidAltText('');
                    setVidUploadProgress(null);
                    setVidUploadStatusText('');
                  }}
                  className="text-xs text-[#B69A72] underline cursor-pointer"
                >
                  Cancel Edit
                </button>
              )}
            </div>

            {vidUploadError && (
              <div className="p-3 bg-red-50 border border-red-300 text-red-800 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{vidUploadError}</span>
              </div>
            )}

            {vidUploadProgress !== null && (
              <div className="p-3 bg-[#F6F3ED] border border-[#B69A72]/40 space-y-1.5">
                <div className="flex items-center justify-between text-[11px] font-mono text-[#252522]">
                  <span>{vidUploadStatusText || 'Uploading media...'}</span>
                  <span>{vidUploadProgress}%</span>
                </div>
                <div className="h-2 bg-[#EAE3D8] overflow-hidden">
                  <div
                    className="h-full bg-[#B69A72] transition-all duration-200"
                    style={{ width: `${vidUploadProgress}%` }}
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block uppercase tracking-wider text-[#77736D] mb-1">
                Project Title *
              </label>
              <input
                type="text"
                required
                value={vidTitle}
                onChange={(e) => setVidTitle(e.target.value)}
                placeholder="e.g. Emirates Hills Signature Villa"
                className="w-full px-3.5 py-2.5 bg-[#F6F3ED] border border-[#252522]/15"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block uppercase tracking-wider text-[#77736D] mb-1">
                  Category *
                </label>
                <select
                  value={vidCategory}
                  onChange={(e) => setVidCategory(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#F6F3ED] border border-[#252522]/15"
                >
                  <option value="Villa Interior Design">1. Villa Interior Design</option>
                  <option value="Curtains Installation">2. Curtains Installation</option>
                  <option value="Window Blinds">3. Window Blinds</option>
                  <option value="Bespoke Wallpaper">4. Bespoke Wallpaper</option>
                  <option value="Custom Furniture">5. Custom Furniture</option>
                  <option value="Apartment Renovation">6. Apartment Renovation</option>
                  <option value="Living Room Transformation">
                    7. Living Room Transformation
                  </option>
                  <option value="Bedroom Interior">8. Bedroom Interior</option>
                  <option value="Office Fit-Out">9. Office Fit-Out</option>
                  <option value="Complete Home Makeover">
                    10. Complete Home Makeover
                  </option>
                </select>
              </div>

              <div>
                <label className="block uppercase tracking-wider text-[#77736D] mb-1">
                  Display Order (Sort #)
                </label>
                <input
                  type="number"
                  min={1}
                  value={vidSortOrder}
                  onChange={(e) => setVidSortOrder(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 bg-[#F6F3ED] border border-[#252522]/15"
                />
              </div>
            </div>

            <div>
              <label className="block uppercase tracking-wider text-[#77736D] mb-1">
                Project Description *
              </label>
              <textarea
                rows={2}
                required
                value={vidDesc}
                onChange={(e) => setVidDesc(e.target.value)}
                placeholder="Describe the interior space, materials, and transformation..."
                className="w-full px-3.5 py-2.5 bg-[#F6F3ED] border border-[#252522]/15"
              />
            </div>

            <div>
              <label className="block uppercase tracking-wider text-[#252522] font-semibold mb-1">
                Upload Video File (.mp4 or .webm up to 50MB — Permanent Storage)
              </label>
              <label className="flex items-center justify-center gap-2 p-4 bg-[#F6F3ED] border border-dashed border-[#252522]/30 hover:border-[#B69A72] cursor-pointer mb-2">
                <Upload className="w-4 h-4 text-[#B69A72]" />
                <span>Select .MP4 or .WEBM Video File for Permanent Upload</span>
                <input
                  type="file"
                  accept="video/mp4,video/webm"
                  onChange={handleVideoFileUpload}
                  className="hidden"
                />
              </label>
              <input
                type="text"
                value={vidUrl}
                onChange={(e) => setVidUrl(e.target.value)}
                placeholder="Permanent Storage URL (https://... or idb-media://... or demo-video://...)"
                className="w-full px-3.5 py-2 bg-[#F6F3ED] border border-[#252522]/15 font-mono text-[11px]"
              />
            </div>

            <div>
              <label className="block uppercase tracking-wider text-[#77736D] mb-1">
                Upload Persistent Poster Thumbnail OR Select Studio Preset
              </label>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handlePosterFileUpload}
                className="w-full px-3 py-2 bg-[#F6F3ED] border border-[#252522]/15 mb-2"
              />
              <select
                value={vidPosterUrl}
                onChange={(e) => setVidPosterUrl(e.target.value)}
                className="w-full px-3.5 py-2 bg-[#F6F3ED] border border-[#252522]/15"
              >
                <option value={GENERATED_IMAGES.heroVilla}>
                  Preset 1: Dubai Villa Living Room & Wave Sheers
                </option>
                <option value={GENERATED_IMAGES.curtainsWave}>
                  Preset 2: Motorized Belgian Linen Wave Curtains
                </option>
                <option value={GENERATED_IMAGES.blindsRoman}>
                  Preset 3: Architectural Roman & Solar Blinds
                </option>
                <option value={GENERATED_IMAGES.wallpaperSilk}>
                  Preset 4: Hand-Woven Raw Silk Wallcovering
                </option>
                <option value={GENERATED_IMAGES.projectAfter}>
                  Preset 5: Emirates Hills Turnkey Villa Fit-Out
                </option>
                <option value={GENERATED_IMAGES.flooringOak}>
                  Preset 6: Herringbone Oak Parquet Flooring
                </option>
                <option value={GENERATED_IMAGES.furnitureSofa}>
                  Preset 7: Bespoke Curved Bouclé Sofa & Joinery
                </option>
              </select>
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-1">
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={vidEnabled}
                  onChange={(e) => setVidEnabled(e.target.checked)}
                />
                <span className="font-medium text-[#252522]">Enabled in Marquee</span>
              </label>

              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={vidFeatured}
                  onChange={(e) => setVidFeatured(e.target.checked)}
                />
                <span className="font-medium text-[#252522]">Featured on Homepage</span>
              </label>
            </div>

            {/* Live Video Preview Before Publishing */}
            <div className="pt-2 border-t border-[#252522]/10">
              <p className="text-[11px] uppercase tracking-widest text-[#B69A72] mb-2">
                Live Video Card Preview Before Publishing
              </p>
              <SmartVideoCard
                item={{
                  id: editingVideoId || 'preview-video-card',
                  title: vidTitle || 'Preview Project Title',
                  titleAr: vidTitle || 'Preview Project Title',
                  category: vidCategory,
                  description:
                    vidDesc || 'Live preview of your video card before publishing.',
                  descriptionAr:
                    vidDesc || 'Live preview of your video card before publishing.',
                  videoUrl: vidUrl,
                  posterUrl: vidPosterUrl,
                  altText: vidAltText || vidTitle || 'Video preview',
                  featured: vidFeatured,
                  enabled: vidEnabled,
                  sortOrder: vidSortOrder,
                  motionPreset: vidMotionPreset,
                }}
                onSelect={() => {}}
                sizeVariant="grid"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-[#252522] text-white uppercase tracking-widest hover:bg-[#B69A72] transition-colors cursor-pointer"
            >
              {editingVideoId ? 'Save Video Updates' : 'Publish Video to Portfolio'}
            </button>
          </form>

          <div className="lg:col-span-7 space-y-3">
            {[...videoPortfolio]
              .sort((a, b) => a.sortOrder - b.sortOrder)
              .map((vid) => {
                const isDemoConcept = isConceptualDemoVideoUrl(vid.videoUrl);
                const isPublicVideo = isPubliclyDeployableMediaUrl(vid.videoUrl);
                return (
                  <div
                    key={vid.id}
                    className="xyz-glass-card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-36 shrink-0">
                        <SmartVideoCard
                          item={vid}
                          onSelect={() => {}}
                          sizeVariant="grid"
                        />
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[#B69A72] uppercase font-semibold">
                            Order #{vid.sortOrder} · {vid.category}
                          </span>
                          <span
                            className={`px-2 py-0.5 text-[10px] uppercase tracking-wider ${
                              isDemoConcept
                                ? 'bg-[#EAE3D8] text-[#252522]'
                                : isPublicVideo
                                ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                                : 'bg-amber-50 text-amber-800 border border-amber-300'
                            }`}
                          >
                            {isDemoConcept
                              ? 'Demo Concept'
                              : isPublicVideo
                              ? 'Firebase Cloud Storage (Public)'
                              : 'Local Draft Only (IndexedDB)'}
                          </span>
                        </div>
                        <h4 className="font-editorial text-xl text-[#252522] mt-0.5">
                          {vid.title}
                        </h4>
                        <p className="text-[#77736D] line-clamp-1 mt-0.5">
                          {vid.description}
                        </p>
                        <div className="flex flex-wrap items-center gap-2 mt-2">
                          <button
                            type="button"
                            onClick={() =>
                              saveVideoPortfolioItem({
                                ...vid,
                                enabled: !vid.enabled,
                              })
                            }
                            className={`px-2.5 py-1 text-[10px] uppercase tracking-wider cursor-pointer ${
                              vid.enabled
                                ? 'bg-[#252522] text-white'
                                : 'bg-[#EAE3D8] text-[#77736D]'
                            }`}
                          >
                            {vid.enabled ? 'Published (Enabled)' : 'Unpublished (Hidden)'}
                          </button>

                          {!isPublicVideo && (
                            <button
                              type="button"
                              onClick={async () => {
                                setVidUploadError('');
                                setVidUploadStatusText('Retrying Firebase Cloud Storage upload...');
                                try {
                                  const retried = await retryCloudUploadFromDraft(
                                    vid.videoUrl,
                                    'video',
                                    vid.id
                                  );
                                  await saveVideoPortfolioItem({
                                    ...vid,
                                    videoUrl: retried.permanentUrl,
                                    storagePath: retried.storagePath,
                                  });
                                  setVidUploadStatusText(
                                    'Cloud upload succeeded! Video is now publicly hosted in Firebase Storage.'
                                  );
                                } catch (err) {
                                  setVidUploadError(
                                    err instanceof Error
                                      ? err.message
                                      : 'Retry Cloud Upload failed.'
                                  );
                                }
                              }}
                              className="px-2.5 py-1 bg-[#B69A72] text-white text-[10px] uppercase tracking-wider inline-flex items-center gap-1 cursor-pointer"
                            >
                              <RefreshCw className="w-3 h-3" />
                              <span>Retry Cloud Upload</span>
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={() =>
                              saveVideoPortfolioItem({
                                ...vid,
                                featured: !vid.featured,
                              })
                            }
                            className={`px-2.5 py-1 text-[10px] uppercase tracking-wider cursor-pointer ${
                              vid.featured
                                ? 'bg-[#B69A72] text-white'
                                : 'bg-[#EAE3D8] text-[#77736D]'
                            }`}
                          >
                            {vid.featured ? 'Featured' : 'Standard'}
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              setEditingVideoId(vid.id);
                              setVidTitle(vid.title);
                              setVidCategory(vid.category);
                              setVidDesc(vid.description);
                              setVidUrl(vid.videoUrl);
                              setVidPosterUrl(vid.posterUrl);
                              setVidStoragePath(vid.storagePath || '');
                              setVidPosterStoragePath(vid.posterStoragePath || '');
                              setVidFileHash(vid.fileHash || '');
                              setVidAltText(vid.altText);
                              setVidFeatured(vid.featured);
                              setVidEnabled(vid.enabled);
                              setVidSortOrder(vid.sortOrder);
                              setVidMotionPreset(vid.motionPreset || 'zoom-in');
                            }}
                            className="px-2.5 py-1 border border-[#252522]/20 text-[10px] uppercase tracking-wider hover:bg-[#EAE3D8] cursor-pointer"
                          >
                            Edit
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 self-end sm:self-center">
                      <button
                        type="button"
                        onClick={() =>
                          saveVideoPortfolioItem({
                            ...vid,
                            sortOrder: Math.max(1, vid.sortOrder - 1),
                          })
                        }
                        title="Move Earlier"
                        className="px-2 py-1 border border-[#252522]/15 hover:bg-[#EAE3D8] cursor-pointer"
                      >
                        ↑
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          saveVideoPortfolioItem({
                            ...vid,
                            sortOrder: vid.sortOrder + 1,
                          })
                        }
                        title="Move Later"
                        className="px-2 py-1 border border-[#252522]/15 hover:bg-[#EAE3D8] cursor-pointer"
                      >
                        ↓
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteVideoPortfolioItem(vid.id)}
                        className="p-2 text-red-700 hover:bg-red-50 border border-red-200 cursor-pointer"
                        title="Delete Video & Persistent Media"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      )}

      {/* MODULE F: VERIFIED CLIENT REVIEWS MANAGEMENT */}
      {activeTab === 'reviews' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              if (!revClientName.trim() || !revQuote.trim()) return;
              const idToSave = editingReviewId || `rev-${Date.now()}`;
              await saveReview({
                id: idToSave,
                clientName: revClientName.trim(),
                clientRole: revClientRole.trim(),
                clientRoleAr: revClientRole.trim(),
                location: revLocation.trim(),
                locationAr: revLocation.trim(),
                serviceCategory: revServiceCategory.trim(),
                rating: revRating,
                quote: revQuote.trim(),
                quoteAr: revQuote.trim(),
                projectImage: GENERATED_IMAGES.curtainsWave,
                verified: revVerified,
                permissionGranted: revPermissionGranted,
                sourceAttribution: revSource.trim(),
                approvedDate: new Date().toISOString().slice(0, 10),
              });
              setEditingReviewId(null);
              setRevClientName('');
              setRevQuote('');
            }}
            className="lg:col-span-5 bg-white border border-[#252522]/15 p-6 space-y-4 text-xs self-start"
          >
            <h3 className="font-editorial text-2xl text-[#252522]">
              {editingReviewId
                ? 'Edit Verified Customer Review'
                : 'Add Approved & Verified Customer Review'}
            </h3>
            <p className="text-[#77736D] leading-relaxed">
              Only reviews with both <strong>Verified Client</strong> and{' '}
              <strong>Publication Permission Granted</strong> checked will appear on the public homepage.
            </p>

            <input
              type="text"
              required
              value={revClientName}
              onChange={(e) => setRevClientName(e.target.value)}
              placeholder="Client Name (or Initials, e.g. H. Al-Maktoum) *"
              className="w-full px-3.5 py-2.5 bg-[#F6F3ED] border border-[#252522]/15"
            />

            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                required
                value={revClientRole}
                onChange={(e) => setRevClientRole(e.target.value)}
                placeholder="Client Role (e.g. Villa Owner) *"
                className="w-full px-3.5 py-2.5 bg-[#F6F3ED] border border-[#252522]/15"
              />

              <input
                type="text"
                required
                value={revLocation}
                onChange={(e) => setRevLocation(e.target.value)}
                placeholder="Location (e.g. Palm Jumeirah) *"
                className="w-full px-3.5 py-2.5 bg-[#F6F3ED] border border-[#252522]/15"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                required
                value={revServiceCategory}
                onChange={(e) => setRevServiceCategory(e.target.value)}
                placeholder="Service Delivered *"
                className="w-full px-3.5 py-2.5 bg-[#F6F3ED] border border-[#252522]/15"
              />

              <select
                value={revRating}
                onChange={(e) => setRevRating(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 bg-[#F6F3ED] border border-[#252522]/15"
              >
                <option value={5}>Rating: 5 / 5 Stars</option>
                <option value={4}>Rating: 4 / 5 Stars</option>
                <option value={3}>Rating: 3 / 5 Stars</option>
              </select>
            </div>

            <textarea
              rows={3}
              required
              value={revQuote}
              onChange={(e) => setRevQuote(e.target.value)}
              placeholder="Verbatim client feedback quote *"
              className="w-full px-3.5 py-2.5 bg-[#F6F3ED] border border-[#252522]/15"
            />

            <input
              type="text"
              required
              value={revSource}
              onChange={(e) => setRevSource(e.target.value)}
              placeholder="Verification Attribution (e.g. Google Business Profile / Signed Handover) *"
              className="w-full px-3.5 py-2.5 bg-[#F6F3ED] border border-[#252522]/15"
            />

            <div className="space-y-2 pt-1">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={revVerified}
                  onChange={(e) => setRevVerified(e.target.checked)}
                />
                <span className="font-medium text-[#252522]">
                  Verified Real Commissioned Client
                </span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={revPermissionGranted}
                  onChange={(e) => setRevPermissionGranted(e.target.checked)}
                />
                <span className="font-medium text-[#252522]">
                  Written Permission Granted to Publish Review
                </span>
              </label>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-[#252522] text-white uppercase tracking-widest hover:bg-[#B69A72] cursor-pointer"
            >
              {editingReviewId ? 'Save Review Changes' : 'Publish Verified Review'}
            </button>
          </form>

          <div className="lg:col-span-7 space-y-3">
            {reviews.length === 0 ? (
              <div className="bg-white border border-[#252522]/10 p-8 text-sm text-[#77736D]">
                No verified customer reviews added yet. Use the form on the left to add and approve real client feedback once permission is granted.
              </div>
            ) : (
              reviews.map((rev) => (
                <div
                  key={rev.id}
                  className="bg-white border border-[#252522]/10 p-5 flex items-start justify-between gap-4 text-xs"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <span className="font-editorial text-lg text-[#252522] font-semibold">
                        {rev.clientName}
                      </span>
                      <span className="text-[#77736D]">
                        ({rev.clientRole} · {rev.location})
                      </span>
                      <span className="inline-flex items-center text-[#B69A72]">
                        {Array.from({ length: rev.rating }).map((_, i) => (
                          <Star key={i} className="w-3 h-3 fill-[#B69A72]" />
                        ))}
                      </span>
                    </div>
                    <p className="text-[#252522] italic">“{rev.quote}”</p>
                    <p className="text-[11px] text-[#77736D]">
                      Scope: {rev.serviceCategory} · Attribution: {rev.sourceAttribution} ·{' '}
                      <strong className="text-[#B69A72]">
                        {rev.verified && rev.permissionGranted
                          ? 'Published on Homepage'
                          : 'Draft / Unverified'}
                      </strong>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteReview(rev.id)}
                    className="p-2 text-red-700 hover:bg-red-50 border border-red-200 cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* MODULE G: BLOG & SEO MANAGEMENT */}
      {activeTab === 'blog' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              if (!newArtTitle.trim()) return;
              const autoSlug =
                newArtSlug ||
                newArtTitle
                  .toLowerCase()
                  .replace(/[^a-z0-9]+/g, '-')
                  .replace(/^-|-$/g, '');
              await saveArticle({
                id: `art-${Date.now()}`,
                title: newArtTitle,
                titleAr: newArtTitle,
                slug: autoSlug,
                category: newArtCategory,
                excerpt:
                  newArtExcerpt ||
                  'Architectural guidance for luxury UAE interiors and window treatments.',
                excerptAr: newArtExcerpt || 'دليل معماري للتصميم الداخلي في الإمارات.',
                content:
                  newArtContent ||
                  'Detailed architectural specification and interior design article for Dubai residences.',
                contentAr:
                  newArtContent || 'مقال تفصيلي حول التصميم الداخلي والستائر في دبي.',
                author: 'XYZ Editorial Studio',
                publishedDate: 'December 2026',
                readingTime: '5 min read',
                image: GENERATED_IMAGES.curtainsWave,
                seoTitle: newArtSeoTitle || `${newArtTitle} | XYZ`,
                seoDescription:
                  newArtSeoDesc ||
                  newArtExcerpt ||
                  'Bespoke interior design and window treatments in Dubai.',
                featured: true,
              });
              setNewArtTitle('');
              setNewArtSlug('');
              setNewArtExcerpt('');
              setNewArtContent('');
            }}
            className="lg:col-span-5 bg-white border border-[#252522]/15 p-6 space-y-4 text-xs self-start"
          >
            <h3 className="font-editorial text-2xl text-[#252522]">
              Publish Journal Article & SEO Meta
            </h3>
            <input
              type="text"
              required
              value={newArtTitle}
              onChange={(e) => setNewArtTitle(e.target.value)}
              placeholder="Article Headline *"
              className="w-full px-3.5 py-2.5 bg-[#F6F3ED] border border-[#252522]/15"
            />
            <input
              type="text"
              value={newArtSlug}
              onChange={(e) => setNewArtSlug(e.target.value)}
              placeholder="SEO URL Slug (e.g. custom-curtains-dubai-guide)"
              className="w-full px-3.5 py-2.5 bg-[#F6F3ED] border border-[#252522]/15"
            />
            <input
              type="text"
              value={newArtCategory}
              onChange={(e) => setNewArtCategory(e.target.value)}
              placeholder="Category"
              className="w-full px-3.5 py-2.5 bg-[#F6F3ED] border border-[#252522]/15"
            />
            <textarea
              rows={2}
              required
              value={newArtExcerpt}
              onChange={(e) => setNewArtExcerpt(e.target.value)}
              placeholder="Short Excerpt (1-2 sentences) *"
              className="w-full px-3.5 py-2.5 bg-[#F6F3ED] border border-[#252522]/15"
            />
            <textarea
              rows={4}
              required
              value={newArtContent}
              onChange={(e) => setNewArtContent(e.target.value)}
              placeholder="Article Body Copy *"
              className="w-full px-3.5 py-2.5 bg-[#F6F3ED] border border-[#252522]/15"
            />
            <input
              type="text"
              value={newArtSeoTitle}
              onChange={(e) => setNewArtSeoTitle(e.target.value)}
              placeholder="Custom SEO Meta Title"
              className="w-full px-3.5 py-2.5 bg-[#F6F3ED] border border-[#252522]/15"
            />
            <input
              type="text"
              value={newArtSeoDesc}
              onChange={(e) => setNewArtSeoDesc(e.target.value)}
              placeholder="Custom SEO Meta Description"
              className="w-full px-3.5 py-2.5 bg-[#F6F3ED] border border-[#252522]/15"
            />
            <button
              type="submit"
              className="w-full py-3 bg-[#252522] text-white uppercase tracking-widest hover:bg-[#B69A72] cursor-pointer"
            >
              Publish Article
            </button>
          </form>

          <div className="lg:col-span-7 space-y-3">
            {articles.map((art) => (
              <div
                key={art.id}
                className="bg-white border border-[#252522]/10 p-5 flex items-center justify-between gap-4 text-xs"
              >
                <div>
                  <p className="text-[#B69A72] uppercase">
                    {art.category} · /blog/{art.slug}
                  </p>
                  <h4 className="font-editorial text-xl text-[#252522]">{art.title}</h4>
                  <p className="text-[#77736D]">SEO Title: {art.seoTitle}</p>
                </div>
                <button
                  type="button"
                  onClick={() => deleteArticle(art.id)}
                  className="p-2 text-red-700 hover:bg-red-50 border border-red-200 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MODULE H: WEBSITE CONTENT & SETTINGS MANAGEMENT */}
      {activeTab === 'settings' && (
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            await saveSiteSettings(formSettings);
            setSettingsSaved(true);
            setTimeout(() => setSettingsSaved(false), 3000);
          }}
          className="bg-white border border-[#252522]/15 p-8 space-y-6 text-xs max-w-4xl"
        >
          <div className="flex items-center justify-between border-b border-[#252522]/10 pb-4">
            <h2 className="font-editorial text-3xl text-[#252522]">
              Website Content, Benchmarks & UAE Contact Settings
            </h2>
            {settingsSaved && (
              <span className="inline-flex items-center gap-1.5 text-[#B69A72] font-semibold">
                <CheckCircle2 className="w-4 h-4" />
                <span>Saved & Synced</span>
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block uppercase tracking-widest text-[#252522] mb-2">
                Brand Wordmark
              </label>
              <input
                type="text"
                value={formSettings.brandName}
                onChange={(e) =>
                  setFormSettings({ ...formSettings, brandName: e.target.value })
                }
                className="w-full px-3.5 py-2.5 bg-[#F6F3ED] border border-[#252522]/15"
              />
            </div>

            <div>
              <label className="block uppercase tracking-widest text-[#252522] mb-2">
                WhatsApp Number (Numeric Country Code, e.g. 97150...)
              </label>
              <input
                type="text"
                value={formSettings.whatsappNumber}
                onChange={(e) =>
                  setFormSettings({ ...formSettings, whatsappNumber: e.target.value })
                }
                className="w-full px-3.5 py-2.5 bg-[#F6F3ED] border border-[#252522]/15"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block uppercase tracking-widest text-[#252522] mb-2">
                Hero Headline (English)
              </label>
              <input
                type="text"
                value={formSettings.heroHeadline}
                onChange={(e) =>
                  setFormSettings({ ...formSettings, heroHeadline: e.target.value })
                }
                className="w-full px-3.5 py-2.5 bg-[#F6F3ED] border border-[#252522]/15"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block uppercase tracking-widest text-[#252522] mb-2">
                Hero Headline (Arabic RTL)
              </label>
              <input
                type="text"
                value={formSettings.heroHeadlineAr}
                onChange={(e) =>
                  setFormSettings({ ...formSettings, heroHeadlineAr: e.target.value })
                }
                className="w-full px-3.5 py-2.5 bg-[#F6F3ED] border border-[#252522]/15"
              />
            </div>

            <div>
              <label className="block uppercase tracking-widest text-[#252522] mb-2">
                Display Telephone
              </label>
              <input
                type="text"
                value={formSettings.phoneDisplay}
                onChange={(e) =>
                  setFormSettings({ ...formSettings, phoneDisplay: e.target.value })
                }
                className="w-full px-3.5 py-2.5 bg-[#F6F3ED] border border-[#252522]/15"
              />
            </div>

            <div>
              <label className="block uppercase tracking-widest text-[#252522] mb-2">
                Concierge Email
              </label>
              <input
                type="email"
                value={formSettings.contactEmail}
                onChange={(e) =>
                  setFormSettings({ ...formSettings, contactEmail: e.target.value })
                }
                className="w-full px-3.5 py-2.5 bg-[#F6F3ED] border border-[#252522]/15"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block uppercase tracking-widest text-[#252522] mb-2">
                UAE Studio Address (English)
              </label>
              <input
                type="text"
                value={formSettings.addressEn}
                onChange={(e) =>
                  setFormSettings({ ...formSettings, addressEn: e.target.value })
                }
                className="w-full px-3.5 py-2.5 bg-[#F6F3ED] border border-[#252522]/15"
              />
            </div>

            <div>
              <label className="block uppercase tracking-widest text-[#B69A72] mb-2">
                Benchmark 1: UAE Expertise Label
              </label>
              <input
                type="text"
                value={formSettings.statYearsLabel}
                onChange={(e) =>
                  setFormSettings({ ...formSettings, statYearsLabel: e.target.value })
                }
                className="w-full px-3.5 py-2.5 bg-[#F6F3ED] border border-[#252522]/15"
              />
            </div>

            <div>
              <label className="block uppercase tracking-widest text-[#B69A72] mb-2">
                Benchmark 2: Tailoring Standard Label
              </label>
              <input
                type="text"
                value={formSettings.statProjectsLabel}
                onChange={(e) =>
                  setFormSettings({
                    ...formSettings,
                    statProjectsLabel: e.target.value,
                  })
                }
                className="w-full px-3.5 py-2.5 bg-[#F6F3ED] border border-[#252522]/15"
              />
            </div>

            <div>
              <label className="block uppercase tracking-widest text-[#B69A72] mb-2">
                Benchmark 3: Regional Coverage Label
              </label>
              <input
                type="text"
                value={formSettings.statClientsLabel}
                onChange={(e) =>
                  setFormSettings({ ...formSettings, statClientsLabel: e.target.value })
                }
                className="w-full px-3.5 py-2.5 bg-[#F6F3ED] border border-[#252522]/15"
              />
            </div>

            <div>
              <label className="block uppercase tracking-widest text-[#B69A72] mb-2">
                Benchmark 4: Product Lines Label
              </label>
              <input
                type="text"
                value={formSettings.statCategoriesLabel}
                onChange={(e) =>
                  setFormSettings({
                    ...formSettings,
                    statCategoriesLabel: e.target.value,
                  })
                }
                className="w-full px-3.5 py-2.5 bg-[#F6F3ED] border border-[#252522]/15"
              />
            </div>
          </div>

          <button
            type="submit"
            className="px-8 py-3.5 bg-[#252522] text-white uppercase tracking-widest font-semibold hover:bg-[#B69A72] transition-colors cursor-pointer"
          >
            Save Website Content & Settings
          </button>
        </form>
      )}
    </div>
  );
};
