import React, { useEffect, useRef, useState } from 'react';
import { Download, RotateCcw, Upload } from 'lucide-react';
import { PinUpEdition } from '../data/editions';

export type FrameStyle = 'poster' | 'magazine' | 'postcard' | 'clean';

interface PosterStudioProps {
  editions: PinUpEdition[];
  activeEdition: PinUpEdition;
  onSelectEdition: (id: PinUpEdition['id']) => void;
}

const FRAME_OPTIONS: { id: FrameStyle; label: string }[] = [
  { id: 'poster', label: 'Путевой плакат' },
  { id: 'magazine', label: 'Обложка журнала' },
  { id: 'postcard', label: 'Открытка 1950-х' },
  { id: 'clean', label: 'Без рамки' },
];

export const PosterStudio: React.FC<PosterStudioProps> = ({
  editions,
  activeEdition,
  onSelectEdition,
}) => {
  const [frameStyle, setFrameStyle] = useState<FrameStyle>('poster');
  const [headline, setHeadline] = useState<string>(activeEdition.defaultHeadline);
  const [caption, setCaption] = useState<string>(activeEdition.defaultCaption);
  const [grainLevel, setGrainLevel] = useState<number>(30);
  const [warmthLevel, setWarmthLevel] = useState<number>(25);
  const [customImageUrl, setCustomImageUrl] = useState<string | null>(null);
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [exportStatus, setExportStatus] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!customImageUrl) {
      setHeadline(activeEdition.defaultHeadline);
      setCaption(activeEdition.defaultCaption);
    }
  }, [activeEdition, customImageUrl]);

  useEffect(() => {
    return () => {
      if (customImageUrl) {
        URL.revokeObjectURL(customImageUrl);
      }
    };
  }, [customImageUrl]);

  const handleUploadPhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (customImageUrl) URL.revokeObjectURL(customImageUrl);
    const nextUrl = URL.createObjectURL(file);
    setCustomImageUrl(nextUrl);
    setExportStatus(null);
  };

  const handleReset = () => {
    if (customImageUrl) {
      URL.revokeObjectURL(customImageUrl);
      setCustomImageUrl(null);
    }
    setFrameStyle('poster');
    setHeadline(activeEdition.defaultHeadline);
    setCaption(activeEdition.defaultCaption);
    setGrainLevel(30);
    setWarmthLevel(25);
    setExportStatus(null);
  };

  const previewImageSrc = customImageUrl ?? activeEdition.image;

  const handleExportPng = async () => {
    setIsExporting(true);
    setExportStatus(null);
    try {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error('Не удалось загрузить изображение для экспорта'));
        img.src = previewImageSrc;
      });

      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Canvas недоступен');

      const imgRatio = img.naturalWidth / Math.max(1, img.naturalHeight);
      const targetW = 1600;
      const imgH = Math.round(targetW / imgRatio);

      const padSide = frameStyle === 'clean' ? 0 : frameStyle === 'postcard' ? 72 : 96;
      const padTop =
        frameStyle === 'clean'
          ? 0
          : frameStyle === 'magazine'
          ? 210
          : frameStyle === 'poster'
          ? 96
          : 72;
      const padBottom =
        frameStyle === 'clean'
          ? 0
          : frameStyle === 'poster'
          ? 230
          : frameStyle === 'magazine'
          ? 140
          : 150;

      canvas.width = targetW + padSide * 2;
      canvas.height = imgH + padTop + padBottom;

      // Paper Background
      ctx.fillStyle = frameStyle === 'magazine' ? '#FAF5E8' : '#F4EFE2';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Outer & Inner Borders
      if (frameStyle === 'poster') {
        ctx.strokeStyle = '#181715';
        ctx.lineWidth = 4;
        ctx.strokeRect(36, 36, canvas.width - 72, canvas.height - 72);
        ctx.strokeStyle = '#D92D3A';
        ctx.lineWidth = 2;
        ctx.strokeRect(48, 48, canvas.width - 96, canvas.height - 96);
      } else if (frameStyle === 'magazine') {
        ctx.strokeStyle = '#D92D3A';
        ctx.lineWidth = 8;
        ctx.strokeRect(32, 32, canvas.width - 64, canvas.height - 64);
      } else if (frameStyle === 'postcard') {
        ctx.strokeStyle = '#C9C0AD';
        ctx.lineWidth = 2;
        ctx.strokeRect(28, 28, canvas.width - 56, canvas.height - 56);
      }

      // Magazine Masthead
      if (frameStyle === 'magazine') {
        ctx.fillStyle = '#D92D3A';
        ctx.font = '700 84px "Playfair Display", Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText(headline.trim() || 'АТЕЛЬЕ ПИНАП', canvas.width / 2, 134);

        ctx.fillStyle = '#5E5A52';
        ctx.font = '500 24px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(caption.trim() || 'Специальный выпуск · 1956', canvas.width / 2, 178);
      }

      // Draw Artwork with optional warm sepia/contrast tint
      ctx.save();
      const sepiaAmt = customImageUrl
        ? Math.round(15 + warmthLevel * 0.35)
        : Math.round(warmthLevel * 0.25);
      const satAmt = customImageUrl ? 122 : 104 + Math.round(warmthLevel * 0.12);
      const contrastAmt = customImageUrl ? 108 : 102;
      ctx.filter = `sepia(${sepiaAmt}%) saturate(${satAmt}%) contrast(${contrastAmt}%)`;
      ctx.drawImage(img, padSide, padTop, targetW, imgH);
      ctx.restore();

      // Subtle warm amber glaze over image
      if (warmthLevel > 0) {
        ctx.fillStyle = `rgba(232, 178, 92, ${(warmthLevel / 100) * 0.11})`;
        ctx.fillRect(padSide, padTop, targetW, imgH);
      }

      // Subtle paper grain dots across entire canvas
      if (grainLevel > 0) {
        const dotCount = Math.floor((canvas.width * canvas.height) * 0.004 * (grainLevel / 100));
        ctx.fillStyle = 'rgba(24, 23, 21, 0.16)';
        for (let i = 0; i < dotCount; i++) {
          const x = Math.random() * canvas.width;
          const y = Math.random() * canvas.height;
          ctx.fillRect(x, y, 1.5, 1.5);
        }
      }

      // Bottom Typography
      if (frameStyle === 'poster') {
        ctx.fillStyle = '#181715';
        ctx.font = '700 72px "Playfair Display", Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText(headline.trim() || activeEdition.defaultHeadline, canvas.width / 2, padTop + imgH + 106);

        ctx.fillStyle = '#D92D3A';
        ctx.font = '600 26px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(caption.trim() || activeEdition.defaultCaption, canvas.width / 2, padTop + imgH + 162);
      } else if (frameStyle === 'postcard') {
        ctx.fillStyle = '#181715';
        ctx.font = 'italic 600 44px "Playfair Display", Georgia, serif';
        ctx.textAlign = 'left';
        ctx.fillText(headline.trim() || activeEdition.defaultHeadline, padSide, padTop + imgH + 74);

        ctx.fillStyle = '#5E5A52';
        ctx.font = '500 22px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText(caption.trim() || activeEdition.defaultCaption, canvas.width - padSide, padTop + imgH + 74);
      } else if (frameStyle === 'magazine') {
        ctx.fillStyle = '#181715';
        ctx.font = '500 26px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(
          `${activeEdition.technique} · Архивная серия`,
          canvas.width / 2,
          padTop + imgH + 76
        );
      }

      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `pinup-${customImageUrl ? 'custom' : activeEdition.id}-${frameStyle}.png`;
      link.href = dataUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setExportStatus('Постер сохранён в формате PNG');
    } catch (err) {
      setExportStatus(
        err instanceof Error ? err.message : 'Ошибка при формировании постера'
      );
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <section id="studio" className="border-t border-[#181715]/10 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#D92D3A]">
              Оформление к печати
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#181715] [text-wrap:balance]">
              Соберите винтажный постер или открытку
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#5E5A52]">
            Выберите иллюстрацию или загрузите своё фото для тонирования, подберите паспарту и выгрузите готовый PNG-файл.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Controls Column */}
          <div className="lg:col-span-5 flex flex-col gap-6 rounded-2xl border border-[#181715]/10 bg-white p-6">
            <div>
              <div className="mb-2.5 flex items-center justify-between">
                <span className="text-xs font-semibold text-[#181715]">
                  Основа иллюстрации
                </span>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D92D3A] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D92D3A]"
                >
                  <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Своё фото (ретро-фильтр)</span>
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleUploadPhoto}
                  className="hidden"
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                {editions.map((item) => {
                  const selected = !customImageUrl && activeEdition.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        if (customImageUrl) {
                          URL.revokeObjectURL(customImageUrl);
                          setCustomImageUrl(null);
                        }
                        onSelectEdition(item.id);
                      }}
                      className={`rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D92D3A] ${
                        selected
                          ? 'border-[#181715] bg-[#181715] text-white'
                          : 'border-[#181715]/15 bg-[#F7F6F2] text-[#181715] hover:border-[#181715]/40'
                      }`}
                    >
                      <span className="block truncate">{item.shortLabel}</span>
                    </button>
                  );
                })}
              </div>
              {customImageUrl && (
                <p className="mt-2 text-xs text-[#5E5A52]">
                  Загружено пользовательское фото с винтажной цветокоррекцией.
                </p>
              )}
            </div>

            <div>
              <span className="mb-2.5 block text-xs font-semibold text-[#181715]">
                Макет оформления
              </span>
              <div className="grid grid-cols-2 gap-2">
                {FRAME_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setFrameStyle(opt.id)}
                    className={`rounded-lg border px-3 py-2.5 text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D92D3A] whitespace-nowrap ${
                      frameStyle === opt.id
                        ? 'border-[#D92D3A] bg-[#D92D3A] text-white'
                        : 'border-[#181715]/15 bg-[#F7F6F2] text-[#181715] hover:border-[#181715]/40'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {frameStyle !== 'clean' && (
              <div className="grid grid-cols-1 gap-4">
                <label className="block">
                  <span className="mb-1.5 block text-xs font-semibold text-[#181715]">
                    Заголовок на плакате
                  </span>
                  <input
                    type="text"
                    value={headline}
                    onChange={(e) => setHeadline(e.target.value)}
                    maxLength={42}
                    placeholder="Например: Закат в Маркклееберге"
                    className="w-full rounded-lg border border-[#181715]/15 bg-[#F7F6F2] px-3.5 py-2.5 text-sm text-[#181715] focus:border-[#D92D3A] focus:bg-white focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="mb-1.5 block text-xs font-semibold text-[#181715]">
                    Подпись или номер серии
                  </span>
                  <input
                    type="text"
                    value={caption}
                    onChange={(e) => setCaption(e.target.value)}
                    maxLength={56}
                    placeholder="Велопрогулка · Перрон 1956"
                    className="w-full rounded-lg border border-[#181715]/15 bg-[#F7F6F2] px-3.5 py-2.5 text-sm text-[#181715] focus:border-[#D92D3A] focus:bg-white focus:outline-none"
                  />
                </label>
              </div>
            )}

            <div className="grid grid-cols-1 gap-4 border-t border-[#181715]/10 pt-4">
              <label className="block">
                <div className="mb-1.5 flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#181715]">Тёплый винтажный лак</span>
                  <span className="font-mono tabular-nums text-[#5E5A52]">{warmthLevel}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={warmthLevel}
                  onChange={(e) => setWarmthLevel(Number(e.target.value))}
                  className="w-full accent-[#D92D3A]"
                />
              </label>

              <label className="block">
                <div className="mb-1.5 flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#181715]">Зернистость бумаги</span>
                  <span className="font-mono tabular-nums text-[#5E5A52]">{grainLevel}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={grainLevel}
                  onChange={(e) => setGrainLevel(Number(e.target.value))}
                  className="w-full accent-[#D92D3A]"
                />
              </label>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleExportPng}
                disabled={isExporting}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#D92D3A] px-5 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#BC232F] disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D92D3A] whitespace-nowrap"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{isExporting ? 'Сборка файла…' : 'Скачать постер (PNG)'}</span>
              </button>

              <button
                type="button"
                onClick={handleReset}
                aria-label="Сбросить настройки постера"
                className="inline-flex h-11 items-center gap-1.5 rounded-lg border border-[#181715]/15 bg-white px-4 text-xs font-medium text-[#181715] transition-colors duration-150 hover:bg-[#F7F6F2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#181715] whitespace-nowrap"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Сбросить</span>
              </button>
            </div>

            {exportStatus && (
              <p className="text-xs font-medium text-[#2F5558]" role="status">
                {exportStatus}
              </p>
            )}
          </div>

          {/* Live Poster Preview Column */}
          <div className="lg:col-span-7 flex items-center justify-center rounded-2xl border border-[#181715]/10 bg-[#EAE7DF] p-6 sm:p-10">
            <div
              className={`relative w-full max-w-xl transition-all duration-200 shadow-[0_24px_48px_-16px_rgba(24,23,21,0.22)] ${
                frameStyle === 'clean'
                  ? 'bg-transparent p-0'
                  : frameStyle === 'magazine'
                  ? 'bg-[#FAF5E8] p-5 sm:p-7 border-4 border-[#D92D3A]'
                  : frameStyle === 'postcard'
                  ? 'bg-[#F4EFE2] p-4 sm:p-6 border border-[#C9C0AD]'
                  : 'bg-[#F4EFE2] p-5 sm:p-8'
              }`}
            >
              {frameStyle === 'poster' && (
                <div className="pointer-events-none absolute inset-2.5 border border-[#181715]">
                  <div className="absolute inset-1 border border-[#D92D3A]/80" />
                </div>
              )}

              {frameStyle === 'magazine' && (
                <div className="mb-4 text-center">
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-[#D92D3A]">
                    {headline || 'АТЕЛЬЕ ПИНАП'}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#5E5A52]">
                    {caption || 'Специальный выпуск · 1956'}
                  </p>
                </div>
              )}

              <div className="relative overflow-hidden bg-[#E3DED2]">
                <img
                  src={previewImageSrc}
                  alt={activeEdition.title}
                  referrerPolicy="no-referrer"
                  className="block w-full h-auto object-cover"
                  style={{
                    filter: `sepia(${
                      customImageUrl
                        ? Math.round(15 + warmthLevel * 0.35)
                        : Math.round(warmthLevel * 0.25)
                    }%) saturate(${
                      customImageUrl ? 122 : 104 + Math.round(warmthLevel * 0.12)
                    }%) contrast(${customImageUrl ? 108 : 102}%)`,
                  }}
                />
                {warmthLevel > 0 && (
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      backgroundColor: `rgba(232, 178, 92, ${(warmthLevel / 100) * 0.12})`,
                    }}
                  />
                )}
              </div>

              {frameStyle === 'poster' && (
                <div className="relative mt-5 pb-1 text-center">
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-[#181715]">
                    {headline || activeEdition.defaultHeadline}
                  </h3>
                  <p className="mt-1.5 text-xs font-semibold tracking-wide text-[#D92D3A]">
                    {caption || activeEdition.defaultCaption}
                  </p>
                </div>
              )}

              {frameStyle === 'postcard' && (
                <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-serif text-lg sm:text-xl font-semibold italic text-[#181715]">
                    {headline || activeEdition.defaultHeadline}
                  </h3>
                  <p className="text-xs text-[#5E5A52]">
                    {caption || activeEdition.defaultCaption}
                  </p>
                </div>
              )}

              {frameStyle === 'magazine' && (
                <div className="mt-3 text-center text-xs font-medium text-[#181715]">
                  {activeEdition.technique} · Архивная серия
                </div>
              )}

              {grainLevel > 0 && (
                <div
                  className="vintage-grain-overlay pointer-events-none absolute inset-0"
                  style={{ opacity: (grainLevel / 100) * 0.45 }}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
