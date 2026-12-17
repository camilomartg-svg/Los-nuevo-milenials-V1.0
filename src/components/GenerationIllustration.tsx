import React from 'react';
import { GenerationIllustrationKey } from '../data/generations';

interface GenerationIllustrationProps {
  kind: GenerationIllustrationKey;
  accent?: string;
  className?: string;
}

/**
 * 8 bespoke architectural SVG illustrations depicting the Before & After technological
 * worlds of each generational cohort (matching the infographic's technical drawing motifs).
 */
export const GenerationIllustration: React.FC<GenerationIllustrationProps> = ({
  kind,
  accent = '#FF7B33',
  className = '',
}) => {
  const strokeMain = accent;
  const strokeSoft = 'rgba(255,255,255,0.78)';
  const strokeMuted = 'rgba(255,255,255,0.34)';
  const fillGlow = `${accent}24`;

  const renderArtwork = () => {
    switch (kind) {
      case 'old-before':
        return (
          <>
            {/* Retro cassette/keyboard + Floppy disk + Push-button landline */}
            <rect x="8" y="24" width="32" height="24" rx="2.5" fill={fillGlow} stroke={strokeSoft} strokeWidth="1.6" />
            <rect x="13" y="29" width="22" height="9" rx="1" stroke={strokeMain} strokeWidth="1.4" />
            <path d="M13 43h4m4 0h4m4 0h6" stroke={strokeSoft} strokeWidth="1.5" strokeLinecap="round" />

            {/* 3.5" Floppy disk */}
            <path d="M48 16h22l5 5v29a2 2 0 0 1-2 2H48a2 2 0 0 1-2-2V18a2 2 0 0 1 2-2Z" fill={fillGlow} stroke={strokeMain} strokeWidth="1.7" />
            <rect x="53" y="16" width="13" height="11" stroke={strokeSoft} strokeWidth="1.3" />
            <rect x="52" y="34" width="17" height="14" rx="1" stroke={strokeSoft} strokeWidth="1.3" />

            {/* Wired desk telephone */}
            <path d="M84 23c6-4 18-4 24 0l-2 6h-5v-2H91v2h-5l-2-6Z" fill={fillGlow} stroke={strokeSoft} strokeWidth="1.5" strokeLinejoin="round" />
            <rect x="84" y="31" width="24" height="21" rx="2.5" stroke={strokeSoft} strokeWidth="1.5" />
            <path d="M90 38h2m4 0h2m4 0h2M90 44h2m4 0h2m4 0h2" stroke={strokeMain} strokeWidth="1.7" strokeLinecap="round" />
          </>
        );

      case 'old-after':
        return (
          <>
            {/* Modern widescreen desktop monitor + AI neural copilot chip */}
            <rect x="14" y="16" width="44" height="30" rx="3" fill={fillGlow} stroke={strokeSoft} strokeWidth="1.7" />
            <path d="M29 52h14M36 46v6" stroke={strokeSoft} strokeWidth="1.7" strokeLinecap="round" />
            <path d="M22 26h14M22 33h24M22 39h18" stroke={strokeMuted} strokeWidth="1.5" strokeLinecap="round" />
            {/* Bridge connection */}
            <path d="M58 31h14" stroke={strokeMain} strokeWidth="1.8" strokeDasharray="3 2" />
            {/* Glowing AI core node */}
            <rect x="74" y="18" width="26" height="26" rx="4" fill={fillGlow} stroke={strokeMain} strokeWidth="1.8" />
            <text x="87" y="35" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="monospace">
              IA
            </text>
            <path d="M81 12v6M87 12v6M93 12v6M81 44v6M87 44v6M93 44v6M100 25h6M100 31h6M100 37h6" stroke={strokeMain} strokeWidth="1.5" strokeLinecap="round" />
          </>
        );

      case 'work-before':
        return (
          <>
            {/* Laptop with web search bar */}
            <rect x="12" y="16" width="42" height="28" rx="2.5" fill={fillGlow} stroke={strokeSoft} strokeWidth="1.7" />
            <path d="M6 48h54l-4-4H10l-4 4Z" stroke={strokeSoft} strokeWidth="1.6" strokeLinejoin="round" />
            <rect x="19" y="25" width="28" height="7" rx="3.5" stroke={strokeMain} strokeWidth="1.4" />
            <circle cx="42" cy="28.5" r="1.6" fill={strokeMain} />
            {/* Open university textbook & manual notes */}
            <path d="M66 20c8-3 15-1 19 3 4-4 11-6 19-3v28c-8-3-15-1-19 3-4-4-11-6-19-3V20Z" fill={fillGlow} stroke={strokeMain} strokeWidth="1.7" strokeLinejoin="round" />
            <path d="M85 23v28M72 28h8M72 34h8M72 40h6M90 28h8M90 34h8M90 40h6" stroke={strokeSoft} strokeWidth="1.3" strokeLinecap="round" />
          </>
        );

      case 'work-after':
        return (
          <>
            {/* Prompt dialog bubble */}
            <path d="M12 18h26a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3H24l-7 6v-6h-5a3 3 0 0 1-3-3V21a3 3 0 0 1 3-3Z" fill={fillGlow} stroke={strokeSoft} strokeWidth="1.6" />
            <path d="M17 26h16M17 31h11" stroke={strokeMain} strokeWidth="1.5" strokeLinecap="round" />
            {/* Human-AI collaborative audit console */}
            <rect x="46" y="22" width="34" height="26" rx="3" fill={fillGlow} stroke={strokeMain} strokeWidth="1.8" />
            <circle cx="57" cy="33" r="4" stroke={strokeSoft} strokeWidth="1.5" />
            <circle cx="70" cy="36" r="3.5" stroke={strokeMain} strokeWidth="1.5" />
            <path d="M51 44c2-4 10-4 12 0" stroke={strokeSoft} strokeWidth="1.4" strokeLinecap="round" />
            {/* Audit / curation branches */}
            <path d="M80 35h14m0 0-4-4m4 4-4 4M94 21v28" stroke={strokeMain} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="104" cy="24" r="3.5" fill={fillGlow} stroke={strokeMain} strokeWidth="1.5" />
            <circle cx="104" cy="35" r="3.5" fill={strokeMain} />
            <circle cx="104" cy="46" r="3.5" fill={fillGlow} stroke={strokeSoft} strokeWidth="1.5" />
          </>
        );

      case 'edu-before':
        return (
          <>
            {/* School desk */}
            <path d="M10 26h30l-4 7H14l-4-7Zm6 7v19M34 33v19M12 43h26" stroke={strokeSoft} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            {/* Backpack */}
            <rect x="48" y="22" width="22" height="28" rx="6" fill={fillGlow} stroke={strokeMain} strokeWidth="1.7" />
            <path d="M55 22v-4a4 4 0 0 1 8 0v4M52 36h14v9H52Z" stroke={strokeSoft} strokeWidth="1.4" />
            {/* Spiral notebook */}
            <rect x="80" y="18" width="24" height="32" rx="2" fill={fillGlow} stroke={strokeSoft} strokeWidth="1.6" />
            <path d="M77 24h5M77 31h5M77 38h5M77 45h5M87 26h11M87 33h11M87 40h8" stroke={strokeMain} strokeWidth="1.5" strokeLinecap="round" />
          </>
        );

      case 'edu-after':
        return (
          <>
            {/* Hybrid study tablet / notebook */}
            <rect x="14" y="16" width="32" height="38" rx="3" fill={fillGlow} stroke={strokeSoft} strokeWidth="1.7" />
            <path d="M21 25h18M21 32h18M21 39h12" stroke={strokeSoft} strokeWidth="1.4" strokeLinecap="round" />
            <circle cx="30" cy="48" r="1.5" fill={strokeMain} />
            {/* Curved instant-answer pathway */}
            <path d="M46 35c10 0 10-10 22-10m-4-3 4 3-4 3" stroke={strokeMain} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M46 41c10 0 10 6 22 6" stroke={strokeMuted} strokeWidth="1.4" strokeDasharray="3 2" />
            {/* AI tutor processor */}
            <rect x="72" y="19" width="28" height="28" rx="4" fill={fillGlow} stroke={strokeMain} strokeWidth="1.9" />
            <text x="86" y="37" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="monospace">
              IA
            </text>
            <path d="M79 13v6M86 13v6M93 13v6M79 47v6M86 47v6M93 47v6M100 26h6M100 33h6M100 40h6" stroke={strokeMain} strokeWidth="1.5" strokeLinecap="round" />
          </>
        );

      case 'native-before':
        return (
          <>
            {/* Seamless ambient voice & neural horizon (no pre-AI boundary) */}
            <circle cx="58" cy="34" r="20" fill={fillGlow} stroke={strokeMain} strokeWidth="1.6" strokeDasharray="4 3" />
            <circle cx="58" cy="34" r="11" stroke={strokeSoft} strokeWidth="1.5" />
            <circle cx="58" cy="34" r="3.5" fill={strokeMain} />
            {/* Smooth continuous acoustic waves */}
            <path d="M14 34c8-10 14 10 22 0M80 34c8-10 14 10 22 0" stroke={strokeSoft} strokeWidth="1.7" strokeLinecap="round" />
            <path d="M22 47h72" stroke={strokeMuted} strokeWidth="1.3" strokeLinecap="round" />
          </>
        );

      case 'native-after':
        return (
          <>
            {/* Multimodal constellation: Human center + Autonomous AI orbits */}
            <circle cx="58" cy="34" r="9" fill={fillGlow} stroke="#FFFFFF" strokeWidth="1.8" />
            <ellipse cx="58" cy="34" rx="34" ry="14" stroke={strokeMain} strokeWidth="1.6" transform="rotate(-14 58 34)" />
            <ellipse cx="58" cy="34" rx="34" ry="14" stroke={strokeSoft} strokeWidth="1.2" opacity="0.6" transform="rotate(16 58 34)" />
            <circle cx="26" cy="28" r="4" fill={strokeMain} />
            <circle cx="90" cy="24" r="4" fill={strokeMain} />
            <circle cx="88" cy="46" r="3.5" fill="#FFFFFF" />
            <circle cx="30" cy="46" r="3" stroke={strokeSoft} strokeWidth="1.5" fill="#0E050F" />
          </>
        );
    }
  };

  return (
    <svg
      viewBox="0 0 116 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {renderArtwork()}
    </svg>
  );
};
