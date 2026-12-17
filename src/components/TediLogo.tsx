import React from 'react';

interface TediLogoProps {
  className?: string;
}

export const TediLogo: React.FC<TediLogoProps> = ({ className = '' }) => {
  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* Geometric interlocking modular mark faithful to TEDI brand identity */}
      <svg
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-[1.9em] w-[1.9em] shrink-0"
        aria-hidden="true"
      >
        <g transform="rotate(24 22 22)">
          {/* Upper pixel accent notch */}
          <rect x="13" y="4" width="7.5" height="7.5" rx="0.8" fill="#E8384F" />
          {/* Right coral-red square block */}
          <rect x="19" y="10.5" width="15" height="15" rx="1.2" fill="#EC3D45" />
          {/* Lower-left vibrant orange square block */}
          <rect x="7" y="21.5" width="14.5" height="14.5" rx="1.2" fill="#FF6624" />
        </g>
      </svg>

      <span className="font-sans text-[1.45em] font-medium tracking-[0.16em] text-white leading-none">
        TEDI
      </span>
    </div>
  );
};
