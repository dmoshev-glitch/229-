import React, { useEffect } from 'react';
import { ChevronLeft, ChevronRight, Download, X } from 'lucide-react';
import { PinUpEdition } from '../data/editions';

interface LightboxModalProps {
  edition: PinUpEdition | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onDownload: (edition: PinUpEdition) => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  edition,
  onClose,
  onPrev,
  onNext,
  onDownload,
}) => {
  useEffect(() => {
    if (!edition) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [edition, onClose, onPrev, onNext]);

  if (!edition) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={edition.title}
      onClick={onClose}
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[#11100E]/95 p-4 sm:p-8 text-[#F7F6F2] backdrop-blur-sm"
    >
      {/* Top Bar */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4"
      >
        <div className="min-w-0">
          <p className="text-xs text-[#B5B0A4]">
            {edition.index}. {edition.era} · {edition.technique}
          </p>
          <h2 className="truncate font-serif text-lg sm:text-xl font-semibold text-white">
            {edition.title}
          </h2>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onDownload(edition)}
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#D92D3A] px-4 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#BC232F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white whitespace-nowrap shrink-0"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Скачать файл</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть просмотр"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white transition-colors duration-150 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Main Media Frame */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative mx-auto my-4 flex max-h-[74vh] w-full max-w-6xl flex-1 items-center justify-center"
      >
        <button
          type="button"
          onClick={onPrev}
          aria-label="Предыдущий вариант"
          className="mr-3 hidden sm:inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="flex max-h-[74vh] items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-black/40">
          <img
            src={edition.image}
            alt={edition.title}
            referrerPolicy="no-referrer"
            className="max-h-[74vh] w-auto object-contain"
          />
        </div>

        <button
          type="button"
          onClick={onNext}
          aria-label="Следующий вариант"
          className="ml-3 hidden sm:inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* Bottom Notes */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="mx-auto flex w-full max-w-4xl flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-white/10 pt-4 text-xs text-[#C8C3B8]"
      >
        <p className="max-w-2xl leading-relaxed">{edition.summary}</p>
        <div className="flex items-center gap-2 sm:hidden">
          <button
            type="button"
            onClick={onPrev}
            className="rounded-lg border border-white/20 px-3 py-2 text-xs font-medium text-white"
          >
            Назад
          </button>
          <button
            type="button"
            onClick={onNext}
            className="rounded-lg border border-white/20 px-3 py-2 text-xs font-medium text-white"
          >
            Вперёд
          </button>
        </div>
      </div>
    </div>
  );
};
