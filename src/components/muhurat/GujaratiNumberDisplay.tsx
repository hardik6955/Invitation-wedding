import React from 'react';

interface GujaratiNumberDisplayProps {
  value: string;
  reducedMotion?: boolean;
}

/**
 * Renders fixed-width tabular countdown numerals with a brief, non-layout-shifting
 * vertical entrance whenever a digit changes (static swap for reduced-motion).
 */
export const GujaratiNumberDisplay: React.FC<GujaratiNumberDisplayProps> = ({
  value,
  reducedMotion = false,
}) => {
  return (
    <span className="relative inline-flex items-center justify-center min-w-[2.2ch] overflow-hidden tabular-nums leading-none">
      <span
        key={value}
        className={`inline-block font-gu-display text-[clamp(1.75rem,3.6vw,2.75rem)] font-bold text-[#F8F6EF] drop-shadow-[0_2px_10px_rgba(2,44,34,0.5)] ${
          reducedMotion ? '' : 'animate-muhurat-digit'
        }`}
      >
        {value}
      </span>
    </span>
  );
};
