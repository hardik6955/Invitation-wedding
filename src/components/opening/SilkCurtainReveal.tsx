import React from 'react';

interface SilkCurtainRevealProps {
  curtainContainerRef: React.RefObject<HTMLDivElement | null>;
  leftWingRef: React.RefObject<HTMLDivElement | null>;
  rightWingRef: React.RefObject<HTMLDivElement | null>;
  sheerVeilRef: React.RefObject<HTMLDivElement | null>;
}

/**
 * Full-viewport physical silk theater reveal:
 * 1) Split deep-maroon velvet cover wings glide left/right cleanly.
 * 2) Translucent pleated warm-ivory & champagne-gold scalloped embroidered silk curtain
 *    lifts gracefully upward to unveil the glowing Hero cinema canvas beneath.
 */
export const SilkCurtainReveal: React.FC<SilkCurtainRevealProps> = ({
  curtainContainerRef,
  leftWingRef,
  rightWingRef,
  sheerVeilRef,
}) => {
  return (
    <div
      ref={curtainContainerRef}
      className="pointer-events-none fixed inset-0 z-[48] opacity-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Split Left Velvet Curtain Panel */}
      <div
        ref={leftWingRef}
        className="absolute inset-y-0 left-0 w-1/2 border-r border-[#F5D98B]/55 will-change-transform shadow-[12px_0_32px_rgba(2,44,34,0.65)]"
        style={{
          background:
            'repeating-linear-gradient(90deg, #022C22 0px, #064E3B 18px, #022C22 36px, #0B6B50 54px)',
        }}
      >
        <div
          className="absolute inset-0 opacity-35"
          style={{
            background:
              'linear-gradient(180deg, rgba(245,217,139,0.16) 0%, transparent 45%, rgba(0,0,0,0.38) 100%)',
          }}
        />
      </div>

      {/* Split Right Velvet Curtain Panel */}
      <div
        ref={rightWingRef}
        className="absolute inset-y-0 right-0 w-1/2 border-l border-[#F5D98B]/55 will-change-transform shadow-[-12px_0_32px_rgba(2,44,34,0.65)]"
        style={{
          background:
            'repeating-linear-gradient(90deg, #0B6B50 0px, #022C22 18px, #064E3B 36px, #022C22 54px)',
        }}
      >
        <div
          className="absolute inset-0 opacity-35"
          style={{
            background:
              'linear-gradient(180deg, rgba(245,217,139,0.16) 0%, transparent 45%, rgba(0,0,0,0.38) 100%)',
          }}
        />
      </div>

      {/* Upward-Lifting Pleated Ivory Silk & Embroidered Champagne-Gold Scalloped Curtain */}
      <div
        ref={sheerVeilRef}
        className="absolute -inset-x-[4%] -top-[6%] h-[112%] flex flex-col items-center justify-end origin-top will-change-transform"
        style={{
          background:
            'radial-gradient(ellipse 80% 70% at 50% 42%, rgba(255,251,240,0.92) 0%, rgba(247,241,223,0.88) 65%, rgba(239,230,204,0.92) 100%)',
          boxShadow: '0 22px 54px rgba(2, 44, 34, 0.36)',
        }}
      >
        <picture className="pointer-events-none absolute inset-0 w-full h-full opacity-92">
          <source type="image/webp" srcSet="/assets/ornaments/royal-silk-curtain.webp" />
          <img
            src="/assets/ornaments/royal-silk-curtain.webp"
            alt=""
            className="w-full h-full object-cover object-bottom"
          />
        </picture>

        {/* Fine Scalloped Antique-Gold Hem Edge Shadow */}
        <div
          className="pointer-events-none relative z-10 w-full h-3 bg-gradient-to-b from-[#D4AF37]/45 to-transparent"
          aria-hidden="true"
        />
      </div>
    </div>
  );
};
