import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronLeft,
  FastForward,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import { TediLogo } from './TediLogo';
import { MovingTimelineTrack } from './MovingTimelineTrack';
import { InventionIllustration } from './InventionIllustration';
import {
  EraMilestone,
  formatScaleClock,
  formatSegmentDuration,
  INDUSTRIAL_ERAS,
  TIMELINE_STOPS,
  YEARS_PER_SECOND,
} from '../data/industrialEras';

type TravelSpeed = 1 | 15 | 60;

export const TimelineSlide: React.FC = () => {
  // Stop-based continuous real-scale motion state
  const [currentStopIndex, setCurrentStopIndex] = useState<number>(0);
  const [currentSeconds, setCurrentSeconds] = useState<number>(0);
  const [travelFromSeconds, setTravelFromSeconds] = useState<number>(0);
  const [targetStopIndex, setTargetStopIndex] = useState<number | null>(null);
  const [isTraveling, setIsTraveling] = useState<boolean>(false);
  const [speed, setSpeed] = useState<TravelSpeed>(1);
  const [arrivalPulseCount, setArrivalPulseCount] = useState<number>(0);
  const [lastCompletedMessage, setLastCompletedMessage] = useState<string>(
    TIMELINE_STOPS[0].arrivalPunchline
  );

  // Selected era & milestone for detailed presentation discussion below
  const [selectedEraIndex, setSelectedEraIndex] = useState<number>(0);
  const [selectedMilestoneId, setSelectedMilestoneId] = useState<string>(
    INDUSTRIAL_ERAS[0].milestones[0].id
  );
  const [justReachedMilestoneId, setJustReachedMilestoneId] = useState<string | null>(null);

  const rafRef = useRef<number | null>(null);
  const lastFrameRef = useRef<number | null>(null);
  const lastCrossedMilestoneIdRef = useRef<string | null>(null);

  const currentStop = TIMELINE_STOPS[currentStopIndex];
  const nextStop =
    currentStopIndex < TIMELINE_STOPS.length - 1
      ? TIMELINE_STOPS[currentStopIndex + 1]
      : null;
  const activeTargetStop =
    targetStopIndex !== null ? TIMELINE_STOPS[targetStopIndex] : nextStop;

  const activeEra = INDUSTRIAL_ERAS[selectedEraIndex];
  const activeMilestone: EraMilestone = useMemo(() => {
    return (
      activeEra.milestones.find((m) => m.id === selectedMilestoneId) ??
      activeEra.milestones[0]
    );
  }, [activeEra, selectedMilestoneId]);

  // Determine the latest chronologically reached milestone inside the active era
  const latestReachedInActiveEra = useMemo(() => {
    let latest: EraMilestone | null = null;
    for (const m of activeEra.milestones) {
      if (currentSeconds >= m.yearsFromStart / YEARS_PER_SECOND) {
        latest = m;
      }
    }
    return latest;
  }, [activeEra, currentSeconds]);

  // Automatically highlight and spotlight each milestone the exact moment the moving timeline reaches it
  useEffect(() => {
    if (!latestReachedInActiveEra) {
      lastCrossedMilestoneIdRef.current = null;
      return;
    }

    if (latestReachedInActiveEra.id !== lastCrossedMilestoneIdRef.current) {
      lastCrossedMilestoneIdRef.current = latestReachedInActiveEra.id;
      setSelectedMilestoneId(latestReachedInActiveEra.id);
      setJustReachedMilestoneId(latestReachedInActiveEra.id);

      const timer = window.setTimeout(() => {
        setJustReachedMilestoneId((curr) =>
          curr === latestReachedInActiveEra.id ? null : curr
        );
      }, 2200);
      return () => window.clearTimeout(timer);
    }
  }, [latestReachedInActiveEra]);

  const dockAtStop = useCallback((stopIdx: number, pulse = true) => {
    const stop = TIMELINE_STOPS[stopIdx];
    const era = INDUSTRIAL_ERAS[stop.eraIndex];
    setIsTraveling(false);
    setTargetStopIndex(null);
    setCurrentStopIndex(stopIdx);
    setCurrentSeconds(stop.targetSeconds);
    setTravelFromSeconds(stop.targetSeconds);
    setSelectedEraIndex(stop.eraIndex);

    let initialMilestone = era.milestones[0];
    for (const m of era.milestones) {
      if (stop.targetSeconds >= m.yearsFromStart / YEARS_PER_SECOND) {
        initialMilestone = m;
      }
    }
    lastCrossedMilestoneIdRef.current =
      stop.targetSeconds >= initialMilestone.yearsFromStart / YEARS_PER_SECOND
        ? initialMilestone.id
        : null;
    setSelectedMilestoneId(initialMilestone.id);
    setLastCompletedMessage(stop.arrivalPunchline);

    if (pulse) {
      setArrivalPulseCount((c) => c + 1);
    }
  }, []);

  // Clicking any milestone jumps the moving timeline directly to the exact year that invention appeared!
  const handleJumpToMilestone = useCallback(
    (milestone: EraMilestone) => {
      const targetSec = milestone.yearsFromStart / YEARS_PER_SECOND;
      setIsTraveling(false);
      setTargetStopIndex(null);
      setSpeed(1);
      setCurrentStopIndex(selectedEraIndex);
      setCurrentSeconds(targetSec);
      setTravelFromSeconds(targetSec);
      lastCrossedMilestoneIdRef.current = milestone.id;
      setSelectedMilestoneId(milestone.id);
      setJustReachedMilestoneId(milestone.id);
      setArrivalPulseCount((c) => c + 1);
      setLastCompletedMessage(
        `${milestone.title} (${milestone.yearLabel}) · ubicado en ${formatScaleClock(targetSec, targetSec >= 299.9)} de la escala de 5 min.`
      );

      window.setTimeout(() => {
        setJustReachedMilestoneId((curr) => (curr === milestone.id ? null : curr));
      }, 2000);
    },
    [selectedEraIndex]
  );

  // Launch proportional real-time journey to the next revolution (continuing cleanly from currentSeconds!)
  const handleAdvanceToNextRevolution = useCallback(() => {
    if (isTraveling) {
      setIsTraveling(false);
      return;
    }

    if (targetStopIndex !== null) {
      setIsTraveling(true);
      return;
    }

    if (currentStopIndex >= TIMELINE_STOPS.length - 1) {
      setSpeed(1);
      dockAtStop(0, false);
      return;
    }

    const nextIdx = currentStopIndex + 1;
    const targetSec = TIMELINE_STOPS[nextIdx].targetSeconds;
    const fromSec = Math.min(currentSeconds, targetSec);
    const remainingSec = Math.max(0.001, targetSec - fromSec);

    if (remainingSec < 15) {
      setSpeed(1);
    }

    setTravelFromSeconds(fromSec);
    setCurrentSeconds(fromSec);
    setTargetStopIndex(nextIdx);
    setIsTraveling(true);
  }, [currentSeconds, currentStopIndex, dockAtStop, isTraveling, targetStopIndex]);

  const handleArriveNow = useCallback(() => {
    if (targetStopIndex !== null) {
      dockAtStop(targetStopIndex, true);
    } else if (currentStopIndex < TIMELINE_STOPS.length - 1) {
      dockAtStop(currentStopIndex + 1, true);
    }
  }, [currentStopIndex, dockAtStop, targetStopIndex]);

  const handleStepBack = useCallback(() => {
    setSpeed(1);
    const prevIdx = Math.max(0, currentStopIndex - 1);
    dockAtStop(prevIdx, false);
  }, [currentStopIndex, dockAtStop]);

  const handleReset = useCallback(() => {
    setSpeed(1);
    dockAtStop(0, false);
  }, [dockAtStop]);

  // Real-time 60fps proportional motion loop
  useEffect(() => {
    if (!isTraveling || targetStopIndex === null) {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      lastFrameRef.current = null;
      return;
    }

    const targetStop = TIMELINE_STOPS[targetStopIndex];
    const targetSec = targetStop.targetSeconds;

    const tick = (now: number) => {
      if (lastFrameRef.current === null) {
        lastFrameRef.current = now;
      }
      const dtSeconds = Math.min(0.05, (now - lastFrameRef.current) / 1000);
      lastFrameRef.current = now;

      setCurrentSeconds((prev) => {
        const next = prev + dtSeconds * speed;
        if (next >= targetSec) {
          window.setTimeout(() => dockAtStop(targetStopIndex, true), 0);
          return targetSec;
        }
        return next;
      });

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      lastFrameRef.current = null;
    };
  }, [dockAtStop, isTraveling, speed, targetStopIndex]);

  // Keyboard shortcuts: Space advances/pauses; 1-5 select stops
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        event.target instanceof HTMLInputElement ||
        event.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      if (event.key === ' ') {
        event.preventDefault();
        handleAdvanceToNextRevolution();
      } else if (event.key >= '1' && event.key <= '5') {
        const idx = Number(event.key) - 1;
        setSpeed(1);
        dockAtStop(idx, false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [dockAtStop, handleAdvanceToNextRevolution]);

  // Segment progress computations
  const isMidSegment = targetStopIndex !== null;
  const segmentTotalSec =
    targetStopIndex !== null
      ? Math.max(0.001, TIMELINE_STOPS[targetStopIndex].targetSeconds - travelFromSeconds)
      : 1;
  const segmentElapsedSec =
    targetStopIndex !== null
      ? Math.max(0, currentSeconds - travelFromSeconds)
      : currentStopIndex > 0
        ? currentStop.deltaSecondsFromPrev
        : 0;
  const segmentProgress =
    targetStopIndex !== null
      ? Math.min(1, segmentElapsedSec / segmentTotalSec)
      : currentStopIndex > 0
        ? 1
        : 0;

  // Remaining time from current position to next revolution stop (updates dynamically when jumping to a milestone!)
  const remainingToNextStopSec = nextStop
    ? Math.max(0, nextStop.targetSeconds - currentSeconds)
    : 0;
  const isLongJourney =
    targetStopIndex !== null && segmentTotalSec >= 20;

  const activeMilestoneSeconds = activeMilestone.yearsFromStart / YEARS_PER_SECOND;
  const isActiveMilestoneReached = currentSeconds >= activeMilestoneSeconds;

  return (
    <section
      aria-label="Línea de tiempo móvil a escala real de las Revoluciones Industriales"
      className="relative flex h-full w-full flex-col overflow-y-auto md:overflow-hidden bg-[#0E050F] text-white select-none"
      style={{ containerType: 'inline-size' }}
    >
      {/* 1. Cohesive TEDI Atmospheric Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 52% 84% at 4% 40%, rgba(126, 16, 82, 0.62) 0%, rgba(56, 8, 42, 0.32) 45%, transparent 74%),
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

      {/* 2. Foreground Content Grid (Precision vertical rhythm so 100% fits cleanly inside 16:9) */}
      <div
        className="relative z-10 flex h-full w-full flex-col gap-[clamp(0.45rem,0.92cqw,0.8rem)]"
        style={{
          padding: 'clamp(0.68rem, 1.65cqw, 1.45rem) clamp(1.15rem, 3.2cqw, 2.9rem)',
        }}
      >
        {/* BAND 1: Compact TEDI Slide Header + Scale Constant */}
        <header className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-[clamp(0.35rem,0.7cqw,0.62rem)] shrink-0">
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
            <div className="flex flex-wrap items-baseline gap-x-2.5 min-w-0">
              <h1
                className="font-display font-extrabold italic uppercase leading-none tracking-[-0.01em] bg-gradient-to-r from-[#FF8438] via-[#FF5719] to-[#EE3B5B] bg-clip-text text-transparent pr-1"
                style={{ fontSize: 'clamp(1.2rem, 2.1cqw, 2rem)' }}
              >
                Revoluciones Industriales
              </h1>
              <span
                className="hidden md:inline font-sans text-white/65 whitespace-nowrap"
                style={{ fontSize: 'clamp(0.66rem, 0.86cqw, 0.82rem)' }}
              >
                Distancia temporal a escala real y grandes hitos (0.0 – 4.0)
              </span>
            </div>
          </div>

          <div
            className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 font-mono tabular-nums text-white/75"
            style={{ fontSize: 'clamp(0.58rem, 0.78cqw, 0.74rem)' }}
          >
            <span className="text-[#FF8438] font-semibold">300,000 años = 5 min</span>
            <span aria-hidden="true" className="text-white/25">
              ·
            </span>
            <span>1 s = 1,000 años</span>
            <span aria-hidden="true" className="text-white/25 hidden sm:inline">
              ·
            </span>
            <span className="hidden sm:inline text-white/55">1 ms = 1 año (~1 : 31.5M)</span>
          </div>
        </header>

        {/* BAND 2: HERO MOVING REAL-SCALE TIMELINE ENGINE */}
        <div className="flex flex-col gap-[clamp(0.35rem,0.72cqw,0.62rem)] shrink-0">
          {/* Command & Live Telemetry Strip */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="min-w-0 flex-1">
              {isMidSegment && targetStopIndex !== null ? (
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                  <span
                    className="font-display font-bold italic uppercase tracking-wide text-[#FF8438]"
                    style={{ fontSize: 'clamp(0.8rem, 1.1cqw, 1.05rem)' }}
                  >
                    {isTraveling ? 'Viajando en tiempo real' : 'Viaje en pausa'} → Stage{' '}
                    {TIMELINE_STOPS[targetStopIndex].stageCode}{' '}
                    {TIMELINE_STOPS[targetStopIndex].shortLabel}
                  </span>
                  <span
                    className="font-mono font-semibold tabular-nums text-white"
                    style={{ fontSize: 'clamp(0.72rem, 0.98cqw, 0.92rem)' }}
                  >
                    {formatScaleClock(segmentElapsedSec, segmentTotalSec < 1)} /{' '}
                    {formatSegmentDuration(segmentTotalSec)}
                  </span>
                </div>
              ) : (
                <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                  <span
                    className="font-display font-bold italic uppercase tracking-wide"
                    style={{
                      color: currentStop.accentHex,
                      fontSize: 'clamp(0.8rem, 1.1cqw, 1.05rem)',
                    }}
                  >
                    Stage {currentStop.stageCode} · {currentStop.fullLabel}
                  </span>
                  <span
                    className="font-sans text-white/80 truncate"
                    style={{ fontSize: 'clamp(0.64rem, 0.84cqw, 0.8rem)' }}
                  >
                    {lastCompletedMessage}
                  </span>
                </div>
              )}
            </div>

            {/* Primary Step-Forward Action + Travel Controls */}
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {currentStopIndex > 0 && !isMidSegment && (
                <button
                  type="button"
                  onClick={handleStepBack}
                  title="Volver a la etapa anterior"
                  className="inline-flex items-center gap-1 rounded-md bg-white/[0.06] hover:bg-white/[0.12] px-2.5 py-1.5 text-white/80 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF5719]"
                  style={{ fontSize: 'clamp(0.64rem, 0.82cqw, 0.78rem)' }}
                >
                  <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Anterior</span>
                </button>
              )}

              <button
                type="button"
                onClick={handleAdvanceToNextRevolution}
                className="inline-flex items-center gap-2 rounded-md bg-gradient-to-r from-[#FF5719] to-[#E13B82] hover:brightness-110 px-3.5 py-1.5 font-sans font-semibold text-white shadow-[0_0_24px_rgba(255,87,25,0.32)] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                style={{ fontSize: 'clamp(0.68rem, 0.88cqw, 0.84rem)' }}
              >
                {isTraveling ? (
                  <>
                    <Pause className="h-3.5 w-3.5 fill-current shrink-0" aria-hidden="true" />
                    <span>Pausar recorrido</span>
                  </>
                ) : isMidSegment ? (
                  <>
                    <Play className="h-3.5 w-3.5 fill-current shrink-0" aria-hidden="true" />
                    <span>Continuar recorrido</span>
                  </>
                ) : nextStop ? (
                  <>
                    <span>
                      Avanzar a {nextStop.stageCode} · {nextStop.shortLabel} (
                      {formatSegmentDuration(
                        remainingToNextStopSec > 0
                          ? remainingToNextStopSec
                          : nextStop.deltaSecondsFromPrev
                      )}
                      )
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </>
                ) : (
                  <>
                    <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Reiniciar desde Prehistoria</span>
                  </>
                )}
              </button>

              {isMidSegment && isLongJourney && (
                <>
                  <div
                    role="group"
                    aria-label="Velocidad del tramo"
                    className="inline-flex items-center rounded-md bg-white/[0.06] p-0.5 ring-1 ring-white/12"
                  >
                    {([1, 15, 60] as TravelSpeed[]).map((spd) => (
                      <button
                        key={spd}
                        type="button"
                        onClick={() => setSpeed(spd)}
                        className={`rounded px-2 py-1 font-mono tabular-nums transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          speed === spd
                            ? 'bg-white/20 text-white font-semibold'
                            : 'text-white/55 hover:text-white'
                        }`}
                        style={{ fontSize: 'clamp(0.6rem, 0.76cqw, 0.72rem)' }}
                      >
                        {spd}×
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={handleArriveNow}
                    title="Saltar al final del tramo y llegar a 1760"
                    className="inline-flex items-center gap-1 rounded-md bg-white/[0.07] hover:bg-white/[0.14] px-2.5 py-1.5 text-white/90 ring-1 ring-white/15 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF5719]"
                    style={{ fontSize: 'clamp(0.62rem, 0.8cqw, 0.76rem)' }}
                  >
                    <FastForward className="h-3.5 w-3.5 text-[#FF8438]" aria-hidden="true" />
                    <span>Llegar a 1760</span>
                  </button>
                </>
              )}

              {(currentSeconds > 0 || isMidSegment) && (
                <button
                  type="button"
                  onClick={handleReset}
                  title="Reiniciar al inicio (Prehistoria)"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-white/[0.05] hover:bg-white/[0.12] text-white/70 hover:text-white transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF5719]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {/* THE CONTINUOUS MOVING HORIZONTAL TIMELINE TRACK */}
          <MovingTimelineTrack
            currentSeconds={currentSeconds}
            currentStopIndex={currentStopIndex}
            targetStop={activeTargetStop}
            isTraveling={isTraveling}
            segmentProgress={segmentProgress}
            arrivalPulseCount={arrivalPulseCount}
            onSelectStop={(stopIdx) => {
              setSpeed(1);
              dockAtStop(stopIdx, true);
            }}
          />

          {/* Compact Comparative Jump Strip (5 min -> 110 ms -> 80 ms -> 61 ms -> 15 ms) */}
          <div className="flex flex-wrap items-center justify-between gap-1 rounded-md bg-white/[0.03] px-3 py-1 ring-1 ring-white/[0.07]">
            {TIMELINE_STOPS.map((stop, idx) => {
              const isCurrent = idx === currentStopIndex && !isMidSegment;
              const isTarget = idx === targetStopIndex;
              const isVisited = idx < currentStopIndex;

              return (
                <React.Fragment key={stop.id}>
                  {idx > 0 && (
                    <div
                      aria-hidden="true"
                      className="hidden sm:flex items-center gap-1 text-white/40 font-mono tabular-nums"
                      style={{ fontSize: 'clamp(0.54rem, 0.68cqw, 0.64rem)' }}
                    >
                      <span
                        className={`inline-block h-px ${
                          idx === 1 ? 'w-10 lg:w-14' : idx === 2 ? 'w-5' : idx === 3 ? 'w-3.5' : 'w-2.5'
                        } ${
                          isVisited || isCurrent
                            ? 'bg-gradient-to-r from-[#E13B82] to-[#FF6B2B]'
                            : 'bg-white/20'
                        }`}
                      />
                      <span className={isTarget ? 'text-[#FF8438] font-semibold' : 'text-white/55'}>
                        {idx === 1
                          ? '5:00 min'
                          : `${Math.round(stop.deltaSecondsFromPrev * 1000)} ms`}
                      </span>
                      <span>→</span>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      setSpeed(1);
                      dockAtStop(idx, true);
                    }}
                    className={`inline-flex items-baseline gap-1.5 rounded px-2 py-0.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF5719] ${
                      isCurrent
                        ? 'bg-white/14 text-white ring-1 ring-[#FF6B2B]/70'
                        : isTarget
                          ? 'bg-[#FF5719]/15 text-[#FF9B5E] ring-1 ring-[#FF5719]/40'
                          : isVisited
                            ? 'text-white/80 hover:bg-white/[0.07]'
                            : 'text-white/50 hover:text-white/85 hover:bg-white/[0.05]'
                    }`}
                  >
                    <span
                      className="font-display font-bold italic uppercase"
                      style={{
                        color: isCurrent ? '#FF8438' : stop.accentHex,
                        fontSize: 'clamp(0.66rem, 0.82cqw, 0.78rem)',
                      }}
                    >
                      {stop.stageCode}
                    </span>
                    <span
                      className="font-sans font-medium"
                      style={{ fontSize: 'clamp(0.6rem, 0.76cqw, 0.72rem)' }}
                    >
                      {stop.shortLabel}
                    </span>
                  </button>
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* BAND 3: ERA OVERVIEW & ILLUSTRATED INTERACTIVE MILESTONES (Click any card to jump timeline to that year!) */}
        <div className="grid flex-1 min-h-0 grid-cols-1 lg:grid-cols-12 gap-[clamp(0.6rem,1.2cqw,1.1rem)] items-stretch">
          {/* Left Column (4 cols): Active Era Overview & Scale Comparison */}
          <div className="lg:col-span-4 flex flex-col justify-between rounded-lg bg-[#150717]/80 p-[clamp(0.65rem,1.15cqw,1rem)] ring-1 ring-white/[0.08]">
            <div>
              <div className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="inline-block h-[2px] w-6"
                  style={{ backgroundColor: activeEra.accentHex }}
                />
                <span
                  className="font-sans font-semibold tracking-[0.14em] uppercase text-white/75"
                  style={{ fontSize: 'clamp(0.56rem, 0.7cqw, 0.66rem)' }}
                >
                  Stage {activeEra.stageCode} · {activeEra.categoryLabel}
                </span>
              </div>

              <h2
                className="mt-1 font-display font-extrabold italic uppercase leading-[0.95] text-white"
                style={{ fontSize: 'clamp(1.3rem, 2.05cqw, 1.95rem)' }}
              >
                {activeEra.title}
              </h2>

              <p
                className="mt-1 text-white/70 leading-snug"
                style={{ fontSize: 'clamp(0.64rem, 0.82cqw, 0.78rem)' }}
              >
                {activeEra.subtitle}
              </p>

              {/* Time Distance Comparison */}
              <div className="mt-2.5 grid grid-cols-2 gap-3 border-y border-white/10 py-2">
                <div>
                  <span
                    className="block text-white/50 uppercase tracking-[0.1em]"
                    style={{ fontSize: 'clamp(0.5rem, 0.62cqw, 0.58rem)' }}
                  >
                    Duración real (Δt)
                  </span>
                  <span
                    className="mt-0.5 block font-display font-bold italic tabular-nums text-white"
                    style={{ fontSize: 'clamp(0.98rem, 1.4cqw, 1.32rem)' }}
                  >
                    {activeEra.durationLabel}
                  </span>
                  <span
                    className="text-white/50 tabular-nums"
                    style={{ fontSize: 'clamp(0.54rem, 0.68cqw, 0.64rem)' }}
                  >
                    {activeEra.periodLabel}
                  </span>
                </div>

                <div className="border-l border-white/10 pl-3">
                  <span
                    className="block text-white/50 uppercase tracking-[0.1em]"
                    style={{ fontSize: 'clamp(0.5rem, 0.62cqw, 0.58rem)' }}
                  >
                    Tiempo de viaje (1×)
                  </span>
                  <span
                    className="mt-0.5 block font-display font-bold italic tabular-nums text-[#FF7B33]"
                    style={{ fontSize: 'clamp(0.98rem, 1.4cqw, 1.32rem)' }}
                  >
                    {activeEra.scaleDurationLabel}
                  </span>
                  <span
                    className="text-white/50"
                    style={{ fontSize: 'clamp(0.54rem, 0.68cqw, 0.64rem)' }}
                  >
                    1 s = 1,000 años
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-2 space-y-1">
              <p
                className="text-white/75 leading-snug"
                style={{ fontSize: 'clamp(0.6rem, 0.76cqw, 0.72rem)' }}
              >
                <strong className="text-white/95 font-medium">Motor:</strong>{' '}
                {activeEra.energyAndFocus}.
              </p>
              <p
                className="text-white/45"
                style={{ fontSize: 'clamp(0.56rem, 0.7cqw, 0.66rem)' }}
              >
                Haz clic en cualquier invento para viajar a su año en la escala.
              </p>
            </div>
          </div>

          {/* Right Column (8 cols): Illustrated Chronological 2x2 Milestones Grid + Focused Insight */}
          <div className="lg:col-span-8 flex flex-col justify-between gap-2 min-h-0">
            <div className="grid flex-1 min-h-0 grid-cols-1 sm:grid-cols-2 gap-2">
              {activeEra.milestones.map((milestone, idx) => {
                const milestoneSec = milestone.yearsFromStart / YEARS_PER_SECOND;
                const isReached = currentSeconds >= milestoneSec;
                const isLatestReached = latestReachedInActiveEra?.id === milestone.id;
                const isJustReached = justReachedMilestoneId === milestone.id;
                const isFocused = milestone.id === activeMilestone.id;
                const showPreciseMillis = milestoneSec >= 299.9;
                const clockTag = formatScaleClock(milestoneSec, showPreciseMillis);

                return (
                  <button
                    key={milestone.id}
                    type="button"
                    onClick={() => handleJumpToMilestone(milestone)}
                    title={`Ir a ${milestone.yearLabel} (${clockTag}) en la línea de tiempo`}
                    className={`group flex flex-col justify-between rounded-lg px-3 py-2 text-left transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5719] ${
                      isJustReached
                        ? 'bg-[#FF5719]/20 ring-1 ring-[#FF8438] shadow-[0_0_24px_rgba(255,87,25,0.34)]'
                        : isFocused
                          ? 'bg-white/[0.1] ring-1 ring-[#FF6B2B]/80'
                          : isReached
                            ? 'bg-white/[0.06] hover:bg-white/[0.1] ring-1 ring-white/18'
                            : 'bg-[#160818]/55 hover:bg-white/[0.07] ring-1 ring-white/[0.08] opacity-75 hover:opacity-100'
                    }`}
                  >
                    {/* Top Row: Index + Title + Year */}
                    <div className="flex items-baseline justify-between gap-2">
                      <div className="flex items-baseline gap-1.5 min-w-0">
                        <span
                          className={`font-mono text-[10px] font-semibold tabular-nums shrink-0 ${
                            isReached || isFocused ? 'text-[#FF8438]' : 'text-white/45'
                          }`}
                        >
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <h3
                          className={`font-sans font-semibold truncate ${
                            isReached || isFocused ? 'text-white' : 'text-white/85'
                          }`}
                          style={{ fontSize: 'clamp(0.74rem, 0.94cqw, 0.9rem)' }}
                        >
                          {milestone.title}
                        </h3>
                      </div>

                      <span
                        className="font-mono tabular-nums text-white/60 whitespace-nowrap shrink-0"
                        style={{ fontSize: 'clamp(0.56rem, 0.7cqw, 0.66rem)' }}
                      >
                        {milestone.yearLabel}
                      </span>
                    </div>

                    {/* Center Row: Summary Left + Bespoke Invention Illustration Right */}
                    <div className="my-auto flex items-center justify-between gap-3 py-1">
                      <p
                        className="text-white/75 leading-snug line-clamp-2 flex-1"
                        style={{ fontSize: 'clamp(0.64rem, 0.8cqw, 0.76rem)' }}
                      >
                        {milestone.summary}
                      </p>

                      <InventionIllustration
                        icon={milestone.icon}
                        active={isReached || isFocused}
                        className="h-[clamp(2.8rem,4.7cqw,4.1rem)] w-[clamp(3.7rem,6.2cqw,5.4rem)] group-hover:scale-105"
                      />
                    </div>

                    {/* Bottom Status Row: Live Arrival State + Exact Scale Clock */}
                    <div
                      className="flex items-center justify-between gap-2 border-t border-white/[0.07] pt-1 font-mono tabular-nums"
                      style={{ fontSize: 'clamp(0.54rem, 0.66cqw, 0.62rem)' }}
                    >
                      {isReached ? (
                        <span
                          className={`inline-flex items-center gap-1 font-semibold ${
                            isJustReached || isLatestReached
                              ? 'text-[#FF8438]'
                              : 'text-white/75'
                          }`}
                        >
                          <Check className="h-3 w-3 shrink-0" aria-hidden="true" />
                          <span>
                            {isJustReached
                              ? '¡Hito alcanzado!'
                              : isLatestReached
                                ? 'Activo en escala'
                                : 'Superado'}
                          </span>
                        </span>
                      ) : (
                        <span className="text-white/45 group-hover:text-[#FF8438] transition-colors">
                          Clic para ir a {milestone.yearLabel} →
                        </span>
                      )}

                      <span className={isReached ? 'text-white/75' : 'text-white/45'}>
                        {clockTag}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Milestone Presenter Focus Strip */}
            <div className="shrink-0 rounded-lg bg-white/[0.045] px-3 py-1.5 ring-1 ring-white/[0.09]">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span
                  className="font-sans font-semibold text-[#FF8438]"
                  style={{ fontSize: 'clamp(0.64rem, 0.8cqw, 0.76rem)' }}
                >
                  Hito en foco · {activeMilestone.title} ({activeMilestone.yearLabel})
                </span>
                <span
                  className="font-mono tabular-nums text-white/60"
                  style={{ fontSize: 'clamp(0.56rem, 0.7cqw, 0.66rem)' }}
                >
                  {isActiveMilestoneReached ? 'Alcanzado en' : 'Ocurre en'}{' '}
                  {formatScaleClock(activeMilestoneSeconds, activeMilestoneSeconds >= 299.9)}
                </span>
              </div>
              <p
                className="mt-0.5 text-white/85 leading-snug line-clamp-2"
                style={{ fontSize: 'clamp(0.62rem, 0.78cqw, 0.74rem)' }}
              >
                {activeMilestone.presenterNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
