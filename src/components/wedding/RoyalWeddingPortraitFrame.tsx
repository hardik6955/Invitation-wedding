import React from 'react';
import { PortraitCurtainReveal } from './PortraitCurtainReveal';

export interface RoyalWeddingPortraitProps {
  webp: string;
  webpSmall: string;
  fallback: string;
  alt: string;
}

export interface RoyalWeddingPortraitFrameProps {
  portrait: RoyalWeddingPortraitProps;
  variant: 'bride' | 'groom';
  backgroundTheme: 'on-ivory' | 'on-maroon';
  /** Fine-tune vertical/horizontal framing inside the scalloped arch niche when needed */
  portraitClassName?: string;
  /** Prioritize loading when near initial viewport */
  priority?: boolean;
  /** Pause continuous decorative sway & shimmer outside viewport */
  isActive?: boolean;
  /** Disable decorative motion & parallax when reduced-motion is enabled */
  reducedMotion?: boolean;
  /** Optional ref hooked to the inner portrait layer for controlled GSAP depth reveal */
  portraitLayerRef?: React.Ref<HTMLDivElement>;
  /** Optional ref hooked to the interior translucent silk veil lifting off on scroll */
  curtainLayerRef?: React.Ref<HTMLDivElement>;
  /** Optional ref hooked to upper/side florals for subtle entrance stagger */
  garlandLayerRef?: React.Ref<HTMLDivElement>;
  /** Optional ref hooked to bottom Kalash & brass bowl foreground accents */
  accentsLayerRef?: React.Ref<HTMLDivElement>;
  className?: string;
}

/**
 * Exact normalized inner opening boundary matching the scalloped gold arch
 * and horizontal bottom stone platform (master grid: 819 x 1024).
 */
const NICHE_CLIP_POLYGON =
  'polygon(40.66% 29.10%, 39.68% 30.37%, 39.07% 30.66%, 37.36% 30.76%, 35.41% 31.45%, 34.92% 31.93%, 34.68% 33.20%, 33.33% 33.30%, 32.48% 33.98%, 31.26% 34.47%, 30.77% 35.35%, 31.01% 37.60%, 29.55% 38.18%, 28.69% 38.96%, 28.45% 39.65%, 28.45% 41.31%, 28.69% 42.97%, 28.94% 43.07%, 28.82% 43.55%, 27.84% 44.34%, 27.72% 44.92%, 27.23% 45.31%, 26.25% 45.41%, 26.25% 88.87%, 73.75% 88.87%, 73.75% 45.41%, 72.41% 45.31%, 70.82% 43.36%, 71.43% 40.62%, 71.18% 39.16%, 69.96% 38.09%, 68.86% 37.60%, 69.11% 36.62%, 69.11% 35.55%, 68.86% 35.16%, 68.38% 35.06%, 66.67% 33.40%, 65.32% 33.30%, 64.96% 32.81%, 64.96% 32.13%, 64.35% 31.74%, 61.78% 30.66%, 60.44% 30.66%, 59.71% 29.69%, 59.10% 29.30%, 56.53% 28.81%, 54.70% 28.81%, 54.09% 28.03%, 53.11% 27.73%, 52.01% 27.73%, 50.79% 27.34%, 49.08% 27.34%, 48.96% 27.54%, 48.35% 27.64%, 47.99% 28.03%, 45.91% 28.22%, 45.54% 28.52%, 44.57% 28.52%, 44.20% 28.81%, 42.00% 28.81%)';

/** Calibrated interior framing so crown/turban sits cleanly under the cusp and torso meets the stone shelf. */
const PORTRAIT_BOX_STYLES: Record<'bride' | 'groom', React.CSSProperties> = {
  bride: {
    left: '18.68%',
    top: '26.76%',
    width: '62.76%',
    height: '66.89%',
  },
  groom: {
    left: '15.81%',
    top: '24.80%',
    width: '68.38%',
    height: '72.85%',
  },
};

/**
 * Shared 10-layer royal ivory sandstone Jharokha portrait frame used identically
 * across both Bride (on-ivory) and Groom (on-maroon) chapters.
 */
export const RoyalWeddingPortraitFrame: React.FC<RoyalWeddingPortraitFrameProps> = ({
  portrait,
  variant,
  backgroundTheme,
  portraitClassName = '',
  priority = false,
  isActive = true,
  reducedMotion = false,
  portraitLayerRef,
  curtainLayerRef,
  garlandLayerRef,
  accentsLayerRef,
  className = '',
}) => {
  const isIvory = backgroundTheme === 'on-ivory';
  const motionPaused = !isActive || reducedMotion;

  return (
    <div
      data-master-frame={variant}
      className={`relative w-full aspect-[819/1024] select-none ${className}`}
    >
      {/* Layer 10a: Adaptive Soft Ambient Backdrop & Ground Contact Shadow beneath Stone Shelf */}
      <div
        className="pointer-events-none absolute -inset-3 rounded-full blur-2xl"
        style={{
          background: isIvory
            ? 'radial-gradient(ellipse 68% 72% at 50% 48%, rgba(212, 175, 55, 0.16) 0%, transparent 72%)'
            : 'radial-gradient(ellipse 72% 76% at 50% 48%, rgba(245, 217, 139, 0.22) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-[3.2%] inset-x-[6%] h-[4.5%] rounded-full blur-md z-[1]"
        style={{
          background: isIvory
            ? 'radial-gradient(ellipse at center, rgba(22, 59, 48, 0.26) 0%, rgba(22, 59, 48, 0.08) 56%, transparent 76%)'
            : 'radial-gradient(ellipse at center, rgba(2, 44, 34, 0.68) 0%, rgba(2, 44, 34, 0.28) 54%, transparent 76%)',
        }}
        aria-hidden="true"
      />

      {/* Layer 2: Scalloped Palace Arch Clipping Container */}
      <div
        className="absolute inset-0 z-10 overflow-hidden"
        style={{
          clipPath: NICHE_CLIP_POLYGON,
          WebkitClipPath: NICHE_CLIP_POLYGON,
        }}
      >
        {/* Layer 1: Architectural Rear Plaster Alcove Surface */}
        <div
          className="absolute inset-0"
          style={{
            background: isIvory
              ? 'radial-gradient(ellipse 92% 76% at 50% 54%, #FFFBF0 0%, #F7F1DF 72%, #EFE6CC 100%)'
              : 'radial-gradient(ellipse 92% 76% at 50% 54%, #FFFBF0 0%, #F7F1DF 70%, #EFE6CC 100%)',
          }}
          aria-hidden="true"
        />

        {/* Layer 3: Original Bride / Groom Portrait Framed Inside Arch */}
        <div
          ref={portraitLayerRef}
          className="absolute inset-0 will-change-transform"
        >
          <picture
            className="block absolute overflow-hidden"
            style={PORTRAIT_BOX_STYLES[variant]}
          >
            <source
              type="image/webp"
              srcSet={`${portrait.webpSmall} 480w, ${portrait.webp} 840w`}
              sizes="(max-width: 640px) 260px, 340px"
            />
            <img
              src={portrait.fallback}
              alt={portrait.alt}
              width={840}
              height={1120}
              loading={priority ? 'eager' : 'lazy'}
              decoding="async"
              className={`w-full h-full object-cover object-top transition-transform duration-700 ease-out ${
                reducedMotion ? '' : 'hover:scale-[1.018]'
              } ${portraitClassName}`}
            />
          </picture>
        </div>

        {/* Layer 3b: Sheer Pleated Ivory Silk Curtain Parting Inside Sandstone Niche */}
        {!reducedMotion && (
          <PortraitCurtainReveal curtainRef={curtainLayerRef} isIvory={isIvory} />
        )}

        {/* Layer 10b: Recessed Overhang & Pillar Jamb Ambient Alcove Shadow */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: isIvory
              ? 'linear-gradient(180deg, rgba(22, 59, 48, 0.24) 26%, rgba(22, 59, 48, 0.06) 39%, transparent 54%, rgba(22, 59, 48, 0.08) 88%), linear-gradient(90deg, rgba(22, 59, 48, 0.14) 25%, transparent 33%, transparent 67%, rgba(22, 59, 48, 0.14) 75%)'
              : 'linear-gradient(180deg, rgba(22, 59, 48, 0.30) 26%, rgba(22, 59, 48, 0.08) 39%, transparent 54%, rgba(22, 59, 48, 0.14) 88%), linear-gradient(90deg, rgba(22, 59, 48, 0.18) 25%, transparent 33%, transparent 67%, rgba(22, 59, 48, 0.18) 75%)',
          }}
          aria-hidden="true"
        />

        {/* Subtle Inner-Arch Travelling Golden Specular Reflection */}
        {!reducedMotion && (
          <div
            data-paused={motionPaused ? 'true' : 'false'}
            className="pointer-events-none absolute inset-0 animate-arch-glint opacity-30 mix-blend-soft-light"
            aria-hidden="true"
          />
        )}
      </div>

      {/* Layer 6: Left & Right Hanging Jasmine + Marigold Garlands (Gentle Pendulum Motion) */}
      <div
        ref={garlandLayerRef}
        className="pointer-events-none absolute inset-0 z-[18]"
        aria-hidden="true"
      >
        <picture
          data-paused={motionPaused ? 'true' : 'false'}
          className="block absolute origin-[50%_4%] animate-garland-sway-left will-change-transform"
          style={{ left: '2.69%', top: '15.43%', width: '12.21%', height: '30.66%' }}
        >
          <source type="image/webp" srcSet="/assets/ornaments/royal-frame-garland-left.webp" />
          <img
            src="/assets/ornaments/royal-frame-garland-left.webp"
            alt=""
            width={100}
            height={314}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            className={`w-full h-full object-contain ${
              isIvory
                ? 'drop-shadow-[2px_8px_10px_rgba(22,59,48,0.18)]'
                : 'drop-shadow-[2px_10px_14px_rgba(2,44,34,0.44)]'
            }`}
          />
        </picture>

        <picture
          data-paused={motionPaused ? 'true' : 'false'}
          className="block absolute origin-[50%_4%] animate-garland-sway-right will-change-transform"
          style={{ left: '85.10%', top: '15.43%', width: '12.21%', height: '30.66%' }}
        >
          <source type="image/webp" srcSet="/assets/ornaments/royal-frame-garland-right.webp" />
          <img
            src="/assets/ornaments/royal-frame-garland-right.webp"
            alt=""
            width={100}
            height={314}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            className={`w-full h-full object-contain ${
              isIvory
                ? 'drop-shadow-[-2px_8px_10px_rgba(22,59,48,0.18)]'
                : 'drop-shadow-[-2px_10px_14px_rgba(2,44,34,0.44)]'
            }`}
          />
        </picture>
      </div>

      {/* Layers 4, 5 & 7: Master Carved Ivory Sandstone Pillars, Scalloped Arch, Toran & Bottom Platform */}
      <picture className="pointer-events-none absolute inset-0 z-20 w-full h-full">
        <source type="image/webp" srcSet="/assets/ornaments/royal-frame-stone.webp" />
        <img
          src="/assets/ornaments/royal-frame-stone.webp"
          alt=""
          aria-hidden="true"
          width={819}
          height={1024}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          className={`w-full h-full object-contain ${
            isIvory
              ? 'drop-shadow-[0_16px_26px_rgba(22,59,48,0.22)]'
              : 'drop-shadow-[0_22px_36px_rgba(2,44,34,0.58)]'
          }`}
        />
      </picture>

      {/* Layers 8, 9 & 10c: Traditional Brass Mangal Kalash (Bottom-Left) & Hammered Urli Bowl (Bottom-Right) */}
      <div
        ref={accentsLayerRef}
        className="pointer-events-none absolute inset-0 z-30"
        aria-hidden="true"
      >
        {/* Subtle stone-shelf contact shadow under Kalash */}
        <div
          className="absolute rounded-full blur-[3px]"
          style={{
            left: '6.8%',
            top: '90.6%',
            width: '18.2%',
            height: '2.0%',
            background: 'radial-gradient(ellipse at center, rgba(22, 59, 48, 0.44) 0%, transparent 75%)',
          }}
        />
        <picture
          className="block absolute"
          style={{ left: '4.15%', top: '71.09%', width: '23.69%', height: '20.90%' }}
        >
          <source type="image/webp" srcSet="/assets/ornaments/royal-frame-kalash-left.webp" />
          <img
            src="/assets/ornaments/royal-frame-kalash-left.webp"
            alt=""
            width={194}
            height={214}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            className="w-full h-full object-contain drop-shadow-[0_6px_10px_rgba(22,59,48,0.28)]"
          />
        </picture>

        {/* Subtle stone-shelf contact shadow under Brass Urli Flower Bowl */}
        <div
          className="absolute rounded-full blur-[3px]"
          style={{
            left: '70.8%',
            top: '90.8%',
            width: '17.6%',
            height: '1.9%',
            background: 'radial-gradient(ellipse at center, rgba(22, 59, 48, 0.46) 0%, transparent 75%)',
          }}
        />
        <picture
          className="block absolute"
          style={{ left: '67.40%', top: '79.88%', width: '24.66%', height: '12.21%' }}
        >
          <source type="image/webp" srcSet="/assets/ornaments/royal-frame-urli-right.webp" />
          <img
            src="/assets/ornaments/royal-frame-urli-right.webp"
            alt=""
            width={202}
            height={125}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            className="w-full h-full object-contain drop-shadow-[0_6px_10px_rgba(22,59,48,0.30)]"
          />
        </picture>
      </div>
    </div>
  );
};
