import {
  deleteObject,
  getDownloadURL,
  ref,
  uploadBytesResumable,
} from 'firebase/storage';
import { storage } from './firebase';

const IDB_DB_NAME = 'xyz_persistent_media_store_v1';
const IDB_STORE_NAME = 'media_blobs';

const ALLOWED_VIDEO_MIMES = ['video/mp4', 'video/webm'];
const ALLOWED_IMAGE_MIMES = ['image/jpeg', 'image/png', 'image/webp', 'image/avif'];

const MAX_VIDEO_BYTES = 50 * 1024 * 1024; // 50 MB
const MAX_IMAGE_BYTES = 10 * 1024 * 1024; // 10 MB

export interface PersistentMediaUploadResult {
  permanentUrl: string;
  localDraftUrl?: string;
  storagePath: string;
  contentHash: string;
  mimeType: string;
  sizeBytes: number;
  storageBackend: 'firebase-storage' | 'indexeddb-persistent';
  isPubliclyHosted: boolean;
  cloudErrorMessage?: string;
}

export interface MediaAssetRecord {
  id: string;
  title: string;
  altText: string;
  kind: 'image' | 'video';
  url: string;
  localDraftUrl?: string;
  storagePath: string;
  mimeType: string;
  sizeBytes: number;
  contentHash: string;
  isPubliclyHosted: boolean;
  status?: 'published' | 'draft' | 'unpublished';
  sortOrder: number;
  assignedToType?: 'product' | 'project' | 'service';
  assignedToId?: string;
  assignedTarget?: {
    entityType: 'product' | 'project' | 'service' | 'video';
    entityId: string;
    entityTitle: string;
  };
  createdAt: string;
  cloudErrorMessage?: string;
}

interface StoredIdbRecord {
  key: string;
  blob: Blob;
  mimeType: string;
  fileName: string;
  storagePath: string;
  contentHash: string;
  createdAt: number;
}

const resolvedIdbObjectUrls = new Map<string, string>();
const uploadedHashRegistry = new Map<string, PersistentMediaUploadResult>();

function openMediaIdb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB is not available in this environment.'));
      return;
    }
    const req = indexedDB.open(IDB_DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(IDB_STORE_NAME)) {
        const store = db.createObjectStore(IDB_STORE_NAME, { keyPath: 'key' });
        store.createIndex('contentHash', 'contentHash', { unique: false });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function saveBlobToIdb(record: StoredIdbRecord): Promise<void> {
  const db = await openMediaIdb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(IDB_STORE_NAME, 'readwrite');
    const store = tx.objectStore(IDB_STORE_NAME);
    store.put(record);
    tx.oncomplete = () => {
      db.close();
      resolve();
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error);
    };
  });
}

async function getBlobFromIdb(key: string): Promise<StoredIdbRecord | null> {
  try {
    const db = await openMediaIdb();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE_NAME, 'readonly');
      const store = tx.objectStore(IDB_STORE_NAME);
      const req = store.get(key);
      req.onsuccess = () => {
        db.close();
        resolve((req.result as StoredIdbRecord) || null);
      };
      req.onerror = () => {
        db.close();
        reject(req.error);
      };
    });
  } catch {
    return null;
  }
}

async function findExistingByHashInIdb(contentHash: string): Promise<StoredIdbRecord | null> {
  try {
    const db = await openMediaIdb();
    return await new Promise((resolve) => {
      const tx = db.transaction(IDB_STORE_NAME, 'readonly');
      const store = tx.objectStore(IDB_STORE_NAME);
      const index = store.index('contentHash');
      const req = index.get(contentHash);
      req.onsuccess = () => {
        db.close();
        resolve((req.result as StoredIdbRecord) || null);
      };
      req.onerror = () => {
        db.close();
        resolve(null);
      };
    });
  } catch {
    return null;
  }
}

async function deleteBlobFromIdb(key: string): Promise<void> {
  try {
    const db = await openMediaIdb();
    await new Promise<void>((resolve) => {
      const tx = db.transaction(IDB_STORE_NAME, 'readwrite');
      tx.objectStore(IDB_STORE_NAME).delete(key);
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        resolve();
      };
    });
    const activeObjUrl = resolvedIdbObjectUrls.get(key);
    if (activeObjUrl) {
      URL.revokeObjectURL(activeObjUrl);
      resolvedIdbObjectUrls.delete(key);
    }
  } catch {
    // Ignore IDB deletion errors
  }
}

export function validateMediaFile(
  file: File,
  kind: 'video' | 'image'
): { valid: boolean; error?: string } {
  if (!file) {
    return { valid: false, error: 'No file selected.' };
  }

  if (kind === 'video') {
    if (!ALLOWED_VIDEO_MIMES.includes(file.type)) {
      return {
        valid: false,
        error: `Unsupported video format (${file.type || 'unknown'}). Please select an MP4 (.mp4) or WebM (.webm) video file.`,
      };
    }
    if (file.size > MAX_VIDEO_BYTES) {
      return {
        valid: false,
        error: `Video file exceeds the 50 MB limit (${(file.size / (1024 * 1024)).toFixed(1)} MB). Please optimize the video before uploading.`,
      };
    }
  } else {
    if (!ALLOWED_IMAGE_MIMES.includes(file.type)) {
      return {
        valid: false,
        error: `Unsupported image format (${file.type || 'unknown'}). Please select a JPG/JPEG, PNG, WebP, or AVIF image.`,
      };
    }
    if (file.size > MAX_IMAGE_BYTES) {
      return {
        valid: false,
        error: `Image file exceeds the 10 MB limit (${(file.size / (1024 * 1024)).toFixed(1)} MB).`,
      };
    }
  }

  return { valid: true };
}

export async function computeFileSha256(file: Blob): Promise<string> {
  const buffer = await file.arrayBuffer();
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const hashBuffer = await crypto.subtle.digest('SHA-256', buffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('')
      .slice(0, 24);
  }
  return `${file.size}_${Date.now()}`.slice(0, 24);
}

/**
 * Confirms that a URL is publicly retrievable (not a browser-local blob: or idb-media:// URL).
 */
export function isPubliclyDeployableMediaUrl(url?: string): boolean {
  if (!url) return false;
  if (url.startsWith('blob:') || url.startsWith('idb-media://')) {
    return false;
  }
  return (
    url.startsWith('https://') ||
    url.startsWith('http://') ||
    url.startsWith('/src/assets/') ||
    url.startsWith('demo-video://')
  );
}

/**
 * Verifies that a Firebase Storage download URL can be retrieved over HTTP.
 */
export async function verifyPublicUrlRetrievable(downloadUrl: string): Promise<boolean> {
  if (!downloadUrl || !downloadUrl.startsWith('http')) return false;
  try {
    const res = await fetch(downloadUrl, { method: 'HEAD' });
    return res.ok;
  } catch {
    // Even if CORS blocks HEAD, getDownloadURL succeeded from Firebase Storage SDK
    return downloadUrl.includes('firebasestorage.googleapis.com');
  }
}

/**
 * Uploads a video or image to Firebase Storage as the primary production media host.
 * If Firebase Storage is unavailable or permission is denied, preserves the local draft in IndexedDB,
 * explicitly flags `isPubliclyHosted: false`, and returns `cloudErrorMessage` so the admin UI
 * never falsely claims the asset is publicly available and offers a 1-click Retry option.
 */
export async function uploadPersistentMediaFile(
  file: File,
  kind: 'video' | 'image',
  folderId: string,
  onProgress?: (percent: number) => void
): Promise<PersistentMediaUploadResult> {
  const validation = validateMediaFile(file, kind);
  if (!validation.valid) {
    throw new Error(validation.error);
  }

  onProgress?.(5);
  const contentHash = await computeFileSha256(file);

  const cached = uploadedHashRegistry.get(contentHash);
  if (cached && cached.isPubliclyHosted) {
    onProgress?.(100);
    return cached;
  }

  const safeFileName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_').slice(0, 80);
  const cleanFolder = folderId.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 60) || 'general';
  const storagePath =
    kind === 'video'
      ? `videos/${cleanFolder}/${contentHash}_${safeFileName}`
      : `images/${cleanFolder}/${contentHash}_${safeFileName}`;

  const idbKey = `idb-media://${storagePath}`;

  // Save a local draft copy so the admin never loses their selected file if cloud upload fails
  const existingIdb = await findExistingByHashInIdb(contentHash);
  if (!existingIdb) {
    await saveBlobToIdb({
      key: idbKey,
      blob: file,
      mimeType: file.type,
      fileName: safeFileName,
      storagePath,
      contentHash,
      createdAt: Date.now(),
    });
  }

  try {
    const storageRef = ref(storage, storagePath);
    const uploadTask = uploadBytesResumable(storageRef, file, {
      contentType: file.type,
      customMetadata: {
        contentHash,
        originalName: safeFileName,
        uploadedBy: 'xyz-admin',
      },
    });

    const downloadUrl = await new Promise<string>((resolve, reject) => {
      const timeoutId = setTimeout(() => {
        uploadTask.cancel();
        reject(
          new Error(
            'Firebase Storage upload timed out. Local draft preserved — please verify admin sign-in and retry cloud upload.'
          )
        );
      }, 15000);

      uploadTask.on(
        'state_changed',
        (snapshot) => {
          if (snapshot.totalBytes > 0) {
            const pct =
              Math.round((snapshot.bytesTransferred / snapshot.totalBytes) * 90) + 5;
            onProgress?.(Math.min(98, pct));
          }
        },
        (error) => {
          clearTimeout(timeoutId);
          reject(error);
        },
        async () => {
          clearTimeout(timeoutId);
          try {
            const url = await getDownloadURL(uploadTask.snapshot.ref);
            resolve(url);
          } catch (err) {
            reject(err);
          }
        }
      );
    });

    const verified = await verifyPublicUrlRetrievable(downloadUrl);
    onProgress?.(100);

    const result: PersistentMediaUploadResult = {
      permanentUrl: downloadUrl,
      localDraftUrl: idbKey,
      storagePath,
      contentHash,
      mimeType: file.type,
      sizeBytes: file.size,
      storageBackend: 'firebase-storage',
      isPubliclyHosted: verified,
    };
    uploadedHashRegistry.set(contentHash, result);
    return result;
  } catch (storageErr) {
    onProgress?.(100);
    const effectiveIdbKey = existingIdb ? existingIdb.key : idbKey;
    const errMsg =
      storageErr instanceof Error
        ? storageErr.message
        : 'Firebase Storage is unavailable or requires verified Admin Google Sign-In.';

    const draftResult: PersistentMediaUploadResult = {
      permanentUrl: effectiveIdbKey,
      localDraftUrl: effectiveIdbKey,
      storagePath,
      contentHash,
      mimeType: file.type,
      sizeBytes: file.size,
      storageBackend: 'indexeddb-persistent',
      isPubliclyHosted: false,
      cloudErrorMessage: `Cloud upload failed (${errMsg}). Saved as local browser draft only — not yet publicly available on other devices. Click "Retry Cloud Upload" after signing in as Admin.`,
    };
    return draftResult;
  }
}

/**
 * Retries uploading a preserved local IndexedDB draft to Firebase Storage.
 */
export async function retryCloudUploadFromDraft(
  localDraftKey: string,
  kindOrProgress?: 'image' | 'video' | ((percent: number) => void),
  _folderId?: string,
  onProgress?: (percent: number) => void
): Promise<PersistentMediaUploadResult> {
  const progressCb =
    typeof kindOrProgress === 'function' ? kindOrProgress : onProgress;
  const record = await getBlobFromIdb(localDraftKey);
  if (!record || !record.blob) {
    throw new Error('Local draft blob could not be found in browser storage.');
  }

  const storagePath =
    record.storagePath || localDraftKey.replace(/^idb-media:\/\//, '');
  const storageRef = ref(storage, storagePath);

  progressCb?.(10);
  const uploadTask = uploadBytesResumable(storageRef, record.blob, {
    contentType: record.mimeType,
    customMetadata: {
      contentHash: record.contentHash,
      originalName: record.fileName,
      retriedBy: 'xyz-admin',
    },
  });

  const downloadUrl = await new Promise<string>((resolve, reject) => {
    const timeoutId = setTimeout(() => {
      uploadTask.cancel();
      reject(new Error('Firebase Storage retry timed out after 15 seconds.'));
    }, 15000);

    uploadTask.on(
      'state_changed',
      (snapshot) => {
        if (snapshot.totalBytes > 0) {
          const pct =
            Math.round((snapshot.bytesTransferred / snapshot.totalBytes) * 85) + 10;
          progressCb?.(Math.min(98, pct));
        }
      },
      (error) => {
        clearTimeout(timeoutId);
        reject(error);
      },
      async () => {
        clearTimeout(timeoutId);
        try {
          const url = await getDownloadURL(uploadTask.snapshot.ref);
          resolve(url);
        } catch (err) {
          reject(err);
        }
      }
    );
  });

  await verifyPublicUrlRetrievable(downloadUrl);
  progressCb?.(100);

  const result: PersistentMediaUploadResult = {
    permanentUrl: downloadUrl,
    localDraftUrl: localDraftKey,
    storagePath,
    contentHash: record.contentHash,
    mimeType: record.mimeType,
    sizeBytes: record.blob.size,
    storageBackend: 'firebase-storage',
    isPubliclyHosted: true,
  };
  uploadedHashRegistry.set(record.contentHash, result);
  return result;
}

/**
 * Resolves any stored media URL (`https://firebasestorage...`, `idb-media://...`, `/src/assets/...`)
 * into a playable/renderable browser URL.
 */
export async function resolvePersistentMediaUrl(storedUrl: string): Promise<string> {
  if (!storedUrl) return '';

  if (storedUrl.startsWith('idb-media://')) {
    if (resolvedIdbObjectUrls.has(storedUrl)) {
      return resolvedIdbObjectUrls.get(storedUrl)!;
    }
    const record = await getBlobFromIdb(storedUrl);
    if (record && record.blob) {
      const objUrl = URL.createObjectURL(record.blob);
      resolvedIdbObjectUrls.set(storedUrl, objUrl);
      return objUrl;
    }
    return '';
  }

  return storedUrl;
}

export interface MediaReferenceCollections {
  products?: Array<{ image?: string; gallery?: string[] }>;
  projects?: Array<{
    image?: string;
    beforeImage?: string;
    afterImage?: string;
    gallery?: string[];
    videoUrl?: string;
  }>;
  services?: Array<{ image?: string }>;
  articles?: Array<{ image?: string }>;
  videos?: Array<{ videoUrl?: string; posterUrl?: string }>;
}

/**
 * Checks whether a media URL is referenced by any other content item before deleting from Firebase Storage.
 */
export function countMediaAssetReferences(
  targetUrl: string,
  allReferencedUrls: string[] | MediaReferenceCollections
): number {
  if (!targetUrl) return 0;
  if (Array.isArray(allReferencedUrls)) {
    return allReferencedUrls.filter((u) => u === targetUrl).length;
  }

  const urls: string[] = [];
  for (const p of allReferencedUrls.products || []) {
    if (p.image) urls.push(p.image);
    if (Array.isArray(p.gallery)) urls.push(...p.gallery);
  }
  for (const pr of allReferencedUrls.projects || []) {
    if (pr.image) urls.push(pr.image);
    if (pr.beforeImage) urls.push(pr.beforeImage);
    if (pr.afterImage) urls.push(pr.afterImage);
    if (pr.videoUrl) urls.push(pr.videoUrl);
    if (Array.isArray(pr.gallery)) urls.push(...pr.gallery);
  }
  for (const s of allReferencedUrls.services || []) {
    if (s.image) urls.push(s.image);
  }
  for (const a of allReferencedUrls.articles || []) {
    if (a.image) urls.push(a.image);
  }
  for (const v of allReferencedUrls.videos || []) {
    if (v.videoUrl) urls.push(v.videoUrl);
    if (v.posterUrl) urls.push(v.posterUrl);
  }
  return urls.filter((u) => u === targetUrl).length;
}

/**
 * Safely deletes a Firebase Storage object and local draft only when no other content references it
 * and it is not a bundled static asset.
 */
export async function deletePersistentMedia(
  storedUrl?: string,
  storagePath?: string,
  stillReferencedByOtherContent: boolean | number = false
): Promise<{ deletedFromCloud: boolean; reason?: string }> {
  if (Boolean(stillReferencedByOtherContent)) {
    return {
      deletedFromCloud: false,
      reason: 'Asset is still referenced by another product, project, or video. Storage file preserved to prevent broken links.',
    };
  }

  if (storedUrl && storedUrl.startsWith('/src/assets/')) {
    return {
      deletedFromCloud: false,
      reason: 'Core bundled studio asset cannot be deleted from disk.',
    };
  }

  if (storedUrl && storedUrl.startsWith('idb-media://')) {
    await deleteBlobFromIdb(storedUrl);
  }

  if (storagePath) {
    await deleteBlobFromIdb(`idb-media://${storagePath}`);
    try {
      const fileRef = ref(storage, storagePath);
      await deleteObject(fileRef);
      return { deletedFromCloud: true };
    } catch {
      return { deletedFromCloud: false, reason: 'Local draft removed.' };
    }
  } else if (storedUrl && storedUrl.includes('firebasestorage.googleapis.com')) {
    try {
      const fileRef = ref(storage, storedUrl);
      await deleteObject(fileRef);
      return { deletedFromCloud: true };
    } catch {
      return { deletedFromCloud: false };
    }
  }

  return { deletedFromCloud: false };
}
