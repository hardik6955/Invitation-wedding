import React, { useId } from 'react';

interface HeritageArchFrameProps {
  enableOrbit?: boolean;
  className?: string;
}

/**
 * Symmetrical scalloped palace-inspired antique-gold arch framing the desktop/tablet
 * closing composition, paired with a dedicated responsive mobile arch variant so
 * narrow viewports keep balanced spacing without distortion.
 */
export const HeritageArchFrame: React.FC<HeritageArchFrameProps> = ({
  enableOrbit = true,
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  const outerPathDesktop =
    'M 68 626 L 68 184 Q 108 184 128 152 Q 162 102 228 96 Q 290 92 346 56 Q 438 8 600 8 Q 762 8 854 56 Q 910 92 972 96 Q 1038 102 1072 152 Q 1092 184 1132 184 L 1132 626';
  const innerPathDesktop =
    'M 80 626 L 80 194 Q 118 194 138 162 Q 170 114 234 108 Q 296 104 352 68 Q 442 20 600 20 Q 758 20 848 68 Q 904 104 966 108 Q 1030 114 1062 162 Q 1082 194 1120 194 L 1120 626';

  const outerPathMobile =
    'M 18 790 L 18 82 Q 44 82 58 60 Q 76 34 120 30 Q 156 26 200 10 Q 244 26 280 30 Q 324 34 342 60 Q 356 82 382 82 L 382 790';
  const innerPathMobile =
    'M 25 790 L 25 89 Q 50 89 63 67 Q 81 42 123 38 Q 158 34 200 18 Q 242 34 277 38 Q 319 42 337 67 Q 350 89 375 89 L 375 790';

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden z-[2] ${className}`}
      aria-hidden="true"
    >
      {/* Desktop & Landscape Tablet Arch */}
      <svg
        viewBox="0 0 1200 628"
        preserveAspectRatio="none"
        className="hidden md:block w-full h-full"
        fill="none"
      >
        <defs>
          <linearGradient id={`arch-gold-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#B8860B" />
            <stop offset="35%" stopColor="#F5D98B" />
            <stop offset="50%" stopColor="#FAF0C8" />
            <stop offset="68%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#B8860B" />
          </linearGradient>
          <linearGradient id={`arch-glint-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#F5D98B" stopOpacity="0" />
            <stop offset="45%" stopColor="#FAF0C8" stopOpacity="0.88" />
            <stop offset="55%" stopColor="#F5D98B" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#F5D98B" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Subtle Dark Architectural Depth Backing Under Top Scallop */}
        <path d={outerPathDesktop} stroke="#022C22" strokeOpacity="0.45" strokeWidth="6" />

        {/* Outer & Inner Antique Gold Double Hairlines */}
        <path
          d={outerPathDesktop}
          stroke={`url(#arch-gold-${uid})`}
          strokeWidth="1.9"
          vectorEffect="non-scaling-stroke"
          className="closing-arch-draw"
        />
        <path
          d={innerPathDesktop}
          stroke={`url(#arch-gold-${uid})`}
          strokeWidth="0.95"
          strokeOpacity="0.72"
          vectorEffect="non-scaling-stroke"
          className="closing-arch-draw"
        />

        {/* Travelling Specular Champagne-Gold Highlight Along Arch Contour */}
        {enableOrbit && (
          <path
            d={outerPathDesktop}
            stroke={`url(#arch-glint-${uid})`}
            strokeWidth="2.4"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            style={
              {
                strokeDasharray: '210 2190',
                '--orbit-perimeter': '2400',
              } as React.CSSProperties
            }
            className="animate-heritage-gold-orbit opacity-75"
          />
        )}
      </svg>

      {/* Dedicated Mobile & Portrait Small-Tablet Scalloped Arch */}
      <svg
        viewBox="0 0 400 792"
        preserveAspectRatio="none"
        className="md:hidden w-full h-full"
        fill="none"
      >
        <defs>
          <linearGradient id={`arch-gold-mob-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#B8860B" />
            <stop offset="50%" stopColor="#F5D98B" />
            <stop offset="100%" stopColor="#B8860B" />
          </linearGradient>
        </defs>
        <path
          d={outerPathMobile}
          stroke={`url(#arch-gold-mob-${uid})`}
          strokeWidth="1.4"
          strokeOpacity="0.82"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d={innerPathMobile}
          stroke={`url(#arch-gold-mob-${uid})`}
          strokeWidth="0.75"
          strokeOpacity="0.58"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
};
