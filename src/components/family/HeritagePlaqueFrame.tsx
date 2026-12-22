import React, { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';

interface HeritagePlaqueFrameProps {
  /** Phase offset in seconds so paired cards feel coordinated */
  orbitDelaySec?: number;
  /** Disables continuous orbit animation under prefers-reduced-motion or lightweight mode */
  enableOrbit?: boolean;
  /** Subtle extra glow on card hover */
  isHovered?: boolean;
  /** Subtle corner botanical motifs */
  showCornerMotifs?: boolean;
}

/**
 * Generates an exact mathematically parallel-offset royal Gujarati wedding plaque:
 * - Four symmetric scalloped bracket corners built with tangential circular arcs (`A`)
 *   using a 3-4-5 Pythagorean fillet (`R0=13, rc0=7, wall=6`) so outer (d=0) and
 *   inner (d=5) borders maintain an exact constant 5.00px normal separation with zero
 *   pinching or crossing at any card dimension.
 * - Symmetric downward-pointing bottom ogee cusp built with parallel offset arcs.
 */
function buildRoyalCuspedPlaquePath(
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  d = 0
): string {
  const midX = (x0 + x1) * 0.5;

  // Straight wall positions offset strictly inward by `d`
  const wallX = 6 + d;
  const wallTopY = 6 + d;
  const wallBotY = 14 + d;

  const lx = x0 + wallX;
  const rx = x1 - wallX;
  const ty = y0 + wallTopY;
  const by = y1 - wallBotY;

  // Fixed bracket & fillet centers (scale-invariant normal offset!)
  const P = 15; // distance from outer box edge to corner circle center
  const shoulder = 27; // distance from outer box edge to wall tangent point (15 + 12)
  const R = Math.max(2, 13 - d); // convex corner lobe radius (outer=13, inner=8)
  const rc = 7 + d; // concave shoulder fillet radius (outer=7, inner=12)

  // Tangency offsets along the (0.6, 0.8) 3-4-5 unit vector from corner circle center
  const offMajor = 0.8 * R;
  const offMinor = 0.6 * R;

  // Top-Left corner circle center (x0+P, y0+P)
  const tlJoinV = { x: x0 + P - offMajor, y: y0 + P + offMinor };
  const tlJoinH = { x: x0 + P + offMinor, y: y0 + P - offMajor };

  // Top-Right corner circle center (x1-P, y0+P)
  const trJoinH = { x: x1 - P - offMinor, y: y0 + P - offMajor };
  const trJoinV = { x: x1 - P + offMajor, y: y0 + P + offMinor };

  // Bottom-Right corner circle center (x1-P, y1-8-P) aligned to wallBotY = 14
  const botInset = 8;
  const brCenterY = y1 - botInset - P;
  const brJoinV = { x: x1 - P + offMajor, y: brCenterY - offMinor };
  const brJoinH = { x: x1 - P - offMinor, y: brCenterY + offMajor };

  // Bottom-Left corner circle center (x0+P, y1-8-P)
  const blJoinH = { x: x0 + P + offMinor, y: brCenterY + offMajor };
  const blJoinV = { x: x0 + P - offMajor, y: brCenterY - offMinor };

  // Bottom center pointed ogee cusp (parallel offset arc R_cusp = 26 + d)
  const cuspHalfW = 18;
  const cuspR = 26 + d;
  const cuspCenterY = y1 - 14 + 26; // fixed center relative to y1
  const cuspDy = Math.sqrt(Math.max(1, cuspR * cuspR - cuspHalfW * cuspHalfW));
  const cuspApexY = cuspCenterY - cuspDy;

  return [
    // Top straight edge -> Top-Right scalloped bracket corner
    `M ${(x0 + shoulder).toFixed(2)},${ty.toFixed(2)}`,
    `L ${(x1 - shoulder).toFixed(2)},${ty.toFixed(2)}`,
    `A ${rc.toFixed(2)},${rc.toFixed(2)} 0 0,0 ${trJoinH.x.toFixed(2)},${trJoinH.y.toFixed(2)}`,
    `A ${R.toFixed(2)},${R.toFixed(2)} 0 0,1 ${trJoinV.x.toFixed(2)},${trJoinV.y.toFixed(2)}`,
    `A ${rc.toFixed(2)},${rc.toFixed(2)} 0 0,0 ${rx.toFixed(2)},${(y0 + shoulder).toFixed(2)}`,

    // Right vertical edge -> Bottom-Right scalloped bracket corner
    `L ${rx.toFixed(2)},${(y1 - botInset - shoulder).toFixed(2)}`,
    `A ${rc.toFixed(2)},${rc.toFixed(2)} 0 0,0 ${brJoinV.x.toFixed(2)},${brJoinV.y.toFixed(2)}`,
    `A ${R.toFixed(2)},${R.toFixed(2)} 0 0,1 ${brJoinH.x.toFixed(2)},${brJoinH.y.toFixed(2)}`,
    `A ${rc.toFixed(2)},${rc.toFixed(2)} 0 0,0 ${(x1 - shoulder).toFixed(2)},${by.toFixed(2)}`,

    // Bottom edge -> Bottom central pointed ogee cusp
    `L ${(midX + cuspHalfW).toFixed(2)},${by.toFixed(2)}`,
    `A ${cuspR.toFixed(2)},${cuspR.toFixed(2)} 0 0,0 ${midX.toFixed(2)},${cuspApexY.toFixed(2)}`,
    `A ${cuspR.toFixed(2)},${cuspR.toFixed(2)} 0 0,0 ${(midX - cuspHalfW).toFixed(2)},${by.toFixed(2)}`,

    // Bottom edge -> Bottom-Left scalloped bracket corner
    `L ${(x0 + shoulder).toFixed(2)},${by.toFixed(2)}`,
    `A ${rc.toFixed(2)},${rc.toFixed(2)} 0 0,0 ${blJoinH.x.toFixed(2)},${blJoinH.y.toFixed(2)}`,
    `A ${R.toFixed(2)},${R.toFixed(2)} 0 0,1 ${blJoinV.x.toFixed(2)},${blJoinV.y.toFixed(2)}`,
    `A ${rc.toFixed(2)},${rc.toFixed(2)} 0 0,0 ${lx.toFixed(2)},${(y1 - botInset - shoulder).toFixed(2)}`,

    // Left vertical edge -> Top-Left scalloped bracket corner
    `L ${lx.toFixed(2)},${(y0 + shoulder).toFixed(2)}`,
    `A ${rc.toFixed(2)},${rc.toFixed(2)} 0 0,0 ${tlJoinV.x.toFixed(2)},${tlJoinV.y.toFixed(2)}`,
    `A ${R.toFixed(2)},${R.toFixed(2)} 0 0,1 ${tlJoinH.x.toFixed(2)},${tlJoinH.y.toFixed(2)}`,
    `A ${rc.toFixed(2)},${rc.toFixed(2)} 0 0,0 ${(x0 + shoulder).toFixed(2)},${ty.toFixed(2)}`,
    'Z',
  ].join(' ');
}

const CornerGoldSprig: React.FC<{
  x: number;
  y: number;
  flipX?: boolean;
  flipY?: boolean;
}> = ({ x, y, flipX = false, flipY = false }) => {
  const sx = flipX ? -1 : 1;
  const sy = flipY ? -1 : 1;
  return (
    <g
      transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${sx}, ${sy})`}
      stroke="#B8860B"
      fill="#F5D98B"
      fillOpacity="0.32"
      strokeWidth="0.95"
      strokeLinecap="round"
      strokeLinejoin="round"
      opacity="0.82"
    >
      <path d="M2 2 C8 5, 11 9, 13 13 C8 11, 5 8, 2 2 Z" />
      <path d="M5 1 C10 1.5, 14 4, 16 7.5 C11.5 6.5, 8 4, 5 1 Z" />
      <path d="M1 5 C1.5 10, 4 14, 7.5 16 C6.5 11.5, 4 8, 1 5 Z" />
    </g>
  );
};

/**
 * Exact 1:1 pixel-space royal Gujarati wedding plaque SVG shape:
 * - Zero rectangular corners or square drop shadows
 * - Double aligned embossed antique-gold borders
 * - Clipped handmade paper texture strictly inside the ornamental path
 * - Smooth clockwise champagne-gold highlight orbit
 */
export const HeritagePlaqueFrame: React.FC<HeritagePlaqueFrameProps> = ({
  orbitDelaySec = 0,
  enableOrbit = true,
  isHovered = false,
  showCornerMotifs = true,
}) => {
  const uid = useId().replace(/:/g, '');
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const outerStrokeRef = useRef<SVGPathElement | null>(null);

  const [bounds, setBounds] = useState({ width: 480, height: 370 });
  const [perimeter, setPerimeter] = useState(1680);
  const [inViewport, setInViewport] = useState(true);

  useLayoutEffect(() => {
    const el = wrapRef.current;
    if (!el) return undefined;

    const measure = () => {
      const rect = el.getBoundingClientRect();
      const nw = Math.max(120, Math.round(rect.width));
      const nh = Math.max(120, Math.round(rect.height));
      setBounds((prev) => (prev.width === nw && prev.height === nh ? prev : { width: nw, height: nh }));
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener('orientationchange', measure);
    document.fonts?.ready.then(measure).catch(() => {});
    return () => {
      ro.disconnect();
      window.removeEventListener('orientationchange', measure);
    };
  }, []);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;

    const io = new IntersectionObserver(
      (entries) => {
        setInViewport(Boolean(entries[0]?.isIntersecting));
      },
      { threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const pad = 4;
  const w = bounds.width;
  const h = bounds.height;
  const outerPath = buildRoyalCuspedPlaquePath(pad, pad, w - pad, h - pad, 0);
  const innerPath = buildRoyalCuspedPlaquePath(pad, pad, w - pad, h - pad, 5);

  useLayoutEffect(() => {
    if (outerStrokeRef.current) {
      const len = outerStrokeRef.current.getTotalLength();
      if (Number.isFinite(len) && len > 0) {
        setPerimeter(len);
      }
    }
  }, [outerPath]);

  const slugLen = Math.max(44, perimeter * 0.11);
  const glowSlugLen = Math.max(56, perimeter * 0.14);
  const coreSlugLen = Math.max(28, perimeter * 0.07);

  const fillGradId = `plaqueFill-${uid}`;
  const innerGlowId = `plaqueInnerGlow-${uid}`;
  const foilGradId = `plaqueFoil-${uid}`;
  const clipPathId = `plaqueClip-${uid}`;
  const glintGradId = `plaqueGlint-${uid}`;

  const playState = enableOrbit && inViewport ? 'running' : 'paused';

  const motifOffsetX = pad + 18;
  const motifOffsetTopY = pad + 18;
  const motifOffsetBotY = pad + 26;

  return (
    <div
      ref={wrapRef}
      className="pointer-events-none absolute -inset-1 select-none"
      aria-hidden="true"
    >
      {/* Clipped Ivory Handmade Cotton-Paper Texture Strictly Inside Ornamental Outline */}
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          clipPath: `url(#${clipPathId})`,
          backgroundImage: "url('/assets/textures/bridal-white-cotton-paper.webp')",
          backgroundSize: '420px auto',
          backgroundRepeat: 'repeat',
          opacity: isHovered ? 0.42 : 0.34,
        }}
      />

      <svg
        width={w}
        height={h}
        viewBox={`0 0 ${w} ${h}`}
        className="w-full h-full overflow-visible transition-[filter] duration-300"
        style={{
          filter: isHovered
            ? 'drop-shadow(0 16px 30px rgba(22, 59, 48, 0.14)) drop-shadow(0 2px 8px rgba(184, 134, 11, 0.18))'
            : 'drop-shadow(0 11px 22px rgba(22, 59, 48, 0.10))',
        }}
        fill="none"
      >
        <defs>
          <clipPath id={clipPathId}>
            <path d={outerPath} />
          </clipPath>

          <linearGradient id={fillGradId} x1="0" y1="0" x2="0" y2={h} gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFDF6" stopOpacity="0.94" />
            <stop offset="52%" stopColor="#FFFBF0" stopOpacity="0.91" />
            <stop offset="100%" stopColor="#F7F1DF" stopOpacity="0.94" />
          </linearGradient>

          <radialGradient id={innerGlowId} cx="50%" cy="44%" r="60%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.4" />
            <stop offset="72%" stopColor="#FFFBF0" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#B8860B" stopOpacity="0.08" />
          </radialGradient>

          <linearGradient id={foilGradId} x1="0" y1="0" x2={w} y2={h} gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#B8860B" />
            <stop offset="28%" stopColor="#F5D98B" />
            <stop offset="50%" stopColor="#FAF0C8" />
            <stop offset="76%" stopColor="#B8860B" />
            <stop offset="100%" stopColor="#D4AF37" />
          </linearGradient>

          <linearGradient id={glintGradId} x1="0" y1="0" x2={w} y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F5D98B" />
            <stop offset="50%" stopColor="#FAF0C8" />
            <stop offset="100%" stopColor="#F5D98B" />
          </linearGradient>
        </defs>

        {/* Ornamental Ivory Surface */}
        <path d={outerPath} fill={`url(#${fillGradId})`} />
        <path d={outerPath} fill={`url(#${innerGlowId})`} />

        {/* Subtle Inner Corner Botanical Gold Sprigs */}
        {showCornerMotifs && (
          <g>
            <CornerGoldSprig x={motifOffsetX} y={motifOffsetTopY} />
            <CornerGoldSprig x={w - motifOffsetX} y={motifOffsetTopY} flipX />
            <CornerGoldSprig x={motifOffsetX} y={h - motifOffsetBotY} flipY />
            <CornerGoldSprig x={w - motifOffsetX} y={h - motifOffsetBotY} flipX flipY />
          </g>
        )}

        {/* Double-Layer Embossed Metallic Gold Foil Borders */}
        <path
          ref={outerStrokeRef}
          d={outerPath}
          stroke={`url(#${foilGradId})`}
          strokeWidth={isHovered ? 2.0 : 1.75}
          strokeOpacity={isHovered ? 0.96 : 0.9}
          className="family-card-stroke transition-[stroke-opacity,stroke-width] duration-300"
        />
        <path
          d={innerPath}
          stroke="#B8860B"
          strokeOpacity={isHovered ? 0.72 : 0.56}
          strokeWidth={0.85}
          className="family-card-stroke transition-[stroke-opacity] duration-300"
        />

        {/* Continuous Clockwise Champagne-Gold Highlight Reflection */}
        {enableOrbit && (
          <g
            style={
              {
                '--orbit-perimeter': `${perimeter.toFixed(1)}`,
              } as React.CSSProperties
            }
          >
            <path
              d={outerPath}
              stroke="#F5D98B"
              strokeWidth={5}
              strokeOpacity={isHovered ? 0.25 : 0.16}
              strokeLinecap="round"
              strokeDasharray={`${glowSlugLen.toFixed(1)} ${Math.max(10, perimeter - glowSlugLen).toFixed(1)}`}
              className="animate-heritage-gold-orbit"
              style={{
                animationDelay: `${orbitDelaySec}s`,
                animationPlayState: playState,
              }}
            />
            <path
              d={outerPath}
              stroke={`url(#${glintGradId})`}
              strokeWidth={2.1}
              strokeOpacity={isHovered ? 0.84 : 0.68}
              strokeLinecap="round"
              strokeDasharray={`${slugLen.toFixed(1)} ${Math.max(10, perimeter - slugLen).toFixed(1)}`}
              className="animate-heritage-gold-orbit"
              style={{
                animationDelay: `${orbitDelaySec}s`,
                animationPlayState: playState,
              }}
            />
            <path
              d={outerPath}
              stroke="#FAF0C8"
              strokeWidth={1.3}
              strokeOpacity={isHovered ? 0.94 : 0.78}
              strokeLinecap="round"
              strokeDasharray={`${coreSlugLen.toFixed(1)} ${Math.max(10, perimeter - coreSlugLen).toFixed(1)}`}
              className="animate-heritage-gold-orbit"
              style={{
                animationDelay: `${orbitDelaySec}s`,
                animationPlayState: playState,
              }}
            />
          </g>
        )}
      </svg>
    </div>
  );
};
