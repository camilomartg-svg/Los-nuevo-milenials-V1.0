import React, { useState } from 'react';
import { MessageSquare, Mic, RotateCcw } from 'lucide-react';
import { TediLogo } from './TediLogo';

const HERO_IMAGE_PATH =
  '/assets/aistudio/Gemini_Generated_Image_f8b0a887eb238653_73f44b75.jpeg';

interface ThankYouSlideProps {
  onRestart?: () => void;
}

const CLOSING_PILLARS = [
  {
    index: '01',
    title: 'Velocidad histórica',
    detail: 'De 300,000 años a saltos de meses',
  },
  {
    index: '02',
    title: 'Generación bisagra',
    detail: 'Criterio humano + múltiples familias de IA',
  },
  {
    index: '03',
    title: 'Despliegue híbrido',
    detail: 'Privacidad local y potencia donde suma en AECO',
  },
];

export const ThankYouSlide: React.FC<ThankYouSlideProps> = ({ onRestart }) => {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      aria-label="Diapositiva de cierre y agradecimiento — Los Nuevos Millennials, Congreso TEDI"
      className="relative w-full h-full overflow-hidden bg-[#0E050F] text-white select-none"
      style={{ containerType: 'inline-size' }}
    >
      {/* 1. Cohesive TEDI Atmospheric Lighting (Bookend to CoverSlide) */}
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

      {/* 2. Subtle Visual Echo of Keynote Portrait on the Right */}
      <div className="pointer-events-none absolute inset-y-0 right-0 w-full md:w-[68%] overflow-hidden">
        {!imageError ? (
          <div className="relative h-full w-full tedi-portrait-mask opacity-80">
            <img
              src={HERO_IMAGE_PATH}
              alt="Visión de cierre: sinergia humano e inteligencia artificial"
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="h-full w-full object-cover object-[74%_24%] contrast-[1.06] saturate-[1.08] brightness-[0.88]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 mix-blend-multiply"
              style={{
                background: `
                  radial-gradient(ellipse 52% 62% at 58% 42%, rgba(255, 232, 214, 0.16) 0%, rgba(218, 108, 66, 0.46) 56%, rgba(88, 16, 36, 0.88) 100%),
                  linear-gradient(90deg, #150616 0%, rgba(44, 10, 36, 0.68) 28%, rgba(255, 224, 198, 0.12) 56%, rgba(168, 44, 22, 0.56) 90%, rgba(92, 18, 24, 0.82) 100%)
                `,
              }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 mix-blend-screen"
              style={{
                background:
                  'radial-gradient(circle at 66% 32%, rgba(255, 112, 42, 0.22) 0%, rgba(255, 78, 25, 0.08) 38%, transparent 66%)',
              }}
            />
          </div>
        ) : (
          <div
            aria-hidden="true"
            className="h-full w-full"
            style={{
              background:
                'radial-gradient(circle at 68% 42%, rgba(255, 104, 38, 0.3) 0%, rgba(180, 36, 62, 0.18) 42%, transparent 72%)',
            }}
          />
        )}
      </div>

      {/* 3. Measured Readability Scrims */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: `
            linear-gradient(90deg, rgba(16, 6, 18, 0.97) 0%, rgba(16, 6, 18, 0.92) 38%, rgba(16, 6, 18, 0.72) 54%, rgba(16, 6, 18, 0.22) 72%, transparent 86%),
            linear-gradient(0deg, rgba(12, 5, 14, 0.94) 0%, rgba(12, 5, 14, 0.52) 18%, transparent 40%),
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

      {/* 5. Architectural Framing Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[2.4%] border border-white/[0.06] rounded-[4px]"
      />

      {/* 6. Foreground Content */}
      <div
        className="relative z-10 flex h-full w-full flex-col justify-between"
        style={{
          padding:
            'clamp(1.35rem, 4.2cqw, 3.85rem) clamp(1.5rem, 5.4cqw, 5rem)',
        }}
      >
        {/* Top Zone: TEDI Logo + Closing Congress Marker */}
        <header className="flex items-center justify-between gap-6 shrink-0">
          <div style={{ fontSize: 'clamp(0.9rem, 1.35cqw, 1.3rem)' }}>
            <TediLogo />
          </div>

          <div
            className="hidden sm:flex items-center gap-2.5 text-white/75 tracking-[0.18em] uppercase font-medium whitespace-nowrap shrink-0"
            style={{ fontSize: 'clamp(0.65rem, 0.85cqw, 0.85rem)' }}
          >
            <span className="text-[#FF6B2B]">Cierre</span>
            <span aria-hidden="true" className="text-white/30">
              ·
            </span>
            <span>Día 4 · Congreso TEDI</span>
          </div>
        </header>

        {/* Center Zone: Monumental Gracias + Closing Takeaway + 3-Pillar Arc */}
        <div className="my-auto max-w-[94%] md:max-w-[64%] py-2">
          {/* Editorial Kicker */}
          <div className="mb-[clamp(0.65rem,1.4cqw,1.25rem)] flex items-center gap-3.5">
            <span
              aria-hidden="true"
              className="inline-block h-[2px] w-[clamp(1.75rem,3.2cqw,3rem)] bg-gradient-to-r from-[#E13B82] to-[#FF5719]"
            />
            <span
              className="font-sans font-semibold tracking-[0.2em] uppercase text-white/85 whitespace-nowrap"
              style={{ fontSize: 'clamp(0.66rem, 0.88cqw, 0.86rem)' }}
            >
              Los Nuevos Millennials · Sector AECO
            </span>
          </div>

          {/* Dominant Closing Display Headline */}
          <h1
            className="font-display font-extrabold italic uppercase leading-[0.88] tracking-[-0.01em] tedi-headline-glow"
            style={{ fontSize: 'clamp(3.1rem, 7.6cqw, 7.4rem)' }}
          >
            <span className="block bg-gradient-to-r from-[#FF8438] via-[#FF5719] to-[#F23D54] bg-clip-text text-transparent pr-2">
              Muchas
            </span>
            <span className="block bg-gradient-to-r from-[#FF7528] via-[#FF5719] to-[#E13B82] bg-clip-text text-transparent pr-2">
              Gracias
            </span>
          </h1>

          {/* Closing Keynote Reflection */}
          <p
            className="mt-[clamp(0.75rem,1.6cqw,1.45rem)] max-w-[38ch] font-sans font-semibold leading-[1.35] text-white/95 [text-wrap:balance]"
            style={{ fontSize: 'clamp(0.95rem, 1.65cqw, 1.55rem)' }}
          >
            La IA transforma las herramientas, pero el criterio humano sigue
            diseñando el futuro de la ingeniería y la construcción.
          </p>

          {/* 3 Quiet Synthesis Pillars (Unboxed Hairline Grid) */}
          <div className="mt-[clamp(1rem,2cqw,1.8rem)] grid grid-cols-1 sm:grid-cols-3 gap-3 border-t border-white/12 pt-[clamp(0.75rem,1.4cqw,1.25rem)]">
            {CLOSING_PILLARS.map((pillar, idx) => (
              <div
                key={pillar.index}
                className={
                  idx > 0 ? 'sm:border-l sm:border-white/[0.1] sm:pl-3.5' : ''
                }
              >
                <div className="flex items-baseline gap-1.5">
                  <span
                    className="font-mono font-semibold text-[#FF8438] tabular-nums"
                    style={{ fontSize: 'clamp(0.56rem, 0.72cqw, 0.68rem)' }}
                  >
                    {pillar.index}
                  </span>
                  <span
                    className="font-sans font-semibold text-white"
                    style={{ fontSize: 'clamp(0.7rem, 0.9cqw, 0.86rem)' }}
                  >
                    {pillar.title}
                  </span>
                </div>
                <p
                  className="mt-0.5 text-white/65 leading-snug"
                  style={{ fontSize: 'clamp(0.6rem, 0.76cqw, 0.72rem)' }}
                >
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>

          {/* Speaker Lockup + Open Q&A Prompt */}
          <div className="mt-[clamp(0.9rem,1.8cqw,1.65rem)] flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-[clamp(0.7rem,1.3cqw,1.15rem)]">
            <span className="inline-flex items-center gap-2.5">
              <Mic
                className="text-[#E13B82] shrink-0"
                style={{
                  width: 'clamp(0.95rem, 1.3cqw, 1.25rem)',
                  height: 'clamp(0.95rem, 1.3cqw, 1.25rem)',
                }}
                strokeWidth={2.1}
                aria-hidden="true"
              />
              <span
                className="font-sans font-semibold text-white tracking-[0.01em]"
                style={{ fontSize: 'clamp(0.9rem, 1.25cqw, 1.2rem)' }}
              >
                Mtr. Martínez
              </span>
            </span>

            <span aria-hidden="true" className="text-white/25">
              ·
            </span>

            <span
              className="inline-flex items-center gap-2 font-sans text-white/80"
              style={{ fontSize: 'clamp(0.76rem, 0.98cqw, 0.94rem)' }}
            >
              <MessageSquare
                className="h-3.5 w-3.5 text-[#FF7B33] shrink-0"
                aria-hidden="true"
              />
              <span>Espacio abierto para preguntas y conversación</span>
            </span>
          </div>
        </div>

        {/* Bottom Zone: Congress Metadata + Subtle Restart Action */}
        <footer
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-white/[0.08] shrink-0"
          style={{ fontSize: 'clamp(0.66rem, 0.88cqw, 0.84rem)' }}
        >
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-white/75 tracking-[0.14em] uppercase">
            <span className="font-semibold text-white">
              Jueves 17 de Diciembre
            </span>
            <span aria-hidden="true" className="text-[#E13B82]">
              ·
            </span>
            <span>100% Virtual</span>
            <span aria-hidden="true" className="text-[#E13B82]">
              ·
            </span>
            <span>Certificado TEDI y PMI</span>
          </div>

          {onRestart && (
            <button
              type="button"
              onClick={onRestart}
              className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-md bg-white/[0.06] px-2.5 py-1 font-sans font-medium text-white/80 hover:bg-white/[0.12] hover:text-white ring-1 ring-white/12 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5719]"
              style={{ fontSize: 'clamp(0.62rem, 0.78cqw, 0.74rem)' }}
            >
              <RotateCcw className="h-3.5 w-3.5 text-[#FF7B33]" aria-hidden="true" />
              <span>Volver a portada</span>
            </button>
          )}
        </footer>
      </div>
    </section>
  );
};
