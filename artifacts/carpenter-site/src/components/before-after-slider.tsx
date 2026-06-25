import React, { useState, useRef, useEffect, useCallback } from 'react';
import { ArrowLeftRight } from 'lucide-react';

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
}

export function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeLabel = 'BEFORE',
  afterLabel = 'AFTER',
}: BeforeAfterSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const isDragging = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const { left, width } = containerRef.current.getBoundingClientRect();
    const x = clientX - left;
    const position = Math.max(0, Math.min(100, (x / width) * 100));
    setSliderPosition(position);
  }, []);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      if (!isDragging.current) return;
      handleMove(e.clientX);
    };
    const onTouchMove = (e: TouchEvent) => {
      if (!isDragging.current) return;
      handleMove(e.touches[0].clientX);
    };
    const onUp = () => { isDragging.current = false; };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onUp);
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onUp);
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onUp);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onUp);
    };
  }, [handleMove]);

  return (
    <div
      ref={containerRef}
      data-testid="before-after-slider"
      className="relative w-full overflow-hidden cursor-ew-resize select-none touch-none"
      style={{ aspectRatio: '16/9' }}
      onMouseDown={(e) => { isDragging.current = true; handleMove(e.clientX); }}
      onTouchStart={(e) => { isDragging.current = true; handleMove(e.touches[0].clientX); }}
    >
      {/* AFTER image — full width, base layer */}
      <img
        src={afterImage}
        alt="After"
        className="absolute inset-0 w-full h-full object-cover object-center"
        draggable={false}
      />

      {/* BEFORE image — same size, clipped to left of slider position */}
      <img
        src={beforeImage}
        alt="Before"
        className="absolute inset-0 w-full h-full object-cover object-center"
        style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
        draggable={false}
      />

      {/* Divider line */}
      <div
        className="absolute top-0 bottom-0 w-0.5 bg-white/90 z-20 pointer-events-none"
        style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
      />

      {/* Circular handle */}
      <div
        className="absolute top-1/2 z-30 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white shadow-xl flex items-center justify-center pointer-events-none"
        style={{ left: `${sliderPosition}%` }}
      >
        <ArrowLeftRight className="w-5 h-5 text-stone-800" strokeWidth={1.8} />
      </div>

      {/* BEFORE pill — top-left, always visible */}
      <div className="absolute top-4 left-4 z-20 px-4 py-1.5 rounded-full bg-stone-900/75 backdrop-blur-sm text-white text-xs font-sans font-semibold tracking-widest uppercase pointer-events-none">
        {beforeLabel}
      </div>

      {/* AFTER pill — top-right, always visible */}
      <div className="absolute top-4 right-4 z-20 px-4 py-1.5 rounded-full bg-white/80 backdrop-blur-sm text-stone-800 text-xs font-sans font-semibold tracking-widest uppercase pointer-events-none">
        {afterLabel}
      </div>
    </div>
  );
}
