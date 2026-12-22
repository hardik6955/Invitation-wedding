import React, { useId } from 'react';
import { GujaratiNumberDisplay } from './GujaratiNumberDisplay';
import { GoldenBorderReflection } from './GoldenBorderReflection';

interface CountdownTileProps {
  value: string;
  label: string;
  icon: React.ReactNode;
  reducedMotion?: boolean;
  showConnectorAfter?: boolean;
  orbitDelaySec?: number;
}

// Pointed top crown + sculpted ogee shoulders + pointed ornamental bottom
const OUTER_TILE_PATH =
  'M 68 4 C 77 15, 92 17, 102 25 C 115 28, 128 38, 130 52 L 130 104 C 128 118, 115 128, 102 131 C 92 139, 77 141, 68 152 C 59 141, 44 139, 34 131 C 21 128, 8 118, 6 104 L 6 52 C 8 38, 21 28, 34 25 C 44 17, 59 15, 68 4 Z';

const INNER_TILE_PATH =
  'M 68 10 C 76 19.5, 90 21.5, 99.5 29 C 111 31.5, 122.5 40.5, 124.5 53 L 124.5 103 C 122.5 115.5, 111 124.5, 99.5 127 C 90 134.5, 76 136.5, 68 146 C 60 136.5, 46 134.5, 36.5 127 C 25 124.5, 13.5 115.5, 11.5 103 L 11.5 53 C 13.5 40.5, 25 31.5, 36.5 29 C 46 21.5, 60 19.5, 68 10 Z';

/**
 * Handcrafted scalloped cusped-arch countdown tile with layered antique/champagne
 * gold metallic borders, subtle orbiting shimmer, deep maroon bevel, and tabular numbers.
 */
export const CountdownTile: React.FC<CountdownTileProps> = React.memo(({
  value,
  label,
  icon,
  reducedMotion = false,
  showConnectorAfter = false,
  orbitDelaySec = 0,
}) => {
  const uid = useId().replace(/:/g, '');
  const fillId = `mTileFill-${uid}`;
  const borderId = `mTileBorder-${uid}`;
  const gleamId = `mTileGleam-${uid}`;

  return (
    <div className="muhurat-tile relative flex flex-col items-center">
      <div className="relative w-full aspect-[1/1.15] min-h-[112px] sm:min-h-[132px] md:min-h-[138px] flex flex-col items-center justify-center px-2 py-3 text-center">
        <svg
          viewBox="0 0 136 156"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 w-full h-full"
          style={{ filter: 'drop-shadow(0 12px 22px rgba(2, 44, 34, 0.56))' }}
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={fillId} x1="0" y1="0" x2="0" y2="156" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#064E3B" stopOpacity="0.96" />
              <stop offset="52%" stopColor="#043A2C" stopOpacity="0.97" />
              <stop offset="100%" stopColor="#022C22" stopOpacity="0.98" />
            </linearGradient>
            <linearGradient id={borderId} x1="0" y1="0" x2="136" y2="156" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F5D98B" />
              <stop offset="30%" stopColor="#D4AF37" />
              <stop offset="68%" stopColor="#B8860B" />
              <stop offset="100%" stopColor="#D4AF37" />
            </linearGradient>
            <linearGradient id={gleamId} x1="0" y1="0" x2="136" y2="156" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F5D98B" stopOpacity="0" />
              <stop offset="45%" stopColor="#FAF0C8" stopOpacity="0.9" />
              <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
            </linearGradient>
          </defs>

          <path
            d={OUTER_TILE_PATH}
            fill={`url(#${fillId})`}
            stroke={`url(#${borderId})`}
            strokeWidth="2.1"
            vectorEffect="non-scaling-stroke"
            className="muhurat-tile-stroke"
          />

          <path
            d={INNER_TILE_PATH}
            stroke="#D4AF37"
            strokeOpacity="0.52"
            strokeWidth="0.9"
            vectorEffect="non-scaling-stroke"
          />

          <GoldenBorderReflection
            path={OUTER_TILE_PATH}
            gradientId={gleamId}
            enableMotion={!reducedMotion}
            strokeWidth={2.3}
            perimeter={560}
            highlightLength={62}
            durationSec={12}
            delaySec={orbitDelaySec}
          />
        </svg>

        {/* Top Crown Icon + Rolling Gujarati Numeral + Label */}
        <div className="relative z-10 flex flex-col items-center justify-center gap-1 sm:gap-1.5">
          <div className="text-[#F5D98B]" aria-hidden="true">
            {icon}
          </div>

          <GujaratiNumberDisplay value={value} reducedMotion={reducedMotion} />

          <span className="font-gu-sans text-[12.5px] sm:text-[13.5px] font-semibold text-[#F5D98B] tracking-normal">
            {label}
          </span>
        </div>
      </div>

      {/* Golden Diamond Separator Between Tiles */}
      {showConnectorAfter && (
        <span
          className="hidden min-[390px]:block pointer-events-none absolute top-1/2 -right-2 sm:-right-2.5 lg:-right-3 -translate-y-1/2 w-1.5 h-1.5 rotate-45 bg-[#D4AF37] shadow-[0_0_6px_rgba(212,175,55,0.55)] z-20"
          aria-hidden="true"
        />
      )}
    </div>
  );
});
CountdownTile.displayName = 'CountdownTile';
