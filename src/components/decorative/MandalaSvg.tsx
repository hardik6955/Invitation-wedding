import React, { useId } from 'react';

interface MandalaSvgProps {
  className?: string;
  color?: string;
  accentColor?: string;
  crimsonColor?: string;
  variant?: 'on-ivory' | 'on-maroon';
  opacity?: number;
  animate?: boolean;
}

/**
 * Multi-ring counter-rotating Gujarati mandala with metallic foil gradients and jewel bindis.
 */
export const MandalaSvg: React.FC<MandalaSvgProps> = React.memo(({
  className = 'w-72 h-72',
  color,
  accentColor,
  crimsonColor,
  variant = 'on-ivory',
  opacity,
  animate = true,
}) => {
  const uid = useId().replace(/:/g, '');
  const isMaroon = variant === 'on-maroon';

  const primary = color ?? (isMaroon ? '#F5D98B' : '#B8860B');
  const highlight = accentColor ?? (isMaroon ? '#FAF0C8' : '#D4AF37');
  const deepGold = isMaroon ? '#D4AF37' : '#8F6808';
  const crimson = crimsonColor ?? (isMaroon ? '#D4AF37' : '#064E3B');
  const effectiveOpacity = opacity ?? (isMaroon ? 0.28 : 0.42);

  const petals16 = Array.from({ length: 16 }, (_, i) => i * 22.5);
  const petals12 = Array.from({ length: 12 }, (_, i) => i * 30);
  const petals8 = Array.from({ length: 8 }, (_, i) => i * 45);
  const dots24 = Array.from({ length: 24 }, (_, i) => i * 15);
  const beads32 = Array.from({ length: 32 }, (_, i) => i * 11.25);

  const goldGradId = `mandala-gold-${uid}`;
  const petalWashId = `mandala-wash-${uid}`;
  const auraId = `mandala-aura-${uid}`;

  return (
    <svg
      viewBox="0 0 400 400"
      className={className}
      style={{ opacity: effectiveOpacity }}
      aria-hidden="true"
      fill="none"
    >
      <defs>
        <linearGradient id={goldGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={highlight} />
          <stop offset="45%" stopColor={primary} />
          <stop offset="100%" stopColor={deepGold} />
        </linearGradient>

        <radialGradient id={petalWashId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={highlight} stopOpacity="0.22" />
          <stop offset="65%" stopColor={primary} stopOpacity="0.12" />
          <stop offset="100%" stopColor={crimson} stopOpacity="0.14" />
        </radialGradient>

        <radialGradient id={auraId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={highlight} stopOpacity="0.32" />
          <stop offset="42%" stopColor={primary} stopOpacity="0.14" />
          <stop offset="78%" stopColor={crimson} stopOpacity="0.06" />
          <stop offset="100%" stopColor={crimson} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Soft luminous ambient halo */}
      <circle cx="200" cy="200" r="190" fill={`url(#${auraId})`} />

      {/* LAYER 1: Outer temple rim + 16 ornate lotus petals (clockwise) */}
      <g
        className={animate ? 'animate-mandala-outer' : undefined}
        style={{ transformOrigin: '200px 200px' }}
      >
        <circle
          cx="200"
          cy="200"
          r="193"
          stroke={`url(#${goldGradId})`}
          strokeWidth="1.2"
          strokeDasharray="2 5"
        />
        <circle cx="200" cy="200" r="181" stroke={`url(#${goldGradId})`} strokeWidth="1.45" />
        <circle
          cx="200"
          cy="200"
          r="175"
          stroke={crimson}
          strokeWidth="0.75"
          strokeOpacity="0.55"
        />

        {beads32.map((angle) => (
          <circle
            key={`rim-${angle}`}
            cx="200"
            cy="13"
            r="1.9"
            fill={angle % 22.5 === 0 ? crimson : highlight}
            fillOpacity={angle % 22.5 === 0 ? 0.85 : 0.75}
            transform={`rotate(${angle} 200 200)`}
          />
        ))}

        {petals16.map((angle) => (
          <g key={`p16-${angle}`} transform={`rotate(${angle} 200 200)`}>
            <path
              d="M200 22 C215 48 214 78 200 100 C186 78 185 48 200 22 Z"
              stroke={`url(#${goldGradId})`}
              strokeWidth="1.25"
              fill={`url(#${petalWashId})`}
            />
            <path
              d="M200 38 C207 55 206 74 200 89 C194 74 193 55 200 38 Z"
              stroke={crimson}
              strokeWidth="0.85"
              strokeOpacity="0.7"
            />
            <circle cx="200" cy="29" r="2.2" fill={crimson} fillOpacity="0.82" />
            <circle cx="200" cy="18" r="2.6" fill={highlight} stroke={primary} strokeWidth="0.7" />
          </g>
        ))}
      </g>

      {/* LAYER 2: Middle filigree track + 24 pearl bindus + 12 arches (counter-clockwise) */}
      <g
        className={animate ? 'animate-mandala-mid' : undefined}
        style={{ transformOrigin: '200px 200px' }}
      >
        <circle
          cx="200"
          cy="200"
          r="142"
          stroke={`url(#${goldGradId})`}
          strokeWidth="1.15"
          strokeDasharray="6 3.5"
        />
        <circle cx="200" cy="200" r="134" stroke={crimson} strokeWidth="0.85" strokeOpacity="0.55" />
        <circle cx="200" cy="200" r="102" stroke={`url(#${goldGradId})`} strokeWidth="1.3" />

        {petals12.map((angle) => (
          <g key={`p12-${angle}`} transform={`rotate(${angle} 200 200)`}>
            <path
              d="M200 96 C214 114 211 130 200 137 C189 130 186 114 200 96 Z"
              stroke={`url(#${goldGradId})`}
              strokeWidth="1.15"
              fill={primary}
              fillOpacity="0.14"
            />
            <path
              d="M200 141 C208 154 206 167 200 174 C194 167 192 154 200 141 Z"
              stroke={highlight}
              strokeWidth="1"
              fill={crimson}
              fillOpacity="0.14"
            />
            <circle cx="200" cy="156" r="1.9" fill={crimson} fillOpacity="0.78" />
          </g>
        ))}

        {dots24.map((angle, idx) => (
          <circle
            key={`dot-${angle}`}
            cx="200"
            cy="118"
            r={idx % 2 === 0 ? 2.4 : 1.7}
            fill={idx % 2 === 0 ? crimson : highlight}
            fillOpacity="0.85"
            transform={`rotate(${angle} 200 200)`}
          />
        ))}
      </g>

      {/* LAYER 3: Inner radiant lotus + breathing jewel core (clockwise) */}
      <g
        className={animate ? 'animate-mandala-inner' : undefined}
        style={{ transformOrigin: '200px 200px' }}
      >
        <circle cx="200" cy="200" r="88" stroke={`url(#${goldGradId})`} strokeWidth="1.15" />
        <circle
          cx="200"
          cy="200"
          r="64"
          stroke={crimson}
          strokeWidth="1.05"
          strokeOpacity="0.65"
          strokeDasharray="3 3"
        />

        {petals8.map((angle) => (
          <g key={`p8-${angle}`} transform={`rotate(${angle} 200 200)`}>
            <path
              d="M200 112 C210 132 208 156 200 170 C192 156 190 132 200 112 Z"
              stroke={`url(#${goldGradId})`}
              strokeWidth="1.15"
              fill={highlight}
              fillOpacity="0.2"
            />
            <circle cx="200" cy="126" r="2.1" fill={crimson} fillOpacity="0.85" />
          </g>
        ))}

        <circle
          cx="200"
          cy="200"
          r="30"
          stroke={`url(#${goldGradId})`}
          strokeWidth="1.35"
          fill={primary}
          fillOpacity="0.12"
        />
        <circle cx="200" cy="200" r="22" stroke={crimson} strokeWidth="0.9" strokeOpacity="0.7" />
      </g>

      {/* Central sacred pulse lotus bindu */}
      <g
        className={animate ? 'animate-mandala-core' : undefined}
        style={{ transformOrigin: '200px 200px' }}
      >
        <circle cx="200" cy="200" r="14" fill={highlight} fillOpacity="0.28" />
        <circle cx="200" cy="200" r="7.5" fill={crimson} fillOpacity="0.88" />
        <circle cx="200" cy="200" r="3.4" fill={highlight} />
      </g>
    </svg>
  );
});
MandalaSvg.displayName = 'MandalaSvg';
