import React, { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { ResilientImage } from './ResilientImage';

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
  title?: string;
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({
  beforeImage,
  afterImage,
  beforeLabel = 'Before — Shell Condition',
  afterLabel = 'After — XYZ Turnkey Fit-Out',
  title = 'Emirates Hills Villa Transformation',
}) => {
  const [sliderPos, setSliderPos] = useState(52);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = (x / rect.width) * 100;
    setSliderPos(Math.max(4, Math.min(96, percent)));
  };

  return (
    <div
      ref={containerRef}
      onMouseDown={() => setIsDragging(true)}
      onMouseUp={() => setIsDragging(false)}
      onMouseLeave={() => setIsDragging(false)}
      onMouseMove={(e) => {
        if (isDragging) handleMove(e.clientX);
      }}
      onTouchMove={(e) => {
        if (e.touches[0]) handleMove(e.touches[0].clientX);
      }}
      onClick={(e) => handleMove(e.clientX)}
      className="relative w-full aspect-[16/9] max-h-[640px] overflow-hidden select-none cursor-ew-resize border border-[#252522]/15 bg-[#20211F]"
      role="slider"
      aria-label={title}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(sliderPos)}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') setSliderPos((p) => Math.max(4, p - 4));
        if (e.key === 'ArrowRight') setSliderPos((p) => Math.min(96, p + 4));
      }}
    >
      {/* After Image (Full Background) */}
      <ResilientImage
        src={afterImage}
        alt={afterLabel}
        className="w-full h-full object-cover pointer-events-none"
      />

      {/* Before Image (Clipped Overlay) */}
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none"
        style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
      >
        <ResilientImage
          src={beforeImage}
          alt={beforeLabel}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Labels with Glassmorphism overlays */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/75 to-transparent pointer-events-none" />
      <div className="absolute bottom-4 left-5 xyz-glass-dark px-3 py-1 text-xs tracking-widest uppercase text-white/95 pointer-events-none">
        {beforeLabel}
      </div>
      <div className="absolute bottom-4 right-5 xyz-glass-dark px-3 py-1 text-xs tracking-widest uppercase text-white/95 pointer-events-none">
        {afterLabel}
      </div>

      {/* Draggable Vertical Divider Line & Glass Handle */}
      <div
        className="absolute top-0 bottom-0 w-[2px] bg-[#B69A72] pointer-events-none"
        style={{ left: `${sliderPos}%` }}
      >
        <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 xyz-glass-dark border border-[#B69A72] text-white flex items-center justify-center shadow-lg">
          <MoveHorizontal className="w-4 h-4 text-[#B69A72]" />
        </div>
      </div>
    </div>
  );
};
