import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { GoldenBorderEffect } from '../venue/GoldenBorderEffect';
import { LotusOrnamentSvg } from '../family/LotusOrnamentSvg';

/**
 * Generates a traditional 5-lobe scalloped Gujarati/Mughal temple shrine arch
 * silhouette with crisp pointed apex, symmetrical ogee shoulders, and smooth
 * rounded base corners in 1:1 CSS pixel space.
 */
export function buildShrineArchPath(w: number, h: number, inset: number): string {
  const clampW = Math.max(w, 160);
  const clampH = Math.max(h, 220);
  const l = inset;
  const r = clampW - inset;
  const t = inset;
  const b = clampH - inset;
  const cx = clampW / 2;
  const span = cx - l;
  const archDrop = Math.min(60, Math.max(38, clampH * 0.165));
  const y0 = t + archDrop;
  const cornerR = Math.min(16, span * 0.14);

  return [
    `M ${l} ${y0}`,
    `C ${l} ${y0 - archDrop * 0.24}, ${l + span * 0.22} ${y0 - archDrop * 0.18}, ${l + span * 0.32} ${y0 - archDrop * 0.42}`,
    `C ${l + span * 0.42} ${y0 - archDrop * 0.66}, ${l + span * 0.62} ${y0 - archDrop * 0.58}, ${l + span * 0.74} ${y0 - archDrop * 0.78}`,
    `C ${l + span * 0.86} ${t + archDrop * 0.08}, ${cx - span * 0.07} ${t + 4}, ${cx} ${t}`,
    `C ${cx + span * 0.07} ${t + 4}, ${r - span * 0.86} ${t + archDrop * 0.08}, ${r - span * 0.74} ${y0 - archDrop * 0.78}`,
    `C ${r - span * 0.62} ${y0 - archDrop * 0.58}, ${r - span * 0.42} ${y0 - archDrop * 0.66}, ${r - span * 0.32} ${y0 - archDrop * 0.42}`,
    `C ${r - span * 0.22} ${y0 - archDrop * 0.18}, ${r} ${y0 - archDrop * 0.24}, ${r} ${y0}`,
    `L ${r} ${b - cornerR}`,
    `Q ${r} ${b} ${r - cornerR} ${b}`,
    `L ${l + cornerR} ${b}`,
    `Q ${l} ${b} ${l} ${b - cornerR}`,
    'Z',
  ].join(' ');
}

interface ShrineArchPlaqueProps {
  children: React.ReactNode;
  enableOrbit?: boolean;
  orbitDelaySec?: number;
  className?: string;
}

/**
 * Custom-shaped ivory temple-shrine plaque with SVG-clipped handmade paper
 * surface, double antique-gold borders, lotus apex crown, lower diamond finial,
 * and optional clockwise champagne-gold reflection.
 */
export const ShrineArchPlaque: React.FC<ShrineArchPlaqueProps> = ({
  children,
  enableOrbit = true,
  orbitDelaySec = 0,
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [size, setSize] = useState({ width: 320, height: 390 });
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;

    const updateSize = () => {
      const nextW = Math.round(el.clientWidth);
      const nextH = Math.round(el.clientHeight);
      if (nextW > 60 && nextH > 60) {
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
            threshold: 0.05,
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
    const outerD = buildShrineArchPath(w, h, 3);
    const innerD = buildShrineArchPath(w, h, 9);
    const perimeter = Math.round(2 * (w + h));
    return { w, h, outerD, innerD, perimeter };
  }, [size]);

  const clipId = `shrineClip-${uid}`;
  const fillId = `shrineFill-${uid}`;
  const goldId = `shrineGold-${uid}`;
  const orbitId = `shrineOrbit-${uid}`;
  const glowId = `shrineGlow-${uid}`;

  return (
    <div ref={hostRef} className={`relative ${className}`.trim()}>
      <svg
        viewBox={`0 0 ${geometry.w} ${geometry.h}`}
        className="pointer-events-none absolute inset-0 h-full w-full drop-shadow-[0_18px_40px_rgba(22,59,48,0.11)]"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <clipPath id={clipId}>
            <path d={geometry.outerD} />
          </clipPath>

          <linearGradient id={fillId} x1="0" y1="0" x2={geometry.w} y2={geometry.h} gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFBF0" />
            <stop offset="55%" stopColor="#FFFBF0" />
            <stop offset="100%" stopColor="#F7F1DF" />
          </linearGradient>
        </defs>

        <path d={geometry.outerD} fill={`url(#${fillId})`} />
      </svg>

      <div
        className="relative z-10 h-full w-full overflow-hidden pt-9 pb-5 px-5 sm:pt-10 sm:pb-6 sm:px-6 flex flex-col items-center text-center"
        style={{ clipPath: `url(#${clipId})` }}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.22] mix-blend-multiply"
          style={{
            backgroundImage: "url('/assets/textures/bridal-white-cotton-paper.webp')",
            backgroundSize: '420px auto',
            backgroundRepeat: 'repeat',
          }}
          aria-hidden="true"
        />

        {/* Apex Golden Lotus Crown */}
        <div className="relative z-10 mb-1.5" aria-hidden="true">
          <LotusOrnamentSvg size="sm" showFlanks={false} />
        </div>

        <div className="relative z-10 w-full flex-1 flex flex-col items-center">
          {children}
        </div>

        {/* Bottom Triple-Diamond Antique Gold Finial */}
        <div className="relative z-10 mt-2.5 flex items-center justify-center gap-1.5" aria-hidden="true">
          <span className="h-1 w-1 rotate-45 bg-[#B8860B]/70" />
          <span className="h-1.5 w-1.5 rotate-45 bg-[#B8860B]" />
          <span className="h-1 w-1 rotate-45 bg-[#B8860B]/70" />
        </div>
      </div>

      {/* Crisp Foreground Double Metallic Gold Shrine Arch Borders */}
      <svg
        viewBox={`0 0 ${geometry.w} ${geometry.h}`}
        className="pointer-events-none absolute inset-0 z-20 h-full w-full"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={goldId} x1="0" y1="0" x2={geometry.w} y2={geometry.h} gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#B8860B" />
            <stop offset="38%" stopColor="#F5D98B" />
            <stop offset="70%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#B8860B" />
          </linearGradient>

          <linearGradient id={orbitId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F5D98B" stopOpacity="0" />
            <stop offset="48%" stopColor="#FAF0C8" stopOpacity="0.96" />
            <stop offset="100%" stopColor="#F5D98B" stopOpacity="0" />
          </linearGradient>

          <linearGradient id={glowId} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#F5D98B" stopOpacity="0" />
            <stop offset="50%" stopColor="#F5D98B" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#F5D98B" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d={geometry.outerD}
          stroke={`url(#${goldId})`}
          strokeWidth="1.75"
          className="blessings-draw-stroke"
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
          highlightId={orbitId}
          glowId={glowId}
          active={enableOrbit && inView}
          delaySec={orbitDelaySec}
        />
      </svg>
    </div>
  );
};
