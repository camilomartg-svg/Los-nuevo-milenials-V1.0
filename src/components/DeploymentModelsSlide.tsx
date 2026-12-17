import React, { useCallback, useEffect, useState } from 'react';
import {
  AlertTriangle,
  Check,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Columns4,
  Cpu,
  Layers,
  Server,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react';
import { TediLogo } from './TediLogo';
import {
  DEPLOYMENT_MODELS,
  DeploymentIconKey,
} from '../data/deploymentModels';

type ViewMode = 'explore' | 'compare';

const MODEL_ICONS: Record<
  DeploymentIconKey,
  React.FC<{ className?: string }>
> = {
  cloud: Cloud,
  onpremise: Server,
  edge: Cpu,
  hybrid: Layers,
};

export const DeploymentModelsSlide: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>('explore');
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const activeModel = DEPLOYMENT_MODELS[selectedIndex];
  const ActiveIcon = MODEL_ICONS[activeModel.icon];

  const selectModel = useCallback((idx: number) => {
    const bounded = Math.max(0, Math.min(DEPLOYMENT_MODELS.length - 1, idx));
    setSelectedIndex(bounded);
  }, []);

  // Keyboard shortcuts: 1-4 select model, Up/Down cycle models, C toggles 4-column comparison
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        event.target instanceof HTMLInputElement ||
        event.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      if (event.key >= '1' && event.key <= '4') {
        selectModel(Number(event.key) - 1);
        setViewMode('explore');
      } else if (event.key === 'ArrowDown') {
        event.preventDefault();
        selectModel((selectedIndex + 1) % DEPLOYMENT_MODELS.length);
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        selectModel(
          (selectedIndex - 1 + DEPLOYMENT_MODELS.length) %
            DEPLOYMENT_MODELS.length
        );
      } else if (event.key.toLowerCase() === 'c') {
        event.preventDefault();
        setViewMode((prev) => (prev === 'explore' ? 'compare' : 'explore'));
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectModel, selectedIndex]);

  const markImageFailed = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      aria-label="Modelos de despliegue de Inteligencia Artificial: Cloud, On-Premise, Edge AI e Híbrido"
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
          padding:
            'clamp(0.68rem, 1.65cqw, 1.45rem) clamp(1.15rem, 3.2cqw, 2.9rem)',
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
                  Modelos de Despliegue de IA
                </h1>
                <span
                  className="hidden lg:inline font-sans text-white/65 whitespace-nowrap"
                  style={{ fontSize: 'clamp(0.66rem, 0.86cqw, 0.82rem)' }}
                >
                  Dónde corre el modelo: privacidad, latencia, potencia e inversión
                </span>
              </div>
            </div>
          </div>

          {/* Interactive View Switcher (Explorar modelo | Comparar los 4) */}
          <div
            role="tablist"
            aria-label="Modo de vista de modelos de despliegue"
            className="inline-flex items-center rounded-lg bg-white/[0.05] p-0.5 ring-1 ring-white/12 shrink-0"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'explore'}
              onClick={() => setViewMode('explore')}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-sans font-medium transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF5719] ${
                viewMode === 'explore'
                  ? 'bg-gradient-to-r from-[#FF5719] to-[#E13B82] text-white shadow-sm'
                  : 'text-white/70 hover:text-white'
              }`}
              style={{ fontSize: 'clamp(0.62rem, 0.8cqw, 0.76rem)' }}
            >
              <SlidersHorizontal
                className="h-3.5 w-3.5 shrink-0"
                aria-hidden="true"
              />
              <span>Explorar modelo</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'compare'}
              onClick={() => setViewMode('compare')}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-sans font-medium transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF5719] ${
                viewMode === 'compare'
                  ? 'bg-gradient-to-r from-[#FF5719] to-[#E13B82] text-white shadow-sm'
                  : 'text-white/70 hover:text-white'
              }`}
              style={{ fontSize: 'clamp(0.62rem, 0.8cqw, 0.76rem)' }}
            >
              <Columns4 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Comparar los 4</span>
            </button>
          </div>
        </header>

        {/* BAND 2: MAIN INTERACTIVE STAGE */}
        {viewMode === 'explore' ? (
          <div className="flex flex-1 min-h-0 flex-col gap-[clamp(0.5rem,0.95cqw,0.85rem)]">
            {/* Horizontal 4-Model Selector Strip */}
            <nav
              aria-label="Seleccionar modelo de despliegue"
              className="grid grid-cols-2 lg:grid-cols-4 gap-2 shrink-0"
            >
              {DEPLOYMENT_MODELS.map((model, idx) => {
                const IconComp = MODEL_ICONS[model.icon];
                const isSelected = idx === selectedIndex;

                return (
                  <button
                    key={model.id}
                    type="button"
                    onClick={() => selectModel(idx)}
                    className={`group flex items-center gap-2.5 rounded-lg px-3 py-2 text-left transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF5719] ${
                      isSelected
                        ? 'bg-white/[0.11] ring-1 ring-[#FF7B33] shadow-[0_0_20px_rgba(255,87,25,0.2)]'
                        : 'bg-[#150717]/75 hover:bg-white/[0.06] ring-1 ring-white/[0.08]'
                    }`}
                  >
                    <span
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md transition-colors"
                      style={{
                        backgroundColor: isSelected
                          ? `${model.accentHex}30`
                          : 'rgba(255,255,255,0.05)',
                        color: isSelected ? '#FF964F' : model.accentHex,
                      }}
                    >
                      <IconComp className="h-4 w-4" aria-hidden="true" />
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline gap-1.5">
                        <span
                          className="font-mono text-[10px] font-semibold tabular-nums shrink-0"
                          style={{
                            color: isSelected
                              ? '#FF8438'
                              : 'rgba(255,255,255,0.4)',
                          }}
                        >
                          {model.index}
                        </span>
                        <span
                          className={`font-sans font-semibold truncate ${
                            isSelected ? 'text-white' : 'text-white/85'
                          }`}
                          style={{
                            fontSize: 'clamp(0.72rem, 0.92cqw, 0.88rem)',
                          }}
                        >
                          {model.shortName}
                        </span>
                      </div>
                      <div
                        className="truncate text-white/55"
                        style={{
                          fontSize: 'clamp(0.56rem, 0.7cqw, 0.66rem)',
                        }}
                      >
                        {model.subtitle}
                      </div>
                    </div>
                  </button>
                );
              })}
            </nav>

            {/* Split Focus Stage (7 cols Visual + Mechanism | 5 cols Trade-off Profile + Pros/Cons) */}
            <div className="grid flex-1 min-h-0 grid-cols-1 lg:grid-cols-12 gap-[clamp(0.65rem,1.25cqw,1.15rem)] items-stretch">
              {/* LEFT 7 COLS: Hero Visual + Core Mechanism & AECO Guidance */}
              <div className="lg:col-span-7 flex flex-col gap-[clamp(0.5rem,0.9cqw,0.8rem)] min-h-0">
                {/* 16:9 Architectural Visual Frame */}
                <div className="relative flex-1 min-h-[11rem] w-full overflow-hidden rounded-lg bg-[#0B040D] ring-1 ring-white/[0.12]">
                  {!failedImages[activeModel.id] ? (
                    <img
                      src={activeModel.imagePath}
                      alt={activeModel.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() => markImageFailed(activeModel.id)}
                      className="h-full w-full object-cover object-center transition-transform duration-300"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#20091E] via-[#130614] to-[#260D12]">
                      <ActiveIcon
                        className="h-16 w-16 text-[#FF7B33]/60"
                        aria-hidden="true"
                      />
                    </div>
                  )}

                  {/* Measured Contrast Scrim */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(11,4,13,0.48) 0%, transparent 28%, rgba(11,4,13,0.38) 60%, rgba(11,4,13,0.94) 100%)',
                    }}
                  />

                  {/* Top-Right Compact Prev/Next Stepper */}
                  <div className="absolute top-3 right-3 z-20 flex items-center gap-1 rounded-md bg-[#120614]/80 p-1 backdrop-blur-md ring-1 ring-white/15">
                    <button
                      type="button"
                      onClick={() =>
                        selectModel(
                          (selectedIndex - 1 + DEPLOYMENT_MODELS.length) %
                            DEPLOYMENT_MODELS.length
                        )
                      }
                      aria-label="Modelo anterior"
                      className="flex h-6 w-6 items-center justify-center rounded text-white/80 hover:bg-white/12 hover:text-white transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <span className="px-1.5 font-mono text-[10px] tabular-nums text-white/75">
                      {activeModel.index} / 04
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        selectModel(
                          (selectedIndex + 1) % DEPLOYMENT_MODELS.length
                        )
                      }
                      aria-label="Siguiente modelo"
                      className="flex h-6 w-6 items-center justify-center rounded text-white/80 hover:bg-white/12 hover:text-white transition-colors cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>

                  {/* Bottom-Left Overlaid Headline */}
                  <div className="absolute bottom-3 left-4 right-4 z-20">
                    <span
                      className="block font-mono font-semibold uppercase tracking-[0.14em]"
                      style={{
                        color: activeModel.accentHex,
                        fontSize: 'clamp(0.56rem, 0.72cqw, 0.68rem)',
                      }}
                    >
                      Despliegue {activeModel.index} · {activeModel.whereItRuns}
                    </span>
                    <h2
                      className="mt-0.5 font-display font-extrabold italic uppercase leading-none text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)]"
                      style={{ fontSize: 'clamp(1.3rem, 2.15cqw, 2.05rem)' }}
                    >
                      {activeModel.name}
                    </h2>
                  </div>
                </div>

                {/* Editorial Mechanism + AECO Guidance Panel */}
                <div className="flex flex-col justify-between gap-2 rounded-lg bg-[#160818]/85 p-[clamp(0.7rem,1.15cqw,1.05rem)] ring-1 ring-white/[0.09] shrink-0">
                  <p
                    className="text-white/90 leading-snug"
                    style={{ fontSize: 'clamp(0.68rem, 0.88cqw, 0.84rem)' }}
                  >
                    {activeModel.summary}
                  </p>

                  <div className="flex items-start gap-2 border-t border-white/[0.08] pt-2">
                    <ShieldCheck
                      className="mt-0.5 h-3.5 w-3.5 text-[#FF8438] shrink-0"
                      aria-hidden="true"
                    />
                    <p
                      className="text-white/85 leading-snug"
                      style={{ fontSize: 'clamp(0.62rem, 0.78cqw, 0.74rem)' }}
                    >
                      <strong className="font-semibold text-[#FF964F]">
                        Cuándo usarlo en AECO:
                      </strong>{' '}
                      {activeModel.aecoGuidance}
                    </p>
                  </div>
                </div>
              </div>

              {/* RIGHT 5 COLS: Live Trade-Off Profile Bars + Ventajas vs. Trade-offs */}
              <div className="lg:col-span-5 flex flex-col justify-between gap-[clamp(0.5rem,0.9cqw,0.8rem)] min-h-0">
                {/* 4 Animated Trade-Off Profile Meters */}
                <div className="flex flex-col justify-between gap-2.5 rounded-lg bg-[#160818]/85 p-[clamp(0.75rem,1.2cqw,1.1rem)] ring-1 ring-white/[0.09]">
                  <div className="flex items-baseline justify-between border-b border-white/[0.08] pb-1.5">
                    <span
                      className="font-mono uppercase tracking-[0.12em] text-white/55"
                      style={{ fontSize: 'clamp(0.54rem, 0.68cqw, 0.64rem)' }}
                    >
                      Perfil técnico comparativo
                    </span>
                    <span
                      className="font-mono text-[#FF8438] tabular-nums"
                      style={{ fontSize: 'clamp(0.54rem, 0.68cqw, 0.64rem)' }}
                    >
                      {activeModel.shortName}
                    </span>
                  </div>

                  <div className="flex flex-col gap-2.5">
                    {activeModel.metrics.map((metric) => (
                      <div key={metric.id} className="flex flex-col gap-1">
                        <div className="flex items-baseline justify-between gap-2">
                          <span
                            className="font-sans font-medium text-white/90"
                            style={{
                              fontSize: 'clamp(0.64rem, 0.8cqw, 0.76rem)',
                            }}
                          >
                            {metric.label}
                          </span>
                          <span
                            className="font-mono text-white/70 tabular-nums text-right"
                            style={{
                              fontSize: 'clamp(0.56rem, 0.7cqw, 0.66rem)',
                            }}
                          >
                            {metric.qualitative}
                          </span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.08]">
                          <div
                            className="h-full rounded-full transition-all duration-300 ease-out"
                            style={{
                              width: `${metric.score}%`,
                              background: `linear-gradient(90deg, ${metric.accentHex} 0%, #FF964F 100%)`,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Ventajas vs. Trade-offs + Entorno */}
                <div className="flex flex-1 flex-col justify-between gap-2.5 rounded-lg bg-[#160818]/85 p-[clamp(0.75rem,1.2cqw,1.1rem)] ring-1 ring-white/[0.09] min-h-0">
                  {/* Ventajas clave */}
                  <div>
                    <span
                      className="block font-mono uppercase tracking-[0.12em] text-[#FF8438]"
                      style={{ fontSize: 'clamp(0.54rem, 0.68cqw, 0.64rem)' }}
                    >
                      Ventajas clave
                    </span>
                    <ul className="mt-1.5 space-y-1">
                      {activeModel.strengths.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-white/90 leading-snug"
                          style={{
                            fontSize: 'clamp(0.62rem, 0.78cqw, 0.74rem)',
                          }}
                        >
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 text-[#FF8438] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Consideraciones / Trade-offs */}
                  <div className="border-t border-white/[0.08] pt-2">
                    <span
                      className="block font-mono uppercase tracking-[0.12em] text-[#E13B82]"
                      style={{ fontSize: 'clamp(0.54rem, 0.68cqw, 0.64rem)' }}
                    >
                      Consideraciones y trade-offs
                    </span>
                    <ul className="mt-1.5 space-y-1">
                      {activeModel.tradeoffs.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-white/80 leading-snug"
                          style={{
                            fontSize: 'clamp(0.62rem, 0.78cqw, 0.74rem)',
                          }}
                        >
                          <AlertTriangle
                            className="mt-0.5 h-3.5 w-3.5 text-[#E13B82] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Entorno / Ejemplos */}
                  <div className="border-t border-white/[0.08] pt-1.5">
                    <span
                      className="font-mono text-white/50 uppercase tracking-[0.08em]"
                      style={{ fontSize: 'clamp(0.5rem, 0.64cqw, 0.6rem)' }}
                    >
                      Ejemplos:{' '}
                    </span>
                    <span
                      className="font-sans text-white/85"
                      style={{ fontSize: 'clamp(0.58rem, 0.74cqw, 0.7rem)' }}
                    >
                      {activeModel.examples}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* 4-COLUMN EXECUTIVE COMPARISON MATRIX */
          <div className="flex flex-1 min-h-0 flex-col gap-[clamp(0.45rem,0.85cqw,0.75rem)]">
            <div className="grid flex-1 min-h-0 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 items-stretch">
              {DEPLOYMENT_MODELS.map((model, idx) => {
                const IconComp = MODEL_ICONS[model.icon];
                const isRecommended = model.id === 'hybrid';

                return (
                  <button
                    key={model.id}
                    type="button"
                    onClick={() => {
                      selectModel(idx);
                      setViewMode('explore');
                    }}
                    className={`group flex flex-col justify-between overflow-hidden rounded-lg bg-[#150717]/88 text-left transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF5719] ${
                      isRecommended
                        ? 'ring-1 ring-[#FF7B33]/80 shadow-[0_0_24px_rgba(255,87,25,0.16)] hover:ring-[#FF8438]'
                        : 'ring-1 ring-white/[0.1] hover:ring-[#FF7B33]'
                    }`}
                  >
                    {/* Visual Thumbnail */}
                    <div className="relative h-[31%] min-h-[5.5rem] w-full overflow-hidden bg-[#0B040D] shrink-0">
                      {!failedImages[model.id] ? (
                        <img
                          src={model.imagePath}
                          alt={model.imageAlt}
                          referrerPolicy="no-referrer"
                          onError={() => markImageFailed(model.id)}
                          className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#20091E] to-[#260D12]">
                          <IconComp
                            className="h-8 w-8 text-[#FF7B33]/60"
                            aria-hidden="true"
                          />
                        </div>
                      )}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#150717] via-transparent to-black/35"
                      />
                      <span
                        className="absolute top-2 left-2 flex h-7 w-7 items-center justify-center rounded-md bg-[#120614]/85 backdrop-blur-sm ring-1 ring-white/15"
                        style={{ color: model.accentHex }}
                      >
                        <IconComp className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span className="absolute top-2 right-2 font-mono text-[10px] font-semibold tabular-nums text-white/80 bg-[#120614]/75 px-1.5 py-0.5 rounded">
                        {model.index}
                      </span>
                    </div>

                    {/* Structured Card Body */}
                    <div className="flex flex-1 flex-col justify-between gap-2 p-3 min-h-0">
                      <div>
                        <h3
                          className="font-display font-extrabold italic uppercase text-white leading-tight"
                          style={{
                            fontSize: 'clamp(0.92rem, 1.25cqw, 1.18rem)',
                          }}
                        >
                          {model.shortName}
                        </h3>
                        <p
                          className="mt-0.5 text-white/60 leading-snug"
                          style={{
                            fontSize: 'clamp(0.56rem, 0.7cqw, 0.66rem)',
                          }}
                        >
                          {model.whereItRuns}
                        </p>
                      </div>

                      {/* 4 Compact Comparative Trade-Off Bars */}
                      <div className="flex flex-col gap-1.5 border-y border-white/[0.08] py-2">
                        {model.metrics.map((metric) => (
                          <div key={metric.id} className="flex flex-col gap-0.5">
                            <div className="flex items-baseline justify-between gap-1">
                              <span
                                className="text-white/75 truncate"
                                style={{
                                  fontSize: 'clamp(0.52rem, 0.66cqw, 0.62rem)',
                                }}
                              >
                                {metric.label}
                              </span>
                              <span
                                className="font-mono text-white/60 tabular-nums shrink-0"
                                style={{
                                  fontSize: 'clamp(0.48rem, 0.62cqw, 0.58rem)',
                                }}
                              >
                                {metric.qualitative.split('·')[0].trim()}
                              </span>
                            </div>
                            <div className="h-1 w-full overflow-hidden rounded-full bg-white/[0.08]">
                              <div
                                className="h-full rounded-full"
                                style={{
                                  width: `${metric.score}%`,
                                  backgroundColor: metric.accentHex,
                                }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Bottom AECO Summary */}
                      <p
                        className="text-white/85 leading-snug line-clamp-3"
                        style={{ fontSize: 'clamp(0.58rem, 0.73cqw, 0.69rem)' }}
                      >
                        <strong className="font-semibold text-[#FF964F]">
                          Ideal:
                        </strong>{' '}
                        {model.aecoGuidance}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Bottom Strategic Synthesis Strip */}
            <footer className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-[#160818]/90 px-3.5 py-2 ring-1 ring-white/[0.09] shrink-0">
              <div className="flex items-center gap-2 min-w-0">
                <Layers
                  className="h-4 w-4 text-[#FF6B2B] shrink-0"
                  aria-hidden="true"
                />
                <p
                  className="text-white/90 leading-snug"
                  style={{ fontSize: 'clamp(0.62rem, 0.8cqw, 0.76rem)' }}
                >
                  <strong className="font-semibold text-[#FF964F]">
                    Regla de oro híbrida en AECO:
                  </strong>{' '}
                  Local o Edge para lo privado, rápido y repetitivo (extracción,
                  detección en obra, reglas) → Cloud solo para consultas
                  complejas con modelos masivos.
                </p>
              </div>
              <span
                className="font-mono text-white/45 whitespace-nowrap shrink-0"
                style={{ fontSize: 'clamp(0.52rem, 0.66cqw, 0.62rem)' }}
              >
                Clic en cualquier columna para detallar
              </span>
            </footer>
          </div>
        )}
      </div>
    </section>
  );
};
