import React from 'react';
import { AnimatedDiya } from './AnimatedDiya';

interface RealisticFloralDecorationsProps {
  isActive?: boolean;
  reducedMotion?: boolean;
}

/**
 * Symmetrical upper jasmine & glossy-leaf vines paired with grounded bottom-corner
 * crimson hibiscus + jasmine clusters framing the standing brass diyas.
 */
export const RealisticFloralDecorations: React.FC<RealisticFloralDecorationsProps> = ({
  isActive = true,
  reducedMotion = false,
}) => {
  const paused = !isActive || reducedMotion;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden z-[6]" aria-hidden="true">
      {/* Upper-Left Cascading Star Jasmine Vine */}
      <div
        data-closing-floral
        data-paused={paused ? 'true' : 'false'}
        className={`pointer-events-none select-none absolute top-0 left-0 z-[6] w-[82px] sm:w-[155px] md:w-[195px] lg:w-[235px] origin-top-left ${
          reducedMotion ? '' : 'animate-jasmine-breeze-left'
        }`}
        aria-hidden="true"
      >
        <picture className="block w-full">
          <source type="image/webp" srcSet="/assets/ornaments/closing-jasmine-corner.webp" />
          <img
            src="/assets/ornaments/closing-jasmine-corner.webp"
            alt=""
            width={885}
            height={913}
            decoding="async"
            className="w-full h-auto drop-shadow-[0_10px_18px_rgba(2,44,34,0.48)]"
          />
        </picture>
      </div>

      {/* Upper-Right Cascading Star Jasmine Vine (Mirrored) */}
      <div
        data-closing-floral
        data-paused={paused ? 'true' : 'false'}
        className={`pointer-events-none select-none absolute top-0 right-0 z-[6] w-[82px] sm:w-[155px] md:w-[195px] lg:w-[235px] origin-top-right ${
          reducedMotion ? '' : 'animate-jasmine-breeze-right'
        }`}
        aria-hidden="true"
      >
        <picture className="block w-full" style={{ transform: 'scaleX(-1)' }}>
          <source type="image/webp" srcSet="/assets/ornaments/closing-jasmine-corner.webp" />
          <img
            src="/assets/ornaments/closing-jasmine-corner.webp"
            alt=""
            width={885}
            height={913}
            decoding="async"
            className="w-full h-auto drop-shadow-[0_10px_18px_rgba(2,44,34,0.48)]"
          />
        </picture>
      </div>

      {/* Bottom-Left Hibiscus, Jasmine & Brass Standing Diya Anchor */}
      <div
        data-closing-floral
        className="pointer-events-none select-none absolute bottom-[20px] sm:bottom-[24px] left-1 sm:left-4 md:left-7 lg:left-14 z-[7] flex items-end"
        aria-hidden="true"
      >
        <picture className="relative z-10 block w-[74px] sm:w-[106px] md:w-[132px] lg:w-[162px] -mr-4 sm:-mr-6">
          <source type="image/webp" srcSet="/assets/ornaments/closing-bottom-florals.webp" />
          <img
            src="/assets/ornaments/closing-bottom-florals.webp"
            alt=""
            width={927}
            height={553}
            decoding="async"
            className="w-full h-auto drop-shadow-[0_8px_16px_rgba(2,44,34,0.55)]"
          />
        </picture>
        <AnimatedDiya
          isActive={isActive}
          reducedMotion={reducedMotion}
          className="relative z-20 w-[38px] sm:w-[50px] md:w-[60px] lg:w-[74px]"
        />
      </div>

      {/* Bottom-Right Brass Standing Diya & Mirrored Hibiscus/Jasmine Anchor */}
      <div
        data-closing-floral
        className="pointer-events-none select-none absolute bottom-[20px] sm:bottom-[24px] right-1 sm:right-4 md:right-7 lg:right-14 z-[7] flex items-end"
        aria-hidden="true"
      >
        <AnimatedDiya
          flip
          isActive={isActive}
          reducedMotion={reducedMotion}
          className="relative z-20 w-[38px] sm:w-[50px] md:w-[60px] lg:w-[74px]"
        />
        <picture
          className="relative z-10 block w-[74px] sm:w-[106px] md:w-[132px] lg:w-[162px] -ml-4 sm:-ml-6"
          style={{ transform: 'scaleX(-1)' }}
        >
          <source type="image/webp" srcSet="/assets/ornaments/closing-bottom-florals.webp" />
          <img
            src="/assets/ornaments/closing-bottom-florals.webp"
            alt=""
            width={927}
            height={553}
            decoding="async"
            className="w-full h-auto drop-shadow-[0_8px_16px_rgba(2,44,34,0.55)]"
          />
        </picture>
      </div>
    </div>
  );
};
