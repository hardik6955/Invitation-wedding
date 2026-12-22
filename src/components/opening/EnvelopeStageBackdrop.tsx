import React from 'react';
import { MandalaSvg } from '../decorative/MandalaSvg';
import { FloatingParticles } from '../decorative/FloatingParticles';

interface EnvelopeStageBackdropProps {
  particleDensity: number;
  reducedMotion: boolean;
  bgLightRef: React.RefObject<HTMLDivElement | null>;
  envEnvironmentRef: React.RefObject<HTMLDivElement | null>;
  archFrameRef: React.RefObject<HTMLDivElement | null>;
  leftCornerRef: React.RefObject<HTMLDivElement | null>;
  rightCornerRef: React.RefObject<HTMLDivElement | null>;
  leftBellRef: React.RefObject<HTMLDivElement | null>;
  rightBellRef: React.RefObject<HTMLDivElement | null>;
  leftPedestalRef: React.RefObject<HTMLDivElement | null>;
  rightPedestalRef: React.RefObject<HTMLDivElement | null>;
  mandalaWrapRef: React.RefObject<HTMLDivElement | null>;
}

export const EnvelopeStageBackdrop: React.FC<EnvelopeStageBackdropProps> = ({
  particleDensity,
  reducedMotion,
  bgLightRef,
  envEnvironmentRef,
  archFrameRef,
  leftCornerRef,
  rightCornerRef,
  leftBellRef,
  rightBellRef,
  leftPedestalRef,
  rightPedestalRef,
  mandalaWrapRef,
}) => {
  return (
    <div
      ref={envEnvironmentRef}
      className="pointer-events-none absolute inset-0 overflow-hidden will-change-transform"
      aria-hidden="true"
    >
      {/* Textured Burgundy & Velvet Maroon Radial Glow */}
      <div
        ref={bgLightRef}
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 60% at 50% 45%, #0B6B50 0%, #064E3B 52%, #022C22 100%)',
        }}
      />

      {/* Subtle carved royal sandstone palace pillars flanking left & right edges (tablet & desktop) */}
      <div className="hidden md:block absolute -left-24 lg:-left-16 inset-y-0 w-[260px] lg:w-[320px] opacity-[0.28] mix-blend-luminosity">
        <picture>
          <source type="image/webp" srcSet="/assets/ornaments/jharokha-arch-maroon.webp" />
          <img
            src="/assets/ornaments/jharokha-arch-maroon.webp"
            alt=""
            className="h-full w-full object-cover object-left"
          />
        </picture>
      </div>
      <div className="hidden md:block absolute -right-24 lg:-right-16 inset-y-0 w-[260px] lg:w-[320px] opacity-[0.28] mix-blend-luminosity -scale-x-100">
        <picture>
          <source type="image/webp" srcSet="/assets/ornaments/jharokha-arch-maroon.webp" />
          <img
            src="/assets/ornaments/jharokha-arch-maroon.webp"
            alt=""
            className="h-full w-full object-cover object-left"
          />
        </picture>
      </div>

      {/* Lower floor depth shadow */}
      <div
        className="absolute inset-x-0 bottom-0 h-28 sm:h-36"
        style={{
          background:
            'linear-gradient(180deg, transparent 0%, rgba(2, 44, 34, 0.72) 65%, rgba(2, 44, 34, 0.94) 100%)',
        }}
      />

      {/* Ambient floating gold dust & occasional silk rose petals */}
      <FloatingParticles count={Math.max(8, particleDensity)} variant="petals" />
      <FloatingParticles count={Math.max(8, particleDensity)} variant="gold" />

      {/* Carved Gold Cusped Architectural Palace Arch Rim */}
      <div ref={archFrameRef} className="absolute inset-x-0 top-0 h-[54%] z-[2]">
        <svg viewBox="0 0 1440 420" className="w-full h-full" preserveAspectRatio="none" fill="none">
          <defs>
            <linearGradient id="phase2ArchGold" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#B8860B" />
              <stop offset="25%" stopColor="#D4AF37" />
              <stop offset="50%" stopColor="#F5D98B" />
              <stop offset="75%" stopColor="#D4AF37" />
              <stop offset="100%" stopColor="#B8860B" />
            </linearGradient>
          </defs>
          <path
            d="M0 320 C42 290, 52 246, 36 218 C82 198, 108 162, 104 128 C154 114, 194 82, 206 46 C268 48, 326 24, 386 6 L1054 6 C1114 24, 1172 48, 1234 46 C1246 82, 1286 114, 1336 128 C1332 162, 1358 198, 1404 218 C1388 246, 1398 290, 1440 320"
            stroke="url(#phase2ArchGold)"
            strokeWidth="2.4"
            opacity="0.74"
          />
          <path
            d="M0 338 C52 304, 62 256, 46 226 C94 206, 120 168, 116 134 C166 120, 206 88, 218 52 C278 54, 336 30, 396 12 L1044 12 C1104 30, 1162 54, 1222 52 C1234 88, 1274 120, 1324 134 C1320 168, 1346 206, 1394 226 C1378 256, 1388 304, 1440 338"
            stroke="#D4AF37"
            strokeWidth="1.05"
            opacity="0.48"
          />
        </svg>
      </div>

      {/* Top-Left & Top-Right Realistic White Jasmine & Foliage Corner Arrangements */}
      <div
        ref={leftCornerRef}
        className="absolute -top-2 -left-2 w-28 sm:w-48 md:w-60 lg:w-72 z-[6]"
      >
        <picture className="block w-full">
          <source type="image/webp" srcSet="/assets/ornaments/arch-jasmine-corner.webp" />
          <img
            src="/assets/ornaments/arch-jasmine-corner.webp"
            alt=""
            className="w-full h-auto drop-shadow-[0_12px_22px_rgba(2,44,34,0.48)]"
          />
        </picture>
      </div>

      <div
        ref={rightCornerRef}
        className="absolute -top-2 -right-2 w-28 sm:w-48 md:w-60 lg:w-72 z-[6]"
      >
        <picture className="block w-full scale-x-[-1]">
          <source type="image/webp" srcSet="/assets/ornaments/arch-jasmine-corner.webp" />
          <img
            src="/assets/ornaments/arch-jasmine-corner.webp"
            alt=""
            className="w-full h-auto drop-shadow-[0_12px_22px_rgba(2,44,34,0.48)]"
          />
        </picture>
      </div>

      {/* Hanging Mogra Jasmine & Antique Brass Bells (Pendulum Sway, safely tucked away from 320px envelope rim) */}
      <div
        ref={leftBellRef}
        className="hidden min-[380px]:block absolute top-3 sm:top-5 left-1 sm:left-[9%] md:left-[13%] lg:left-[16%] w-8 sm:w-13 md:w-16 z-[5]"
      >
        <div
          className={!reducedMotion ? 'animate-diya-sway' : ''}
          style={{ animationDuration: '6.4s' }}
        >
          <picture className="block w-full">
            <source type="image/webp" srcSet="/assets/ornaments/hanging-jasmine-bell.webp" />
            <img
              src="/assets/ornaments/hanging-jasmine-bell.webp"
              alt=""
              className="w-full h-auto drop-shadow-[0_14px_20px_rgba(2,44,34,0.52)]"
            />
          </picture>
        </div>
      </div>

      <div
        ref={rightBellRef}
        className="hidden min-[380px]:block absolute top-3 sm:top-5 right-1 sm:right-[9%] md:right-[13%] lg:right-[16%] w-8 sm:w-13 md:w-16 z-[5]"
      >
        <div
          className={!reducedMotion ? 'animate-diya-sway' : ''}
          style={{ animationDuration: '7.1s', animationDelay: '-2.2s' }}
        >
          <picture className="block w-full">
            <source type="image/webp" srcSet="/assets/ornaments/hanging-jasmine-bell.webp" />
            <img
              src="/assets/ornaments/hanging-jasmine-bell.webp"
              alt=""
              className="w-full h-auto drop-shadow-[0_14px_20px_rgba(2,44,34,0.52)]"
            />
          </picture>
        </div>
      </div>

      {/* Centered Rotating Golden Mandala */}
      <div
        ref={mandalaWrapRef}
        className="absolute inset-0 flex items-center justify-center z-[3]"
      >
        <MandalaSvg
          variant="on-maroon"
          className="w-[320px] h-[320px] sm:w-[460px] sm:h-[460px] md:w-[560px] md:h-[560px]"
          opacity={0.34}
        />
      </div>

      {/* Lower Carved Brass Diya & Mogra Urli Pedestals with Realistic Warm Flame Glow */}
      <div
        ref={leftPedestalRef}
        className="absolute -bottom-3 -left-6 sm:-bottom-2 sm:left-0 w-26 sm:w-48 md:w-60 lg:w-72 z-[7]"
      >
        <div
          className={`absolute top-[28%] right-[22%] w-16 h-16 rounded-full blur-lg ${
            !reducedMotion ? 'animate-flame-bloom' : ''
          }`}
          style={{
            background:
              'radial-gradient(circle, rgba(255, 212, 108, 0.74) 0%, rgba(230, 126, 23, 0.28) 55%, transparent 78%)',
          }}
        />
        <picture className="relative block w-full">
          <source type="image/webp" srcSet="/assets/ornaments/pedestal-diya-left.webp" />
          <img
            src="/assets/ornaments/pedestal-diya-left.webp"
            alt=""
            className="w-full h-auto drop-shadow-[0_18px_28px_rgba(2,44,34,0.68)]"
          />
        </picture>
      </div>

      <div
        ref={rightPedestalRef}
        className="absolute -bottom-3 -right-6 sm:-bottom-2 sm:right-0 w-26 sm:w-48 md:w-60 lg:w-72 z-[7]"
      >
        <div
          className={`absolute top-[28%] left-[22%] w-16 h-16 rounded-full blur-lg ${
            !reducedMotion ? 'animate-flame-bloom' : ''
          }`}
          style={{
            animationDelay: '-1.1s',
            background:
              'radial-gradient(circle, rgba(255, 212, 108, 0.74) 0%, rgba(230, 126, 23, 0.28) 55%, transparent 78%)',
          }}
        />
        <picture className="relative block w-full">
          <source type="image/webp" srcSet="/assets/ornaments/pedestal-diya-right.webp" />
          <img
            src="/assets/ornaments/pedestal-diya-right.webp"
            alt=""
            className="w-full h-auto drop-shadow-[0_18px_28px_rgba(2,44,34,0.68)]"
          />
        </picture>
      </div>
    </div>
  );
};
