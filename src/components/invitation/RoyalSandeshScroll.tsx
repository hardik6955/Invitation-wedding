import React, { useEffect, useId, useRef } from 'react';

const OrnateGoldCorner: React.FC<{ pos: 'tl' | 'tr' | 'bl' | 'br'; gradId: string }> = ({
  pos,
  gradId,
}) => (
  <svg
    className={`sandesh-corner corner-${pos}`}
    viewBox="0 0 64 64"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M8 8 C22 8, 30 14, 34 22 C26 20, 20 14, 16 16 C14 20, 20 26, 22 34 C14 30, 8 22, 8 8 Z"
      fill={`url(#${gradId})`}
      stroke="#B8860B"
      strokeWidth="0.9"
    />
    <path
      d="M14 14 C28 12, 44 10, 56 14 C48 18, 38 18, 32 16 M14 14 C12 28, 10 44, 14 56 C18 48, 18 38, 16 32"
      stroke={`url(#${gradId})`}
      strokeWidth="2.1"
      strokeLinecap="round"
    />
    <path
      d="M34 10 C38 6, 44 8, 43 13 C42 17, 36 16, 35 12 M10 34 C6 38, 8 44, 13 43 C17 42, 16 36, 12 35"
      stroke="#064E3B"
      strokeOpacity="0.6"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
    <circle cx="15" cy="15" r="3" fill="#F5D98B" stroke="#064E3B" strokeWidth="0.85" />
    <defs>
      <linearGradient id={gradId} x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#F5D98B" />
        <stop offset="48%" stopColor="#D4AF37" />
        <stop offset="100%" stopColor="#B8860B" />
      </linearGradient>
    </defs>
  </svg>
);

const CrimsonSilkLatkan: React.FC<{ side: 'left' | 'right' }> = ({ side }) => (
  <span className={`sandesh-latkan latkan-${side}`} aria-hidden="true">
    <span className="sandesh-latkan-cord" />
    <span className="sandesh-latkan-diamond" />
    <span className="sandesh-latkan-bead" />
    <span className="sandesh-latkan-cap" />
    <span className="sandesh-latkan-tassel" />
  </span>
);

const WalnutGoldRoller = React.forwardRef<HTMLDivElement, { position: 'top' | 'bottom' }>(
  ({ position }, ref) => (
    <div ref={ref} className={`sandesh-roller sandesh-roller-${position}`} aria-hidden="true">
      <span className="sandesh-finial">
        <span className="sandesh-finial-cone left" />
        <span className="sandesh-finial-ring" />
        <span className="sandesh-walnut-shaft" />
      </span>

      <span className="sandesh-paper-sleeve">
        <span className="sandesh-sleeve-notch left" />
        <span className="sandesh-sleeve-notch right" />
      </span>

      <span className="sandesh-finial">
        <span className="sandesh-walnut-shaft" />
        <span className="sandesh-finial-ring" />
        <span className="sandesh-finial-cone right" />
      </span>

      {position === 'top' && (
        <>
          <CrimsonSilkLatkan side="left" />
          <CrimsonSilkLatkan side="right" />
        </>
      )}
    </div>
  )
);
WalnutGoldRoller.displayName = 'WalnutGoldRoller';

export interface RoyalSandeshScrollHandle {
  setUnroll: (t: number) => void;
}

interface RoyalSandeshScrollProps {
  sealLabel: string;
  initialUnroll?: number;
  showBottomSeal?: boolean;
  children: React.ReactNode;
}

/**
 * Zero-reflow GPU-composited Old Sandesh Parchment Scroll.
 * Uses clip-path + translate3d on the bottom walnut roller so scrolling down opens
 * and scrolling up smoothly rolls the letter shut at 60 FPS with zero layout thrash.
 */
export const RoyalSandeshScroll = React.forwardRef<
  RoyalSandeshScrollHandle,
  RoyalSandeshScrollProps
>(({ sealLabel, initialUnroll = 0, showBottomSeal = true, children }, forwardedRef) => {
  const uid = useId().replace(/:/g, '');
  const sheetRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);
  const bottomRollerRef = useRef<HTMLDivElement | null>(null);
  const sheetHeightRef = useRef<number>(620);
  const currentUnrollRef = useRef<number>(initialUnroll);

  const applyUnroll = (raw: number) => {
    const clamped = Math.max(0, Math.min(1, raw));
    currentUnrollRef.current = clamped;
    const eased =
      clamped < 0.5 ? 2 * clamped * clamped : 1 - Math.pow(-2 * clamped + 2, 2) / 2;

    const sheet = sheetRef.current;
    const inner = innerRef.current;
    const roller = bottomRollerRef.current;
    const h = sheetHeightRef.current || 620;

    if (sheet) {
      const clipBottom = Math.max(0, (1 - eased) * 100);
      sheet.style.clipPath = `inset(0% 0% ${clipBottom.toFixed(2)}% 0%)`;
      sheet.style.pointerEvents = eased > 0.72 ? 'auto' : 'none';
      sheet.setAttribute('aria-hidden', eased < 0.08 ? 'true' : 'false');
    }
    if (inner) {
      const contentAlpha = Math.max(0, Math.min(1, (eased - 0.08) / 0.42));
      inner.style.opacity = contentAlpha.toFixed(3);
    }
    if (roller) {
      const travelUp = Math.max(0, (1 - eased) * Math.max(0, h - 10));
      roller.style.transform = `translate3d(0, ${-travelUp.toFixed(1)}px, 0)`;
    }
  };

  React.useImperativeHandle(forwardedRef, () => ({
    setUnroll: applyUnroll,
  }));

  useEffect(() => {
    const measure = () => {
      if (sheetRef.current) {
        const measured = sheetRef.current.offsetHeight;
        if (measured > 40) {
          sheetHeightRef.current = measured;
          applyUnroll(currentUnrollRef.current);
        }
      }
    };

    measure();
    if (typeof ResizeObserver !== 'undefined' && sheetRef.current) {
      const ro = new ResizeObserver(measure);
      ro.observe(sheetRef.current);
      return () => ro.disconnect();
    }
    return undefined;
  }, []);

  return (
    <article className="sandesh-scroll-wrap" aria-label="Royal Gujarati Sandesh Kankotri Scroll">
      <WalnutGoldRoller position="top" />

      <div ref={sheetRef} className="sandesh-sheet">
        <div className="sandesh-curl-shadow top" aria-hidden="true" />

        <div ref={innerRef} className="sandesh-inner">
          <OrnateGoldCorner pos="tl" gradId={`sg-${uid}-tl`} />
          <OrnateGoldCorner pos="tr" gradId={`sg-${uid}-tr`} />
          <OrnateGoldCorner pos="bl" gradId={`sg-${uid}-bl`} />
          <OrnateGoldCorner pos="br" gradId={`sg-${uid}-br`} />

          {children}

          {showBottomSeal && (
            <div className="mt-5 flex justify-center">
              <div className="sandesh-wax-seal" aria-hidden="true">
                <span className="font-gu-display text-xs font-bold tracking-wider">{sealLabel}</span>
              </div>
            </div>
          )}
        </div>

        <div className="sandesh-curl-shadow bottom" aria-hidden="true" />
      </div>

      <WalnutGoldRoller ref={bottomRollerRef} position="bottom" />
    </article>
  );
});
RoyalSandeshScroll.displayName = 'RoyalSandeshScroll';
