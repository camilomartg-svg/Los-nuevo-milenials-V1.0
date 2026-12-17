import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  formatHistoricalYear,
  formatScaleClock,
  TIMELINE_STOPS,
  TimelineStop,
  YEARS_PER_SECOND,
} from '../data/industrialEras';

/**
 * Physical motion constant:
 * 180 px per second on screen = 1,000 historical years per second.
 * - Preindustrial 300,000 years (5 min) = 54,000 px of continuous scrolling ruler
 * - Vapor 110 years (0.11 s)            = 19.8 px
 * - Electricidad 80 years (0.08 s)      = 14.4 px
 * - TIC 61 years (0.061 s)              = 11.0 px
 * - Industria IA 15 years (0.015 s)     = 2.7 px
 */
const PIXELS_PER_SECOND = 180;

interface WorldMilestone {
  id: string;
  order: string;
  label: string;
  year: string;
  seconds: number;
}

const WORLD_MILESTONES: WorldMilestone[] = [
  { id: 'herramientas', order: '01', label: 'Herramientas', year: '~290k a.C.', seconds: 8.24 },
  { id: 'agricultura', order: '02', label: 'Agricultura', year: '~10,000 a.C.', seconds: 288.24 },
  { id: 'escritura', order: '03', label: 'Escritura', year: '3,200 a.C.', seconds: 295.04 },
  { id: 'reloj', order: '04', label: 'Reloj Mecánico', year: 's. XIII–XIV', seconds: 299.54 },
  { id: 'imprenta', order: '03b', label: 'Imprenta', year: '1440', seconds: 299.68 },
];

interface MovingTimelineTrackProps {
  currentSeconds: number;
  currentStopIndex: number;
  targetStop: TimelineStop | null;
  isTraveling: boolean;
  segmentProgress: number; // 0..1 for active travel segment
  arrivalPulseCount: number;
  onSelectStop: (stopIndex: number) => void;
}

export const MovingTimelineTrack: React.FC<MovingTimelineTrackProps> = ({
  currentSeconds,
  currentStopIndex,
  targetStop,
  isTraveling,
  segmentProgress,
  arrivalPulseCount,
  onSelectStop,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [viewportWidth, setViewportWidth] = useState<number>(1100);
  const [showPulse, setShowPulse] = useState<boolean>(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateWidth = () => {
      setViewportWidth(el.clientWidth || 1100);
    };
    updateWidth();

    const observer = new ResizeObserver(updateWidth);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Trigger a crisp 220ms arrival pulse ring each time a transition docks
  useEffect(() => {
    if (arrivalPulseCount === 0) return;
    setShowPulse(true);
    const timer = window.setTimeout(() => setShowPulse(false), 260);
    return () => window.clearTimeout(timer);
  }, [arrivalPulseCount]);

  // Anchor the active "NOW" playhead at 28% from the left edge so approaching history streams from right to left
  const anchorX = viewportWidth * 0.28;
  const cameraWorldX = currentSeconds * PIXELS_PER_SECOND;

  const toScreenX = (seconds: number) =>
    anchorX + (seconds * PIXELS_PER_SECOND - cameraWorldX);

  // Compute virtualized visible ruler ticks (major every 1s = 1,000 yrs, minor every 0.2s = 200 yrs)
  const { majorTicks, minorTicks } = useMemo(() => {
    const minSec = Math.max(0, Math.floor((cameraWorldX - anchorX - 180) / PIXELS_PER_SECOND));
    const maxSec = Math.min(
      300,
      Math.ceil((cameraWorldX + (viewportWidth - anchorX) + 180) / PIXELS_PER_SECOND)
    );

    const majors: { sec: number; x: number; label: string }[] = [];
    const minors: { key: string; x: number }[] = [];

    for (let s = minSec; s <= maxSec; s++) {
      const x = anchorX + (s * PIXELS_PER_SECOND - cameraWorldX);
      const calendarYear = s * YEARS_PER_SECOND - 298240;
      let label: string;
      if (s === 300) {
        label = '1760';
      } else if (calendarYear < 0) {
        const k = Math.round(Math.abs(calendarYear) / 1000);
        label = `-${k}k`;
      } else {
        label = `${calendarYear}`;
      }
      majors.push({ sec: s, x, label });

      // 4 intermediate 200-year ticks per 1,000-year major interval
      if (s < 300) {
        for (let sub = 1; sub <= 4; sub++) {
          const subSec = s + sub * 0.2;
          const subX = anchorX + (subSec * PIXELS_PER_SECOND - cameraWorldX);
          if (subX >= -20 && subX <= viewportWidth + 20) {
            minors.push({ key: `${s}-${sub}`, x: subX });
          }
        }
      }
    }
    return { majorTicks: majors, minorTicks: minors };
  }, [anchorX, cameraWorldX, viewportWidth]);

  // Visible world milestones along the preindustrial stretch
  const visibleWorldMilestones = useMemo(() => {
    return WORLD_MILESTONES.map((m) => ({
      ...m,
      x: anchorX + (m.seconds * PIXELS_PER_SECOND - cameraWorldX),
    })).filter((m) => m.x >= -140 && m.x <= viewportWidth + 140);
  }, [anchorX, cameraWorldX, viewportWidth]);

  // Check if modern industrial cluster (1760–2026, located at 300.000s..300.266s) is within viewport
  const clusterStartX = toScreenX(300.0);
  const clusterEndX = toScreenX(300.266);
  const isClusterVisible = clusterEndX >= -120 && clusterStartX <= viewportWidth + 160;

  // Check if Stop 0 (Prehistoria, 0.000s) is visible
  const stop0X = toScreenX(0);
  const isStop0Visible = stop0X >= -180 && stop0X <= viewportWidth + 180;

  // Check if the destination stop is far off-screen to the right (triggers horizon distance callout)
  const targetStopScreenX = targetStop ? toScreenX(targetStop.targetSeconds) : null;
  const isTargetOffscreenRight =
    targetStop !== null &&
    targetStopScreenX !== null &&
    targetStopScreenX > viewportWidth - 60;

  const remainingSecondsToTarget = targetStop
    ? Math.max(0, targetStop.targetSeconds - currentSeconds)
    : 0;
  const remainingYearsToTarget = Math.round(remainingSecondsToTarget * YEARS_PER_SECOND);

  // Fan out readable station labels for the ultra-compressed 48px industrial cluster (Stops 1..5),
  // keeping clear of the playhead clock on the left of anchorX
  const modernStops = TIMELINE_STOPS.slice(1);
  const clusterFanBaseX = Math.max(
    anchorX + 18,
    Math.min(viewportWidth - 540, clusterStartX + 12)
  );
  const clusterFanSpacing = Math.min(
    114,
    Math.max(82, (viewportWidth - clusterFanBaseX - 24) / 5)
  );

  return (
    <div
      ref={containerRef}
      className="relative w-full overflow-hidden rounded-lg bg-[#0C040E]/90 ring-1 ring-white/[0.1]"
      style={{ height: 'clamp(6.6rem, 11.4cqw, 9.4rem)' }}
    >
      {/* Subtle Horizontal Atmospheric Rail Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 35% 90% at 28% 68%, rgba(255, 87, 25, 0.14) 0%, transparent 72%)',
        }}
      />

      {/* Base Horizontal Timeline Rail (positioned at 68% height) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[68%] h-[2px] bg-white/15"
      />

      {/* Glowing Elapsed Trail Left of the Playhead (from Stop 0 up to current camera position) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[68%] h-[2px] bg-gradient-to-r from-[#C4458B]/60 via-[#E13B82] to-[#FF6B2B] shadow-[0_0_12px_rgba(255,87,25,0.7)]"
        style={{
          left: `${Math.max(0, stop0X)}px`,
          width: `${Math.max(0, anchorX - Math.max(0, stop0X))}px`,
        }}
      />

      {/* Dashed Forward Projection Track Right of Playhead (echoing user's sketch) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[calc(68%-0.5px)] border-t border-dashed border-[#FF7B33]/40"
        style={{
          left: `${anchorX + 6}px`,
          right: '0px',
        }}
      />

      {/* Virtualized Minor 200-Year Ruler Ticks */}
      {minorTicks.map((tick) => (
        <div
          key={tick.key}
          aria-hidden="true"
          className="pointer-events-none absolute top-[68%] h-2 w-px bg-white/15"
          style={{ transform: `translate3d(${tick.x}px, 0, 0)` }}
        />
      ))}

      {/* Virtualized Major 1,000-Year Ruler Ticks & Labels */}
      {majorTicks.map((tick) => (
        <div
          key={tick.sec}
          aria-hidden="true"
          className="pointer-events-none absolute top-[68%] flex flex-col items-center"
          style={{ transform: `translate3d(${tick.x}px, 0, 0)` }}
        >
          <div className="-mt-1.5 h-4 w-px bg-white/35" />
          <span className="mt-1 -translate-x-1/2 font-mono text-[10px] tabular-nums text-white/45 whitespace-nowrap">
            {tick.label}
          </span>
        </div>
      ))}

      {/* World Milestones Gliding Along the Preindustrial Track — Illuminate When Crossed */}
      {visibleWorldMilestones.map((m) => {
        const isReached = currentSeconds >= m.seconds;
        const isJustCrossed =
          isReached && currentSeconds - m.seconds <= 2.5;

        return (
          <div
            key={m.id}
            aria-hidden="true"
            className="pointer-events-none absolute top-[68%] z-10"
            style={{ transform: `translate3d(${m.x}px, 0, 0)` }}
          >
            {isJustCrossed && (
              <div className="absolute -top-4 -left-4 h-8 w-8 rounded-full border border-[#FF8438] opacity-75 animate-ping" />
            )}
            <div
              className={`-mt-[5px] -ml-[5px] h-2.5 w-2.5 rotate-45 transition-all duration-200 ${
                isReached
                  ? 'scale-110 bg-[#FF7B33] ring-2 ring-white shadow-[0_0_14px_#FF5719]'
                  : 'bg-[#E13B82]/70 ring-2 ring-[#0C040E]'
              }`}
            />
            <div
              className={`absolute bottom-4 -translate-x-1/2 whitespace-nowrap rounded px-2 py-0.5 text-center transition-all duration-200 ${
                isReached
                  ? 'bg-[#2A0E1C]/95 ring-1 ring-[#FF7B33]/80 shadow-[0_0_14px_rgba(255,87,25,0.35)]'
                  : 'bg-[#140717]/80 ring-1 ring-white/10'
              }`}
            >
              <span
                className={`block font-sans text-[10px] font-semibold ${
                  isReached ? 'text-[#FFA154]' : 'text-white/75'
                }`}
              >
                {m.order !== '03b' ? `${m.order}. ` : ''}
                {m.label}
              </span>
              <span className="block font-mono text-[9px] tabular-nums text-white/55">
                {m.year}
              </span>
            </div>
          </div>
        );
      })}

      {/* Stop 00.0 Station Marker (Prehistoria) */}
      {isStop0Visible && (
        <button
          type="button"
          onClick={() => onSelectStop(0)}
          className="absolute top-[68%] z-10 cursor-pointer group focus-visible:outline-none"
          style={{ transform: `translate3d(${stop0X}px, 0, 0)` }}
        >
          <div className="-mt-[6px] -ml-[6px] h-3 w-3 rounded-full bg-[#C4458B] ring-2 ring-white/80 shadow-[0_0_12px_#C4458B]" />
          <div className="absolute bottom-5 left-3 whitespace-nowrap rounded bg-[#1D0B1F]/95 px-2.5 py-1 text-left ring-1 ring-[#C4458B]/60 group-hover:ring-white/80 transition-colors">
            <span className="block font-display text-xs font-bold italic uppercase tracking-wide text-[#F38BC5]">
              Stage 00.0 · Preindustrial
            </span>
            <span className="block font-mono text-[10px] tabular-nums text-white/65">
              ~300,000 a.C.
            </span>
          </div>
        </button>
      )}

      {/* Modern Industrial Cluster (1760 – 2026: ALL 4 Revolutions Packed Inside 48 Physical Pixels!) */}
      {isClusterVisible && (
        <>
          {/* Glowing 48px Fiery Band Showing the Literal Physical Compression */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[calc(68%-3px)] h-[8px] rounded-full bg-gradient-to-r from-[#E13B82] via-[#FF5719] to-[#FFA154] shadow-[0_0_20px_rgba(255,87,25,0.95)]"
            style={{
              left: `${clusterStartX}px`,
              width: `${Math.max(48, clusterEndX - clusterStartX)}px`,
            }}
          />

          {/* SVG Leader Lines Connecting Fanned Readable Flags to True Microscopic Rail Pins */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          >
            {modernStops.map((stop, idx) => {
              const pinX = toScreenX(stop.targetSeconds);
              const flagX = clusterFanBaseX + idx * clusterFanSpacing + 42;
              const isSelected = currentStopIndex === stop.stopIndex;
              return (
                <line
                  key={stop.id}
                  x1={pinX}
                  y1="68%"
                  x2={flagX}
                  y2="34%"
                  stroke={isSelected ? '#FF8438' : 'rgba(255,255,255,0.22)'}
                  strokeWidth={isSelected ? 1.5 : 1}
                  strokeDasharray={isSelected ? undefined : '2 2'}
                />
              );
            })}
          </svg>

          {/* True-Scale Pins on the Physical Rail */}
          {modernStops.map((stop) => {
            const pinX = toScreenX(stop.targetSeconds);
            const isSelected = currentStopIndex === stop.stopIndex;
            return (
              <div
                key={`pin-${stop.id}`}
                aria-hidden="true"
                className="pointer-events-none absolute top-[68%] z-10"
                style={{ transform: `translate3d(${pinX}px, 0, 0)` }}
              >
                <div
                  className={`-mt-[5px] -ml-[5px] h-2.5 w-2.5 rounded-full transition-transform duration-150 ${
                    isSelected
                      ? 'scale-125 bg-white ring-2 ring-[#FF5719]'
                      : 'bg-[#FF6B2B] ring-1 ring-[#0C040E]'
                  }`}
                />
              </div>
            );
          })}

          {/* Readable Fanned Station Flags Above the 48px Cluster */}
          {modernStops.map((stop, idx) => {
            const flagLeft = clusterFanBaseX + idx * clusterFanSpacing;
            const isSelected = currentStopIndex === stop.stopIndex;
            return (
              <button
                key={`flag-${stop.id}`}
                type="button"
                onClick={() => onSelectStop(stop.stopIndex)}
                style={{ left: `${flagLeft}px` }}
                className={`absolute top-[10%] z-20 rounded px-2 py-1 text-left transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF5719] ${
                  isSelected
                    ? 'bg-[#280D1B] ring-1 ring-[#FF7B33] shadow-[0_0_16px_rgba(255,87,25,0.35)]'
                    : 'bg-[#170819]/90 ring-1 ring-white/12 hover:ring-white/35'
                }`}
              >
                <span
                  className="block font-display text-[11px] font-bold italic uppercase leading-none"
                  style={{ color: isSelected ? '#FF8438' : stop.accentHex }}
                >
                  {stop.stageCode} · {stop.shortLabel}
                </span>
                <span className="mt-0.5 block font-mono text-[9px] tabular-nums text-white/65 whitespace-nowrap">
                  {stop.yearLabel} · {Math.round(stop.deltaSecondsFromPrev * 1000) >= 1000 ? '5 min' : `${Math.round(stop.deltaSecondsFromPrev * 1000)} ms`}
                </span>
              </button>
            );
          })}

          {/* Compression Bracket Label Beneath the 48px Cluster */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[82%] whitespace-nowrap font-mono text-[10px] tabular-nums text-[#FF8438]"
            style={{ left: `${Math.max(12, clusterStartX - 8)}px` }}
          >
            1760–2026: 48 px (0.266 s)
          </div>
        </>
      )}

      {/* Central Focal Playhead ("NOW" Camera Marker) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 z-20"
        style={{ left: `${anchorX}px` }}
      >
        {/* Vertical Luminous Hairline */}
        <div className="h-full w-[2px] -ml-px bg-gradient-to-b from-[#FF8438]/90 via-[#FF5719] to-transparent" />

        {/* Arrival Pulse Ring */}
        {showPulse && (
          <div className="absolute top-[68%] -mt-5 -ml-5 h-10 w-10 rounded-full border-2 border-[#FF8438] opacity-75 animate-ping" />
        )}

        {/* Active Node Diamond on Rail */}
        <div className="absolute top-[68%] -mt-[7px] -ml-[7px] h-3.5 w-3.5 rotate-45 bg-white ring-2 ring-[#FF5719] shadow-[0_0_16px_#FF5719]" />

        {/* Live Year & Clock Readout Anchored Left of Playhead (Always clear of approaching stations) */}
        <div className="absolute top-2.5 right-3 whitespace-nowrap text-right">
          <div className="font-mono text-[11px] font-semibold tabular-nums text-[#FF8438] leading-tight">
            {formatScaleClock(currentSeconds, currentSeconds >= 299.9)}
          </div>
          <div className="font-sans text-[11px] font-semibold tabular-nums text-white leading-tight">
            {formatHistoricalYear(currentSeconds)}
          </div>
        </div>
      </div>

      {/* Right-Edge Horizon Guide When Target Revolution Is Still Far Away Off-Screen */}
      {isTargetOffscreenRight && targetStop && (
        <div className="pointer-events-none absolute right-3 top-1/2 z-20 -translate-y-1/2 rounded-md bg-[#160718]/92 px-3 py-2 text-right ring-1 ring-[#FF6B2B]/45 backdrop-blur-sm">
          <div className="flex items-center justify-end gap-1.5 font-display text-xs font-bold italic uppercase tracking-wide text-[#FF8438]">
            <span>Destino · Stage {targetStop.stageCode} ({targetStop.yearLabel})</span>
            <ArrowRight
              className={`h-3.5 w-3.5 ${isTraveling ? 'translate-x-0.5 transition-transform' : ''}`}
              aria-hidden="true"
            />
          </div>
          <div className="mt-0.5 font-mono text-[11px] font-semibold tabular-nums text-white">
            Faltan {formatScaleClock(remainingSecondsToTarget)}
          </div>
          <div className="font-sans text-[10px] tabular-nums text-white/60">
            {remainingYearsToTarget.toLocaleString('es-ES')} años por delante
          </div>
        </div>
      )}

      {/* Left/Right Soft Edge Vignette Masks for Infinite Camera Depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#0C040E] to-transparent z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#0C040E] to-transparent z-10"
      />

      {/* Segment Progress Hairline Along Bottom Edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-white/[0.06] z-20"
      >
        <div
          className="h-full bg-gradient-to-r from-[#E13B82] via-[#FF5719] to-[#FF8438]"
          style={{ width: `${Math.min(100, Math.max(0, segmentProgress * 100))}%` }}
        />
      </div>
    </div>
  );
};
