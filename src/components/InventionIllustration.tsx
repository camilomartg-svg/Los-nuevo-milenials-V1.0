import React from 'react';
import { MilestoneIconKey } from '../data/industrialEras';

interface InventionIllustrationProps {
  icon: MilestoneIconKey;
  active: boolean;
  className?: string;
}

/**
 * 20 bespoke technical/editorial SVG illustrations matching each industrial milestone,
 * styled in TEDI glowing amber-orange and magenta architectural linework.
 */
export const InventionIllustration: React.FC<InventionIllustrationProps> = ({
  icon,
  active,
  className = '',
}) => {
  const strokePrimary = active ? '#FF8A42' : '#E13B82';
  const strokeSecondary = active ? 'rgba(255,255,255,0.88)' : 'rgba(255,255,255,0.48)';
  const fillSoft = active ? 'rgba(255, 107, 43, 0.16)' : 'rgba(225, 59, 130, 0.08)';

  const renderArtwork = () => {
    switch (icon) {
      case 'tools':
        return (
          <>
            {/* Waterwheel / natural energy gear */}
            <circle cx="66" cy="40" r="18" fill={fillSoft} stroke={strokePrimary} strokeWidth="1.8" />
            <circle cx="66" cy="40" r="5" stroke={strokeSecondary} strokeWidth="1.6" />
            <path d="M66 18v8M66 54v8M44 40h8M80 40h8M50.5 24.5l5.5 5.5M76 50l5.5 5.5M81.5 24.5L76 30M56 50l-5.5 5.5" stroke={strokePrimary} strokeWidth="1.6" strokeLinecap="round" />
            {/* Stone axe / hand tool */}
            <path d="M18 56L40 24" stroke={strokeSecondary} strokeWidth="2.4" strokeLinecap="round" />
            <path d="M26 19c7-4 17-3 22 4l-7 10c-6-4-11-6-17-5l2-9Z" fill={fillSoft} stroke={strokePrimary} strokeWidth="1.8" strokeLinejoin="round" />
            {/* Wind / water flow lines */}
            <path d="M14 63c8-3 16 3 24 0M48 64c8-2 16 2 28-1" stroke={strokeSecondary} strokeWidth="1.3" strokeLinecap="round" opacity="0.65" />
          </>
        );

      case 'agriculture':
        return (
          <>
            {/* Terraced field horizon */}
            <path d="M10 58c18-6 36-6 76 0M14 65c20-4 40-4 68 0" stroke={strokeSecondary} strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
            {/* Sun arc */}
            <path d="M64 24a10 10 0 1 1 18 6" fill={fillSoft} stroke={strokePrimary} strokeWidth="1.5" strokeLinecap="round" />
            {/* Two detailed wheat stalks */}
            <path d="M34 57C34 40 35 28 38 14" stroke={strokePrimary} strokeWidth="2" strokeLinecap="round" />
            <path d="M52 57C52 43 54 31 58 20" stroke={strokeSecondary} strokeWidth="1.8" strokeLinecap="round" />
            {/* Wheat grains left stalk */}
            <path d="M36 22c-6-2-8-6-5-9 4 1 6 5 5 9Zm1 9c-6-1-9-5-6-8 4 0 6 4 6 8Zm-1 9c-6-1-9-4-6-8 4 0 6 4 6 8Z" fill={fillSoft} stroke={strokePrimary} strokeWidth="1.4" />
            <path d="M38 20c5-3 9-1 8 3-4 2-7 1-8-3Zm-1 9c6-2 9 0 8 4-4 2-7 0-8-4Zm-1 9c6-2 9 0 8 4-4 2-7 0-8-4Z" fill={fillSoft} stroke={strokePrimary} strokeWidth="1.4" />
            {/* Wheat grains right stalk */}
            <path d="M56 28c-5-2-7-5-4-8 3 1 5 4 4 8Zm-2 9c-5-1-7-4-5-7 3 0 5 3 5 7Z" fill={fillSoft} stroke={strokeSecondary} strokeWidth="1.3" />
            <path d="M57 26c5-2 8 0 7 3-3 2-6 1-7-3Zm-2 9c5-2 8 0 7 3-3 2-6 1-7-3Z" fill={fillSoft} stroke={strokeSecondary} strokeWidth="1.3" />
          </>
        );

      case 'writing':
        return (
          <>
            {/* Parchment scroll */}
            <path d="M22 14h34a6 6 0 0 1 6 6v36a6 6 0 0 1-6 6H22a6 6 0 0 1-6-6V20a6 6 0 0 1 6-6Z" fill={fillSoft} stroke={strokeSecondary} strokeWidth="1.7" />
            <path d="M16 20c0-3 3-6 6-6s6 3 6 6H16Zm40 36c0 3 3 6 6 6s6-3 6-6H56Z" stroke={strokeSecondary} strokeWidth="1.4" />
            {/* Calligraphy lines */}
            <path d="M26 26h24M26 34h26M26 42h20M26 50h14" stroke={strokeSecondary} strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />
            {/* Quill feather pen */}
            <path d="M54 54L80 14c-14 2-24 12-26 26l-4 14 4 0Z" fill={fillSoft} stroke={strokePrimary} strokeWidth="1.8" strokeLinejoin="round" />
            <path d="M50 54l26-36" stroke={strokePrimary} strokeWidth="1.5" strokeLinecap="round" />
          </>
        );

      case 'clock':
        return (
          <>
            {/* Outer gear ring */}
            <circle cx="48" cy="34" r="22" fill={fillSoft} stroke={strokePrimary} strokeWidth="1.8" />
            <circle cx="48" cy="34" r="16" stroke={strokeSecondary} strokeWidth="1.3" strokeDasharray="2.5 3.5" />
            {/* Clock hands */}
            <path d="M48 34V22M48 34l9 5" stroke={strokeSecondary} strokeWidth="2.1" strokeLinecap="round" />
            <circle cx="48" cy="34" r="2.5" fill={strokePrimary} />
            {/* Secondary interlocking cog */}
            <circle cx="76" cy="46" r="9" stroke={strokeSecondary} strokeWidth="1.5" />
            <circle cx="76" cy="46" r="3" stroke={strokePrimary} strokeWidth="1.4" />
            {/* Swinging pendulum */}
            <path d="M48 56v9" stroke={strokePrimary} strokeWidth="1.6" />
            <circle cx="48" cy="66" r="3.5" fill={fillSoft} stroke={strokePrimary} strokeWidth="1.6" />
          </>
        );

      case 'steam':
        return (
          <>
            {/* Rising steam puffs */}
            <path d="M26 17c0-4 6-4 8-2 2-4 9-3 9 1" stroke={strokeSecondary} strokeWidth="1.4" strokeLinecap="round" opacity="0.75" />
            {/* Smokestack & Boiler */}
            <path d="M22 32V20h7v12" stroke={strokeSecondary} strokeWidth="1.7" />
            <rect x="16" y="32" width="34" height="22" rx="4" fill={fillSoft} stroke={strokePrimary} strokeWidth="1.8" />
            <path d="M24 32v22M38 32v22" stroke={strokeSecondary} strokeWidth="1.3" opacity="0.6" />
            {/* Piston rod & Flywheel */}
            <circle cx="70" cy="42" r="16" fill={fillSoft} stroke={strokePrimary} strokeWidth="2" />
            <circle cx="70" cy="42" r="4.5" stroke={strokeSecondary} strokeWidth="1.6" />
            <path d="M70 26v32M54 42h32M59 31l22 22M81 31L59 53" stroke={strokeSecondary} strokeWidth="1.2" opacity="0.6" />
            <path d="M50 42h20" stroke={strokePrimary} strokeWidth="2.4" strokeLinecap="round" />
            {/* Base */}
            <path d="M12 58h72" stroke={strokeSecondary} strokeWidth="1.8" strokeLinecap="round" />
          </>
        );

      case 'loom':
        return (
          <>
            {/* Loom structural frame */}
            <path d="M16 58V18h64v40" stroke={strokeSecondary} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            {/* Warp threads */}
            <path d="M28 22v28M36 22v28M44 22v28M52 22v28M60 22v28M68 22v28" stroke={strokeSecondary} strokeWidth="1.2" opacity="0.55" />
            {/* Woven cloth roller */}
            <rect x="24" y="42" width="48" height="10" rx="2" fill={fillSoft} stroke={strokePrimary} strokeWidth="1.8" />
            {/* Flying shuttle & cross beam */}
            <path d="M18 33h60" stroke={strokePrimary} strokeWidth="1.8" />
            <path d="M40 30h16l4 3-4 3H40l-4-3 4-3Z" fill={strokePrimary} />
            {/* Drive gear */}
            <circle cx="80" cy="48" r="7" fill={fillSoft} stroke={strokePrimary} strokeWidth="1.6" />
          </>
        );

      case 'rail':
        return (
          <>
            {/* Tracks */}
            <path d="M8 60h80M14 64h68" stroke={strokeSecondary} strokeWidth="1.6" strokeLinecap="round" />
            {/* Locomotive boiler & cab */}
            <path d="M24 30h38v20H24Z" fill={fillSoft} stroke={strokePrimary} strokeWidth="1.8" />
            <path d="M62 22h18v28H62Z" fill={fillSoft} stroke={strokeSecondary} strokeWidth="1.8" />
            <rect x="66" y="27" width="10" height="8" rx="1" stroke={strokePrimary} strokeWidth="1.4" />
            {/* Funnel & Cowcatcher */}
            <path d="M28 30l-2-10h10l-2 10" stroke={strokePrimary} strokeWidth="1.7" />
            <path d="M24 44L14 54h10" stroke={strokeSecondary} strokeWidth="1.7" strokeLinejoin="round" />
            {/* Coupled wheels */}
            <circle cx="32" cy="53" r="6" fill="#0E050F" stroke={strokePrimary} strokeWidth="1.8" />
            <circle cx="48" cy="53" r="6" fill="#0E050F" stroke={strokePrimary} strokeWidth="1.8" />
            <circle cx="68" cy="53" r="6" fill="#0E050F" stroke={strokeSecondary} strokeWidth="1.8" />
            <path d="M32 53h16" stroke={strokeSecondary} strokeWidth="1.8" />
          </>
        );

      case 'telegraph':
        return (
          <>
            {/* Wooden base */}
            <rect x="14" y="50" width="54" height="8" rx="2" fill={fillSoft} stroke={strokeSecondary} strokeWidth="1.7" />
            {/* Morse key lever & knob */}
            <path d="M22 34l34 6" stroke={strokePrimary} strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="22" cy="32" r="4.5" fill={fillSoft} stroke={strokePrimary} strokeWidth="1.8" />
            <path d="M40 37v13M52 40v10" stroke={strokeSecondary} strokeWidth="1.8" />
            {/* Signal waves + Morse code dots/dashes */}
            <path d="M66 26a12 12 0 0 1 0 16M73 20a20 20 0 0 1 0 28" stroke={strokePrimary} strokeWidth="1.7" strokeLinecap="round" />
            <circle cx="28" cy="18" r="2" fill={strokePrimary} />
            <path d="M35 18h10" stroke={strokePrimary} strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="51" cy="18" r="2" fill={strokePrimary} />
            <path d="M58 18h8" stroke={strokeSecondary} strokeWidth="2" strokeLinecap="round" />
          </>
        );

      case 'phone':
        return (
          <>
            {/* Classic telephone body & handset */}
            <path d="M18 28c8-7 24-7 32 0l-3 7c-3-3-6-3-8-2v-3H29v3c-2-1-5-1-8 2l-3-7Z" fill={fillSoft} stroke={strokePrimary} strokeWidth="1.8" strokeLinejoin="round" />
            <path d="M24 36h20l6 20H18l6-20Z" fill={fillSoft} stroke={strokeSecondary} strokeWidth="1.7" strokeLinejoin="round" />
            <circle cx="34" cy="46" r="5" stroke={strokePrimary} strokeWidth="1.5" />
            {/* Radio broadcast tower */}
            <path d="M72 56l6-30 6 30M74 44h8M75.5 36h5" stroke={strokeSecondary} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M68 20a14 14 0 0 1 20 0M72 25a8 8 0 0 1 12 0" stroke={strokePrimary} strokeWidth="1.6" strokeLinecap="round" />
          </>
        );

      case 'electricity':
        return (
          <>
            {/* Light bulb glow */}
            <path d="M36 44c0-5-8-9-8-18a14 14 0 1 1 28 0c0 9-8 13-8 18H36Z" fill={fillSoft} stroke={strokePrimary} strokeWidth="1.8" strokeLinejoin="round" />
            <path d="M37 49h10M39 54h6" stroke={strokeSecondary} strokeWidth="1.8" strokeLinecap="round" />
            {/* Lightning bolt inside bulb */}
            <path d="M43 18l-5 10h6l-4 10 9-12h-6l4-8Z" fill={strokePrimary} />
            {/* Power grid transmission lines */}
            <path d="M68 58l6-34 6 34M64 34h20M67 44h14" stroke={strokeSecondary} strokeWidth="1.5" strokeLinecap="round" />
            <path d="M12 24h8M16 14l4 4M60 16l4 3" stroke={strokePrimary} strokeWidth="1.4" strokeLinecap="round" opacity="0.7" />
          </>
        );

      case 'vaccines':
        return (
          <>
            {/* Protective biological shield */}
            <path d="M56 16l20 7v15c0 12-8 20-20 24-12-4-20-12-20-24V23l20-7Z" fill={fillSoft} stroke={strokeSecondary} strokeWidth="1.7" strokeLinejoin="round" />
            <path d="M56 29v16M48 37h16" stroke={strokePrimary} strokeWidth="2.4" strokeLinecap="round" />
            {/* Precision syringe */}
            <path d="M16 56l12-12m0 0l14-14 6 6-14 14-6-6Zm14-14l4-4m-1-3l6 6" stroke={strokePrimary} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </>
        );

      case 'assembly':
        return (
          <>
            {/* Conveyor belt */}
            <rect x="12" y="48" width="72" height="10" rx="5" fill={fillSoft} stroke={strokeSecondary} strokeWidth="1.7" />
            <circle cx="20" cy="53" r="2.2" fill={strokePrimary} />
            <circle cx="38" cy="53" r="2.2" fill={strokePrimary} />
            <circle cx="58" cy="53" r="2.2" fill={strokePrimary} />
            <circle cx="76" cy="53" r="2.2" fill={strokePrimary} />
            {/* Standardized serial units moving on line */}
            <rect x="18" y="34" width="14" height="10" rx="1.5" stroke={strokeSecondary} strokeWidth="1.5" />
            <rect x="41" y="34" width="14" height="10" rx="1.5" fill={fillSoft} stroke={strokePrimary} strokeWidth="1.8" />
            <rect x="64" y="34" width="14" height="10" rx="1.5" fill={fillSoft} stroke={strokePrimary} strokeWidth="1.8" />
            {/* Overhead assembly gantry */}
            <path d="M16 18h64M48 18v12M71 18v10" stroke={strokeSecondary} strokeWidth="1.6" strokeLinecap="round" />
            <path d="M44 30h8" stroke={strokePrimary} strokeWidth="2" strokeLinecap="round" />
          </>
        );

      case 'robotics':
        return (
          <>
            {/* Base pedestal */}
            <path d="M18 58h24l-3-8H21l-3 8Z" fill={fillSoft} stroke={strokeSecondary} strokeWidth="1.7" />
            {/* Articulated industrial robotic arm */}
            <path d="M30 50l10-20 22-8 10 12" stroke={strokePrimary} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="30" cy="50" r="4" fill="#0E050F" stroke={strokeSecondary} strokeWidth="1.7" />
            <circle cx="40" cy="30" r="4.5" fill="#0E050F" stroke={strokePrimary} strokeWidth="1.8" />
            <circle cx="62" cy="22" r="4" fill="#0E050F" stroke={strokePrimary} strokeWidth="1.8" />
            {/* Robotic gripper & precision cube */}
            <path d="M68 38l4-4 4 4M72 34v8" stroke={strokeSecondary} strokeWidth="1.6" strokeLinecap="round" />
            <rect x="65" y="45" width="14" height="12" rx="1.5" fill={fillSoft} stroke={strokeSecondary} strokeWidth="1.5" />
          </>
        );

      case 'microchip':
        return (
          <>
            {/* Outer package & silicon die */}
            <rect x="28" y="16" width="40" height="40" rx="4" fill={fillSoft} stroke={strokePrimary} strokeWidth="1.9" />
            <rect x="37" y="25" width="22" height="22" rx="2" stroke={strokeSecondary} strokeWidth="1.5" />
            {/* Internal circuit traces */}
            <path d="M43 31h10v10H43Z" fill={strokePrimary} opacity="0.35" />
            <path d="M48 25v6M48 41v6M37 36h6M53 36h6" stroke={strokePrimary} strokeWidth="1.5" />
            {/* IC pins on all 4 sides */}
            <path d="M36 10v6M44 10v6M52 10v6M60 10v6M36 56v6M44 56v6M52 56v6M60 56v6M20 24h8M20 32h8M20 40h8M20 48h8M68 24h8M68 32h8M68 40h8M68 48h8" stroke={strokeSecondary} strokeWidth="1.6" strokeLinecap="round" />
          </>
        );

      case 'mobile':
        return (
          <>
            {/* Smartphone silhouette */}
            <rect x="32" y="12" width="30" height="48" rx="5" fill={fillSoft} stroke={strokePrimary} strokeWidth="1.9" />
            <path d="M37 20h20v28H37Z" stroke={strokeSecondary} strokeWidth="1.3" />
            <circle cx="47" cy="54" r="1.8" fill={strokeSecondary} />
            {/* Ubiquitous wireless waves */}
            <path d="M22 26a14 14 0 0 0 0 20M15 21a22 22 0 0 0 0 30M72 26a14 14 0 0 1 0 20M79 21a22 22 0 0 1 0 30" stroke={strokePrimary} strokeWidth="1.6" strokeLinecap="round" opacity="0.85" />
          </>
        );

      case 'internet':
        return (
          <>
            {/* Planetary globe */}
            <circle cx="48" cy="36" r="22" fill={fillSoft} stroke={strokePrimary} strokeWidth="1.8" />
            <ellipse cx="48" cy="36" rx="10" ry="22" stroke={strokeSecondary} strokeWidth="1.3" />
            <path d="M26 36h44M30 25h36M30 47h36" stroke={strokeSecondary} strokeWidth="1.2" opacity="0.7" />
            {/* Connected global network nodes */}
            <circle cx="20" cy="22" r="3" fill={strokePrimary} />
            <circle cx="78" cy="20" r="3" fill={strokePrimary} />
            <circle cx="76" cy="54" r="3" fill={strokeSecondary} />
            <path d="M23 23l11 5M75 21l-11 6M73 53l-11-5" stroke={strokePrimary} strokeWidth="1.4" strokeDasharray="2 2" />
          </>
        );

      case 'cloud':
        return (
          <>
            {/* Cloud architecture */}
            <path d="M28 42h42a10 10 0 0 0 1-20 15 15 0 0 0-28-4 11 11 0 0 0-15 10c-6 1-7 14 0 14Z" fill={fillSoft} stroke={strokePrimary} strokeWidth="1.8" strokeLinejoin="round" />
            {/* Connected data server nodes below */}
            <rect x="20" y="50" width="16" height="10" rx="1.5" stroke={strokeSecondary} strokeWidth="1.5" />
            <rect x="41" y="50" width="16" height="10" rx="1.5" fill={fillSoft} stroke={strokePrimary} strokeWidth="1.6" />
            <rect x="62" y="50" width="16" height="10" rx="1.5" stroke={strokeSecondary} strokeWidth="1.5" />
            <path d="M28 42v8M49 42v8M70 42v8" stroke={strokeSecondary} strokeWidth="1.4" />
          </>
        );

      case 'ai':
        return (
          <>
            {/* Organic brain hemisphere (left) + geometric neural circuit (right) */}
            <path d="M46 16c-10 0-17 6-17 15 0 4 2 7 4 9-3 3-3 9 2 13 3 2 7 3 11 3V16Z" fill={fillSoft} stroke={strokeSecondary} strokeWidth="1.7" strokeLinejoin="round" />
            <path d="M36 27c3 2 4 6 2 10M35 42c3 0 6 2 7 5" stroke={strokeSecondary} strokeWidth="1.3" strokeLinecap="round" opacity="0.7" />
            {/* Synaptic neural network right half */}
            <path d="M48 22h14l8 8M48 36h24M48 50h14l8-8M62 22v28" stroke={strokePrimary} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="62" cy="22" r="3" fill={strokePrimary} />
            <circle cx="72" cy="30" r="3" fill="#FFFFFF" stroke={strokePrimary} strokeWidth="1.5" />
            <circle cx="74" cy="36" r="3" fill={strokePrimary} />
            <circle cx="70" cy="42" r="3" fill="#FFFFFF" stroke={strokePrimary} strokeWidth="1.5" />
            <circle cx="62" cy="50" r="3" fill={strokePrimary} />
          </>
        );

      case 'iot':
        return (
          <>
            {/* Central 5G/IoT hub */}
            <circle cx="48" cy="36" r="9" fill={fillSoft} stroke={strokePrimary} strokeWidth="1.9" />
            <circle cx="48" cy="36" r="3" fill={strokePrimary} />
            {/* Wireless concentric arcs */}
            <circle cx="48" cy="36" r="16" stroke={strokePrimary} strokeWidth="1.2" strokeDasharray="4 4" opacity="0.75" />
            {/* Connected smart endpoints */}
            <path d="M39 30L22 20M57 30l17-10M39 42L22 52M57 42l17 10" stroke={strokeSecondary} strokeWidth="1.4" />
            <rect x="14" y="14" width="10" height="10" rx="2" fill={fillSoft} stroke={strokeSecondary} strokeWidth="1.5" />
            <rect x="72" y="14" width="10" height="10" rx="2" fill={fillSoft} stroke={strokePrimary} strokeWidth="1.5" />
            <rect x="14" y="48" width="10" height="10" rx="2" fill={fillSoft} stroke={strokePrimary} strokeWidth="1.5" />
            <rect x="72" y="48" width="10" height="10" rx="2" fill={fillSoft} stroke={strokeSecondary} strokeWidth="1.5" />
          </>
        );

      case 'cyberphysical':
        return (
          <>
            {/* Physical isometric cube (left) */}
            <path d="M28 20l14 8v18l-14 8-14-8V28l14-8Z" fill={fillSoft} stroke={strokeSecondary} strokeWidth="1.7" strokeLinejoin="round" />
            <path d="M14 28l14 8 14-8M28 36v18" stroke={strokeSecondary} strokeWidth="1.4" />
            {/* Digital twin wireframe cube (right) */}
            <path d="M68 20l14 8v18l-14 8-14-8V28l14-8Z" fill={fillSoft} stroke={strokePrimary} strokeWidth="1.8" strokeDasharray="3 2" strokeLinejoin="round" />
            <path d="M54 28l14 8 14-8M68 36v18" stroke={strokePrimary} strokeWidth="1.4" strokeDasharray="3 2" />
            {/* Bidirectional live sync arrows */}
            <path d="M44 33h8m-2-3 3 3-3 3M52 41h-8m2-3-3 3 3 3" stroke={strokePrimary} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </>
        );
    }
  };

  return (
    <svg
      viewBox="0 0 96 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`shrink-0 transition-all duration-200 ${className}`}
    >
      {renderArtwork()}
    </svg>
  );
};
