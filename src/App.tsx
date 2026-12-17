/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Maximize2,
  Minimize2,
} from 'lucide-react';
import { CoverSlide } from './components/CoverSlide';
import { TimelineSlide } from './components/TimelineSlide';
import { GenerationsSlide } from './components/GenerationsSlide';
import { WefJobsSlide } from './components/WefJobsSlide';
import { AiFamiliesSlide } from './components/AiFamiliesSlide';
import { DeploymentModelsSlide } from './components/DeploymentModelsSlide';
import { ThankYouSlide } from './components/ThankYouSlide';

interface SlideMeta {
  id: string;
  label: string;
}

const SLIDES: SlideMeta[] = [
  { id: 'cover', label: 'Portada' },
  { id: 'timeline', label: 'Eras' },
  { id: 'generations', label: 'Milenials' },
  { id: 'wef-2027', label: 'WEF' },
  { id: 'ai-families', label: 'Familias' },
  { id: 'deployment', label: 'Despliegue' },
  { id: 'thanks', label: 'Gracias' },
];

export default function App() {
  const [currentSlide, setCurrentSlide] = useState<number>(6);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [hideControls, setHideControls] = useState<boolean>(false);

  const goToPrevSlide = useCallback(() => {
    setCurrentSlide((prev) => Math.max(0, prev - 1));
  }, []);

  const goToNextSlide = useCallback(() => {
    setCurrentSlide((prev) => Math.min(SLIDES.length - 1, prev + 1));
  }, []);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen rejections in restricted iframe contexts
    }
  }, []);

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (
        event.target instanceof HTMLInputElement ||
        event.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      if (event.key === 'ArrowRight' || event.key === 'PageDown') {
        event.preventDefault();
        goToNextSlide();
      } else if (event.key === 'ArrowLeft' || event.key === 'PageUp') {
        event.preventDefault();
        goToPrevSlide();
      } else if (event.key.toLowerCase() === 'f') {
        event.preventDefault();
        toggleFullscreen();
      } else if (event.key.toLowerCase() === 'h') {
        event.preventDefault();
        setHideControls((prev) => !prev);
      }
    };

    document.addEventListener('fullscreenchange', onFullscreenChange);
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener('fullscreenchange', onFullscreenChange);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [goToNextSlide, goToPrevSlide, toggleFullscreen]);

  return (
    <main className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#070308] p-0 sm:p-4 lg:p-6">
      {/* 16:9 Widescreen Keynote Stage Container */}
      <div className="relative w-full min-h-screen sm:min-h-0 sm:aspect-video sm:max-w-[min(100vw-2rem,calc((100vh-3rem)*16/9))] sm:rounded-lg overflow-hidden shadow-[0_32px_96px_rgba(0,0,0,0.85)] ring-1 ring-white/[0.08]">
        {currentSlide === 0 ? (
          <CoverSlide />
        ) : currentSlide === 1 ? (
          <TimelineSlide />
        ) : currentSlide === 2 ? (
          <GenerationsSlide />
        ) : currentSlide === 3 ? (
          <WefJobsSlide />
        ) : currentSlide === 4 ? (
          <AiFamiliesSlide />
        ) : currentSlide === 5 ? (
          <DeploymentModelsSlide />
        ) : (
          <ThankYouSlide onRestart={() => setCurrentSlide(0)} />
        )}
      </div>

      {/* Unobtrusive Presenter Stage Bar (Slide navigation + Clean View + Fullscreen) */}
      {!hideControls ? (
        <div
          role="toolbar"
          aria-label="Controles de presentación"
          className="fixed bottom-4 right-4 z-30 flex items-center gap-2 rounded-lg bg-[#140816]/90 px-3 py-1.5 text-xs text-white/80 backdrop-blur-md ring-1 ring-white/12 shadow-lg transition-opacity duration-200"
        >
          {/* Slide Navigation Controls */}
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={goToPrevSlide}
              disabled={currentSlide === 0}
              aria-label="Diapositiva anterior"
              title="Diapositiva anterior (←)"
              className="flex h-7 w-7 items-center justify-center rounded text-white/80 hover:bg-white/10 hover:text-white disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5719]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="flex items-center gap-1 px-1">
              {SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setCurrentSlide(idx)}
                  className={`rounded px-2 py-1 tabular-nums transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5719] ${
                    currentSlide === idx
                      ? 'bg-white/14 text-white font-medium'
                      : 'text-white/55 hover:text-white'
                  }`}
                >
                  {String(idx + 1).padStart(2, '0')} · {slide.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={goToNextSlide}
              disabled={currentSlide === SLIDES.length - 1}
              aria-label="Siguiente diapositiva"
              title="Siguiente diapositiva (→)"
              className="flex h-7 w-7 items-center justify-center rounded text-white/80 hover:bg-white/10 hover:text-white disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5719]"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <span aria-hidden="true" className="h-3.5 w-px bg-white/15" />

          <button
            type="button"
            onClick={() => setHideControls(true)}
            title="Ocultar barra (H)"
            className="inline-flex items-center gap-1.5 rounded px-2 py-1 text-white/80 hover:bg-white/10 hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5719] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden md:inline">Vista limpia</span>
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            title="Pantalla completa (F)"
            className="inline-flex items-center gap-1.5 rounded px-2 py-1 text-white/90 hover:bg-[#FF5719]/20 hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5719] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isFullscreen ? (
              <Minimize2 className="h-3.5 w-3.5 text-[#FF6B2B]" aria-hidden="true" />
            ) : (
              <Maximize2 className="h-3.5 w-3.5 text-[#FF6B2B]" aria-hidden="true" />
            )}
            <span className="hidden md:inline">
              {isFullscreen ? 'Salir' : 'Presentar'}
            </span>
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setHideControls(false)}
          aria-label="Mostrar controles de presentación"
          title="Mostrar controles (H)"
          className="fixed bottom-4 right-4 z-30 flex h-9 w-9 items-center justify-center rounded-lg bg-[#140816]/40 text-white/40 hover:bg-[#140816]/85 hover:text-white backdrop-blur-sm ring-1 ring-white/10 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5719] cursor-pointer"
        >
          <Eye className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </main>
  );
}
