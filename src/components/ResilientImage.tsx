import React, { useEffect, useState } from 'react';
import { resolvePersistentMediaUrl } from '../lib/mediaStorage';

interface ResilientImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackLabel?: string;
  priority?: boolean;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  fallbackLabel,
  priority = false,
  width = 1200,
  height = 900,
  ...rest
}) => {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [resolvedSrc, setResolvedSrc] = useState<string>(src || '');

  useEffect(() => {
    let cancelled = false;
    setHasError(false);
    setIsLoaded(false);
    if (!src) {
      setResolvedSrc('');
      return;
    }
    if (src.startsWith('idb-media://')) {
      resolvePersistentMediaUrl(src).then((url) => {
        if (!cancelled) {
          if (url) {
            setResolvedSrc(url);
          } else {
            setHasError(true);
          }
        }
      });
    } else {
      setResolvedSrc(src);
    }
    return () => {
      cancelled = true;
    };
  }, [src]);

  if (!resolvedSrc || hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#EAE3D8] text-[#20211F] p-6 text-center select-none border border-[#20211F]/10 ${className}`}
        role="img"
        aria-label={alt || fallbackLabel || 'XYZ Interior Architecture'}
      >
        <div className="w-8 h-[1px] bg-[#B69A72] mb-3" />
        <span className="font-editorial text-sm tracking-[0.2em] uppercase text-[#77736D]">
          XYZ
        </span>
        <span className="text-xs text-[#77736D] mt-1 max-w-[240px] line-clamp-2">
          {fallbackLabel || alt || 'Architectural Interior Study'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={resolvedSrc}
      alt={alt || 'XYZ Interior Architecture'}
      width={width}
      height={height}
      referrerPolicy="no-referrer"
      className={`object-cover transition-opacity duration-300 ${
        isLoaded ? 'opacity-100' : 'opacity-90 bg-[#EAE3D8]'
      } ${className}`}
      onLoad={() => setIsLoaded(true)}
      onError={() => setHasError(true)}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      {...rest}
    />
  );
};
