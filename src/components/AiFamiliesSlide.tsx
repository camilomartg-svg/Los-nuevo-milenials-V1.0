import React, { useCallback, useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Cpu,
  Eye,
  GitBranch,
  Grid2x2,
  LayoutGrid,
  Layers,
  MessageSquareCode,
  Network,
  Table2,
  Target,
} from 'lucide-react';
import { TediLogo } from './TediLogo';
import { NeuroSymbolicDiagram } from './NeuroSymbolicDiagram';
import { AI_FAMILIES, AiFamilyIconKey } from '../data/aiFamilies';

type ViewMode = 'spotlight' | 'map';

const FAMILY_ICONS: Record<AiFamilyIconKey, React.FC<{ className?: string }>> = {
  llm: MessageSquareCode,
  combinatorial: Grid2x2,
  gnn: Network,
  tabular: Table2,
  rl: Target,
  vision: Eye,
  hybrid: Cpu,
};

export const AiFamiliesSlide: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>('spotlight');
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const activeFamily = AI_FAMILIES[selectedIndex];
  const ActiveIcon = FAMILY_ICONS[activeFamily.icon];

  const selectFamily = useCallback((idx: number) => {
    const bounded = Math.max(0, Math.min(AI_FAMILIES.length - 1, idx));
    setSelectedIndex(bounded);
  }, []);

  // Keyboard shortcuts: 1-7 jump directly to any AI family, Up/Down step through list, M toggles Map view
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        event.target instanceof HTMLInputElement ||
        event.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      if (event.key >= '1' && event.key <= '7') {
        selectFamily(Number(event.key) - 1);
        setViewMode('spotlight');
      } else if (event.key === 'ArrowDown') {
        event.preventDefault();
        selectFamily((selectedIndex + 1) % AI_FAMILIES.length);
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        selectFamily((selectedIndex - 1 + AI_FAMILIES.length) % AI_FAMILIES.length);
      } else if (event.key.toLowerCase() === 'm') {
        event.preventDefault();
        setViewMode((prev) => (prev === 'spotlight' ? 'map' : 'spotlight'));
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectFamily, selectedIndex]);

  const markImageFailed = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      aria-label="Familias clave de Inteligencia Artificial aplicadas al sector AECO"
      className="relative flex h-full w-full flex-col overflow-y-auto md:overflow-hidden bg-[#0E050F] text-white select-none"
      style={{ containerType: 'inline-size' }}
    >
      {/* 1. Cohesive TEDI Atmospheric Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 52% 84% at 4% 38%, rgba(126, 16, 82, 0.62) 0%, rgba(56, 8, 42, 0.32) 45%, transparent 74%),
            radial-gradient(ellipse 50% 80% at 96% 52%, rgba(208, 54, 20, 0.44) 0%, rgba(120, 22, 18, 0.22) 48%, transparent 78%),
            linear-gradient(112deg, #140616 0%, #0D050E 48%, #190810 100%)
          `,
        }}
      />

      {/* Signature TEDI Halftone Dot-Matrix Edge Patterns */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-[16%] tedi-dot-matrix-left opacity-50"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-[14%] tedi-dot-matrix-right opacity-45"
      />

      {/* Subtle Architectural Framing Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[1.5%] border border-white/[0.06] rounded-[4px]"
      />

      {/* 2. Foreground Content Container */}
      <div
        className="relative z-10 flex h-full w-full flex-col gap-[clamp(0.45rem,0.9cqw,0.8rem)]"
        style={{
          padding: 'clamp(0.68rem, 1.65cqw, 1.45rem) clamp(1.15rem, 3.2cqw, 2.9rem)',
        }}
      >
        {/* BAND 1: Compact Slide Header + Interactive Mode Switch */}
        <header className="flex flex-wrap items-center justify-between gap-2.5 border-b border-white/[0.08] pb-[clamp(0.35rem,0.7cqw,0.62rem)] shrink-0">
          <div className="flex items-center gap-[clamp(0.65rem,1.3cqw,1.2rem)] min-w-0">
            <div
              className="hidden sm:block shrink-0"
              style={{ fontSize: 'clamp(0.64rem, 0.82cqw, 0.8rem)' }}
            >
              <TediLogo />
            </div>
            <span
              aria-hidden="true"
              className="hidden sm:block h-5 w-px bg-white/15 shrink-0"
            />
            <div className="min-w-0">
              <div className="flex flex-wrap items-baseline gap-x-2.5">
                <h1
                  className="font-display font-extrabold italic uppercase leading-none tracking-[-0.01em] bg-gradient-to-r from-[#FF8438] via-[#FF5719] to-[#EE3B5B] bg-clip-text text-transparent pr-1"
                  style={{ fontSize: 'clamp(1.2rem, 2.15cqw, 2.05rem)' }}
                >
                  Familias Clave de IA
                </h1>
                <span
                  className="hidden lg:inline font-sans text-white/65 whitespace-nowrap"
                  style={{ fontSize: 'clamp(0.66rem, 0.86cqw, 0.82rem)' }}
                >
                  Más allá de los chatbots: cada problema AECO exige su propia arquitectura
                </span>
              </div>
            </div>
          </div>

          {/* Interactive View Switcher (Explorar familia | Mapa de las 7) */}
          <div
            role="tablist"
            aria-label="Modo de vista de familias de IA"
            className="inline-flex items-center rounded-lg bg-white/[0.05] p-0.5 ring-1 ring-white/12 shrink-0"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'spotlight'}
              onClick={() => setViewMode('spotlight')}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-sans font-medium transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF5719] ${
                viewMode === 'spotlight'
                  ? 'bg-gradient-to-r from-[#FF5719] to-[#E13B82] text-white shadow-sm'
                  : 'text-white/70 hover:text-white'
              }`}
              style={{ fontSize: 'clamp(0.62rem, 0.8cqw, 0.76rem)' }}
            >
              <Layers className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Explorar familia</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'map'}
              onClick={() => setViewMode('map')}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-sans font-medium transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF5719] ${
                viewMode === 'map'
                  ? 'bg-gradient-to-r from-[#FF5719] to-[#E13B82] text-white shadow-sm'
                  : 'text-white/70 hover:text-white'
              }`}
              style={{ fontSize: 'clamp(0.62rem, 0.8cqw, 0.76rem)' }}
            >
              <LayoutGrid className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Mapa de las 7</span>
            </button>
          </div>
        </header>

        {/* BAND 2: MAIN INTERACTIVE STAGE */}
        {viewMode === 'spotlight' ? (
          /* MASTER-DETAIL SPOTLIGHT VIEW */
          <div className="grid flex-1 min-h-0 grid-cols-1 lg:grid-cols-12 gap-[clamp(0.65rem,1.3cqw,1.2rem)] items-stretch">
            {/* LEFT RAIL (4 cols): All 7 AI Families with Crisp Icons */}
            <nav
              aria-label="Lista de las 7 familias clave de IA"
              className="lg:col-span-4 flex flex-col justify-between gap-1.5 min-h-0"
            >
              {AI_FAMILIES.map((family, idx) => {
                const IconComp = FAMILY_ICONS[family.icon];
                const isSelected = idx === selectedIndex;
                return (
                  <button
                    key={family.id}
                    type="button"
                    onClick={() => selectFamily(idx)}
                    className={`group flex flex-1 items-center gap-2.5 rounded-lg px-3 py-1.5 text-left transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF5719] ${
                      isSelected
                        ? 'bg-white/[0.11] ring-1 ring-[#FF7B33] shadow-[0_0_20px_rgba(255,87,25,0.2)]'
                        : 'bg-[#150717]/75 hover:bg-white/[0.06] ring-1 ring-white/[0.08]'
                    }`}
                  >
                    <span
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md transition-colors"
                      style={{
                        backgroundColor: isSelected
                          ? `${family.accentHex}30`
                          : 'rgba(255,255,255,0.05)',
                        color: isSelected ? '#FF964F' : family.accentHex,
                      }}
                    >
                      <IconComp className="h-4 w-4" aria-hidden="true" />
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline gap-1.5">
                        <span
                          className="font-mono text-[10px] font-semibold tabular-nums shrink-0"
                          style={{ color: isSelected ? '#FF8438' : 'rgba(255,255,255,0.4)' }}
                        >
                          {family.index}
                        </span>
                        <span
                          className={`font-sans font-semibold truncate ${
                            isSelected ? 'text-white' : 'text-white/85'
                          }`}
                          style={{ fontSize: 'clamp(0.7rem, 0.9cqw, 0.86rem)' }}
                        >
                          {family.shortName}
                        </span>
                      </div>
                      <div
                        className="truncate text-white/55"
                        style={{ fontSize: 'clamp(0.56rem, 0.72cqw, 0.68rem)' }}
                      >
                        {family.tagline}
                      </div>
                    </div>

                    {isSelected && (
                      <ChevronRight
                        className="h-4 w-4 text-[#FF8438] shrink-0"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* RIGHT STAGE (8 cols): High-Impact Visual Showcase + Structured AECO Breakdown */}
            <div className="lg:col-span-8 flex flex-col justify-between gap-[clamp(0.5rem,1cqw,0.85rem)] min-h-0">
              {/* Top Visual Frame (~56% height) */}
              <div className="relative flex-[1.28] min-h-[11rem] w-full overflow-hidden rounded-lg bg-[#0B040D] ring-1 ring-white/[0.12]">
                {activeFamily.imagePath && !failedImages[activeFamily.id] ? (
                  <img
                    src={activeFamily.imagePath}
                    alt={activeFamily.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => markImageFailed(activeFamily.id)}
                    className="h-full w-full object-cover object-center transition-transform duration-300"
                  />
                ) : activeFamily.id === 'hybrid' ? (
                  <NeuroSymbolicDiagram />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#20091E] via-[#130614] to-[#260D12]">
                    <ActiveIcon className="h-16 w-16 text-[#FF7B33]/60" aria-hidden="true" />
                  </div>
                )}

                {/* Measured Contrast Scrim for Crisp Overlaid Title */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      activeFamily.id === 'hybrid'
                        ? 'linear-gradient(180deg, rgba(11,4,13,0.72) 0%, transparent 24%, transparent 78%, rgba(11,4,13,0.78) 100%)'
                        : 'linear-gradient(180deg, rgba(11,4,13,0.52) 0%, transparent 26%, rgba(11,4,13,0.35) 62%, rgba(11,4,13,0.92) 100%)',
                  }}
                />

                {/* Top-Right Compact Prev/Next Stepper */}
                <div className="absolute top-3 right-3 z-20 flex items-center gap-1 rounded-md bg-[#120614]/80 p-1 backdrop-blur-md ring-1 ring-white/15">
                  <button
                    type="button"
                    onClick={() =>
                      selectFamily((selectedIndex - 1 + AI_FAMILIES.length) % AI_FAMILIES.length)
                    }
                    aria-label="Familia anterior"
                    className="flex h-6 w-6 items-center justify-center rounded text-white/80 hover:bg-white/12 hover:text-white transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <span className="px-1.5 font-mono text-[10px] tabular-nums text-white/75">
                    {activeFamily.index} / 07
                  </span>
                  <button
                    type="button"
                    onClick={() => selectFamily((selectedIndex + 1) % AI_FAMILIES.length)}
                    aria-label="Siguiente familia"
                    className="flex h-6 w-6 items-center justify-center rounded text-white/80 hover:bg-white/12 hover:text-white transition-colors cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                {/* Bottom Overlay Title (Only bottom-left for photography; top-left for Neuro-Symbolic diagram so it doesn't cover the bottom output box!) */}
                <div
                  className={`absolute left-4 right-24 z-20 ${
                    activeFamily.id === 'hybrid' ? 'top-2.5' : 'bottom-3'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="font-mono font-semibold uppercase tracking-[0.14em]"
                      style={{
                        color: activeFamily.accentHex,
                        fontSize: 'clamp(0.58rem, 0.74cqw, 0.7rem)',
                      }}
                    >
                      Familia {activeFamily.index} · {activeFamily.tagline}
                    </span>
                  </div>
                  <h2
                    className="mt-0.5 font-display font-extrabold italic uppercase leading-none text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]"
                    style={{ fontSize: 'clamp(1.25rem, 2.05cqw, 1.95rem)' }}
                  >
                    {activeFamily.name}
                  </h2>
                </div>
              </div>

              {/* Bottom Structured AECO Editorial Details (~44% height) */}
              <div className="flex flex-col justify-between gap-2 rounded-lg bg-[#160818]/85 p-[clamp(0.7rem,1.2cqw,1.1rem)] ring-1 ring-white/[0.09] shrink-0">
                {/* Concise Mechanism Summary */}
                <p
                  className="text-white/90 leading-snug"
                  style={{ fontSize: 'clamp(0.68rem, 0.88cqw, 0.84rem)' }}
                >
                  {activeFamily.summary}
                </p>

                {/* 3 Clean Structured Columns (Input | AECO Application | Tools & Key Takeaway) */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 border-t border-white/[0.09] pt-2">
                  <div>
                    <span
                      className="block font-mono uppercase tracking-[0.1em] text-white/45"
                      style={{ fontSize: 'clamp(0.5rem, 0.64cqw, 0.6rem)' }}
                    >
                      Qué recibe / Entrada
                    </span>
                    <p
                      className="mt-0.5 text-white/85 leading-snug"
                      style={{ fontSize: 'clamp(0.62rem, 0.78cqw, 0.74rem)' }}
                    >
                      {activeFamily.inputType}
                    </p>
                  </div>

                  <div className="sm:border-l sm:border-white/[0.08] sm:pl-3">
                    <span
                      className="block font-mono uppercase tracking-[0.1em] text-[#FF8438]"
                      style={{ fontSize: 'clamp(0.5rem, 0.64cqw, 0.6rem)' }}
                    >
                      Uso clave en AECO
                    </span>
                    <p
                      className="mt-0.5 text-white/95 font-medium leading-snug"
                      style={{ fontSize: 'clamp(0.62rem, 0.78cqw, 0.74rem)' }}
                    >
                      {activeFamily.aecoUseCase}
                    </p>
                  </div>

                  <div className="sm:border-l sm:border-white/[0.08] sm:pl-3">
                    <span
                      className="block font-mono uppercase tracking-[0.1em] text-white/45"
                      style={{ fontSize: 'clamp(0.5rem, 0.64cqw, 0.6rem)' }}
                    >
                      Tecnologías / Ejemplos
                    </span>
                    <p
                      className="mt-0.5 text-white/85 leading-snug"
                      style={{ fontSize: 'clamp(0.62rem, 0.78cqw, 0.74rem)' }}
                    >
                      {activeFamily.toolsAndKeyNote}
                    </p>
                  </div>
                </div>

                {/* Crucial Distinction Callout */}
                <div className="flex items-center gap-2 border-t border-white/[0.07] pt-1.5">
                  <GitBranch
                    className="h-3.5 w-3.5 text-[#E13B82] shrink-0"
                    aria-hidden="true"
                  />
                  <span
                    className="font-sans text-white/85"
                    style={{ fontSize: 'clamp(0.62rem, 0.78cqw, 0.74rem)' }}
                  >
                    <strong className="text-[#FF964F] font-semibold">Criterio clave:</strong>{' '}
                    {activeFamily.cautionOrStrength}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* PANORAMIC MAP OF ALL 7 FAMILIES (4 + 3 Visual Bento Grid) */
          <div className="grid flex-1 min-h-0 grid-cols-2 md:grid-cols-4 gap-2.5 items-stretch">
            {AI_FAMILIES.map((family, idx) => {
              const IconComp = FAMILY_ICONS[family.icon];
              const isLast = idx === 6;

              return (
                <button
                  key={family.id}
                  type="button"
                  onClick={() => {
                    selectFamily(idx);
                    setViewMode('spotlight');
                  }}
                  className={`group relative flex flex-col justify-between overflow-hidden rounded-lg bg-[#150717]/85 text-left ring-1 ring-white/[0.1] hover:ring-[#FF7B33] transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF5719] ${
                    isLast ? 'col-span-2 md:col-span-2' : ''
                  }`}
                >
                  {/* Visual Thumbnail Strip */}
                  <div className="relative h-[54%] min-h-[5.5rem] w-full overflow-hidden bg-[#0B040D]">
                    {family.imagePath && !failedImages[family.id] ? (
                      <img
                        src={family.imagePath}
                        alt={family.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() => markImageFailed(family.id)}
                        className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <NeuroSymbolicDiagram compact />
                    )}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#150717] via-transparent to-black/30"
                    />
                    <span
                      className="absolute top-2 left-2 flex h-7 w-7 items-center justify-center rounded-md bg-[#120614]/85 backdrop-blur-sm ring-1 ring-white/15"
                      style={{ color: family.accentHex }}
                    >
                      <IconComp className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span className="absolute top-2 right-2 font-mono text-[10px] font-semibold tabular-nums text-white/75 bg-[#120614]/75 px-1.5 py-0.5 rounded">
                      {family.index}
                    </span>
                  </div>

                  {/* Card Copy */}
                  <div className="flex flex-1 flex-col justify-between p-2.5">
                    <div>
                      <h3
                        className="font-display font-bold italic uppercase text-white leading-tight"
                        style={{ fontSize: 'clamp(0.84rem, 1.15cqw, 1.08rem)' }}
                      >
                        {family.shortName}
                      </h3>
                      <p
                        className="mt-1 text-white/75 leading-snug line-clamp-2"
                        style={{ fontSize: 'clamp(0.6rem, 0.76cqw, 0.72rem)' }}
                      >
                        {family.aecoUseCase}
                      </p>
                    </div>
                    <span
                      className="mt-1.5 font-mono text-[#FF8438] truncate"
                      style={{ fontSize: 'clamp(0.52rem, 0.66cqw, 0.62rem)' }}
                    >
                      {family.toolsAndKeyNote}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
