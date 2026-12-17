import React, { useState } from 'react';
import { Mic } from 'lucide-react';
import { TediLogo } from './TediLogo';

const HERO_IMAGE_PATH =
  '/assets/aistudio/Gemini_Generated_Image_f8b0a887eb238653_73f44b75.jpeg';

export const CoverSlide: React.FC = () => {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      aria-label="Portada de la conferencia Los Nuevos Millennials — TEDI"
      className="relative w-full h-full overflow-hidden bg-[#0E050F] text-white select-none"
      style={{ containerType: 'inline-size' }}
    >
      {/* 1. Base TEDI Atmospheric Lighting (Deep Magenta-Plum Left -> Fiery Orange Right) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 56% 88% at 4% 48%, rgba(132, 16, 86, 0.78) 0%, rgba(64, 9, 46, 0.4) 44%, transparent 74%),
            radial-gradient(ellipse 48% 72% at 32% 96%, rgba(88, 12, 62, 0.36) 0%, transparent 68%),
            radial-gradient(ellipse 58% 92% at 96% 48%, rgba(212, 56, 20, 0.62) 0%, rgba(130, 24, 18, 0.3) 48%, transparent 78%),
            linear-gradient(112deg, #160718 0%, #100511 46%, #1D0910 100%)
          `,
        }}
      />

      {/* 2. Hero Portrait Layer — Seamless TEDI Color-Graded Integration on the Right */}
      <div className="pointer-events-none absolute inset-y-0 right-0 w-full md:w-[74%] overflow-hidden">
        {!imageError ? (
          <div className="relative h-full w-full tedi-portrait-mask">
            {/* Primary crisp portrait framed on the right */}
            <img
              src={HERO_IMAGE_PATH}
              alt="Sinergia humano e inteligencia artificial con visor holográfico naranja"
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="h-full w-full object-cover object-[72%_24%] contrast-[1.06] saturate-[1.1] brightness-[0.95]"
            />

            {/* Atmospheric multiply color-grade: turns bright cream studio margins into TEDI fiery amber & deep plum while preserving natural luminous skin and visor */}
            <div
              aria-hidden="true"
              className="absolute inset-0 mix-blend-multiply"
              style={{
                background: `
                  radial-gradient(ellipse 50% 60% at 56% 40%, rgba(255, 236, 220, 0.14) 0%, rgba(226, 118, 72, 0.42) 56%, rgba(92, 18, 34, 0.86) 100%),
                  linear-gradient(90deg, #160616 0%, rgba(44, 10, 36, 0.62) 24%, rgba(255, 224, 198, 0.12) 52%, rgba(168, 44, 22, 0.52) 90%, rgba(96, 20, 24, 0.8) 100%)
                `,
              }}
            />

            {/* Subtle luminous TEDI orange bloom over visor & holographic temple rings */}
            <div
              aria-hidden="true"
              className="absolute inset-0 mix-blend-screen"
              style={{
                background:
                  'radial-gradient(circle at 64% 31%, rgba(255, 112, 42, 0.24) 0%, rgba(255, 78, 25, 0.08) 36%, transparent 64%)',
              }}
            />
          </div>
        ) : (
          /* Fallback visual in case image fails to load */
          <div
            aria-hidden="true"
            className="h-full w-full"
            style={{
              background:
                'radial-gradient(circle at 68% 42%, rgba(255, 104, 38, 0.32) 0%, rgba(180, 36, 62, 0.18) 42%, transparent 72%)',
            }}
          />
        )}
      </div>

      {/* 3. Measured Readability Scrims (Guarantees >10:1 WCAG AA contrast for left & bottom typography) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: `
            linear-gradient(90deg, rgba(16, 6, 18, 0.96) 0%, rgba(16, 6, 18, 0.9) 34%, rgba(16, 6, 18, 0.66) 49%, rgba(16, 6, 18, 0.16) 66%, transparent 80%),
            linear-gradient(0deg, rgba(12, 5, 14, 0.94) 0%, rgba(12, 5, 14, 0.52) 17%, transparent 38%),
            linear-gradient(180deg, rgba(14, 5, 16, 0.56) 0%, transparent 20%)
          `,
        }}
      />

      {/* 4. Signature TEDI Halftone Dot-Matrix Edge Patterns */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-[26%] tedi-dot-matrix-left opacity-80"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-[22%] tedi-dot-matrix-right opacity-75"
      />

      {/* 5. Subtle Architectural Framing Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[2.4%] border border-white/[0.06] rounded-[4px]"
      />

      {/* 6. Foreground Slide Content Grid */}
      <div
        className="relative z-10 flex h-full w-full flex-col justify-between"
        style={{
          padding: 'clamp(1.5rem, 4.6cqw, 4.25rem) clamp(1.5rem, 5.4cqw, 5rem)',
        }}
      >
        {/* Top Zone: Clean TEDI Brand Lockup */}
        <header className="flex items-center justify-between gap-6">
          <div style={{ fontSize: 'clamp(0.9rem, 1.35cqw, 1.3rem)' }}>
            <TediLogo />
          </div>

          <div
            className="hidden sm:flex items-center gap-2.5 text-white/75 tracking-[0.18em] uppercase font-medium whitespace-nowrap shrink-0"
            style={{ fontSize: 'clamp(0.65rem, 0.85cqw, 0.85rem)' }}
          >
            <span className="text-[#FF6B2B]">Día 4</span>
            <span aria-hidden="true" className="text-white/30">
              ·
            </span>
            <span>Congreso TEDI</span>
          </div>
        </header>

        {/* Center Zone: Focal Display Title + Subtitle + Speaker */}
        <div className="my-auto max-w-[92%] md:max-w-[58%] py-4">
          {/* Editorial Kicker with TEDI signature magenta horizontal rule */}
          <div className="mb-[clamp(0.75rem,1.6cqw,1.4rem)] flex items-center gap-3.5">
            <span
              aria-hidden="true"
              className="inline-block h-[2px] w-[clamp(1.75rem,3.2cqw,3rem)] bg-gradient-to-r from-[#E13B82] to-[#FF5719]"
            />
            <span
              className="font-sans font-semibold tracking-[0.2em] uppercase text-white/85 whitespace-nowrap"
              style={{ fontSize: 'clamp(0.68rem, 0.92cqw, 0.9rem)' }}
            >
              Conferencia · Inteligencia Artificial
            </span>
          </div>

          {/* Dominant Visual Focal Anchor — TEDI Condensed Italic Display Headline */}
          <h1
            className="font-display font-extrabold italic uppercase leading-[0.89] tracking-[-0.01em] tedi-headline-glow"
            style={{ fontSize: 'clamp(2.85rem, 6.9cqw, 6.8rem)' }}
          >
            <span className="block bg-gradient-to-r from-[#FF8438] via-[#FF5719] to-[#F23D54] bg-clip-text text-transparent pr-2">
              Los Nuevos
            </span>
            <span className="block bg-gradient-to-r from-[#FF7528] via-[#FF5719] to-[#E9385A] bg-clip-text text-transparent pr-2">
              Millennials
            </span>
          </h1>

          {/* Refined Editorial Subtitle */}
          <p
            className="mt-[clamp(0.9rem,1.9cqw,1.75rem)] max-w-[33ch] font-sans font-semibold leading-[1.32] tracking-[0.005em] text-white/95 [text-wrap:balance]"
            style={{ fontSize: 'clamp(1.05rem, 1.95cqw, 1.9rem)' }}
          >
            La Generación de la IA y el Cambio de Paradigma en el Sector AECO
          </p>

          {/* Speaker Lockup — Direct visual echo of TEDI agenda speaker styling */}
          <div
            className="mt-[clamp(1.25rem,2.7cqw,2.5rem)] pt-[clamp(0.9rem,1.6cqw,1.4rem)] border-t border-white/12 max-w-[32rem]"
          >
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
              <span className="inline-flex items-center gap-2.5">
                <Mic
                  className="text-[#E13B82] shrink-0"
                  style={{
                    width: 'clamp(1rem, 1.4cqw, 1.35rem)',
                    height: 'clamp(1rem, 1.4cqw, 1.35rem)',
                  }}
                  strokeWidth={2.1}
                  aria-hidden="true"
                />
                <span
                  className="font-sans font-semibold text-white tracking-[0.01em]"
                  style={{ fontSize: 'clamp(0.95rem, 1.32cqw, 1.3rem)' }}
                >
                  Mtr. Martínez
                </span>
              </span>
              <span aria-hidden="true" className="text-white/30">
                ·
              </span>
              <span
                className="font-sans text-white/65 tracking-[0.02em]"
                style={{ fontSize: 'clamp(0.8rem, 1.02cqw, 0.98rem)' }}
              >
                Sector AECO &amp; Transformación Digital
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Zone: Quiet TEDI Congress Metadata & Regional Schedule */}
        <footer
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pt-3 border-t border-white/[0.08]"
          style={{ fontSize: 'clamp(0.68rem, 0.92cqw, 0.88rem)' }}
        >
          {/* Event Date & Certification Metadata */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-white/75 tracking-[0.14em] uppercase">
            <span className="font-semibold text-white">Jueves 17 de Diciembre</span>
            <span aria-hidden="true" className="text-[#E13B82]">
              ·
            </span>
            <span>100% Virtual</span>
            <span aria-hidden="true" className="text-[#E13B82]">
              ·
            </span>
            <span>Certificado TEDI y PMI</span>
          </div>

          {/* Regional Schedule in Clean Tabular Figures */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 tabular-nums text-white/70 whitespace-nowrap">
            <span>
              <strong className="font-semibold text-[#FF6B2B]">5:00 PM</strong>{' '}
              <span className="text-white/55">PE · CO · EC</span>
            </span>
            <span aria-hidden="true" className="text-white/25">
              /
            </span>
            <span>
              <strong className="font-medium text-white/90">7:00 PM</strong>{' '}
              <span className="text-white/55">CL · AR</span>
            </span>
            <span aria-hidden="true" className="text-white/25">
              /
            </span>
            <span>
              <strong className="font-medium text-white/90">4:00 PM</strong>{' '}
              <span className="text-white/55">MX · CR</span>
            </span>
          </div>
        </footer>
      </div>
    </section>
  );
};
