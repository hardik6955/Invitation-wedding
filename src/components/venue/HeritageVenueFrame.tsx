import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { GoldenBorderEffect } from './GoldenBorderEffect';

/**
 * Generates an editorial Gujarati wedding architectural frame path with stepped
 * cusped corners (fixed CSS pixel corner radii regardless of panel size).
 */
export function buildVenueHeritagePath(w: number, h: number, inset: number): string {
  const clampW = Math.max(w, 120);
  const clampH = Math.max(h, 56);
  const r1 = Math.min(18, clampW * 0.08, clampH * 0.24);
  const notch = Math.min(10, clampW * 0.04, clampH * 0.14);

  const l = inset;
  const r = clampW - inset;
  const t = inset;
  const b = clampH - inset;

  return [
    `M ${l + r1} ${t}`,
    `L ${r - r1} ${t}`,
    `C ${r - r1 * 0.45} ${t}, ${r - notch} ${t + notch * 0.45}, ${r - notch} ${t + notch}`,
    `C ${r - notch * 0.45} ${t + notch}, ${r} ${t + r1 * 0.45}, ${r} ${t + r1}`,
    `L ${r} ${b - r1}`,
    `C ${r} ${b - r1 * 0.45}, ${r - notch * 0.45} ${b - notch}, ${r - notch} ${b - notch}`,
    `C ${r - notch} ${b - notch * 0.45}, ${r - r1 * 0.45} ${b}, ${r - r1} ${b}`,
    `L ${l + r1} ${b}`,
    `C ${l + r1 * 0.45} ${b}, ${l + notch} ${b - notch * 0.45}, ${l + notch} ${b - notch}`,
    `C ${l + notch * 0.45} ${b - notch}, ${l} ${b - r1 * 0.45}, ${l} ${b - r1}`,
    `L ${l} ${t + r1}`,
    `C ${l} ${t + r1 * 0.45}, ${l + notch * 0.45} ${t + notch}, ${l + notch} ${t + notch}`,
    `C ${l + notch} ${t + notch * 0.45}, ${l + r1 * 0.45} ${t}, ${l + r1} ${t}`,
    'Z',
  ].join(' ');
}

interface HeritageVenueFrameProps {
  children: React.ReactNode;
  className?: string;
  surfaceClassName?: string;
  enableOrbit?: boolean;
  orbitDelaySec?: number;
  transparentBody?: boolean;
  /** Optional stroke class so GSAP draw entrance can target the outer border */
  strokeClassName?: string;
}

/**
 * Reusable ornamental heritage frame with unified SVG fill, paper grain clipping,
 * double metallic antique-gold border, subtle corner motifs, and optional
 * viewport-aware champagne-gold reflection.
 */
export const HeritageVenueFrame: React.FC<HeritageVenueFrameProps> = ({
  children,
  className = '',
  surfaceClassName = '',
  enableOrbit = true,
  orbitDelaySec = 0,
  transparentBody = false,
  strokeClassName = 'venue-draw-stroke',
}) => {
  const uid = useId().replace(/:/g, '');
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [size, setSize] = useState({ width: 480, height: 420 });
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;

    const updateSize = () => {
      const nextW = Math.round(el.clientWidth);
      const nextH = Math.round(el.clientHeight);
      if (nextW > 40 && nextH > 40) {
        setSize((prev) =>
          prev.width === nextW && prev.height === nextH ? prev : { width: nextW, height: nextH }
        );
      }
    };

    updateSize();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(updateSize) : null;
    ro?.observe(el);

    const io =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver((entries) => setInView(entries[0]?.isIntersecting ?? true), {
            threshold: 0.04,
          })
        : null;
    io?.observe(el);

    return () => {
      ro?.disconnect();
      io?.disconnect();
    };
  }, []);

  const geometry = useMemo(() => {
    const { width: w, height: h } = size;
    const outerD = buildVenueHeritagePath(w, h, 3);
    const innerD = buildVenueHeritagePath(w, h, 8.5);
    const contentD = buildVenueHeritagePath(w, h, 10.5);
    const perimeter = Math.round(2 * (w + h - 22));
    return { w, h, outerD, innerD, contentD, perimeter };
  }, [size]);

  const clipId = `venueClip-${uid}`;
  const contentClipId = `venueContentClip-${uid}`;
  const fillGradId = `venueParchment-${uid}`;
  const borderGradId = `venueBorderGold-${uid}`;
  const orbitGradId = `venueOrbitGold-${uid}`;
  const glowGradId = `venueGlowGold-${uid}`;

  return (
    <div ref={hostRef} className={`relative ${className}`.trim()}>
      {/* Background Paper Fill SVG following exact stepped cusped silhouette */}
      <svg
        viewBox={`0 0 ${geometry.w} ${geometry.h}`}
        className="pointer-events-none absolute inset-0 z-0 h-full w-full drop-shadow-[0_14px_34px_rgba(22,59,48,0.09)]"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <clipPath id={clipId}>
            <path d={geometry.outerD} />
          </clipPath>

          <clipPath id={contentClipId}>
            <path d={geometry.contentD} />
          </clipPath>

          <linearGradient id={fillGradId} x1="0" y1="0" x2={geometry.w} y2={geometry.h} gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFDF6" />
            <stop offset="55%" stopColor="#FFFBF0" />
            <stop offset="100%" stopColor="#F7F1DF" />
          </linearGradient>
        </defs>

        {!transparentBody && (
          <path d={geometry.outerD} fill={`url(#${fillGradId})`} />
        )}
      </svg>

      {/* Clipped inner surface/content matching SVG geometry so zero corners ever leak */}
      <div
        className={`relative z-10 h-full w-full overflow-hidden ${surfaceClassName}`.trim()}
        style={{ clipPath: `url(#${transparentBody ? contentClipId : clipId})` }}
      >
        {!transparentBody && (
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.22] mix-blend-multiply"
            style={{
              backgroundImage: "url('/assets/textures/bridal-white-cotton-paper.webp')",
              backgroundSize: '420px auto',
              backgroundRepeat: 'repeat',
            }}
            aria-hidden="true"
          />
        )}
        {children}
      </div>

      {/* Crisp Foreground Double Metallic Gold Borders & Orbit (self-contained defs) */}
      <svg
        viewBox={`0 0 ${geometry.w} ${geometry.h}`}
        className="pointer-events-none absolute inset-0 z-20 h-full w-full"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={borderGradId} x1="0" y1="0" x2={geometry.w} y2={geometry.h} gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#B8860B" />
            <stop offset="35%" stopColor="#F5D98B" />
            <stop offset="68%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#B8860B" />
          </linearGradient>

          <linearGradient id={orbitGradId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F5D98B" stopOpacity="0" />
            <stop offset="48%" stopColor="#FAF0C8" stopOpacity="0.96" />
            <stop offset="100%" stopColor="#F5D98B" stopOpacity="0" />
          </linearGradient>

          <linearGradient id={glowGradId} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#F5D98B" stopOpacity="0" />
            <stop offset="50%" stopColor="#F5D98B" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#F5D98B" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d={geometry.outerD}
          stroke={`url(#${borderGradId})`}
          strokeWidth="1.65"
          className={strokeClassName}
        />

        <path
          d={geometry.innerD}
          stroke="#B8860B"
          strokeOpacity="0.65"
          strokeWidth="0.9"
        />

        <GoldenBorderEffect
          pathD={geometry.outerD}
          perimeter={geometry.perimeter}
          highlightId={orbitGradId}
          glowId={glowGradId}
          active={enableOrbit && inView}
          delaySec={orbitDelaySec}
        />
      </svg>
    </div>
  );
};
