import React from 'react';

interface NeuroSymbolicDiagramProps {
  compact?: boolean;
}

/**
 * Bespoke dark-obsidian TEDI architectural visualization for Family 07 (Neuro-Symbolic Systems):
 * fuses a Deterministic Rule/Physics Engine (left) with a Neural Pattern Network (right)
 * into a Verified Optimal Engineering Output (center-bottom).
 */
export const NeuroSymbolicDiagram: React.FC<NeuroSymbolicDiagramProps> = ({
  compact = false,
}) => {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0B040D]">
      {/* Ambient Dual Glow (Magenta Deterministic Left + Fiery Orange Neural Right) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 46% 72% at 24% 46%, rgba(225, 59, 130, 0.28) 0%, transparent 70%),
            radial-gradient(ellipse 46% 72% at 76% 46%, rgba(255, 87, 25, 0.3) 0%, transparent 70%)
          `,
        }}
      />

      <svg
        viewBox="0 0 640 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 h-full w-full"
        role="img"
        aria-label="Arquitectura neuro-simbólica: motor determinístico de reglas físicas combinado con red neuronal hacia una solución validada"
      >
        <defs>
          <linearGradient id="nsFlowLeft" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#E13B82" />
            <stop offset="100%" stopColor="#FF7B33" />
          </linearGradient>
          <linearGradient id="nsFlowRight" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FF8438" />
            <stop offset="100%" stopColor="#FF5719" />
          </linearGradient>
          <pattern id="nsGrid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              stroke="rgba(255,255,255,0.04)"
              strokeWidth="1"
            />
          </pattern>
        </defs>

        <rect width="640" height="360" fill="url(#nsGrid)" />

        {/* LEFT ENGINE: Deterministic Symbolic Rules & Physics */}
        <g transform="translate(52, 54)">
          <rect
            width="216"
            height="156"
            rx="10"
            fill="rgba(24, 9, 28, 0.9)"
            stroke="#E13B82"
            strokeWidth="1.6"
          />
          <text
            x="18"
            y="30"
            fill="#F38BC5"
            fontSize="11"
            fontWeight="700"
            fontFamily="monospace"
            letterSpacing="1.2"
          >
            MOTOR SIMBÓLICO
          </text>
          <text
            x="18"
            y="48"
            fill="rgba(255,255,255,0.6)"
            fontSize="10.5"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            Reglas físicas y normativa estricta
          </text>

          {/* Rule Blocks */}
          <rect
            x="18"
            y="64"
            width="180"
            height="24"
            rx="4"
            fill="rgba(225,59,130,0.12)"
            stroke="rgba(225,59,130,0.45)"
          />
          <text x="28" y="80" fill="#FFFFFF" fontSize="10.5" fontFamily="monospace">
            IF pieza &lt; X_min → BLOQUEAR
          </text>

          <rect
            x="18"
            y="96"
            width="180"
            height="24"
            rx="4"
            fill="rgba(255,255,255,0.04)"
            stroke="rgba(255,255,255,0.16)"
          />
          <text x="28" y="112" fill="rgba(255,255,255,0.85)" fontSize="10.5" fontFamily="monospace">
            CHECK carga_estructural ≤ σ
          </text>

          <text
            x="18"
            y="141"
            fill="#E13B82"
            fontSize="10"
            fontWeight="600"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            ✓ Garantía 100% determinística
          </text>
        </g>

        {/* RIGHT ENGINE: Neural Network / ML Pattern Finder */}
        <g transform="translate(372, 54)">
          <rect
            width="216"
            height="156"
            rx="10"
            fill="rgba(28, 10, 18, 0.9)"
            stroke="#FF6B2B"
            strokeWidth="1.6"
          />
          <text
            x="18"
            y="30"
            fill="#FF964F"
            fontSize="11"
            fontWeight="700"
            fontFamily="monospace"
            letterSpacing="1.2"
          >
            RED NEURONAL / ML
          </text>
          <text
            x="18"
            y="48"
            fill="rgba(255,255,255,0.6)"
            fontSize="10.5"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            Patrones y búsqueda acelerada
          </text>

          {/* Stylized Multi-Layer Neural Mesh */}
          <g stroke="rgba(255, 123, 51, 0.45)" strokeWidth="1.2">
            <line x1="42" y1="78" x2="108" y2="74" />
            <line x1="42" y1="78" x2="108" y2="100" />
            <line x1="42" y1="104" x2="108" y2="74" />
            <line x1="42" y1="104" x2="108" y2="100" />
            <line x1="42" y1="104" x2="108" y2="122" />
            <line x1="108" y1="74" x2="174" y2="88" />
            <line x1="108" y1="100" x2="174" y2="88" />
            <line x1="108" y1="100" x2="174" y2="112" />
            <line x1="108" y1="122" x2="174" y2="112" />
          </g>
          {/* Nodes */}
          {[
            [42, 78],
            [42, 104],
            [108, 74],
            [108, 100],
            [108, 122],
            [174, 88],
            [174, 112],
          ].map(([cx, cy], idx) => (
            <circle
              key={idx}
              cx={cx}
              cy={cy}
              r={cx === 108 ? 5.5 : 4.5}
              fill={cx === 174 ? '#FFFFFF' : '#FF5719'}
              stroke="#FF964F"
              strokeWidth="1.6"
            />
          ))}

          <text
            x="18"
            y="141"
            fill="#FF964F"
            fontSize="10"
            fontWeight="600"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            ✦ Explora soluciones en milisegundos
          </text>
        </g>

        {/* Converging Fusion Paths */}
        <path
          d="M160 210 C160 250, 245 245, 275 266"
          stroke="url(#nsFlowLeft)"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M480 210 C480 250, 395 245, 365 266"
          stroke="url(#nsFlowRight)"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* Bidirectional Bridge Between Both Engines */}
        <path
          d="M268 132 H372"
          stroke="rgba(255,255,255,0.45)"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
        <circle cx="320" cy="132" r="14" fill="#18081A" stroke="#FF7B33" strokeWidth="1.8" />
        <text
          x="320"
          y="137"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="15"
          fontWeight="700"
        >
          +
        </text>

        {/* CENTER-BOTTOM: Validated Optimal Output */}
        {!compact && (
          <g transform="translate(186, 266)">
            <rect
              width="268"
              height="62"
              rx="10"
              fill="rgba(255, 87, 25, 0.16)"
              stroke="#FF8438"
              strokeWidth="1.8"
            />
            <text
              x="134"
              y="26"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="12.5"
              fontWeight="700"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              SOLUCIÓN ÓPTIMA Y VALIDADA
            </text>
            <text
              x="134"
              y="46"
              textAnchor="middle"
              fill="#FFA154"
              fontSize="10.5"
              fontFamily="monospace"
            >
              Cero violaciones normativas · Máxima eficiencia
            </text>
          </g>
        )}
      </svg>
    </div>
  );
};
