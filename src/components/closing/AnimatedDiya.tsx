import React from 'react';

interface AnimatedDiyaProps {
  flip?: boolean;
  isActive?: boolean;
  reducedMotion?: boolean;
  className?: string;
}

/**
 * Photorealistic antique brass standing pedestal oil diya anchored at the closing ledge
 * with a living flickering oil flame and dynamic warm radial brass illumination.
 */
export const AnimatedDiya: React.FC<AnimatedDiyaProps> = ({
  flip = false,
  isActive = true,
  reducedMotion = false,
  className = '',
}) => {
  const paused = !isActive || reducedMotion;

  return (
    <div
      data-closing-diya
      className={`pointer-events-none select-none relative aspect-[290/657] ${className}`}
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
      aria-hidden="true"
    >
      {/* Dynamic Warm Flame Illumination Pool */}
      <div
        data-paused={paused ? 'true' : 'false'}
        className={`absolute left-[-20%] right-[-20%] top-[-4%] h-[42%] rounded-full blur-xl ${
          reducedMotion ? 'opacity-70' : 'animate-flame-bloom'
        }`}
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(255, 224, 130, 0.65) 0%, rgba(240, 148, 42, 0.28) 46%, transparent 74%)',
        }}
      />

      {/* Base Contact Ground Shadow */}
      <div
        className="absolute bottom-[-2%] left-[10%] right-[10%] h-[5%] rounded-full blur-[3px]"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(2, 44, 34, 0.72) 0%, transparent 78%)',
        }}
      />

      <picture className="relative z-10 block w-full h-full">
        <source type="image/webp" srcSet="/assets/ornaments/closing-standing-diya.webp" />
        <img
          src="/assets/ornaments/closing-standing-diya.webp"
          alt=""
          width={290}
          height={657}
          decoding="async"
          className="w-full h-full object-contain drop-shadow-[0_10px_18px_rgba(2,44,34,0.5)]"
        />
      </picture>

      {/* Live Subtle Flame Flicker Shimmer Over Oil Wick */}
      {!reducedMotion && (
        <div
          data-paused={paused ? 'true' : 'false'}
          className="absolute left-[43%] top-[2.5%] w-[14%] h-[11%] z-20 rounded-full blur-[2px] animate-flame mix-blend-screen"
          style={{
            background:
              'radial-gradient(circle, rgba(255, 252, 224, 0.85) 0%, rgba(255, 196, 74, 0.45) 55%, transparent 100%)',
          }}
        />
      )}
    </div>
  );
};
