/**
 * Architectural Video Stream & Persistent Media Resolver
 * Resolves uploaded Firebase Storage / IndexedDB persistent video files (`https://...`, `idb-media://...`)
 * first, and provides an optional synthesized camera-pan motion study fallback for `demo-video://`
 * conceptual entries while clearly distinguishing real video footage from generated motion studies.
 */

import { resolvePersistentMediaUrl } from './mediaStorage';

const blobCache = new Map<string, string>();
const inFlightPromises = new Map<string, Promise<string>>();

export type MotionPreset =
  | 'pan-right'
  | 'pan-left'
  | 'zoom-in'
  | 'zoom-out'
  | 'diagonal-drift';

export function isConceptualDemoVideoUrl(videoUrl: string): boolean {
  return !videoUrl || videoUrl.startsWith('demo-video://');
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = (e) => reject(e);
    img.src = src;
  });
}

export async function getOrSynthesizeArchitecturalVideoUrl(
  id: string,
  videoUrl: string,
  posterUrl: string,
  preset: MotionPreset = 'pan-right'
): Promise<string> {
  // 1. Resolve persistent IndexedDB media URL if stored as idb-media://
  if (videoUrl && videoUrl.startsWith('idb-media://')) {
    const resolved = await resolvePersistentMediaUrl(videoUrl);
    if (resolved) {
      return resolved;
    }
  }

  // 2. If user/admin provided a Firebase Storage download URL or direct MP4/WebM URL, return it directly
  if (
    videoUrl &&
    !videoUrl.startsWith('demo-video://') &&
    (videoUrl.startsWith('blob:') ||
      videoUrl.startsWith('data:video') ||
      videoUrl.startsWith('http://') ||
      videoUrl.startsWith('https://') ||
      videoUrl.endsWith('.mp4') ||
      videoUrl.endsWith('.webm'))
  ) {
    return videoUrl;
  }

  // 3. Optional conceptual motion study fallback for demo-video:// entries
  const resolvedPoster = await resolvePersistentMediaUrl(posterUrl);
  const effectivePoster = resolvedPoster || posterUrl;

  const cacheKey = `${id}_${effectivePoster}_${preset}`;
  if (blobCache.has(cacheKey)) {
    return blobCache.get(cacheKey)!;
  }
  if (inFlightPromises.has(cacheKey)) {
    return inFlightPromises.get(cacheKey)!;
  }

  const promise = (async (): Promise<string> => {
    try {
      if (
        typeof window === 'undefined' ||
        typeof MediaRecorder === 'undefined' ||
        typeof HTMLCanvasElement === 'undefined'
      ) {
        return '';
      }

      const img = await loadImage(effectivePoster);
      const canvas = document.createElement('canvas');
      canvas.width = 480;
      canvas.height = 270;
      const ctx = canvas.getContext('2d');
      if (!ctx || typeof canvas.captureStream !== 'function') {
        return '';
      }

      const stream = canvas.captureStream(24);
      const mimeTypes = [
        'video/webm;codecs=vp9',
        'video/webm;codecs=vp8',
        'video/webm',
        'video/mp4',
      ];
      const supportedMime =
        mimeTypes.find((m) => MediaRecorder.isTypeSupported(m)) || '';

      const recorder = supportedMime
        ? new MediaRecorder(stream, {
            mimeType: supportedMime,
            videoBitsPerSecond: 1200000,
          })
        : new MediaRecorder(stream);

      const chunks: BlobPart[] = [];
      recorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) {
          chunks.push(e.data);
        }
      };

      const recordCompleted = new Promise<string>((resolve) => {
        recorder.onstop = () => {
          const blob = new Blob(chunks, {
            type: supportedMime || 'video/webm',
          });
          const url = URL.createObjectURL(blob);
          blobCache.set(cacheKey, url);
          resolve(url);
        };
      });

      recorder.start();

      const durationMs = 2400;
      const startTime = performance.now();

      await new Promise<void>((resolveLoop) => {
        function renderFrame(now: number) {
          const elapsed = now - startTime;
          const progress = Math.min(1, elapsed / durationMs);
          const wave = Math.sin(progress * Math.PI);

          ctx!.clearRect(0, 0, canvas.width, canvas.height);
          ctx!.save();

          let scale = 1.12;
          let offsetX = 0;
          let offsetY = 0;

          if (preset === 'pan-right') {
            scale = 1.14;
            offsetX = -24 + wave * 24;
            offsetY = -8 + wave * 4;
          } else if (preset === 'pan-left') {
            scale = 1.14;
            offsetX = -wave * 24;
            offsetY = -6 + wave * 4;
          } else if (preset === 'zoom-in') {
            scale = 1.04 + wave * 0.12;
            offsetX = -(canvas.width * (scale - 1)) / 2;
            offsetY = -(canvas.height * (scale - 1)) / 2;
          } else if (preset === 'zoom-out') {
            scale = 1.16 - wave * 0.11;
            offsetX = -(canvas.width * (scale - 1)) / 2;
            offsetY = -(canvas.height * (scale - 1)) / 2;
          } else {
            scale = 1.14;
            offsetX = -18 + wave * 18;
            offsetY = -12 + wave * 12;
          }

          ctx!.drawImage(
            img,
            offsetX,
            offsetY,
            canvas.width * scale,
            canvas.height * scale
          );

          const lightX = canvas.width * (0.15 + wave * 0.7);
          const grad = ctx!.createRadialGradient(
            lightX,
            canvas.height * 0.35,
            10,
            lightX,
            canvas.height * 0.35,
            canvas.width * 0.65
          );
          grad.addColorStop(0, 'rgba(246, 228, 190, 0.16)');
          grad.addColorStop(0.5, 'rgba(182, 154, 114, 0.06)');
          grad.addColorStop(1, 'rgba(0, 0, 0, 0.08)');
          ctx!.fillStyle = grad;
          ctx!.fillRect(0, 0, canvas.width, canvas.height);

          ctx!.restore();

          if (elapsed < durationMs) {
            requestAnimationFrame(renderFrame);
          } else {
            resolveLoop();
          }
        }
        requestAnimationFrame(renderFrame);
      });

      if (recorder.state !== 'inactive') {
        recorder.stop();
      }
      stream.getTracks().forEach((t) => t.stop());

      return await recordCompleted;
    } catch (err) {
      console.warn('Video synthesis fallback to poster:', err);
      return '';
    } finally {
      inFlightPromises.delete(cacheKey);
    }
  })();

  inFlightPromises.set(cacheKey, promise);
  return promise;
}
