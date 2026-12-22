import React from 'react';

export type LightingVariant =
  | 'volumetric-dawn'
  | 'temple-halo'
  | 'paper-lamp'
  | 'twilight-ember'
  | 'candlelit-closing';

interface CinematicLightingProps {
  variant: LightingVariant;
  className?: string;
}

export const CinematicLighting: React.FC<CinematicLightingProps> = ({
  variant,
  className = '',
}) => {
  if (variant === 'volumetric-dawn') {
    return (
      <div
        className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
        aria-hidden="true"
      >
        {/* Warm golden-hour angled sun shafts from upper-left */}
        <div
          className="absolute -top-1/4 -left-1/4 w-[140%] h-[140%] opacity-25"
          style={{
            background:
              'conic-gradient(from 122deg at 18% 12%, transparent 0deg, rgba(245, 217, 139, 0.28) 14deg, transparent 30deg, rgba(212, 175, 55, 0.16) 44deg, transparent 62deg)',
          }}
        />
      </div>
    );
  }

  if (variant === 'temple-halo') {
    return (
      <div
        className={`pointer-events-none absolute inset-0 select-none ${className}`}
        aria-hidden="true"
      >
        <div
          className="absolute inset-0 opacity-65"
          style={{
            background:
              'radial-gradient(ellipse 65% 45% at 50% 44%, rgba(212, 175, 55, 0.14) 0%, rgba(184, 134, 11, 0.05) 45%, transparent 78%)',
          }}
        />
      </div>
    );
  }

  if (variant === 'paper-lamp') {
    return (
      <div
        className={`pointer-events-none absolute inset-0 select-none ${className}`}
        aria-hidden="true"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 38%, rgba(255, 251, 240, 0.72) 0%, rgba(247, 241, 223, 0.25) 55%, rgba(239, 230, 204, 0.18) 100%)',
          }}
        />
      </div>
    );
  }

  if (variant === 'twilight-ember') {
    return (
      <div
        className={`pointer-events-none absolute inset-0 select-none ${className}`}
        aria-hidden="true"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 18% 20%, rgba(212, 175, 55, 0.16) 0%, transparent 45%), radial-gradient(circle at 82% 24%, rgba(212, 175, 55, 0.14) 0%, transparent 42%), radial-gradient(ellipse at 50% 85%, rgba(2, 44, 34, 0.45) 0%, transparent 68%)',
          }}
        />
      </div>
    );
  }

  return (
    <div
      className={`pointer-events-none absolute inset-0 select-none ${className}`}
      aria-hidden="true"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 52%, rgba(245, 217, 139, 0.14) 0%, transparent 56%), radial-gradient(circle at 15% 15%, rgba(212, 175, 55, 0.15) 0%, transparent 34%), radial-gradient(circle at 85% 15%, rgba(212, 175, 55, 0.15) 0%, transparent 34%)',
        }}
      />
    </div>
  );
};
