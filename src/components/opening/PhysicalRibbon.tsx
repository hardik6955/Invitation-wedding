import React from 'react';

export interface PhysicalRibbonRefs {
  containerRef: React.RefObject<HTMLDivElement | null>;
  leftBandRef: React.RefObject<HTMLDivElement | null>;
  rightBandRef: React.RefObject<HTMLDivElement | null>;
  leftLoopRef: React.RefObject<SVGGElement | null>;
  rightLoopRef: React.RefObject<SVGGElement | null>;
  leftTailRef: React.RefObject<SVGGElement | null>;
  rightTailRef: React.RefObject<SVGGElement | null>;
  knotRef: React.RefObject<SVGGElement | null>;
}

interface PhysicalRibbonProps {
  refs: PhysicalRibbonRefs;
}

/**
 * Multi-part physical royal maroon & woven antique-gold silk satin ribbon and bow.
 * Each sub-assembly (waistbands, loops, tails, knot) transforms independently
 * on release/untying rather than fading a single flattened image.
 */
export const PhysicalRibbon: React.FC<PhysicalRibbonProps> = ({ refs }) => {
  return (
    <div
      ref={refs.containerRef}
      className="pointer-events-none absolute inset-0 z-[27] overflow-visible"
      aria-hidden="true"
    >
      {/* Left Horizontal Satin Waistband (retracks smoothly toward left seam) */}
      <div
        ref={refs.leftBandRef}
        className="absolute left-0 top-[56%] -translate-y-1/2 w-[50%] h-[18px] sm:h-[22px] origin-left rounded-l-[4px] overflow-hidden shadow-[0_6px_14px_rgba(2,44,34,0.45)] will-change-transform"
        style={{
          background:
            'linear-gradient(180deg, #022C22 0%, #064E3B 30%, #0B6B50 50%, #043D2E 78%, #022C22 100%)',
          borderTop: '1.5px solid rgba(245, 217, 139, 0.85)',
          borderBottom: '1.5px solid rgba(245, 217, 139, 0.85)',
        }}
      >
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background:
              'linear-gradient(90deg, rgba(245,217,139,0.22) 0%, transparent 42%, rgba(0,0,0,0.2) 100%)',
          }}
        />
      </div>

      {/* Right Horizontal Satin Waistband (retracts smoothly toward right seam) */}
      <div
        ref={refs.rightBandRef}
        className="absolute right-0 top-[56%] -translate-y-1/2 w-[50%] h-[18px] sm:h-[22px] origin-right rounded-r-[4px] overflow-hidden shadow-[0_6px_14px_rgba(2,44,34,0.45)] will-change-transform"
        style={{
          background:
            'linear-gradient(180deg, #022C22 0%, #064E3B 30%, #0B6B50 50%, #043D2E 78%, #022C22 100%)',
          borderTop: '1.5px solid rgba(245, 217, 139, 0.85)',
          borderBottom: '1.5px solid rgba(245, 217, 139, 0.85)',
        }}
      >
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background:
              'linear-gradient(270deg, rgba(245,217,139,0.22) 0%, transparent 42%, rgba(0,0,0,0.2) 100%)',
          }}
        />
      </div>

      {/* Independent Untying Satin Bow Assembly Centered Over Waist Seal */}
      <div className="absolute left-1/2 top-[56%] -translate-x-1/2 -translate-y-[46%] w-[142px] sm:w-[172px] h-[118px] sm:h-[144px] drop-shadow-[0_10px_18px_rgba(2,44,34,0.48)]">
        <svg viewBox="0 0 180 164" className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="bowMaroonLoop" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0B6B50" />
              <stop offset="45%" stopColor="#064E3B" />
              <stop offset="85%" stopColor="#043A2C" />
              <stop offset="100%" stopColor="#022C22" />
            </linearGradient>
            <linearGradient id="bowGoldTrim" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#B8860B" />
              <stop offset="50%" stopColor="#F5D98B" />
              <stop offset="100%" stopColor="#D4AF37" />
            </linearGradient>
            <linearGradient id="bowKnotShade" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#0B6B50" />
              <stop offset="50%" stopColor="#064E3B" />
              <stop offset="100%" stopColor="#022C22" />
            </linearGradient>
          </defs>

          {/* Left Swallowtail Ribbon Tail */}
          <g ref={refs.leftTailRef} style={{ transformOrigin: '86px 66px' }}>
            <path
              d="M84 62 C68 88, 52 122, 34 150 L50 144 L59 156 C70 128, 79 94, 88 68 Z"
              fill="url(#bowMaroonLoop)"
              stroke="url(#bowGoldTrim)"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
          </g>

          {/* Right Swallowtail Ribbon Tail */}
          <g ref={refs.rightTailRef} style={{ transformOrigin: '94px 66px' }}>
            <path
              d="M96 62 C112 88, 128 122, 146 150 L130 144 L121 156 C110 128, 101 94, 92 68 Z"
              fill="url(#bowMaroonLoop)"
              stroke="url(#bowGoldTrim)"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
          </g>

          {/* Left Silk Bow Loop */}
          <g ref={refs.leftLoopRef} style={{ transformOrigin: '84px 56px' }}>
            <path
              d="M82 48 C56 26, 22 20, 14 48 C8 70, 34 78, 80 62 Z"
              fill="url(#bowMaroonLoop)"
              stroke="url(#bowGoldTrim)"
              strokeWidth="1.75"
              strokeLinejoin="round"
            />
            <path
              d="M74 54 C54 44, 34 44, 24 52"
              fill="none"
              stroke="#022C22"
              strokeOpacity="0.65"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </g>

          {/* Right Silk Bow Loop */}
          <g ref={refs.rightLoopRef} style={{ transformOrigin: '96px 56px' }}>
            <path
              d="M98 48 C124 26, 158 20, 166 48 C172 70, 146 78, 100 62 Z"
              fill="url(#bowMaroonLoop)"
              stroke="url(#bowGoldTrim)"
              strokeWidth="1.75"
              strokeLinejoin="round"
            />
            <path
              d="M106 54 C126 44, 146 44, 156 52"
              fill="none"
              stroke="#022C22"
              strokeOpacity="0.65"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </g>

          {/* Central Tight Satin Knot */}
          <g ref={refs.knotRef} style={{ transformOrigin: '90px 56px' }}>
            <rect
              x="77"
              y="40"
              width="26"
              height="32"
              rx="8"
              fill="url(#bowKnotShade)"
              stroke="url(#bowGoldTrim)"
              strokeWidth="1.6"
            />
            <line
              x1="84"
              y1="44"
              x2="84"
              y2="68"
              stroke="#F8F6EF"
              strokeOpacity="0.22"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          </g>
        </svg>
      </div>
    </div>
  );
};
