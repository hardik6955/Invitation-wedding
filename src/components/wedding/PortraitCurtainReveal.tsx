import React from 'react';

interface PortraitCurtainRevealProps {
  curtainRef?: React.Ref<HTMLDivElement>;
  isIvory: boolean;
}

/**
 * Translucent pleated ivory silk & champagne-gold scalloped curtain positioned
 * strictly inside the scalloped arch niche (Layer 2) in front of the portrait
 * and behind the carved sandstone pillars so stones never deform or clip.
 */
export const PortraitCurtainReveal: React.FC<PortraitCurtainRevealProps> = ({
  curtainRef,
  isIvory,
}) => {
  return (
    <div
      ref={curtainRef}
      className="pointer-events-none absolute inset-x-[24%] top-[26%] bottom-[11%] z-[12] origin-top overflow-hidden will-change-transform"
      style={{
        background: isIvory
          ? 'linear-gradient(180deg, rgba(255,251,240,0.88) 0%, rgba(247,241,223,0.74) 85%, rgba(239,230,204,0.86) 100%)'
          : 'linear-gradient(180deg, rgba(255,251,240,0.92) 0%, rgba(247,241,223,0.82) 85%, rgba(245,217,139,0.9) 100%)',
        boxShadow: 'inset 0 -8px 18px rgba(184, 134, 11, 0.25)',
      }}
      aria-hidden="true"
    >
      <picture className="block w-full h-full opacity-90">
        <source type="image/webp" srcSet="/assets/ornaments/royal-silk-curtain.webp" />
        <img
          src="/assets/ornaments/royal-silk-curtain.webp"
          alt=""
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-bottom"
        />
      </picture>
    </div>
  );
};
