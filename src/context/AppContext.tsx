import React, { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
} from '../lib/firebase';
import {
  countMediaAssetReferences,
  deletePersistentMedia,
  isPubliclyDeployableMediaUrl,
  MediaAssetRecord,
} from '../lib/mediaStorage';
import {
  BlogArticleItem,
  CustomerReviewItem,
  DEFAULT_SITE_SETTINGS,
  GENERATED_IMAGES,
  INITIAL_APPROVED_REVIEWS,
  INITIAL_ARTICLES,
  INITIAL_PRODUCTS,
  INITIAL_PROJECTS,
  INITIAL_VIDEO_PORTFOLIO,
  PortfolioProjectItem,
  ProductItem,
  ServiceItem,
  SERVICES_DATA,
  SiteSettingsData,
  UAE_SERVICE_AREAS,
  VideoPortfolioItem,
} from '../data/initialData';

export type Language = 'en' | 'ar';

export interface EnquiryRecord {
  id: string;
  ownerId: string;
  enquiryType: 'consultation' | 'customization' | 'quotation' | 'product-enquiry';
  fullName: string;
  email: string;
  phone: string;
  location: string;
  propertyType: string;
  serviceRequired: string;
  preferredDate: string;
  preferredTime: string;
  dimensionsSummary: string;
  specificationSummary: string;
  notes: string;
  referenceImageName: string;
  status: 'new' | 'pending' | 'approved' | 'rescheduled' | 'rejected' | 'completed';
  assignedRep: string;
  internalNotes: string;
  followUpDate?: string;
  createdAtDisplay: string;
  isLocalOnly?: boolean;
}

export interface CustomizerPreselect {
  productType?: 'Curtains' | 'Blinds';
  fabric?: string;
  color?: string;
  style?: string;
}

interface AppContextType {
  lang: Language;
  setLang: (l: Language) => void;
  isRtl: boolean;
  currentPath: string;
  navigate: (path: string) => void;
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  signInWithGoogle: () => Promise<User | null>;
  signOutUser: () => Promise<void>;
  services: ServiceItem[];
  products: ProductItem[];
  projects: PortfolioProjectItem[];
  articles: BlogArticleItem[];
  videoPortfolio: VideoPortfolioItem[];
  reviews: CustomerReviewItem[];
  enquiries: EnquiryRecord[];
  mediaAssets: MediaAssetRecord[];
  settings: SiteSettingsData;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  customizerPreselect: CustomizerPreselect | null;
  setCustomizerPreselect: (p: CustomizerPreselect | null) => void;
  submitEnquiry: (
    payload: Omit<
      EnquiryRecord,
      'id' | 'ownerId' | 'status' | 'assignedRep' | 'internalNotes' | 'createdAtDisplay'
    >
  ) => Promise<{ id: string; savedToCloud: boolean }>;
  updateEnquiryAdmin: (
    id: string,
    updates: Partial<
      Pick<
        EnquiryRecord,
        | 'status'
        | 'assignedRep'
        | 'internalNotes'
        | 'preferredDate'
        | 'preferredTime'
        | 'followUpDate'
      >
    >
  ) => Promise<void>;
  deleteEnquiryAdmin: (id: string) => Promise<void>;
  saveProduct: (product: ProductItem) => Promise<{ savedToCloud: boolean; notice?: string }>;
  deleteProduct: (id: string) => Promise<void>;
  saveProject: (project: PortfolioProjectItem) => Promise<{ savedToCloud: boolean; notice?: string }>;
  deleteProject: (id: string) => Promise<void>;
  saveArticle: (article: BlogArticleItem) => Promise<{ savedToCloud: boolean; notice?: string }>;
  deleteArticle: (id: string) => Promise<void>;
  saveVideoPortfolioItem: (
    video: VideoPortfolioItem
  ) => Promise<{ savedToCloud: boolean; notice?: string }>;
  deleteVideoPortfolioItem: (id: string) => Promise<void>;
  saveReview: (review: CustomerReviewItem) => Promise<void>;
  deleteReview: (id: string) => Promise<void>;
  saveMediaAsset: (asset: MediaAssetRecord) => Promise<void>;
  deleteMediaAsset: (id: string) => Promise<{ deleted: boolean; reason?: string }>;
  assignMediaAssetToEntity: (
    assetId: string,
    targetType: 'product' | 'project' | 'service',
    targetId: string
  ) => Promise<void>;
  saveSiteSettings: (newSettings: SiteSettingsData) => Promise<void>;
  seedInitialDataToCloud: () => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const clampStr = (val: string | undefined, maxLen: number, fallback = ''): string => {
  const s = (val ?? fallback).trim();
  return s.slice(0, maxLen);
};

const sanitizeId = (raw: string): string => {
  const cleaned = raw.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 120);
  return cleaned || `item-${Date.now()}`;
};

const PERSISTENT_VIDEOS_STORAGE_KEY = 'xyz_persistent_videos_meta_v2';
const PERSISTENT_PRODUCTS_STORAGE_KEY = 'xyz_persistent_products_meta_v2';
const PERSISTENT_PROJECTS_STORAGE_KEY = 'xyz_persistent_projects_meta_v2';
const PERSISTENT_REVIEWS_STORAGE_KEY = 'xyz_persistent_reviews_meta_v2';
const PERSISTENT_MEDIA_ASSETS_STORAGE_KEY = 'xyz_persistent_media_assets_v2';
const PERSISTENT_SERVICE_OVERRIDES_KEY = 'xyz_persistent_service_overrides_v1';
const FOLLOWUP_DATES_STORAGE_KEY = 'xyz_enquiry_followup_dates_v1';

const INITIAL_MEDIA_ASSETS: MediaAssetRecord[] = Object.entries(GENERATED_IMAGES).map(
  ([key, url], index) => ({
    id: `studio-asset-${key}`,
    title: `XYZ Studio Asset — ${key
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, (str) => str.toUpperCase())}`,
    altText: `XYZ Luxury Interior & Furnishing Architectural Specification — ${key}`,
    url,
    storagePath: url,
    mimeType: 'image/jpeg',
    sizeBytes: 340000,
    contentHash: `bundled-sha256-${key}`,
    kind: 'image',
    sortOrder: index + 1,
    isPubliclyHosted: true,
    createdAt: '2026-12-01',
  })
);

function loadFollowUpDatesMap(): Record<string, string> {
  try {
    const raw = localStorage.getItem(FOLLOWUP_DATES_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveFollowUpDateInMap(id: string, dateStr: string) {
  try {
    const map = loadFollowUpDatesMap();
    map[id] = dateStr;
    localStorage.setItem(FOLLOWUP_DATES_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // ignore storage quota
  }
}

function loadServiceImageOverrides(): Record<string, string> {
  try {
    const raw = localStorage.getItem(PERSISTENT_SERVICE_OVERRIDES_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveServiceImageOverride(serviceId: string, imageUrl: string) {
  try {
    const map = loadServiceImageOverrides();
    map[serviceId] = imageUrl;
    localStorage.setItem(PERSISTENT_SERVICE_OVERRIDES_KEY, JSON.stringify(map));
  } catch {
    // ignore
  }
}

function mergeById<T extends { id: string }>(defaults: T[], customItems: T[]): T[] {
  const map = new Map<string, T>();
  for (const item of defaults) {
    map.set(item.id, item);
  }
  for (const item of customItems) {
    map.set(item.id, item);
  }
  return Array.from(map.values());
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>('en');
  const [currentPath, setCurrentPath] = useState<string>(
    () => (window.location.pathname || '/') + (window.location.search || '')
  );
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  const [services, setServices] = useState<ServiceItem[]>(() => {
    const overrides = loadServiceImageOverrides();
    return SERVICES_DATA.map((s) =>
      overrides[s.id] ? { ...s, image: overrides[s.id] } : s
    );
  });

  const [products, setProducts] = useState<ProductItem[]>(() => {
    try {
      const saved = localStorage.getItem(PERSISTENT_PRODUCTS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as ProductItem[];
        return mergeById(INITIAL_PRODUCTS, parsed);
      }
    } catch {
      // ignore
    }
    return INITIAL_PRODUCTS;
  });

  const [projects, setProjects] = useState<PortfolioProjectItem[]>(() => {
    try {
      const saved = localStorage.getItem(PERSISTENT_PROJECTS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as PortfolioProjectItem[];
        return mergeById(INITIAL_PROJECTS, parsed);
      }
    } catch {
      // ignore
    }
    return INITIAL_PROJECTS;
  });

  const [articles, setArticles] = useState<BlogArticleItem[]>(INITIAL_ARTICLES);

  const [videoPortfolio, setVideoPortfolio] = useState<VideoPortfolioItem[]>(() => {
    try {
      const saved = localStorage.getItem(PERSISTENT_VIDEOS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as VideoPortfolioItem[];
        return mergeById(INITIAL_VIDEO_PORTFOLIO, parsed).sort(
          (a, b) => a.sortOrder - b.sortOrder
        );
      }
    } catch {
      // ignore
    }
    return INITIAL_VIDEO_PORTFOLIO;
  });

  const [reviews, setReviews] = useState<CustomerReviewItem[]>(() => {
    try {
      const saved = localStorage.getItem(PERSISTENT_REVIEWS_STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved) as CustomerReviewItem[];
      }
    } catch {
      // ignore
    }
    return INITIAL_APPROVED_REVIEWS;
  });

  const [mediaAssets, setMediaAssets] = useState<MediaAssetRecord[]>(() => {
    try {
      const saved = localStorage.getItem(PERSISTENT_MEDIA_ASSETS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as MediaAssetRecord[];
        return mergeById(INITIAL_MEDIA_ASSETS, parsed).sort(
          (a, b) => a.sortOrder - b.sortOrder
        );
      }
    } catch {
      // ignore
    }
    return INITIAL_MEDIA_ASSETS;
  });

  const [settings, setSettings] = useState<SiteSettingsData>(DEFAULT_SITE_SETTINGS);
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>(() => {
    try {
      const saved = localStorage.getItem('xyz_local_enquiries');
      const followUpMap = loadFollowUpDatesMap();
      const parsed: EnquiryRecord[] = saved ? JSON.parse(saved) : [];
      return parsed.map((e) => ({
        ...e,
        followUpDate: e.followUpDate || followUpMap[e.id] || '',
      }));
    } catch {
      return [];
    }
  });

  const [searchOpen, setSearchOpen] = useState(false);
  const [customizerPreselect, setCustomizerPreselect] = useState<CustomizerPreselect | null>(null);

  const isRtl = lang === 'ar';

  const setLang = (l: Language) => {
    setLangState(l);
    document.documentElement.lang = l;
    document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
  };

  const navigate = (path: string) => {
    window.history.pushState({}, '', path);
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath((window.location.pathname || '/') + (window.location.search || ''));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Dynamic SEO Metadata & JSON-LD Structured Data Updater per Route & Language
  useEffect(() => {
    const brand = 'XYZ';
    const basePath = currentPath.split('?')[0];
    let title = `${brand} — Luxury Interior Design, Curtains, Blinds & Wallpaper in Dubai & UAE`;
    let desc =
      'Bespoke luxury interior architecture, motorized curtains, tailored blinds, artisanal wallpaper, and turnkey villa fit-out solutions in Dubai, Abu Dhabi, Sharjah & Ajman.';

    if (basePath.startsWith('/services/')) {
      const slug = basePath.replace('/services/', '');
      const srv = services.find((s) => s.slug === slug);
      if (srv) {
        title = `${lang === 'ar' ? srv.titleAr : srv.title} Dubai & UAE | ${brand}`;
        desc = lang === 'ar' ? srv.shortDescAr : srv.shortDesc;
      }
    } else if (basePath.startsWith('/catalogue/')) {
      const prodId = basePath.replace('/catalogue/', '');
      const prod = products.find((p) => p.id === prodId);
      if (prod) {
        title = `${lang === 'ar' ? prod.nameAr : prod.name} (${prod.subcategory}) | ${brand} UAE`;
        desc = lang === 'ar' ? prod.descriptionAr : prod.description;
      }
    } else if (basePath === '/catalogue') {
      title = `Curtains, Blinds, Wallpaper, Flooring & Bespoke Furniture Catalogue UAE | ${brand}`;
      desc =
        'Explore made-to-measure ripple fold curtains, motorized blackout blinds, silk & mural wallpapers, oak parquet flooring, and bespoke furniture across Dubai and the UAE.';
    } else if (basePath.startsWith('/portfolio/')) {
      const projId = basePath.replace('/portfolio/', '');
      const proj = projects.find((p) => p.id === projId);
      if (proj) {
        title = `${lang === 'ar' ? proj.titleAr : proj.title} — ${proj.location} | ${brand} Portfolio`;
        desc = lang === 'ar' ? proj.descriptionAr : proj.description;
      }
    } else if (basePath === '/portfolio') {
      title = `Luxury Residential, Villa, Penthouse & Commercial Interior Portfolio UAE | ${brand}`;
    } else if (basePath === '/videos') {
      title = `Architectural Interior Video Portfolio & Motion Studies | ${brand} UAE`;
    } else if (basePath.startsWith('/locations')) {
      const slug = basePath.replace('/locations/', '').replace('/locations', '');
      const area = UAE_SERVICE_AREAS.find((a) => a.slug === slug);
      if (area) {
        title = `${area.headline} | ${brand}`;
        desc = area.architecturalFocus;
      } else {
        title = `UAE Interior Design, Curtains & Blinds Service Areas (Dubai, Abu Dhabi, Sharjah, Ajman) | ${brand}`;
      }
    } else if (basePath.startsWith('/blog/')) {
      const slug = basePath.replace('/blog/', '');
      const art = articles.find((a) => a.slug === slug);
      if (art) {
        title = art.seoTitle || `${art.title} | ${brand}`;
        desc = art.seoDescription || art.excerpt;
      }
    } else if (basePath === '/customizer') {
      title = `Bespoke Curtain & Blind Customizer Dubai & UAE | ${brand}`;
    } else if (basePath === '/booking') {
      title = `Book a Complimentary Site Consultation & Laser Measurement in UAE | ${brand}`;
    } else if (basePath === '/quotation') {
      title = `9-Step Interior Design, Curtains & Fit-Out Quotation Request | ${brand} UAE`;
    }

    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', desc);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', desc);
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute('href', window.location.origin + basePath);
    }
  }, [currentPath, lang, services, products, projects, articles]);

  // Subscribe to Firebase Auth
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser && currentUser.emailVerified) {
        if (currentUser.email === 'rohansingh5506@gmail.com') {
          setIsAdmin(true);
        } else {
          try {
            const adminDoc = await getDoc(doc(db, 'admins', currentUser.uid));
            setIsAdmin(adminDoc.exists());
          } catch {
            setIsAdmin(false);
          }
        }
      } else {
        setIsAdmin(false);
      }
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  // Load Public Collections Once
  useEffect(() => {
    async function loadPublicCollections() {
      try {
        const prodSnap = await getDocs(query(collection(db, 'products'), limit(50)));
        if (!prodSnap.empty) {
          const loadedProds: ProductItem[] = prodSnap.docs
            .map((d) => ({
              ...(d.data() as Omit<ProductItem, 'id'>),
              id: d.id,
            }))
            .filter((p) => isPubliclyDeployableMediaUrl(p.image));
          if (loadedProds.length > 0) {
            setProducts((prev) => mergeById(prev, loadedProds));
          }
        }
      } catch (err) {
        console.warn('Using bundled catalogue fallback:', err);
      }

      try {
        const projSnap = await getDocs(query(collection(db, 'projects'), limit(50)));
        if (!projSnap.empty) {
          const loadedProjs: PortfolioProjectItem[] = projSnap.docs
            .map((d) => ({
              ...(d.data() as Omit<PortfolioProjectItem, 'id'>),
              id: d.id,
            }))
            .filter((p) => isPubliclyDeployableMediaUrl(p.image));
          if (loadedProjs.length > 0) {
            setProjects((prev) => mergeById(prev, loadedProjs));
          }
        }
      } catch (err) {
        console.warn('Using bundled portfolio fallback:', err);
      }

      try {
        const artSnap = await getDocs(query(collection(db, 'articles'), limit(50)));
        if (!artSnap.empty) {
          const loadedArts: BlogArticleItem[] = artSnap.docs
            .map((d) => ({
              ...(d.data() as Omit<BlogArticleItem, 'id'>),
              id: d.id,
            }))
            .filter((a) => isPubliclyDeployableMediaUrl(a.image));
          if (loadedArts.length > 0) {
            setArticles((prev) => mergeById(prev, loadedArts));
          }
        }
      } catch (err) {
        console.warn('Using bundled blog fallback:', err);
      }

      try {
        const vidSnap = await getDocs(query(collection(db, 'videos'), limit(50)));
        if (!vidSnap.empty) {
          const loadedVids: VideoPortfolioItem[] = vidSnap.docs
            .map((d) => ({
              ...(d.data() as Omit<VideoPortfolioItem, 'id'>),
              id: d.id,
            }))
            .filter(
              (v) =>
                isPubliclyDeployableMediaUrl(v.videoUrl) &&
                isPubliclyDeployableMediaUrl(v.posterUrl)
            );
          if (loadedVids.length > 0) {
            setVideoPortfolio((prev) =>
              mergeById(prev, loadedVids).sort((a, b) => a.sortOrder - b.sortOrder)
            );
          }
        }
      } catch (err) {
        console.warn('Using bundled video portfolio fallback:', err);
      }

      try {
        const revSnap = await getDocs(query(collection(db, 'reviews'), limit(50)));
        if (!revSnap.empty) {
          const loadedRevs: CustomerReviewItem[] = revSnap.docs.map((d) => ({
            ...(d.data() as Omit<CustomerReviewItem, 'id'>),
            id: d.id,
          }));
          setReviews((prev) => mergeById(prev, loadedRevs));
        }
      } catch (err) {
        console.warn('Using local customer reviews fallback:', err);
      }

      try {
        const setSnap = await getDoc(doc(db, 'settings', 'general'));
        if (setSnap.exists()) {
          const data = setSnap.data() as Partial<SiteSettingsData>;
          const normalizedBrand =
            !data.brandName ||
            data.brandName.toLowerCase().includes('véra') ||
            data.brandName.toLowerCase().includes('vera')
              ? 'XYZ'
              : data.brandName;
          setSettings((prev) => ({
            ...prev,
            ...data,
            brandName: normalizedBrand,
          }));
        }
      } catch (err) {
        console.warn('Using default settings fallback:', err);
      }
    }
    loadPublicCollections();
  }, []);

  // Load Enquiries when Authenticated
  useEffect(() => {
    if (!authReady || !user || !user.emailVerified) return;

    async function fetchCloudEnquiries() {
      const path = 'enquiries';
      try {
        const q = isAdmin
          ? query(collection(db, path), limit(50))
          : query(collection(db, path), where('ownerId', '==', user!.uid), limit(50));
        const snap = await getDocs(q);
        const followUpMap = loadFollowUpDatesMap();
        const cloudItems: EnquiryRecord[] = snap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            ownerId: data.ownerId || '',
            enquiryType: data.enquiryType || 'consultation',
            fullName: data.fullName || '',
            email: data.email || '',
            phone: data.phone || '',
            location: data.location || '',
            propertyType: data.propertyType || '',
            serviceRequired: data.serviceRequired || '',
            preferredDate: data.preferredDate || '',
            preferredTime: data.preferredTime || '',
            dimensionsSummary: data.dimensionsSummary || '',
            specificationSummary: data.specificationSummary || '',
            notes: data.notes || '',
            referenceImageName: data.referenceImageName || '',
            status: data.status || 'new',
            assignedRep: data.assignedRep || '',
            internalNotes: data.internalNotes || '',
            followUpDate: followUpMap[d.id] || '',
            createdAtDisplay:
              data.createdAt?.toDate?.()?.toISOString?.()?.slice(0, 10) || 'Recent',
            isLocalOnly: false,
          };
        });

        setEnquiries((prev) => {
          const localOnly = prev.filter((item) => item.isLocalOnly);
          return [...cloudItems, ...localOnly];
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.LIST, path);
      }
    }
    fetchCloudEnquiries();
  }, [authReady, user, isAdmin]);

  const signInWithGoogle = async (): Promise<User | null> => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      return result.user;
    } catch (error) {
      console.error('Google Sign-In error:', error);
      return null;
    }
  };

  const signOutUser = async (): Promise<void> => {
    await signOut(auth);
  };

  const submitEnquiry = async (
    payload: Omit<
      EnquiryRecord,
      'id' | 'ownerId' | 'status' | 'assignedRep' | 'internalNotes' | 'createdAtDisplay'
    >
  ): Promise<{ id: string; savedToCloud: boolean }> => {
    const id = sanitizeId(`enq-${Date.now()}`);
    const cleanPhone = clampStr(payload.phone, 24, '+971500000000');

    if (user && user.emailVerified) {
      const firestorePayload = {
        ownerId: clampStr(user.uid, 128),
        enquiryType: payload.enquiryType,
        fullName: clampStr(payload.fullName, 120, 'Valued Client'),
        email: clampStr(payload.email, 160, user.email || 'client@example.com'),
        phone: cleanPhone,
        location: clampStr(payload.location, 120, 'Dubai, UAE'),
        propertyType: clampStr(payload.propertyType, 60, 'Villa'),
        serviceRequired: clampStr(payload.serviceRequired, 140, 'Interior Consultation'),
        preferredDate: clampStr(payload.preferredDate, 40, ''),
        preferredTime: clampStr(payload.preferredTime, 40, ''),
        dimensionsSummary: clampStr(payload.dimensionsSummary, 400, ''),
        specificationSummary: clampStr(payload.specificationSummary, 1500, ''),
        notes: clampStr(payload.notes, 1500, ''),
        referenceImageName: clampStr(payload.referenceImageName, 200, ''),
        status: 'new' as const,
        assignedRep: '',
        internalNotes: '',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };

      try {
        await setDoc(doc(db, 'enquiries', id), firestorePayload);
        const newRec: EnquiryRecord = {
          ...payload,
          id,
          ownerId: user.uid,
          status: 'new',
          assignedRep: '',
          internalNotes: '',
          followUpDate: payload.followUpDate || '',
          createdAtDisplay: new Date().toISOString().slice(0, 10),
          isLocalOnly: false,
        };
        setEnquiries((prev) => [newRec, ...prev]);
        return { id, savedToCloud: true };
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, `enquiries/${id}`);
      }
    }

    const guestRec: EnquiryRecord = {
      ...payload,
      id,
      ownerId: 'guest-session',
      status: 'new',
      assignedRep: '',
      internalNotes: '',
      followUpDate: payload.followUpDate || '',
      createdAtDisplay: new Date().toISOString().slice(0, 10),
      isLocalOnly: true,
    };
    setEnquiries((prev) => {
      const updated = [guestRec, ...prev];
      try {
        localStorage.setItem(
          'xyz_local_enquiries',
          JSON.stringify(updated.filter((e) => e.isLocalOnly))
        );
      } catch {
        // ignore storage quota
      }
      return updated;
    });
    return { id, savedToCloud: false };
  };

  const updateEnquiryAdmin = async (
    id: string,
    updates: Partial<
      Pick<
        EnquiryRecord,
        | 'status'
        | 'assignedRep'
        | 'internalNotes'
        | 'preferredDate'
        | 'preferredTime'
        | 'followUpDate'
      >
    >
  ) => {
    const target = enquiries.find((e) => e.id === id);
    if (!target) return;

    if (updates.followUpDate !== undefined) {
      saveFollowUpDateInMap(id, updates.followUpDate);
    }

    if (!target.isLocalOnly && user && isAdmin) {
      try {
        await updateDoc(doc(db, 'enquiries', id), {
          status: updates.status ?? target.status,
          assignedRep: clampStr(updates.assignedRep ?? target.assignedRep, 100),
          internalNotes: clampStr(updates.internalNotes ?? target.internalNotes, 1500),
          preferredDate: clampStr(updates.preferredDate ?? target.preferredDate, 40),
          preferredTime: clampStr(updates.preferredTime ?? target.preferredTime, 40),
          updatedAt: serverTimestamp(),
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, `enquiries/${id}`);
      }
    }

    setEnquiries((prev) => {
      const updated = prev.map((item) => (item.id === id ? { ...item, ...updates } : item));
      try {
        localStorage.setItem(
          'xyz_local_enquiries',
          JSON.stringify(updated.filter((e) => e.isLocalOnly))
        );
      } catch {
        // ignore
      }
      return updated;
    });
  };

  const deleteEnquiryAdmin = async (id: string) => {
    const target = enquiries.find((e) => e.id === id);
    if (!target) return;

    if (!target.isLocalOnly && user && isAdmin) {
      try {
        await deleteDoc(doc(db, 'enquiries', id));
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `enquiries/${id}`);
      }
    }
    setEnquiries((prev) => {
      const updated = prev.filter((e) => e.id !== id);
      try {
        localStorage.setItem(
          'xyz_local_enquiries',
          JSON.stringify(updated.filter((e) => e.isLocalOnly))
        );
      } catch {
        // ignore
      }
      return updated;
    });
  };

  const saveProduct = async (
    product: ProductItem
  ): Promise<{ savedToCloud: boolean; notice?: string }> => {
    const cleanId = sanitizeId(product.id);
    const exists = products.some((p) => p.id === cleanId);
    const isPublicImage = isPubliclyDeployableMediaUrl(product.image);

    const firestoreData = {
      name: clampStr(product.name, 140, 'Untitled Product'),
      nameAr: clampStr(product.nameAr, 140, product.name),
      category: product.category,
      subcategory: clampStr(product.subcategory, 80, 'Custom'),
      sku: clampStr(
        product.sku.toUpperCase().replace(/[^A-Z0-9-]/g, ''),
        40,
        'XYZ-SKU-01'
      ),
      description: clampStr(product.description, 1500, 'Bespoke architectural product.'),
      descriptionAr: clampStr(product.descriptionAr, 1500, product.description),
      image: clampStr(product.image, 500),
      material: clampStr(product.material, 120, 'Natural Linen'),
      texture: clampStr(product.texture, 120, 'Woven'),
      style: clampStr(product.style, 80, 'Architectural'),
      colors: (product.colors.length ? product.colors : ['Warm Ivory'])
        .slice(0, 10)
        .map((c) => clampStr(c, 60)),
      sizes: (product.sizes.length ? product.sizes : ['Made to Measure'])
        .slice(0, 10)
        .map((s) => clampStr(s, 60)),
      specifications: clampStr(product.specifications, 1000, 'Made to measure specifications.'),
      maintenance: clampStr(product.maintenance, 800, 'Professional dry care.'),
      availability: product.availability,
      featured: Boolean(product.featured),
      updatedAt: serverTimestamp(),
    };

    let savedToCloud = false;
    let notice: string | undefined;

    if (!isPublicImage) {
      notice =
        'Saved as local draft only: The attached image is currently stored in browser IndexedDB (not publicly hosted in Firebase Cloud Storage). Use "Retry Cloud Upload" in the Media Center before publishing across devices.';
    } else if (user && isAdmin) {
      try {
        if (exists) {
          const snap = await getDoc(doc(db, 'products', cleanId));
          if (snap.exists()) {
            await updateDoc(doc(db, 'products', cleanId), firestoreData);
          } else {
            await setDoc(doc(db, 'products', cleanId), {
              ...firestoreData,
              createdAt: serverTimestamp(),
            });
          }
        } else {
          await setDoc(doc(db, 'products', cleanId), {
            ...firestoreData,
            createdAt: serverTimestamp(),
          });
        }
        savedToCloud = true;
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, `products/${cleanId}`);
      }
    }

    setProducts((prev) => {
      const idx = prev.findIndex((p) => p.id === cleanId);
      const next =
        idx >= 0
          ? prev.map((p, i) => (i === idx ? { ...product, id: cleanId } : p))
          : [{ ...product, id: cleanId }, ...prev];
      try {
        localStorage.setItem(PERSISTENT_PRODUCTS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });

    return { savedToCloud, notice };
  };

  const deleteProduct = async (id: string) => {
    const target = products.find((p) => p.id === id);
    if (target) {
      const refs = countMediaAssetReferences(target.image, {
        products: products.filter((p) => p.id !== id),
        projects,
        services,
        articles,
        videos: videoPortfolio,
      });
      await deletePersistentMedia(target.image, undefined, refs);
    }

    if (user && isAdmin) {
      try {
        await deleteDoc(doc(db, 'products', id));
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `products/${id}`);
      }
    }
    setProducts((prev) => {
      const next = prev.filter((p) => p.id !== id);
      try {
        localStorage.setItem(PERSISTENT_PRODUCTS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const saveProject = async (
    project: PortfolioProjectItem
  ): Promise<{ savedToCloud: boolean; notice?: string }> => {
    const cleanId = sanitizeId(project.id);
    const isPublicMedia =
      isPubliclyDeployableMediaUrl(project.image) &&
      isPubliclyDeployableMediaUrl(project.beforeImage) &&
      isPubliclyDeployableMediaUrl(project.afterImage);

    const firestoreData = {
      title: clampStr(project.title, 140),
      titleAr: clampStr(project.titleAr, 140, project.title),
      location: clampStr(project.location, 100, 'Dubai, UAE'),
      locationAr: clampStr(project.locationAr, 100, project.location),
      propertyType: project.propertyType,
      roomCategory: project.roomCategory,
      style: clampStr(project.style, 80, 'Modern Luxury'),
      completionDate: clampStr(project.completionDate, 40, '2026'),
      description: clampStr(project.description, 1800),
      descriptionAr: clampStr(project.descriptionAr, 1800, project.description),
      image: clampStr(project.image, 500),
      beforeImage: clampStr(project.beforeImage, 500, project.image),
      afterImage: clampStr(project.afterImage, 500, project.image),
      services: (project.services.length ? project.services : ['residential-interior-design'])
        .slice(0, 8)
        .map((s) => clampStr(s, 80)),
      featured: Boolean(project.featured),
      updatedAt: serverTimestamp(),
    };

    let savedToCloud = false;
    let notice: string | undefined;

    if (!isPublicMedia) {
      notice =
        'Saved as local draft only: One or more project images are currently stored in browser IndexedDB (not publicly hosted in Firebase Cloud Storage). Retry Cloud Upload in the Media Center to publish across devices.';
    } else if (user && isAdmin) {
      try {
        const snap = await getDoc(doc(db, 'projects', cleanId));
        if (snap.exists()) {
          await updateDoc(doc(db, 'projects', cleanId), firestoreData);
        } else {
          await setDoc(doc(db, 'projects', cleanId), {
            ...firestoreData,
            createdAt: serverTimestamp(),
          });
        }
        savedToCloud = true;
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, `projects/${cleanId}`);
      }
    }

    setProjects((prev) => {
      const idx = prev.findIndex((p) => p.id === cleanId);
      const next =
        idx >= 0
          ? prev.map((p, i) => (i === idx ? { ...project, id: cleanId } : p))
          : [{ ...project, id: cleanId }, ...prev];
      try {
        localStorage.setItem(PERSISTENT_PROJECTS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });

    return { savedToCloud, notice };
  };

  const deleteProject = async (id: string) => {
    const target = projects.find((p) => p.id === id);
    if (target) {
      const remainingProjects = projects.filter((p) => p.id !== id);
      const refs = countMediaAssetReferences(target.image, {
        products,
        projects: remainingProjects,
        services,
        articles,
        videos: videoPortfolio,
      });
      await deletePersistentMedia(target.image, undefined, refs);
    }

    if (user && isAdmin) {
      try {
        await deleteDoc(doc(db, 'projects', id));
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `projects/${id}`);
      }
    }
    setProjects((prev) => {
      const next = prev.filter((p) => p.id !== id);
      try {
        localStorage.setItem(PERSISTENT_PROJECTS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const saveArticle = async (
    article: BlogArticleItem
  ): Promise<{ savedToCloud: boolean; notice?: string }> => {
    const cleanId = sanitizeId(article.id);
    const cleanSlug =
      article.slug
        .toLowerCase()
        .replace(/[^a-z0-9-]/g, '-')
        .slice(0, 120) || 'journal-entry';
    const isPublicImg = isPubliclyDeployableMediaUrl(article.image);

    const firestoreData = {
      title: clampStr(article.title, 160),
      titleAr: clampStr(article.titleAr, 160, article.title),
      slug: cleanSlug,
      category: clampStr(article.category, 60, 'Interior Design'),
      excerpt: clampStr(article.excerpt, 400),
      excerptAr: clampStr(article.excerptAr, 400, article.excerpt),
      content: clampStr(article.content, 8000),
      contentAr: clampStr(article.contentAr, 8000, article.content),
      author: clampStr(article.author, 80, 'XYZ Editorial Studio'),
      publishedDate: clampStr(article.publishedDate, 40, '2026'),
      readingTime: clampStr(article.readingTime, 30, '5 min read'),
      image: clampStr(article.image, 500),
      seoTitle: clampStr(article.seoTitle, 160, article.title),
      seoDescription: clampStr(article.seoDescription, 320, article.excerpt),
      featured: Boolean(article.featured),
      updatedAt: serverTimestamp(),
    };

    let savedToCloud = false;
    let notice: string | undefined;

    if (!isPublicImg) {
      notice = 'Saved as local draft only until article image is uploaded to Firebase Cloud Storage.';
    } else if (user && isAdmin) {
      try {
        const snap = await getDoc(doc(db, 'articles', cleanId));
        if (snap.exists()) {
          await updateDoc(doc(db, 'articles', cleanId), firestoreData);
        } else {
          await setDoc(doc(db, 'articles', cleanId), {
            ...firestoreData,
            createdAt: serverTimestamp(),
          });
        }
        savedToCloud = true;
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, `articles/${cleanId}`);
      }
    }

    setArticles((prev) => {
      const idx = prev.findIndex((a) => a.id === cleanId);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = { ...article, id: cleanId, slug: cleanSlug };
        return copy;
      }
      return [{ ...article, id: cleanId, slug: cleanSlug }, ...prev];
    });

    return { savedToCloud, notice };
  };

  const deleteArticle = async (id: string) => {
    if (user && isAdmin) {
      try {
        await deleteDoc(doc(db, 'articles', id));
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `articles/${id}`);
      }
    }
    setArticles((prev) => prev.filter((a) => a.id !== id));
  };

  const saveVideoPortfolioItem = async (
    video: VideoPortfolioItem
  ): Promise<{ savedToCloud: boolean; notice?: string }> => {
    const cleanId = sanitizeId(video.id);
    const safeOrder = Math.max(1, Math.round(Number(video.sortOrder) || 1));

    const permanentVideoUrl = clampStr(video.videoUrl, 600, `demo-video://${cleanId}`);
    const permanentPosterUrl = clampStr(video.posterUrl, 500);

    const isPublicVideo = isPubliclyDeployableMediaUrl(permanentVideoUrl);
    const isPublicPoster = isPubliclyDeployableMediaUrl(permanentPosterUrl);

    const firestoreData = {
      title: clampStr(video.title, 140, 'Interior Video Study'),
      titleAr: clampStr(video.titleAr, 140, video.title),
      category: clampStr(video.category, 80, 'Villas'),
      description: clampStr(
        video.description,
        1200,
        'Architectural interior video showcase.'
      ),
      descriptionAr: clampStr(video.descriptionAr, 1200, video.description),
      videoUrl: permanentVideoUrl,
      posterUrl: permanentPosterUrl,
      featured: Boolean(video.featured),
      enabled: Boolean(video.enabled),
      sortOrder: safeOrder,
      altText: clampStr(video.altText, 200, video.title),
      updatedAt: serverTimestamp(),
    };

    let savedToCloud = false;
    let notice: string | undefined;

    if (!isPublicVideo || !isPublicPoster) {
      notice =
        'Saved as local draft only: The video or poster file is stored in browser IndexedDB (not publicly hosted in Firebase Cloud Storage). Click "Retry Cloud Upload" to publish across devices.';
    } else if (user && isAdmin) {
      try {
        const snap = await getDoc(doc(db, 'videos', cleanId));
        if (snap.exists()) {
          await updateDoc(doc(db, 'videos', cleanId), firestoreData);
        } else {
          await setDoc(doc(db, 'videos', cleanId), {
            ...firestoreData,
            createdAt: serverTimestamp(),
          });
        }
        savedToCloud = true;
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, `videos/${cleanId}`);
      }
    }

    setVideoPortfolio((prev) => {
      const idx = prev.findIndex((v) => v.id === cleanId);
      const updatedItem: VideoPortfolioItem = {
        ...video,
        id: cleanId,
        videoUrl: permanentVideoUrl,
        posterUrl: permanentPosterUrl,
        sortOrder: safeOrder,
      };
      const next =
        idx >= 0
          ? prev.map((v, i) => (i === idx ? updatedItem : v)).sort((a, b) => a.sortOrder - b.sortOrder)
          : [...prev, updatedItem].sort((a, b) => a.sortOrder - b.sortOrder);

      try {
        localStorage.setItem(PERSISTENT_VIDEOS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage quota
      }
      return next;
    });

    return { savedToCloud, notice };
  };

  const deleteVideoPortfolioItem = async (id: string) => {
    const target = videoPortfolio.find((v) => v.id === id);
    if (target) {
      const remainingVideos = videoPortfolio.filter((v) => v.id !== id);
      const videoRefs = countMediaAssetReferences(target.videoUrl, {
        products,
        projects,
        services,
        articles,
        videos: remainingVideos,
      });
      const posterRefs = countMediaAssetReferences(target.posterUrl, {
        products,
        projects,
        services,
        articles,
        videos: remainingVideos,
      });
      await deletePersistentMedia(target.videoUrl, target.storagePath, videoRefs);
      await deletePersistentMedia(target.posterUrl, target.posterStoragePath, posterRefs);
    }

    if (user && isAdmin) {
      try {
        await deleteDoc(doc(db, 'videos', id));
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `videos/${id}`);
      }
    }
    setVideoPortfolio((prev) => {
      const next = prev.filter((v) => v.id !== id);
      try {
        localStorage.setItem(PERSISTENT_VIDEOS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const saveReview = async (review: CustomerReviewItem) => {
    const cleanId = sanitizeId(review.id);
    const safeRating = Math.min(5, Math.max(1, Math.round(Number(review.rating) || 5)));

    const firestoreData = {
      clientName: clampStr(review.clientName, 120, 'Verified Client'),
      clientRole: clampStr(review.clientRole, 120, 'Private Villa Owner'),
      clientRoleAr: clampStr(review.clientRoleAr, 120, review.clientRole),
      location: clampStr(review.location, 100, 'Dubai, UAE'),
      locationAr: clampStr(review.locationAr, 100, review.location),
      serviceCategory: clampStr(review.serviceCategory, 100, 'Bespoke Curtains & Interior'),
      rating: safeRating,
      quote: clampStr(review.quote, 1500),
      quoteAr: clampStr(review.quoteAr, 1500, review.quote),
      projectImage: clampStr(review.projectImage, 500),
      verified: Boolean(review.verified),
      permissionGranted: Boolean(review.permissionGranted),
      sourceAttribution: clampStr(review.sourceAttribution, 160, 'Direct Client Sign-Off'),
      approvedDate: clampStr(
        review.approvedDate,
        40,
        new Date().toISOString().slice(0, 10)
      ),
      updatedAt: serverTimestamp(),
    };

    if (user && isAdmin) {
      try {
        const snap = await getDoc(doc(db, 'reviews', cleanId));
        if (snap.exists()) {
          await updateDoc(doc(db, 'reviews', cleanId), firestoreData);
        } else {
          await setDoc(doc(db, 'reviews', cleanId), {
            ...firestoreData,
            createdAt: serverTimestamp(),
          });
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, `reviews/${cleanId}`);
      }
    }

    setReviews((prev) => {
      const idx = prev.findIndex((r) => r.id === cleanId);
      const updatedItem: CustomerReviewItem = {
        ...review,
        id: cleanId,
        rating: safeRating,
      };
      const next =
        idx >= 0
          ? prev.map((r, i) => (i === idx ? updatedItem : r))
          : [updatedItem, ...prev];
      try {
        localStorage.setItem(PERSISTENT_REVIEWS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const deleteReview = async (id: string) => {
    if (user && isAdmin) {
      try {
        await deleteDoc(doc(db, 'reviews', id));
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `reviews/${id}`);
      }
    }
    setReviews((prev) => {
      const next = prev.filter((r) => r.id !== id);
      try {
        localStorage.setItem(PERSISTENT_REVIEWS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const saveMediaAsset = async (asset: MediaAssetRecord) => {
    const cleanId = sanitizeId(asset.id);
    setMediaAssets((prev) => {
      const idx = prev.findIndex((a) => a.id === cleanId);
      const updated: MediaAssetRecord = {
        ...asset,
        id: cleanId,
      };
      const next =
        idx >= 0
          ? prev.map((a, i) => (i === idx ? updated : a)).sort((a, b) => a.sortOrder - b.sortOrder)
          : [updated, ...prev].sort((a, b) => a.sortOrder - b.sortOrder);
      try {
        localStorage.setItem(PERSISTENT_MEDIA_ASSETS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const deleteMediaAsset = async (
    id: string
  ): Promise<{ deleted: boolean; reason?: string }> => {
    const target = mediaAssets.find((a) => a.id === id);
    if (!target) return { deleted: false, reason: 'Media asset not found.' };

    const refCount = countMediaAssetReferences(target.url, {
      products,
      projects,
      services,
      articles,
      videos: videoPortfolio,
    });

    if (refCount > 0) {
      return {
        deleted: false,
        reason: `Deletion blocked for safety: This media asset is currently referenced by ${refCount} published product, project, service, or video item(s). Reassign those items before deleting.`,
      };
    }

    await deletePersistentMedia(target.url, target.storagePath, 0);

    setMediaAssets((prev) => {
      const next = prev.filter((a) => a.id !== id);
      try {
        localStorage.setItem(PERSISTENT_MEDIA_ASSETS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });

    return { deleted: true };
  };

  const assignMediaAssetToEntity = async (
    assetId: string,
    targetType: 'product' | 'project' | 'service',
    targetId: string
  ) => {
    const asset = mediaAssets.find((a) => a.id === assetId);
    if (!asset) return;

    await saveMediaAsset({
      ...asset,
      assignedToType: targetType,
      assignedToId: targetId,
    });

    if (targetType === 'product') {
      const prod = products.find((p) => p.id === targetId);
      if (prod) {
        const nextGallery = [
          asset.url,
          ...(prod.gallery || []).filter((u) => u !== asset.url),
        ].slice(0, 6);
        await saveProduct({
          ...prod,
          image: asset.url,
          gallery: nextGallery,
        });
      }
    } else if (targetType === 'project') {
      const proj = projects.find((p) => p.id === targetId);
      if (proj) {
        const nextGallery = [
          asset.url,
          ...(proj.gallery || []).filter((u) => u !== asset.url),
        ].slice(0, 8);
        await saveProject({
          ...proj,
          image: asset.url,
          afterImage: asset.url,
          gallery: nextGallery,
        });
      }
    } else if (targetType === 'service') {
      saveServiceImageOverride(targetId, asset.url);
      setServices((prev) =>
        prev.map((s) => (s.id === targetId ? { ...s, image: asset.url } : s))
      );
    }
  };

  const saveSiteSettings = async (newSettings: SiteSettingsData) => {
    const payload = {
      brandName: clampStr(newSettings.brandName, 100, 'XYZ'),
      heroHeadline: clampStr(newSettings.heroHeadline, 180),
      heroHeadlineAr: clampStr(newSettings.heroHeadlineAr, 180),
      whatsappNumber: clampStr(newSettings.whatsappNumber, 24),
      phoneDisplay: clampStr(newSettings.phoneDisplay, 30),
      contactEmail: clampStr(newSettings.contactEmail, 120),
      addressEn: clampStr(newSettings.addressEn, 200),
      addressAr: clampStr(newSettings.addressAr, 200),
      statYearsLabel: clampStr(newSettings.statYearsLabel, 40),
      statProjectsLabel: clampStr(newSettings.statProjectsLabel, 40),
      statClientsLabel: clampStr(newSettings.statClientsLabel, 40),
      statCategoriesLabel: clampStr(newSettings.statCategoriesLabel, 40),
      updatedAt: serverTimestamp(),
    };

    if (user && isAdmin) {
      try {
        const snap = await getDoc(doc(db, 'settings', 'general'));
        if (snap.exists()) {
          await updateDoc(doc(db, 'settings', 'general'), payload);
        } else {
          await setDoc(doc(db, 'settings', 'general'), payload);
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, 'settings/general');
      }
    }
    setSettings(newSettings);
  };

  // Explicit 1-click user action to seed initial items (<= 10 docs total) into Firestore
  const seedInitialDataToCloud = async () => {
    if (!user || !isAdmin) return;
    for (const prod of INITIAL_PRODUCTS.slice(0, 3)) {
      await saveProduct(prod);
    }
    for (const proj of INITIAL_PROJECTS.slice(0, 2)) {
      await saveProject(proj);
    }
    for (const vid of INITIAL_VIDEO_PORTFOLIO.slice(0, 3)) {
      await saveVideoPortfolioItem(vid);
    }
    await saveSiteSettings(settings);
  };

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang,
        isRtl,
        currentPath,
        navigate,
        user,
        authReady,
        isAdmin,
        signInWithGoogle,
        signOutUser,
        services,
        products,
        projects,
        articles,
        videoPortfolio,
        reviews,
        enquiries,
        mediaAssets,
        settings,
        searchOpen,
        setSearchOpen,
        customizerPreselect,
        setCustomizerPreselect,
        submitEnquiry,
        updateEnquiryAdmin,
        deleteEnquiryAdmin,
        saveProduct,
        deleteProduct,
        saveProject,
        deleteProject,
        saveArticle,
        deleteArticle,
        saveVideoPortfolioItem,
        deleteVideoPortfolioItem,
        saveReview,
        deleteReview,
        saveMediaAsset,
        deleteMediaAsset,
        assignMediaAssetToEntity,
        saveSiteSettings,
        seedInitialDataToCloud,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = (): AppContextType => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};
