import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Expand, MoveHorizontal } from 'lucide-react';
import { PinUpEdition } from '../data/editions';

export type StageViewMode = 'compare' | 'after' | 'before';

interface BeforeAfterStageProps {
  edition: PinUpEdition;
  originalPhoto: string;
  originalAlt: string;
  originalAspect: '4:3' | '3:4';
  portraitObjectPosition: string;
  viewMode: StageViewMode;
  onOpenLightbox: () => void;
}

export const BeforeAfterStage: React.FC<BeforeAfterStageProps> = ({
  edition,
  originalPhoto,
  originalAlt,
  originalAspect,
  portraitObjectPosition,
  viewMode,
  onOpenLightbox,
}) => {
  const [sliderPos, setSliderPos] = useState<number>(58);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [afterError, setAfterError] = useState<boolean>(false);
  const [beforeError, setBeforeError] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setAfterError(false);
  }, [edition.image]);

  useEffect(() => {
    setBeforeError(false);
  }, [originalPhoto]);

  const updatePositionFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const ratio = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(4, Math.min(96, ratio));
    setSliderPos(clamped);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (viewMode !== 'compare') return;
    (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
    setIsDragging(true);
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || viewMode !== 'compare') return;
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    try {
      (e.currentTarget as HTMLDivElement).releasePointerCapture(e.pointerId);
    } catch {
      // ignore if capture already released
    }
    setIsDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (viewMode !== 'compare') return;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSliderPos((prev) => Math.max(4, prev - 3));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSliderPos((prev) => Math.min(96, prev + 3));
    }
  };

  const isPortrait = edition.aspect === '3:4';
  const stageIsPortrait =
    (viewMode === 'before' && originalAspect === '3:4') ||
    (viewMode !== 'before' && isPortrait);

  return (
    <div className="flex flex-col h-full justify-between gap-4">
      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={`relative w-full overflow-hidden rounded-2xl border border-[#181715]/10 bg-[#EAE7DF] select-none ${
          viewMode === 'compare' ? 'cursor-ew-resize touch-none' : ''
        } ${stageIsPortrait ? 'aspect-[3/4] max-h-[600px] mx-auto w-auto' : 'aspect-[4/3]'}`}
      >
        {/* Base Layer: Pin-Up Result */}
        {viewMode !== 'before' && (
          afterError ? (
            <div className="flex h-full w-full items-center justify-center bg-[#EFECE6] p-6 text-center text-sm text-[#5E5A52]">
              {edition.title}
            </div>
          ) : (
            <img
              src={edition.image}
              alt={`${edition.title} — результат стилизации в стиле пинап`}
              referrerPolicy="no-referrer"
              onError={() => setAfterError(true)}
              className="h-full w-full object-cover"
              draggable={false}
            />
          )
        )}

        {/* Original Photo Layer */}
        {viewMode !== 'after' && (
          <div
            className="absolute inset-0 overflow-hidden"
            style={
              viewMode === 'compare'
                ? { clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }
                : undefined
            }
          >
            {beforeError ? (
              <div className="flex h-full w-full items-center justify-center bg-[#E4E0D7] p-6 text-center text-sm text-[#5E5A52]">
                {originalAlt}
              </div>
            ) : (
              <img
                src={originalPhoto}
                alt={originalAlt}
                referrerPolicy="no-referrer"
                onError={() => setBeforeError(true)}
                className={`h-full w-full object-cover ${isPortrait ? portraitObjectPosition : 'object-center'}`}
                draggable={false}
              />
            )}
          </div>
        )}

        {/* Measured Bottom Scrim + Clean Labels */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        <div className="pointer-events-none absolute inset-x-4 bottom-3 flex items-center justify-between text-xs font-medium text-white/95">
          <span>
            {viewMode === 'after' ? edition.shortLabel : 'Оригинал · Фото'}
          </span>
          {viewMode === 'compare' && (
            <span>Пинап · {edition.shortLabel}</span>
          )}
        </div>

        {/* Interactive Divider Handle in Compare Mode */}
        {viewMode === 'compare' && (
          <>
            <div
              className="pointer-events-none absolute inset-y-0 w-0.5 bg-white/95 shadow-[0_0_12px_rgba(0,0,0,0.45)]"
              style={{ left: `${sliderPos}%` }}
            />
            <div
              role="slider"
              tabIndex={0}
              aria-label="Ползунок сравнения до и после"
              aria-valuemin={4}
              aria-valuemax={96}
              aria-valuenow={Math.round(sliderPos)}
              onKeyDown={handleKeyDown}
              className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border-2 border-white bg-[#D92D3A] text-white shadow-lg transition-transform duration-150 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#181715]"
              style={{ left: `${sliderPos}%` }}
            >
              <MoveHorizontal className="h-4 w-4" aria-hidden="true" />
            </div>
          </>
        )}

        {/* Fullscreen Lightbox Trigger */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onOpenLightbox();
          }}
          onPointerDown={(e) => e.stopPropagation()}
          aria-label="Открыть иллюстрацию на весь экран"
          className="absolute top-3 right-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#181715]/75 text-white backdrop-blur-sm transition-colors duration-150 hover:bg-[#D92D3A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <Expand className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Subtle Palette & Caption Bar under stage */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#181715]/10 pt-3 text-xs text-[#5E5A52]">
        <div className="flex items-center gap-2">
          <span>{edition.index}.</span>
          <span className="font-medium text-[#181715]">{edition.title}</span>
          <span aria-hidden="true">·</span>
          <span>{edition.technique}</span>
        </div>
        <div className="flex items-center gap-1.5" aria-label="Цветовая палитра">
          {edition.palette.map((swatch) => (
            <span
              key={swatch.hex}
              title={`${swatch.name} (${swatch.hex})`}
              className="inline-block h-3.5 w-3.5 rounded-sm border border-[#181715]/15"
              style={{ backgroundColor: swatch.hex }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
