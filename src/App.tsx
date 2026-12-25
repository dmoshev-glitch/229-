import React, { useState } from 'react';
import { Download, Expand } from 'lucide-react';
import { BeforeAfterStage, StageViewMode } from './components/BeforeAfterStage';
import { LightboxModal } from './components/LightboxModal';
import { PosterStudio } from './components/PosterStudio';
import {
  PINUP_SCENES,
  PinUpEdition,
  PinUpScene,
} from './data/editions';

export default function App() {
  const [sceneId, setSceneId] = useState<PinUpScene['id']>('highland');
  const [activeId, setActiveId] = useState<PinUpEdition['id']>('elvgren');
  const [viewMode, setViewMode] = useState<StageViewMode>('compare');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const activeScene =
    PINUP_SCENES.find((s) => s.id === sceneId) ?? PINUP_SCENES[0];
  const editions = activeScene.editions;
  const activeEdition =
    editions.find((e) => e.id === activeId) ?? editions[0];

  const handleSceneChange = (nextSceneId: PinUpScene['id']) => {
    setSceneId(nextSceneId);
    setLightboxIndex(null);
  };

  const handleDirectDownload = (edition: PinUpEdition) => {
    const link = document.createElement('a');
    link.href = edition.image;
    link.download = `${activeScene.id}-pinup-${edition.id}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const openLightboxForEdition = (editionId: PinUpEdition['id']) => {
    const idx = editions.findIndex((e) => e.id === editionId);
    setLightboxIndex(idx >= 0 ? idx : 0);
  };

  const handlePrevLightbox = () => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + editions.length) % editions.length
    );
  };

  const handleNextLightbox = () => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % editions.length
    );
  };

  return (
    <div className="min-h-screen bg-[#F7F6F2] text-[#181715]">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 border-b border-[#181715]/10 bg-[#F7F6F2]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-3.5">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#comparison"
            className="font-serif text-xl font-bold tracking-tight text-[#181715] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D92D3A]"
          >
            Ателье Пинап
          </a>

          {/* Zone 2: 4 single-line navigation links */}
          <nav
            aria-label="Основная навигация"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5E5A52]"
          >
            <a
              href="#comparison"
              className="hover:text-[#181715] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Сравнение
            </a>
            <a
              href="#variants"
              className="hover:text-[#181715] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Варианты
            </a>
            <a
              href="#studio"
              className="hover:text-[#181715] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Оформление
            </a>
            <a
              href="#about"
              className="hover:text-[#181715] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              О стиле
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => handleDirectDownload(activeEdition)}
              className="inline-flex items-center gap-2 rounded-lg bg-[#D92D3A] px-4 py-2 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#BC232F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D92D3A] whitespace-nowrap shrink-0"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Скачать постер</span>
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* Section 1: Hero Split */}
        <section id="comparison" className="py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
              {/* Left Column: Editorial Controls & Narrative */}
              <div className="lg:col-span-5 flex flex-col justify-between gap-7">
                <div>
                  <p className="text-xs font-medium text-[#D92D3A]">
                    {activeScene.kicker}
                  </p>
                  <h1 className="mt-3 font-serif text-4xl sm:text-5xl font-bold leading-[1.08] tracking-tight text-[#181715] [text-wrap:balance]">
                    {activeScene.heroTitle}
                  </h1>
                  <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#5E5A52]">
                    {activeScene.heroLead}
                  </p>

                  {/* Scene Switcher between uploaded photos */}
                  <div className="mt-6">
                    <span className="mb-2 block text-xs font-semibold text-[#181715]">
                      Серия фотографий
                    </span>
                    <div
                      role="tablist"
                      aria-label="Выбор исходной сцены"
                      className="inline-flex flex-wrap gap-1.5 rounded-xl border border-[#181715]/10 bg-white p-1"
                    >
                      {PINUP_SCENES.map((scene) => {
                        const selected = scene.id === sceneId;
                        return (
                          <button
                            key={scene.id}
                            type="button"
                            role="tab"
                            aria-selected={selected}
                            onClick={() => handleSceneChange(scene.id)}
                            className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D92D3A] whitespace-nowrap shrink-0 ${
                              selected
                                ? 'bg-[#D92D3A] text-white'
                                : 'text-[#5E5A52] hover:text-[#181715]'
                            }`}
                          >
                            {scene.tabLabel}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Style Switcher (Interactive Tabs) */}
                  <div className="mt-5">
                    <span className="mb-2 block text-xs font-semibold text-[#181715]">
                      Художественная техника
                    </span>
                    <div
                      role="tablist"
                      aria-label="Выбор стиля пинап-иллюстрации"
                      className="flex flex-wrap gap-1.5 rounded-xl bg-[#EAE7DF] p-1"
                    >
                      {editions.map((item) => {
                        const isActive = item.id === activeId;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            onClick={() => setActiveId(item.id)}
                            className={`flex-1 rounded-lg px-3 py-2 text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D92D3A] whitespace-nowrap ${
                              isActive
                                ? 'bg-white text-[#181715] shadow-sm'
                                : 'text-[#5E5A52] hover:text-[#181715]'
                            }`}
                          >
                            {item.shortLabel}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Stage Mode Segmented Control */}
                  <div className="mt-5">
                    <span className="mb-2 block text-xs font-semibold text-[#181715]">
                      Режим просмотра
                    </span>
                    <div className="inline-flex rounded-xl border border-[#181715]/10 bg-white p-1">
                      {(
                        [
                          { id: 'compare', label: 'Шторка До / После' },
                          { id: 'after', label: 'Результат' },
                          { id: 'before', label: 'Оригинал' },
                        ] as const
                      ).map((mode) => (
                        <button
                          key={mode.id}
                          type="button"
                          onClick={() => setViewMode(mode.id)}
                          className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D92D3A] whitespace-nowrap shrink-0 ${
                            viewMode === mode.id
                              ? 'bg-[#181715] text-white'
                              : 'text-[#5E5A52] hover:text-[#181715]'
                          }`}
                        >
                          {mode.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Active Edition Notes + Primary Studio Anchor */}
                <div className="border-t border-[#181715]/10 pt-5">
                  <p className="text-sm leading-relaxed text-[#43403A]">
                    {activeEdition.summary}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-4">
                    <a
                      href="#studio"
                      className="inline-flex items-center justify-center rounded-lg bg-[#181715] px-5 py-2.5 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#2F2D29] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#181715] whitespace-nowrap"
                    >
                      Оформить в постер
                    </a>
                    <button
                      type="button"
                      onClick={() => openLightboxForEdition(activeEdition.id)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#181715] hover:text-[#D92D3A] transition-colors whitespace-nowrap"
                    >
                      <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Увеличить оригинал</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Right Column: Interactive Comparison Viewport */}
              <div className="lg:col-span-7 flex flex-col">
                <BeforeAfterStage
                  edition={activeEdition}
                  originalPhoto={activeScene.originalPhoto}
                  originalAlt={activeScene.originalAlt}
                  originalAspect={activeScene.originalAspect}
                  portraitObjectPosition={activeScene.portraitObjectPosition}
                  viewMode={viewMode}
                  onOpenLightbox={() => openLightboxForEdition(activeEdition.id)}
                />
              </div>
            </div>

            {/* Full-Width 4-Column Spec Strip below Hero Split */}
            <div className="mt-12 grid grid-cols-2 gap-6 border-y border-[#181715]/10 py-6 md:grid-cols-4">
              <div>
                <p className="text-xs text-[#5E5A52]">Стилистическая эпоха</p>
                <p className="mt-1 font-serif text-lg font-semibold text-[#181715]">
                  1950-е годы
                </p>
              </div>
              <div>
                <p className="text-xs text-[#5E5A52]">Доступные техники</p>
                <p className="mt-1 font-serif text-lg font-semibold text-[#181715]">
                  Гуашь · Литография · Аэрограф
                </p>
              </div>
              <div>
                <p className="text-xs text-[#5E5A52]">Исходный кадр</p>
                <p className="mt-1 font-serif text-lg font-semibold text-[#181715]">
                  {activeScene.specFrameLabel}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#5E5A52]">Готовые форматы</p>
                <p className="mt-1 font-serif text-lg font-semibold tabular-nums text-[#181715]">
                  {activeScene.specFormatsLabel}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Subtle Editorial Marquee Divider */}
        <div
          aria-hidden="true"
          className="overflow-hidden border-b border-[#181715]/10 bg-[#EFECE4] py-3"
        >
          <div className="animate-marquee flex w-max items-center gap-8 text-xs font-medium text-[#5E5A52]">
            <span>классический пинап</span>
            <span>·</span>
            <span>гуашь и масло 1950-х</span>
            <span>·</span>
            <span>европейский путевой плакат</span>
            <span>·</span>
            <span>аэрография и пастель</span>
            <span>·</span>
            <span>архивная палитра</span>
            <span>·</span>
            <span>классический пинап</span>
            <span>·</span>
            <span>гуашь и масло 1950-х</span>
            <span>·</span>
            <span>европейский путевой плакат</span>
            <span>·</span>
            <span>аэрография и пастель</span>
            <span>·</span>
            <span>архивная палитра</span>
            <span>·</span>
          </div>
        </div>

        {/* Section 2: Curated Bento Showcase of All Editions + Reference */}
        <section id="variants" className="py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs font-medium text-[#D92D3A]">
                  Серия иллюстраций
                </p>
                <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#181715] [text-wrap:balance]">
                  Три интерпретации одного кадра
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#5E5A52]">
                Нажмите на любую карточку, чтобы открыть её в главном окне сравнения или рассмотреть детали в полноэкранном режиме.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
              {/* Featured Card (01 Elvgren) */}
              <article className="md:col-span-7 flex flex-col justify-between overflow-hidden rounded-2xl border border-[#181715]/10 bg-white">
                <button
                  type="button"
                  onClick={() => openLightboxForEdition('elvgren')}
                  className={`group relative block w-full overflow-hidden bg-[#EAE7DF] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D92D3A] ${
                    editions[0].aspect === '3:4' ? 'aspect-[3/4] max-h-[540px]' : 'aspect-[4/3]'
                  }`}
                >
                  <img
                    src={editions[0].image}
                    alt={editions[0].title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </button>
                <div className="flex flex-1 flex-col justify-between gap-4 p-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#5E5A52]">
                      <span>{editions[0].index}</span>
                      <span aria-hidden="true">·</span>
                      <span>{editions[0].era}</span>
                      <span aria-hidden="true">·</span>
                      <span>{editions[0].technique}</span>
                    </div>
                    <h3 className="mt-2 font-serif text-2xl font-semibold text-[#181715]">
                      {editions[0].title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#5E5A52]">
                      {editions[0].summary}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#181715]/10 pt-4">
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          setActiveId('elvgren');
                          document
                            .getElementById('comparison')
                            ?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="rounded-lg bg-[#181715] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#2E2C28] whitespace-nowrap"
                      >
                        Сравнить с фото
                      </button>
                      <button
                        type="button"
                        onClick={() => openLightboxForEdition('elvgren')}
                        className="text-xs font-medium text-[#181715] hover:text-[#D92D3A] whitespace-nowrap"
                      >
                        Открыть крупно
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDirectDownload(editions[0])}
                      aria-label={`Скачать ${editions[0].title}`}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D92D3A] hover:underline whitespace-nowrap"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Скачать JPG</span>
                    </button>
                  </div>
                </div>
              </article>

              {/* Tall Vertical Card (03 Vargas Editorial 3:4) */}
              <article className="md:col-span-5 flex flex-col justify-between overflow-hidden rounded-2xl border border-[#181715]/10 bg-white">
                <button
                  type="button"
                  onClick={() => openLightboxForEdition('editorial')}
                  className="group relative block aspect-[3/4] w-full overflow-hidden bg-[#EAE7DF] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D92D3A]"
                >
                  <img
                    src={editions[2].image}
                    alt={editions[2].title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </button>
                <div className="flex flex-col gap-4 p-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#5E5A52]">
                      <span>{editions[2].index}</span>
                      <span aria-hidden="true">·</span>
                      <span>{editions[2].era}</span>
                      <span aria-hidden="true">·</span>
                      <span>Формат 3:4</span>
                    </div>
                    <h3 className="mt-2 font-serif text-2xl font-semibold text-[#181715]">
                      {editions[2].title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#5E5A52]">
                      {editions[2].summary}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#181715]/10 pt-4">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveId('editorial');
                        setViewMode('after');
                        document
                          .getElementById('comparison')
                          ?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="rounded-lg bg-[#181715] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#2E2C28] whitespace-nowrap"
                    >
                      Выбрать вариант
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDirectDownload(editions[2])}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D92D3A] hover:underline whitespace-nowrap"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Скачать JPG</span>
                    </button>
                  </div>
                </div>
              </article>

              {/* Second Card (02 Travel Poster Lithograph) */}
              <article className="md:col-span-7 flex flex-col justify-between overflow-hidden rounded-2xl border border-[#181715]/10 bg-white">
                <button
                  type="button"
                  onClick={() => openLightboxForEdition('lithograph')}
                  className={`group relative block w-full overflow-hidden bg-[#EAE7DF] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D92D3A] ${
                    editions[1].aspect === '3:4' ? 'aspect-[3/4] max-h-[540px]' : 'aspect-[4/3]'
                  }`}
                >
                  <img
                    src={editions[1].image}
                    alt={editions[1].title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </button>
                <div className="flex flex-col gap-4 p-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#5E5A52]">
                      <span>{editions[1].index}</span>
                      <span aria-hidden="true">·</span>
                      <span>{editions[1].era}</span>
                      <span aria-hidden="true">·</span>
                      <span>{editions[1].technique}</span>
                    </div>
                    <h3 className="mt-2 font-serif text-2xl font-semibold text-[#181715]">
                      {editions[1].title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#5E5A52]">
                      {editions[1].summary}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#181715]/10 pt-4">
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          setActiveId('lithograph');
                          setViewMode('compare');
                          document
                            .getElementById('comparison')
                            ?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="rounded-lg bg-[#181715] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#2E2C28] whitespace-nowrap"
                      >
                        Сравнить с фото
                      </button>
                      <button
                        type="button"
                        onClick={() => openLightboxForEdition('lithograph')}
                        className="text-xs font-medium text-[#181715] hover:text-[#D92D3A] whitespace-nowrap"
                      >
                        Открыть крупно
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDirectDownload(editions[1])}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D92D3A] hover:underline whitespace-nowrap"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Скачать JPG</span>
                    </button>
                  </div>
                </div>
              </article>

              {/* Original Reference Photo Card */}
              <article className="md:col-span-5 flex flex-col justify-between overflow-hidden rounded-2xl border border-[#181715]/10 bg-[#EFECE4]">
                <div
                  className={`w-full overflow-hidden bg-[#DDD8CC] ${
                    activeScene.originalAspect === '3:4' ? 'aspect-[3/4] max-h-[540px]' : 'aspect-[4/3]'
                  }`}
                >
                  <img
                    src={activeScene.originalPhoto}
                    alt={activeScene.originalAlt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between gap-4 p-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#5E5A52]">
                      <span>Исходник</span>
                      <span aria-hidden="true">·</span>
                      <span>Оригинальный кадр</span>
                    </div>
                    <h3 className="mt-2 font-serif text-xl font-semibold text-[#181715]">
                      {activeScene.originalTitle}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#5E5A52]">
                      {activeScene.originalDescription}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setViewMode('compare');
                      document
                        .getElementById('comparison')
                        ?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="self-start rounded-lg border border-[#181715]/20 bg-white px-4 py-2 text-xs font-medium text-[#181715] transition-colors hover:bg-[#181715] hover:text-white whitespace-nowrap"
                  >
                    Открыть шторку сравнения
                  </button>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Section 3: Interactive Poster Studio */}
        <PosterStudio
          editions={editions}
          activeEdition={activeEdition}
          onSelectEdition={(id) => setActiveId(id)}
        />

        {/* Section 4: Editorial Breakdown */}
        <section id="about" className="border-t border-[#181715]/10 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mb-10 max-w-2xl">
              <p className="text-xs font-medium text-[#D92D3A]">
                Разбор стилизации
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#181715] [text-wrap:balance]">
                Как современный кадр превращается в плакат 1950-х
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              <div className="border-t border-[#181715]/15 pt-5">
                <p className="font-mono text-xs text-[#5E5A52]">01</p>
                <h3 className="mt-2 font-serif text-xl font-semibold text-[#181715]">
                  Сохранение композиции
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5E5A52]">
                  Ключевые ориентиры снимка — вывеска Markkleeberg, красный шоссейный велосипед, геометрия перрона, деревья и закатное небо — бережно перенесены в иллюстрацию.
                </p>
              </div>

              <div className="border-t border-[#181715]/15 pt-5">
                <p className="font-mono text-xs text-[#5E5A52]">02</p>
                <h3 className="mt-2 font-serif text-xl font-semibold text-[#181715]">
                  Палитра и фактура краски
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5E5A52]">
                  Световые блики переработаны в тёплую сливочно-медную и бирюзовую гамму середины века с фактурой масляной кисти, литографии и пастельной аэрографии.
                </p>
              </div>

              <div className="border-t border-[#181715]/15 pt-5">
                <p className="font-mono text-xs text-[#5E5A52]">03</p>
                <h3 className="mt-2 font-serif text-xl font-semibold text-[#181715]">
                  Классический образ пинап
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5E5A52]">
                  Рядом с велосипедом или поездом на платформе появляется героиня в характерном силуэте 1950-х — в блузке в горошек, горчичной юбке с картой или платье со шляпкой.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Clean Quiet Footer */}
      <footer className="border-t border-[#181715]/10 bg-[#EFECE4] py-8">
        <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-start sm:items-center justify-between gap-4 px-6 text-xs text-[#5E5A52]">
          <div className="flex items-center gap-2">
            <span className="font-serif font-semibold text-[#181715]">
              Ателье Пинап
            </span>
            <span aria-hidden="true">·</span>
            <span>Архивная стилизация фотографий</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#comparison" className="hover:text-[#181715]">
              К сравнению
            </a>
            <a href="#variants" className="hover:text-[#181715]">
              Все варианты
            </a>
            <a href="#studio" className="hover:text-[#181715]">
              Конструктор постера
            </a>
          </div>
        </div>
      </footer>

      <LightboxModal
        edition={lightboxIndex !== null ? editions[lightboxIndex] : null}
        onClose={() => setLightboxIndex(null)}
        onPrev={handlePrevLightbox}
        onNext={handleNextLightbox}
        onDownload={handleDirectDownload}
      />
    </div>
  );
}
