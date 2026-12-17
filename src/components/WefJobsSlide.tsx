import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Layers, ShieldAlert, TrendingUp } from 'lucide-react';
import { TediLogo } from './TediLogo';

type FocusSection = 'all' | 'balance' | 'skills' | 'strategy';

interface InsightItem {
  id: string;
  label: string;
  takeaway: string;
}

const INSIGHTS: Record<FocusSection, InsightItem> = {
  all: {
    id: 'all',
    label: 'Lectura clave WEF 2027–2032',
    takeaway:
      'Más empleos creados (+217 M) que desplazados (-128 M), pero la rotación exige reconversiones más complejas y liderazgo activo en formación.',
  },
  balance: {
    id: 'balance',
    label: 'Balance neto (+89 M) y riesgo (1 de 7)',
    takeaway:
      'El saldo neto crece frente a la proyección de 2030 (+78 M → +89 M), pero la transición no es automática: 1 de cada 7 trabajadores corre riesgo de rezago.',
  },
  skills: {
    id: 'skills',
    label: 'Transiciones y habilidades híbridas',
    takeaway:
      '6 de cada 10 transiciones obligan a cambiar de familia profesional y más de la mitad exigen 3+ grupos de habilidades: auge de roles de verificación y coordinación de IA.',
  },
  strategy: {
    id: 'strategy',
    label: 'Brecha empresarial de 24 puntos',
    takeaway:
      'El 53 % de las empresas teme perder cualificaciones, pero solo el 29 % actúa de forma activa — una ventaja enorme para quienes rediseñen flujos con IA hoy.',
  },
};

interface DonutMetric {
  id: string;
  value: number;
  displayValue: string;
  label: string;
  sublabel: string;
  color: string;
  insight: string;
}

const TRANSITION_METRICS: DonutMetric[] = [
  {
    id: 'family-switch',
    value: 60,
    displayValue: '60%',
    label: 'Cambian de familia profesional',
    sublabel: 'Al migrar a puestos emergentes',
    color: '#FF5719',
    insight:
      'El 60 % de los movimientos hacia puestos emergentes obligan a cruzar a otra familia profesional.',
  },
  {
    id: 'multi-skill',
    value: 54,
    displayValue: '>50%',
    label: 'Exigen 3+ grupos de habilidades',
    sublabel: 'Coordinación y verificación de IA',
    color: '#FF8438',
    insight:
      'Más de la mitad de los trabajos en auge combinan 3 o más grupos de habilidades, impulsando roles de verificación de IA.',
  },
  {
    id: 'declining-lost',
    value: 44,
    displayValue: '44%',
    label: 'De puestos en declive se pierden',
    sublabel: 'Sin reconversión directa en el rol',
    color: '#E13B82',
    insight:
      'El 44 % de los empleos en declive desaparecen definitivamente si no se rediseñan las rutas de reconversión.',
  },
];

interface StrategyMetric {
  id: string;
  value: number;
  label: string;
  accent: string;
  isHighlight?: boolean;
  insight: string;
}

const STRATEGY_METRICS: StrategyMetric[] = [
  {
    id: 'fear-skills',
    value: 53,
    label: 'Teme perder cualificaciones',
    accent: '#E13B82',
    insight:
      'Más de la mitad de los empleadores (53 %) reconoce el riesgo de erosión de habilidades en sus equipos.',
  },
  {
    id: 'act-actively',
    value: 29,
    label: 'Lo combate activamente',
    accent: '#FF8438',
    insight:
      'Solo el 29 % toma medidas activas: existe una brecha de inacción de 24 puntos frente al temor declarado.',
  },
  {
    id: 'redesign-ai',
    value: 26,
    label: 'Rediseña flujos con IA',
    accent: '#FF5719',
    isHighlight: true,
    insight:
      'El 26 % de las compañías apuesta por rediseñar procesos completos con IA para elevar productividad.',
  },
  {
    id: 'fast-roi',
    value: 14,
    label: 'ROI de formación en < 3 meses',
    accent: '#C4458B',
    insight:
      'Solo el 14 % espera retorno inmediato en formación (< 3 meses), evidenciando que capacitar requiere visión estratégica.',
  },
];

const DonutGauge: React.FC<{
  percent: number;
  displayValue: string;
  color: string;
  active: boolean;
}> = ({ percent, displayValue, color, active }) => {
  const radius = 26;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - percent / 100);

  return (
    <svg
      viewBox="0 0 68 68"
      className="h-[clamp(3.2rem,5.2cqw,4.6rem)] w-[clamp(3.2rem,5.2cqw,4.6rem)] shrink-0"
      aria-hidden="true"
    >
      <circle
        cx="34"
        cy="34"
        r={radius}
        fill="none"
        stroke="rgba(255,255,255,0.09)"
        strokeWidth="5.5"
      />
      <circle
        cx="34"
        cy="34"
        r={radius}
        fill="none"
        stroke={color}
        strokeWidth={active ? '6.5' : '5.5'}
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={dashOffset}
        transform="rotate(-90 34 34)"
        style={{
          filter: active ? `drop-shadow(0 0 8px ${color})` : undefined,
          transition: 'stroke-dashoffset 220ms ease, stroke-width 150ms ease',
        }}
      />
      <text
        x="34"
        y="38"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="14.5"
        fontWeight="700"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        {displayValue}
      </text>
    </svg>
  );
};

export const WefJobsSlide: React.FC = () => {
  const [focusSection, setFocusSection] = useState<FocusSection>('all');
  const [showCompare2030, setShowCompare2030] = useState<boolean>(true);
  const [hoveredInsight, setHoveredInsight] = useState<{
    label: string;
    takeaway: string;
  } | null>(null);

  const toggleSection = (section: Exclude<FocusSection, 'all'>) => {
    setFocusSection((prev) => (prev === section ? 'all' : section));
  };

  // Keyboard shortcuts: 1-4 toggle focus lenses, C toggles 2030 vs 2032 comparison overlay
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        event.target instanceof HTMLInputElement ||
        event.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      if (event.key === '1') setFocusSection('all');
      else if (event.key === '2') setFocusSection('balance');
      else if (event.key === '3') setFocusSection('skills');
      else if (event.key === '4') setFocusSection('strategy');
      else if (event.key.toLowerCase() === 'c') {
        event.preventDefault();
        setShowCompare2030((prev) => !prev);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const activeFooter = hoveredInsight ?? INSIGHTS[focusSection];

  const isDimmed = (section: Exclude<FocusSection, 'all'>) =>
    focusSection !== 'all' && focusSection !== section;

  // Waterfall SVG math (max scale = 240M, chart drawing area y: 20..162 -> height 142)
  const MAX_M = 240;
  const BASE_Y = 162;
  const CHART_H = 142;
  const yFor = (val: number) => BASE_Y - (val / MAX_M) * CHART_H;

  const createdTop = yFor(217);
  const createdHeight = BASE_Y - createdTop;

  // Displaced (-128M) hangs from 217M down to 89M!
  const displacedTop = createdTop;
  const netTop = yFor(89);
  const displacedHeight = netTop - displacedTop;

  const netHeight = BASE_Y - netTop;
  const prev2030Top = yFor(78);
  const prev2030Height = BASE_Y - prev2030Top;

  return (
    <section
      aria-label="Informe sobre el Futuro del Empleo 2027 — Foro Económico Mundial"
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

      {/* Subtle Framing Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[1.5%] border border-white/[0.06] rounded-[4px]"
      />

      {/* 2. Foreground Content Container */}
      <div
        className="relative z-10 flex h-full w-full flex-col gap-[clamp(0.45rem,0.95cqw,0.85rem)]"
        style={{
          padding: 'clamp(0.68rem, 1.65cqw, 1.45rem) clamp(1.15rem, 3.2cqw, 2.9rem)',
        }}
      >
        {/* BAND 1: Slide Header + Interactive Focus Tabs */}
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
                  Futuro del Empleo 2027–2032
                </h1>
                <span
                  className="hidden lg:inline font-sans text-white/70 whitespace-nowrap"
                  style={{ fontSize: 'clamp(0.66rem, 0.86cqw, 0.82rem)' }}
                >
                  Foro Económico Mundial (WEF)
                </span>
              </div>
              {/* Quiet Study Scope Metadata (Zero Pills) */}
              <div
                className="mt-0.5 flex flex-wrap items-center gap-x-2 font-mono tabular-nums text-white/50"
                style={{ fontSize: 'clamp(0.54rem, 0.7cqw, 0.66rem)' }}
              >
                <span>+1,500 empleadores</span>
                <span aria-hidden="true">·</span>
                <span>55 economías</span>
                <span aria-hidden="true">·</span>
                <span>28 sectores</span>
                <span aria-hidden="true">·</span>
                <span>+24 M trabajadores</span>
              </div>
            </div>
          </div>

          {/* Interactive Focus Switcher (Real functional tabs) */}
          <div
            role="tablist"
            aria-label="Enfocar gráfica del informe WEF"
            className="inline-flex items-center rounded-lg bg-white/[0.05] p-0.5 ring-1 ring-white/12 shrink-0"
          >
            {(
              [
                { id: 'all', label: 'Panorama' },
                { id: 'balance', label: 'Balance' },
                { id: 'skills', label: 'Habilidades' },
                { id: 'strategy', label: 'Empresas' },
              ] as { id: FocusSection; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={focusSection === tab.id}
                onClick={() => setFocusSection(tab.id)}
                className={`rounded-md px-2.5 py-1 font-sans font-medium transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF5719] ${
                  focusSection === tab.id
                    ? 'bg-gradient-to-r from-[#FF5719] to-[#E13B82] text-white shadow-sm'
                    : 'text-white/65 hover:text-white'
                }`}
                style={{ fontSize: 'clamp(0.6rem, 0.78cqw, 0.74rem)' }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </header>

        {/* BAND 2: 3-COLUMN VISUAL-FIRST DATA CHARTS GRID */}
        <div className="grid flex-1 min-h-0 grid-cols-1 lg:grid-cols-12 gap-[clamp(0.6rem,1.25cqw,1.15rem)] items-stretch">
          {/* CHART 1 (4 cols): WATERFALL GLOBAL EMPLOYMENT BALANCE + 2030 COMPARISON + 1-IN-7 PICTOGRAM */}
          <div
            onClick={() => toggleSection('balance')}
            onKeyDown={(e) => {
              if (e.key === 'Enter') toggleSection('balance');
            }}
            role="button"
            tabIndex={0}
            className={`lg:col-span-4 flex flex-col justify-between rounded-lg p-[clamp(0.75rem,1.3cqw,1.15rem)] transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF5719] ${
              isDimmed('balance')
                ? 'bg-[#150717]/45 ring-1 ring-white/[0.06] opacity-40 hover:opacity-80'
                : focusSection === 'balance'
                  ? 'bg-[#1B091D]/95 ring-1 ring-[#FF7B33] shadow-[0_0_28px_rgba(255,87,25,0.24)]'
                  : 'bg-[#160818]/80 hover:bg-[#1A091C]/90 ring-1 ring-white/[0.1]'
            }`}
          >
            {/* Card Header + 2030 Comparison Toggle */}
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-3.5 w-3.5 text-[#FF7B33] shrink-0" aria-hidden="true" />
                  <h2
                    className="font-sans font-bold uppercase tracking-[0.12em] text-white/90"
                    style={{ fontSize: 'clamp(0.62rem, 0.8cqw, 0.76rem)' }}
                  >
                    Balance Global · 2032
                  </h2>
                </div>
                <div className="mt-1 flex items-baseline gap-2">
                  <span
                    className="font-display font-extrabold italic tabular-nums text-[#FF8438] leading-none"
                    style={{ fontSize: 'clamp(1.7rem, 2.7cqw, 2.55rem)' }}
                  >
                    +89 M
                  </span>
                  <span
                    className="font-sans text-white/70"
                    style={{ fontSize: 'clamp(0.64rem, 0.82cqw, 0.78rem)' }}
                  >
                    empleos netos
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowCompare2030((prev) => !prev);
                }}
                className={`rounded px-2 py-1 font-mono tabular-nums transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  showCompare2030
                    ? 'bg-[#FF5719]/20 text-[#FF9B5E] ring-1 ring-[#FF6B2B]/50'
                    : 'bg-white/[0.06] text-white/60 hover:text-white ring-1 ring-white/10'
                }`}
                style={{ fontSize: 'clamp(0.54rem, 0.68cqw, 0.64rem)' }}
              >
                vs. 2030 (+78 M)
              </button>
            </div>

            {/* Interactive SVG Waterfall Chart (+217 M - 128 M = +89 M vs +78 M) */}
            <div className="my-auto py-1">
              <svg
                viewBox="0 0 320 192"
                className="w-full h-auto max-h-[clamp(9.5rem,17cqw,14.5rem)]"
                role="img"
                aria-label="Gráfica de cascada: 217 millones de empleos creados menos 128 millones desplazados igual a 89 millones netos para 2032, frente a 78 millones estimados para 2030"
              >
                <defs>
                  <linearGradient id="wefCreated" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FF964F" />
                    <stop offset="100%" stopColor="#FF5719" />
                  </linearGradient>
                  <linearGradient id="wefDisplaced" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#E13B82" />
                    <stop offset="100%" stopColor="#8E1956" />
                  </linearGradient>
                  <linearGradient id="wefNet" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FFB067" />
                    <stop offset="100%" stopColor="#FF6220" />
                  </linearGradient>
                </defs>

                {/* Horizontal Grid Guidelines */}
                {[0, 100, 200].map((val) => (
                  <g key={val}>
                    <line
                      x1="12"
                      y1={yFor(val)}
                      x2="308"
                      y2={yFor(val)}
                      stroke="rgba(255,255,255,0.08)"
                      strokeDasharray={val === 0 ? undefined : '3 3'}
                    />
                    {val > 0 && (
                      <text
                        x="12"
                        y={yFor(val) - 4}
                        fill="rgba(255,255,255,0.35)"
                        fontSize="9"
                        fontFamily="monospace"
                      >
                        {val}M
                      </text>
                    )}
                  </g>
                ))}

                {/* Dashed Waterfall Connectors */}
                <line
                  x1="92"
                  y1={createdTop}
                  x2="112"
                  y2={createdTop}
                  stroke="rgba(255,255,255,0.35)"
                  strokeDasharray="2 2"
                />
                <line
                  x1="170"
                  y1={netTop}
                  x2="190"
                  y2={netTop}
                  stroke="rgba(255,132,56,0.65)"
                  strokeDasharray="2 2"
                />

                {/* Bar 1: +217M Created */}
                <g
                  onMouseEnter={() =>
                    setHoveredInsight({
                      label: '+217 M empleos creados (2027–2032)',
                      takeaway:
                        'Tecnología, IA, transición energética y nuevos servicios impulsan 217 millones de nuevos puestos en los segmentos formales analizados.',
                    })
                  }
                  onMouseLeave={() => setHoveredInsight(null)}
                >
                  <rect
                    x="34"
                    y={createdTop}
                    width="58"
                    height={createdHeight}
                    rx="4"
                    fill="url(#wefCreated)"
                  />
                  <text
                    x="63"
                    y={createdTop - 6}
                    textAnchor="middle"
                    fill="#FFA154"
                    fontSize="12"
                    fontWeight="700"
                    fontFamily="monospace"
                  >
                    +217M
                  </text>
                  <text
                    x="63"
                    y="179"
                    textAnchor="middle"
                    fill="rgba(255,255,255,0.75)"
                    fontSize="10"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    Creados
                  </text>
                </g>

                {/* Bar 2: -128M Displaced (hanging from 217M down to 89M) */}
                <g
                  onMouseEnter={() =>
                    setHoveredInsight({
                      label: '-128 M empleos desplazados',
                      takeaway:
                        '128 millones de roles se contraen o transforman radicalmente por automatización y reconfiguración geoeconómica.',
                    })
                  }
                  onMouseLeave={() => setHoveredInsight(null)}
                >
                  <rect
                    x="112"
                    y={displacedTop}
                    width="58"
                    height={displacedHeight}
                    rx="4"
                    fill="url(#wefDisplaced)"
                  />
                  <text
                    x="141"
                    y={displacedTop + displacedHeight / 2 + 4}
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="11.5"
                    fontWeight="700"
                    fontFamily="monospace"
                  >
                    -128M
                  </text>
                  <text
                    x="141"
                    y="179"
                    textAnchor="middle"
                    fill="rgba(255,255,255,0.75)"
                    fontSize="10"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    Desplazados
                  </text>
                </g>

                {/* Bar 3: +89M Net Balance (2032) */}
                <g
                  onMouseEnter={() =>
                    setHoveredInsight({
                      label: 'Saldo neto 2032: +89 M (+14% vs. 2030)',
                      takeaway:
                        'Frente a los +78 M proyectados para 2030, la edición 2027 eleva el saldo neto a +89 M pero con mayor rotación y rutas más complejas.',
                    })
                  }
                  onMouseLeave={() => setHoveredInsight(null)}
                >
                  <rect
                    x="190"
                    y={netTop}
                    width="54"
                    height={netHeight}
                    rx="4"
                    fill="url(#wefNet)"
                    stroke="#FFFFFF"
                    strokeOpacity="0.45"
                    strokeWidth="1"
                  />
                  <text
                    x="217"
                    y={netTop - 6}
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="12.5"
                    fontWeight="700"
                    fontFamily="monospace"
                  >
                    +89M
                  </text>
                  <text
                    x="217"
                    y="179"
                    textAnchor="middle"
                    fill="#FF9B5E"
                    fontSize="10"
                    fontWeight="600"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    Neto 2032
                  </text>
                </g>

                {/* Optional Comparison Bar 4: +78M Previous Report (2030) */}
                {showCompare2030 && (
                  <g
                    onMouseEnter={() =>
                      setHoveredInsight({
                        label: 'Edición anterior (2030): +78 M netos',
                        takeaway:
                          'El salto de +78 M a +89 M (+11 M adicionales) viene acompañado de mayor velocidad de cambio y exigencia en habilidades.',
                      })
                    }
                    onMouseLeave={() => setHoveredInsight(null)}
                  >
                    <rect
                      x="256"
                      y={prev2030Top}
                      width="40"
                      height={prev2030Height}
                      rx="4"
                      fill="rgba(255,255,255,0.12)"
                      stroke="rgba(255,255,255,0.4)"
                      strokeDasharray="3 2"
                    />
                    <text
                      x="276"
                      y={prev2030Top - 6}
                      textAnchor="middle"
                      fill="rgba(255,255,255,0.7)"
                      fontSize="10.5"
                      fontWeight="600"
                      fontFamily="monospace"
                    >
                      +78M
                    </text>
                    <text
                      x="276"
                      y="179"
                      textAnchor="middle"
                      fill="rgba(255,255,255,0.5)"
                      fontSize="9.5"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                    >
                      Ed. 2030
                    </text>
                  </g>
                )}
              </svg>
            </div>

            {/* Pictogram Visual: 1 de cada 7 Trabajadores en Riesgo */}
            <div
              onMouseEnter={() =>
                setHoveredInsight({
                  label: 'Alerta: 1 de cada 7 trabajadores (~14.3%)',
                  takeaway:
                    'A pesar del saldo neto positivo, 1 de cada 7 trabajadores corre el riesgo real de quedarse atrás sin reconversión oportuna.',
                })
              }
              onMouseLeave={() => setHoveredInsight(null)}
              className="rounded-md bg-white/[0.04] px-3 py-2 ring-1 ring-[#E13B82]/35"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  {[0, 1, 2, 3, 4, 5, 6].map((personIdx) => {
                    const isAtRisk = personIdx === 6;
                    return (
                      <svg
                        key={personIdx}
                        viewBox="0 0 18 28"
                        className="h-[clamp(1.25rem,1.9cqw,1.7rem)] w-auto"
                      >
                        <circle
                          cx="9"
                          cy="5.5"
                          r="3.5"
                          fill={isAtRisk ? '#FF5719' : 'rgba(255,255,255,0.24)'}
                        />
                        <path
                          d="M3 25v-8a6 6 0 0 1 12 0v8H3Z"
                          fill={isAtRisk ? '#E13B82' : 'rgba(255,255,255,0.2)'}
                        />
                      </svg>
                    );
                  })}
                </div>

                <div className="text-right">
                  <div
                    className="font-display font-extrabold italic uppercase leading-none text-[#FF7B33]"
                    style={{ fontSize: 'clamp(0.95rem, 1.35cqw, 1.25rem)' }}
                  >
                    1 de cada 7
                  </div>
                  <div
                    className="text-white/65 leading-tight"
                    style={{ fontSize: 'clamp(0.56rem, 0.7cqw, 0.66rem)' }}
                  >
                    en riesgo de quedarse atrás
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CHART 2 (4 cols): TRANSITIONS & HYBRID SKILLS (3 SVG DONUT GAUGES + 3-SKILL CONVERGENCE) */}
          <div
            onClick={() => toggleSection('skills')}
            onKeyDown={(e) => {
              if (e.key === 'Enter') toggleSection('skills');
            }}
            role="button"
            tabIndex={0}
            className={`lg:col-span-4 flex flex-col justify-between rounded-lg p-[clamp(0.75rem,1.3cqw,1.15rem)] transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF5719] ${
              isDimmed('skills')
                ? 'bg-[#150717]/45 ring-1 ring-white/[0.06] opacity-40 hover:opacity-80'
                : focusSection === 'skills'
                  ? 'bg-[#1B091D]/95 ring-1 ring-[#FF7B33] shadow-[0_0_28px_rgba(255,87,25,0.24)]'
                  : 'bg-[#160818]/80 hover:bg-[#1A091C]/90 ring-1 ring-white/[0.1]'
            }`}
          >
            <div>
              <div className="flex items-center gap-2">
                <Layers className="h-3.5 w-3.5 text-[#FF8438] shrink-0" aria-hidden="true" />
                <h2
                  className="font-sans font-bold uppercase tracking-[0.12em] text-white/90"
                  style={{ fontSize: 'clamp(0.62rem, 0.8cqw, 0.76rem)' }}
                >
                  Transiciones y Habilidades
                </h2>
              </div>
              <p
                className="mt-0.5 text-white/55"
                style={{ fontSize: 'clamp(0.6rem, 0.76cqw, 0.72rem)' }}
              >
                Rutas de reconversión más complejas y perfiles híbridos
              </p>
            </div>

            {/* 3 Clean Radial Donut Metric Rows */}
            <div className="my-auto flex flex-col gap-[clamp(0.5rem,0.95cqw,0.85rem)] py-2">
              {TRANSITION_METRICS.map((metric) => (
                <div
                  key={metric.id}
                  onMouseEnter={() =>
                    setHoveredInsight({
                      label: `${metric.displayValue} · ${metric.label}`,
                      takeaway: metric.insight,
                    })
                  }
                  onMouseLeave={() => setHoveredInsight(null)}
                  className="flex items-center gap-3 rounded-md bg-white/[0.03] px-2.5 py-1.5 ring-1 ring-white/[0.07] hover:bg-white/[0.07] transition-colors"
                >
                  <DonutGauge
                    percent={metric.value}
                    displayValue={metric.displayValue}
                    color={metric.color}
                    active={focusSection === 'skills'}
                  />
                  <div className="min-w-0 flex-1">
                    <div
                      className="font-sans font-semibold text-white leading-snug"
                      style={{ fontSize: 'clamp(0.72rem, 0.92cqw, 0.88rem)' }}
                    >
                      {metric.label}
                    </div>
                    <div
                      className="mt-0.5 text-white/60 leading-tight"
                      style={{ fontSize: 'clamp(0.58rem, 0.74cqw, 0.7rem)' }}
                    >
                      {metric.sublabel}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Visual Mini-Diagram: 3+ Skill Groups Converging into AI Verification & Coordination */}
            <div className="rounded-md bg-gradient-to-r from-[#FF5719]/12 to-[#E13B82]/10 px-3 py-2 ring-1 ring-[#FF6B2B]/30">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <svg
                    viewBox="0 0 46 28"
                    className="h-6 w-10 shrink-0"
                    aria-hidden="true"
                  >
                    <circle cx="14" cy="14" r="9" stroke="#E13B82" strokeWidth="1.6" fill="rgba(225,59,130,0.12)" />
                    <circle cx="23" cy="10" r="9" stroke="#FF5719" strokeWidth="1.6" fill="rgba(255,87,25,0.12)" />
                    <circle cx="28" cy="17" r="9" stroke="#FF8438" strokeWidth="1.6" fill="rgba(255,132,56,0.14)" />
                  </svg>
                  <div className="min-w-0">
                    <div
                      className="font-sans font-semibold text-[#FF9B5E] leading-tight"
                      style={{ fontSize: 'clamp(0.62rem, 0.78cqw, 0.74rem)' }}
                    >
                      Roles en auge · 3+ habilidades
                    </div>
                    <div
                      className="text-white/80 leading-tight"
                      style={{ fontSize: 'clamp(0.58rem, 0.72cqw, 0.68rem)' }}
                    >
                      Coordinación y verificación de IA
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#FF8438] shrink-0" aria-hidden="true" />
              </div>
            </div>
          </div>

          {/* CHART 3 (4 cols): ENTERPRISE STRATEGY & THE 24-POINT INACTION GAP */}
          <div
            onClick={() => toggleSection('strategy')}
            onKeyDown={(e) => {
              if (e.key === 'Enter') toggleSection('strategy');
            }}
            role="button"
            tabIndex={0}
            className={`lg:col-span-4 flex flex-col justify-between rounded-lg p-[clamp(0.75rem,1.3cqw,1.15rem)] transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF5719] ${
              isDimmed('strategy')
                ? 'bg-[#150717]/45 ring-1 ring-white/[0.06] opacity-40 hover:opacity-80'
                : focusSection === 'strategy'
                  ? 'bg-[#1B091D]/95 ring-1 ring-[#FF7B33] shadow-[0_0_28px_rgba(255,87,25,0.24)]'
                  : 'bg-[#160818]/80 hover:bg-[#1A091C]/90 ring-1 ring-white/[0.1]'
            }`}
          >
            <div>
              <div className="flex items-center gap-2">
                <ShieldAlert className="h-3.5 w-3.5 text-[#E13B82] shrink-0" aria-hidden="true" />
                <h2
                  className="font-sans font-bold uppercase tracking-[0.12em] text-white/90"
                  style={{ fontSize: 'clamp(0.62rem, 0.8cqw, 0.76rem)' }}
                >
                  Estrategia Empresarial
                </h2>
              </div>
              <p
                className="mt-0.5 text-white/55"
                style={{ fontSize: 'clamp(0.6rem, 0.76cqw, 0.72rem)' }}
              >
                Porcentaje de empleadores encuestados (WEF 2027)
              </p>
            </div>

            {/* Visual Proportional Gap Bars */}
            <div className="my-auto flex flex-col gap-[clamp(0.55rem,1.05cqw,0.9rem)] py-2">
              {STRATEGY_METRICS.map((item, idx) => (
                <div
                  key={item.id}
                  onMouseEnter={() =>
                    setHoveredInsight({
                      label: `${item.value}% · ${item.label}`,
                      takeaway: item.insight,
                    })
                  }
                  onMouseLeave={() => setHoveredInsight(null)}
                  className="group"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span
                      className="font-sans font-medium text-white/85 truncate"
                      style={{ fontSize: 'clamp(0.66rem, 0.84cqw, 0.8rem)' }}
                    >
                      {item.label}
                    </span>
                    <span
                      className="font-display font-extrabold italic tabular-nums shrink-0"
                      style={{
                        color: item.accent,
                        fontSize: 'clamp(1rem, 1.45cqw, 1.38rem)',
                      }}
                    >
                      {item.value}%
                    </span>
                  </div>

                  {/* Bar Track Scaled Cleanly to 60% Max for Dramatic Visual Proportion */}
                  <div className="relative mt-1 h-3.5 w-full overflow-hidden rounded bg-white/[0.06] ring-1 ring-white/[0.07]">
                    <div
                      className="h-full rounded transition-all duration-200 group-hover:brightness-115"
                      style={{
                        width: `${(item.value / 60) * 100}%`,
                        background:
                          item.id === 'redesign-ai'
                            ? 'linear-gradient(90deg, #FF5719, #FF8438)'
                            : item.accent,
                      }}
                    />

                    {/* Highlight the exact 24-point Inaction Gap directly on the 29% bar (from 29% to 53%!) */}
                    {idx === 1 && (
                      <div
                        aria-hidden="true"
                        className="absolute inset-y-0 border-x border-dashed border-[#FF8438]/75 bg-[#E13B82]/15 flex items-center justify-center"
                        style={{
                          left: `${(29 / 60) * 100}%`,
                          width: `${((53 - 29) / 60) * 100}%`,
                        }}
                      >
                        <span className="font-mono text-[9px] font-bold tabular-nums text-[#FFA154] whitespace-nowrap">
                          -24 pts brecha
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Executive Highlight: Fear vs Action Gap Summary */}
            <div className="rounded-md bg-white/[0.04] px-3 py-2 ring-1 ring-white/[0.08]">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div
                    className="font-sans font-semibold text-white"
                    style={{ fontSize: 'clamp(0.64rem, 0.8cqw, 0.76rem)' }}
                  >
                    Brecha de inacción en talento
                  </div>
                  <div
                    className="text-white/60 leading-tight"
                    style={{ fontSize: 'clamp(0.56rem, 0.7cqw, 0.66rem)' }}
                  >
                    53 % teme perder habilidades · 29 % actúa
                  </div>
                </div>
                <span
                  className="font-display font-extrabold italic tabular-nums text-[#E13B82] shrink-0"
                  style={{ fontSize: 'clamp(1.2rem, 1.75cqw, 1.65rem)' }}
                >
                  24 pts
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* BAND 3: DYNAMIC SINGLE-LINE TAKEAWAY FOOTER */}
        <footer className="shrink-0 rounded-lg bg-white/[0.045] px-3.5 py-2 ring-1 ring-white/[0.09]">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <div className="min-w-0 flex-1">
              <span
                className="font-sans font-semibold text-[#FF8438]"
                style={{ fontSize: 'clamp(0.64rem, 0.82cqw, 0.78rem)' }}
              >
                {activeFooter.label}:{' '}
              </span>
              <span
                className="font-sans text-white/90"
                style={{ fontSize: 'clamp(0.64rem, 0.82cqw, 0.78rem)' }}
              >
                {activeFooter.takeaway}
              </span>
            </div>
            <span
              className="hidden xl:inline font-mono text-white/45 shrink-0"
              style={{ fontSize: 'clamp(0.54rem, 0.68cqw, 0.64rem)' }}
            >
              Fuente: WEF Future of Jobs 2027 (2027–2032)
            </span>
          </div>
        </footer>
      </div>
    </section>
  );
};
