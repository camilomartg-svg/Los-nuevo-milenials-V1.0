import React, { useCallback, useEffect, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Columns4,
  Layers,
} from 'lucide-react';
import { TediLogo } from './TediLogo';
import { GenerationIllustration } from './GenerationIllustration';
import {
  CORE_DEFINITION_QUOTE,
  GENERATION_COHORTS,
} from '../data/generations';

type ViewMode = 'focus' | 'compare';
type PanelSpotlight = 'both' | 'before' | 'after';

export const GenerationsSlide: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>('focus');
  // Start focused on 002 (Nuevos Milenials Laborales) or 001? Starting on 001 lets Mtr. Martínez narrate 001 -> 002 -> 003 -> 004 in exact story order!
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [panelSpotlight, setPanelSpotlight] = useState<PanelSpotlight>('both');

  const activeCohort = GENERATION_COHORTS[selectedIndex];

  const selectCohort = useCallback((idx: number) => {
    const bounded = Math.max(0, Math.min(GENERATION_COHORTS.length - 1, idx));
    setSelectedIndex(bounded);
    setPanelSpotlight('both');
  }, []);

  const togglePanelSpotlight = (side: 'before' | 'after') => {
    setPanelSpotlight((prev) => (prev === side ? 'both' : side));
  };

  // Keyboard shortcuts: 1-4 switch cohorts, C toggles 4-column comparison view
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        event.target instanceof HTMLInputElement ||
        event.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      if (event.key >= '1' && event.key <= '4') {
        selectCohort(Number(event.key) - 1);
        setViewMode('focus');
      } else if (event.key.toLowerCase() === 'c') {
        event.preventDefault();
        setViewMode((prev) => (prev === 'focus' ? 'compare' : 'focus'));
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectCohort]);

  return (
    <section
      aria-label="Los Nuevos Milenials de la IA — Generaciones bisagra"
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

      {/* 2. Foreground Content Container (Precision 16:9 Fit) */}
      <div
        className="relative z-10 flex h-full w-full flex-col gap-[clamp(0.45rem,0.95cqw,0.85rem)]"
        style={{
          padding: 'clamp(0.68rem, 1.65cqw, 1.45rem) clamp(1.15rem, 3.2cqw, 2.9rem)',
        }}
      >
        {/* BAND 1: Slide Header + Interactive Mode Switch */}
        <header className="flex flex-wrap items-center justify-between gap-2.5 border-b border-white/[0.08] pb-[clamp(0.35rem,0.72cqw,0.65rem)] shrink-0">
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
                  Los Nuevos Milenials de la IA
                </h1>
                <span
                  className="hidden lg:inline font-sans text-white/65 whitespace-nowrap"
                  style={{ fontSize: 'clamp(0.66rem, 0.86cqw, 0.82rem)' }}
                >
                  La doble transición: antes y después en las generaciones bisagra
                </span>
              </div>
            </div>
          </div>

          {/* Segmented View Toggle (Explorar cohorte | Comparar las 4) */}
          <div
            role="tablist"
            aria-label="Modo de visualización generacional"
            className="inline-flex items-center rounded-lg bg-white/[0.05] p-0.5 ring-1 ring-white/12 shrink-0"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'focus'}
              onClick={() => setViewMode('focus')}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-sans font-medium transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF5719] ${
                viewMode === 'focus'
                  ? 'bg-gradient-to-r from-[#FF5719] to-[#E13B82] text-white shadow-sm'
                  : 'text-white/70 hover:text-white'
              }`}
              style={{ fontSize: 'clamp(0.64rem, 0.82cqw, 0.78rem)' }}
            >
              <Layers className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Explorar cohorte</span>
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
              style={{ fontSize: 'clamp(0.64rem, 0.82cqw, 0.78rem)' }}
            >
              <Columns4 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Comparar las 4</span>
            </button>
          </div>
        </header>

        {/* BAND 2: INTERACTIVE GENERATIONAL CONTINUUM (Explicitly bracketing 002 + 003 as the AI Hinge Generation) */}
        <div className="flex flex-col gap-1.5 shrink-0">
          {/* Top Bracket Label Highlighting 1997-2016 as "Generación Bisagra IA" */}
          <div
            className="hidden sm:grid grid-cols-4 gap-2 items-end font-mono tabular-nums"
            style={{ fontSize: 'clamp(0.54rem, 0.68cqw, 0.64rem)' }}
          >
            <div className="text-white/45 pl-1">Extremo Pre-IA · Oficio consolidado</div>
            <div className="col-span-2 flex items-center gap-2 text-[#FF8438] font-semibold">
              <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-r from-transparent via-[#FF6B2B]/60 to-[#FF6B2B]" />
              <span className="whitespace-nowrap uppercase tracking-[0.12em]">
                Generación Bisagra IA · Nuevos Milenials (1997–2016 · 10–29 años)
              </span>
              <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-l from-transparent via-[#FF6B2B]/60 to-[#FF6B2B]" />
            </div>
            <div className="text-right text-white/45 pr-1">Extremo Post-IA · Sin ruptura</div>
          </div>

          {/* 4 Clickable Cohort Tabs with Live "Callo Previo" Continuum Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {GENERATION_COHORTS.map((cohort, idx) => {
              const isSelected = viewMode === 'focus' && idx === selectedIndex;
              return (
                <button
                  key={cohort.id}
                  type="button"
                  onClick={() => {
                    selectCohort(idx);
                    setViewMode('focus');
                  }}
                  className={`group flex flex-col justify-between rounded-md px-3 py-2 text-left transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF5719] ${
                    isSelected
                      ? 'bg-white/[0.11] ring-1 ring-[#FF7B33] shadow-[0_0_20px_rgba(255,87,25,0.22)]'
                      : cohort.isNewMillennial
                        ? 'bg-[#FF5719]/[0.06] hover:bg-white/[0.08] ring-1 ring-[#FF6B2B]/30'
                        : 'bg-white/[0.03] hover:bg-white/[0.07] ring-1 ring-white/[0.08]'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-1.5">
                    <span
                      className="font-display font-extrabold italic leading-none"
                      style={{
                        color: isSelected ? '#FF8438' : cohort.accentHex,
                        fontSize: 'clamp(0.88rem, 1.15cqw, 1.08rem)',
                      }}
                    >
                      {cohort.code}
                    </span>
                    <span
                      className="font-mono tabular-nums text-white/55 truncate"
                      style={{ fontSize: 'clamp(0.56rem, 0.7cqw, 0.66rem)' }}
                    >
                      {cohort.yearsSpan}
                    </span>
                  </div>

                  <div
                    className="mt-0.5 font-sans font-semibold text-white truncate"
                    style={{ fontSize: 'clamp(0.7rem, 0.9cqw, 0.86rem)' }}
                  >
                    {cohort.shortTitle}
                  </div>

                  {/* Proportional "Callo profesional previo" bar */}
                  <div className="mt-1.5 flex items-center gap-2">
                    <div className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full transition-all duration-200"
                        style={{
                          width: `${cohort.preAiCalloPercent}%`,
                          backgroundColor: isSelected ? '#FF7B33' : cohort.accentHex,
                        }}
                      />
                    </div>
                    <span
                      className="text-white/55 whitespace-nowrap shrink-0"
                      style={{ fontSize: 'clamp(0.52rem, 0.64cqw, 0.6rem)' }}
                    >
                      {cohort.shockTag.split('·')[0].trim()}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* BAND 3: MAIN INTERACTIVE STAGE */}
        {viewMode === 'focus' ? (
          /* FOCUS MODE: Dramatic Before -> After Interactive Spotlight for Selected Cohort */
          <div className="flex flex-1 min-h-0 flex-col gap-[clamp(0.45rem,0.85cqw,0.75rem)]">
            {/* Cohort Metadata & Stepper Row */}
            <div className="flex flex-wrap items-center justify-between gap-2 shrink-0">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5 min-w-0">
                <span
                  className="font-display font-extrabold italic leading-none"
                  style={{
                    color: activeCohort.accentHex,
                    fontSize: 'clamp(1.45rem, 2.3cqw, 2.2rem)',
                  }}
                >
                  {activeCohort.code}
                </span>
                <h2
                  className="font-display font-extrabold italic uppercase leading-none text-white"
                  style={{ fontSize: 'clamp(1.3rem, 2.05cqw, 1.95rem)' }}
                >
                  {activeCohort.title}{' '}
                  <span className="font-normal text-white/60">({activeCohort.yearsSpan})</span>
                </h2>
                <span
                  className="font-mono tabular-nums text-white/65"
                  style={{ fontSize: 'clamp(0.6rem, 0.78cqw, 0.74rem)' }}
                >
                  {activeCohort.ageContextLabel} ·{' '}
                  <strong className="text-white/90 font-semibold">
                    {activeCohort.age2026Label}
                  </strong>
                </span>
              </div>

              {/* Cohort Prev/Next + Spotlight Reset */}
              <div className="flex items-center gap-2 shrink-0">
                {panelSpotlight !== 'both' && (
                  <button
                    type="button"
                    onClick={() => setPanelSpotlight('both')}
                    className="rounded-md bg-white/[0.07] hover:bg-white/[0.14] px-2.5 py-1 text-white/85 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    style={{ fontSize: 'clamp(0.6rem, 0.76cqw, 0.72rem)' }}
                  >
                    Ver ambos lados
                  </button>
                )}

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={selectedIndex === 0}
                    onClick={() => selectCohort(selectedIndex - 1)}
                    aria-label="Cohorte anterior"
                    className="inline-flex items-center gap-1 rounded-md bg-white/[0.06] hover:bg-white/[0.12] px-2.5 py-1 text-white/80 disabled:opacity-30 disabled:pointer-events-none transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    style={{ fontSize: 'clamp(0.62rem, 0.78cqw, 0.74rem)' }}
                  >
                    <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">Anterior</span>
                  </button>
                  <button
                    type="button"
                    disabled={selectedIndex === GENERATION_COHORTS.length - 1}
                    onClick={() => selectCohort(selectedIndex + 1)}
                    aria-label="Siguiente cohorte"
                    className="inline-flex items-center gap-1 rounded-md bg-[#FF5719]/20 hover:bg-[#FF5719]/35 px-2.5 py-1 text-[#FF9B5E] ring-1 ring-[#FF6B2B]/45 disabled:opacity-30 disabled:pointer-events-none transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    style={{ fontSize: 'clamp(0.62rem, 0.78cqw, 0.74rem)' }}
                  >
                    <span className="hidden sm:inline">Siguiente</span>
                    <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            {/* Iconic Split Transformation Bridge: ANTES ===> DESPUÉS */}
            <div className="grid flex-1 min-h-0 grid-cols-1 md:grid-cols-11 gap-3 items-stretch">
              {/* LEFT PANEL: ANTES */}
              <button
                type="button"
                onClick={() => togglePanelSpotlight('before')}
                title="Haz clic para enfocar o comparar el ANTES"
                className={`md:col-span-5 flex flex-col justify-between rounded-lg p-[clamp(0.85rem,1.5cqw,1.35rem)] text-left transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF5719] ${
                  panelSpotlight === 'after'
                    ? 'bg-[#150717]/45 ring-1 ring-white/[0.06] opacity-45 hover:opacity-80'
                    : panelSpotlight === 'before'
                      ? 'bg-[#1A091D]/95 ring-1 ring-white/40 shadow-[0_0_28px_rgba(225,59,130,0.2)]'
                      : 'bg-[#160818]/80 hover:bg-[#1B0A1E]/90 ring-1 ring-white/[0.1]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 border-b border-white/[0.09] pb-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        aria-hidden="true"
                        className="inline-block h-[2px] w-5 bg-white/50 shrink-0"
                      />
                      <span
                        className="font-sans font-bold tracking-[0.14em] uppercase text-white/90 truncate"
                        style={{ fontSize: 'clamp(0.64rem, 0.84cqw, 0.8rem)' }}
                      >
                        Antes · {activeCohort.before.heading}
                      </span>
                    </div>
                    <span
                      className="font-mono text-white/40 uppercase shrink-0"
                      style={{ fontSize: 'clamp(0.54rem, 0.68cqw, 0.64rem)' }}
                    >
                      Base previa
                    </span>
                  </div>

                  <ul className="mt-[clamp(0.65rem,1.2cqw,1.05rem)] space-y-[clamp(0.45rem,0.85cqw,0.75rem)]">
                    {activeCohort.before.bullets.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-white/85 leading-snug"
                        style={{ fontSize: 'clamp(0.72rem, 0.96cqw, 0.92rem)' }}
                      >
                        <span
                          aria-hidden="true"
                          className="mt-[0.45em] h-1.5 w-1.5 shrink-0 rounded-full bg-white/45"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bespoke Technical Illustration */}
                <div className="mt-2 flex items-end justify-between gap-3 pt-2 border-t border-white/[0.06]">
                  <span
                    className="font-mono text-white/45"
                    style={{ fontSize: 'clamp(0.54rem, 0.68cqw, 0.64rem)' }}
                  >
                    Clic para enfocar esta fase
                  </span>
                  <GenerationIllustration
                    kind={activeCohort.before.illustration}
                    accent="#C4458B"
                    className="h-[clamp(2.8rem,4.8cqw,4.1rem)] w-[clamp(5.1rem,8.6cqw,7.4rem)]"
                  />
                </div>
              </button>

              {/* CENTER TRANSITION CONNECTOR */}
              <div
                aria-hidden="true"
                className="hidden md:flex md:col-span-1 flex-col items-center justify-center gap-2 text-center"
              >
                <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/45">
                  Antes
                </span>
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#FF5719] to-[#E13B82] text-white shadow-[0_0_24px_rgba(255,87,25,0.45)]">
                  <ArrowRight className="h-4 w-4" />
                </div>
                <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#FF8438] leading-tight">
                  Después
                  <br />
                  <span className="text-white/50 text-[8px]">Adaptación</span>
                </span>
                <div className="mt-1 font-mono text-[9px] tabular-nums text-white/50 leading-tight px-1">
                  {activeCohort.transitionYearLabel.split('·')[0].trim()}
                </div>
              </div>

              {/* RIGHT PANEL: DESPUÉS (ADAPTACIÓN A LA IA) */}
              <button
                type="button"
                onClick={() => togglePanelSpotlight('after')}
                title="Haz clic para enfocar o comparar el DESPUÉS"
                className={`md:col-span-5 flex flex-col justify-between rounded-lg p-[clamp(0.85rem,1.5cqw,1.35rem)] text-left transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF5719] ${
                  panelSpotlight === 'before'
                    ? 'bg-[#1D0914]/45 ring-1 ring-white/[0.06] opacity-45 hover:opacity-80'
                    : panelSpotlight === 'after'
                      ? 'bg-[#230B16]/95 ring-1 ring-[#FF8438] shadow-[0_0_32px_rgba(255,87,25,0.28)]'
                      : 'bg-[#1D0A15]/85 hover:bg-[#230C18]/95 ring-1 ring-[#FF6B2B]/40'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 border-b border-white/[0.1] pb-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        aria-hidden="true"
                        className="inline-block h-[2px] w-5 bg-gradient-to-r from-[#FF5719] to-[#E13B82] shrink-0"
                      />
                      <span
                        className="font-sans font-bold tracking-[0.14em] uppercase text-[#FF8438] truncate"
                        style={{ fontSize: 'clamp(0.64rem, 0.84cqw, 0.8rem)' }}
                      >
                        Después · {activeCohort.after.heading}
                      </span>
                    </div>
                    <span
                      className="font-mono text-[#FF8438]/80 uppercase shrink-0"
                      style={{ fontSize: 'clamp(0.54rem, 0.68cqw, 0.64rem)' }}
                    >
                      {activeCohort.shockTag.split('·')[0].trim()}
                    </span>
                  </div>

                  <ul className="mt-[clamp(0.65rem,1.2cqw,1.05rem)] space-y-[clamp(0.45rem,0.85cqw,0.75rem)]">
                    {activeCohort.after.bullets.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-white/90 leading-snug"
                        style={{ fontSize: 'clamp(0.72rem, 0.96cqw, 0.92rem)' }}
                      >
                        <span
                          aria-hidden="true"
                          className="mt-[0.45em] h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF6B2B]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                    {/* Highlighted Challenge Line */}
                    <li
                      className="flex items-start gap-2.5 rounded-md bg-[#FF5719]/12 px-2.5 py-1.5 text-white ring-1 ring-[#FF6B2B]/35 leading-snug"
                      style={{ fontSize: 'clamp(0.7rem, 0.94cqw, 0.9rem)' }}
                    >
                      <span className="font-semibold text-[#FF8438] shrink-0">Reto:</span>
                      <span>{activeCohort.after.challengeLine}</span>
                    </li>
                  </ul>
                </div>

                {/* Bespoke Technical Illustration */}
                <div className="mt-2 flex items-end justify-between gap-3 pt-2 border-t border-white/[0.08]">
                  <span
                    className="font-mono text-white/50"
                    style={{ fontSize: 'clamp(0.54rem, 0.68cqw, 0.64rem)' }}
                  >
                    {activeCohort.transitionYearLabel}
                  </span>
                  <GenerationIllustration
                    kind={activeCohort.after.illustration}
                    accent={activeCohort.accentHex}
                    className="h-[clamp(2.8rem,4.8cqw,4.1rem)] w-[clamp(5.1rem,8.6cqw,7.4rem)]"
                  />
                </div>
              </button>
            </div>
          </div>
        ) : (
          /* COMPARE MODE: 4-Column Executive Matrix Showing the Hinge Generation vs Both Extremes */
          <div className="grid flex-1 min-h-0 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 items-stretch">
            {GENERATION_COHORTS.map((cohort, idx) => (
              <button
                key={cohort.id}
                type="button"
                onClick={() => {
                  selectCohort(idx);
                  setViewMode('focus');
                }}
                className={`group flex flex-col justify-between rounded-lg p-[clamp(0.7rem,1.2cqw,1.05rem)] text-left transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF5719] ${
                  cohort.isNewMillennial
                    ? 'bg-[#200A16]/90 hover:bg-[#270D1B] ring-1 ring-[#FF6B2B]/55'
                    : 'bg-[#150717]/80 hover:bg-white/[0.07] ring-1 ring-white/[0.1]'
                }`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <span
                      className="font-display font-extrabold italic leading-none"
                      style={{
                        color: cohort.accentHex,
                        fontSize: 'clamp(1.15rem, 1.7cqw, 1.6rem)',
                      }}
                    >
                      {cohort.code}
                    </span>
                    <span
                      className="font-mono tabular-nums text-white/55"
                      style={{ fontSize: 'clamp(0.56rem, 0.7cqw, 0.66rem)' }}
                    >
                      {cohort.yearsSpan}
                    </span>
                  </div>

                  <h3
                    className="mt-1 font-display font-bold italic uppercase text-white leading-tight"
                    style={{ fontSize: 'clamp(0.95rem, 1.3cqw, 1.22rem)' }}
                  >
                    {cohort.title}
                  </h3>
                  <p
                    className="mt-0.5 font-mono tabular-nums text-white/60"
                    style={{ fontSize: 'clamp(0.54rem, 0.68cqw, 0.64rem)' }}
                  >
                    {cohort.age2026Label} · {cohort.shockTag.split('·')[0].trim()}
                  </p>

                  {/* Artwork pair */}
                  <div className="my-2.5 flex items-center justify-center rounded bg-black/25 py-1.5 ring-1 ring-white/[0.06]">
                    <GenerationIllustration
                      kind={cohort.after.illustration}
                      accent={cohort.accentHex}
                      className="h-[clamp(2.4rem,4cqw,3.4rem)] w-[clamp(4.4rem,7.2cqw,6.2rem)]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <div>
                      <span
                        className="block font-mono uppercase text-white/45"
                        style={{ fontSize: 'clamp(0.5rem, 0.62cqw, 0.58rem)' }}
                      >
                        Antes
                      </span>
                      <p
                        className="text-white/80 leading-snug"
                        style={{ fontSize: 'clamp(0.62rem, 0.78cqw, 0.74rem)' }}
                      >
                        {cohort.comparisonSummary.beforeShort}
                      </p>
                    </div>
                    <div>
                      <span
                        className="block font-mono uppercase text-[#FF8438]"
                        style={{ fontSize: 'clamp(0.5rem, 0.62cqw, 0.58rem)' }}
                      >
                        Después · IA
                      </span>
                      <p
                        className="text-white/90 leading-snug"
                        style={{ fontSize: 'clamp(0.62rem, 0.78cqw, 0.74rem)' }}
                      >
                        {cohort.comparisonSummary.afterShort}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Bottom Callo Gauge */}
                <div className="mt-2.5 border-t border-white/[0.08] pt-2">
                  <div
                    className="flex items-center justify-between font-mono text-white/55"
                    style={{ fontSize: 'clamp(0.52rem, 0.64cqw, 0.6rem)' }}
                  >
                    <span>&ldquo;Callo&rdquo; previo a IA</span>
                    <span className="tabular-nums text-white/85">
                      {cohort.preAiCalloPercent}%
                    </span>
                  </div>
                  <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${cohort.preAiCalloPercent}%`,
                        backgroundColor: cohort.accentHex,
                      }}
                    />
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* BAND 4: FACTOR CLAVE ("EL CALLO") & CORE ONE-SENTENCE THESIS */}
        <footer className="shrink-0 rounded-lg bg-white/[0.045] px-3.5 py-2 ring-1 ring-white/[0.09]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="min-w-0 flex-1">
              <span
                className="font-sans font-semibold text-[#FF8438]"
                style={{ fontSize: 'clamp(0.64rem, 0.82cqw, 0.78rem)' }}
              >
                El factor clave ({activeCohort.shortTitle}):{' '}
              </span>
              <span
                className="font-sans text-white/90"
                style={{ fontSize: 'clamp(0.64rem, 0.82cqw, 0.78rem)' }}
              >
                {viewMode === 'focus' ? activeCohort.calloSummary : CORE_DEFINITION_QUOTE}
              </span>
            </div>

            {viewMode === 'focus' && (
              <span
                className="hidden xl:inline font-sans italic text-white/55 shrink-0 max-w-[44ch] truncate"
                title={CORE_DEFINITION_QUOTE}
                style={{ fontSize: 'clamp(0.58rem, 0.72cqw, 0.68rem)' }}
              >
                &ldquo;Conocen el mundo pre-IA, pero la revolución los alcanzó antes de consolidar su oficio.&rdquo;
              </span>
            )}
          </div>
        </footer>
      </div>
    </section>
  );
};
