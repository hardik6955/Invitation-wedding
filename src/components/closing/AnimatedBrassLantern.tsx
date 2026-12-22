import React from 'react';

interface AnimatedBrassLanternProps {
  side: 'left' | 'right';
  isActive?: boolean;
  reducedMotion?: boolean;
  className?: string;
}

/**
 * Photorealistic pierced antique brass hanging lantern with gentle pendulum sway
 * (1–1.5° around the top suspension ring) and warm interior amber candlelight flicker.
 */
export const AnimatedBrassLantern: React.FC<AnimatedBrassLanternProps> = ({
  side,
  isActive = true,
  reducedMotion = false,
  className = '',
}) => {
  const paused = !isActive || reducedMotion;
  const swayClass =
    side === 'left' ? 'animate-lantern-sway-left' : 'animate-lantern-sway-right';

  return (
    <div
      data-closing-lantern
      data-paused={paused ? 'true' : 'false'}
      className={`pointer-events-none select-none origin-top ${
        reducedMotion ? '' : swayClass
      } ${className}`}
      aria-hidden="true"
    >
      <div className="relative w-full aspect-[270/864]">
        {/* Soft Warm Amber Radial Halo Around Lantern Core */}
        <div
          data-paused={paused ? 'true' : 'false'}
          className={`absolute left-[-28%] right-[-28%] top-[44%] bottom-[4%] rounded-full blur-xl ${
            reducedMotion ? 'opacity-65' : 'animate-flame-bloom'
          }`}
          style={{
            background:
              'radial-gradient(circle at 50% 56%, rgba(255, 206, 102, 0.50) 0%, rgba(235, 138, 36, 0.22) 48%, transparent 74%)',
          }}
        />

        <picture className="relative z-10 block w-full h-full">
          <source type="image/webp" srcSet="/assets/ornaments/closing-brass-lantern.webp" />
          <img
            src="/assets/ornaments/closing-brass-lantern.webp"
            alt=""
            width={270}
            height={864}
            decoding="async"
            className="w-full h-full object-contain drop-shadow-[0_12px_22px_rgba(2,44,34,0.55)]"
          />
        </picture>

        {/* Inner Flickering Candle Core Highlight Over Lattice Window */}
        {!reducedMotion && (
          <div
            data-paused={paused ? 'true' : 'false'}
            className="absolute left-[34%] right-[34%] top-[62%] h-[16%] z-20 rounded-full blur-[5px] animate-flame mix-blend-screen pointer-events-none"
            style={{
              background:
                'radial-gradient(circle, rgba(255, 246, 204, 0.58) 0%, rgba(255, 184, 62, 0.25) 60%, transparent 100%)',
            }}
          />
        )}
      </div>
    </div>
  );
};
