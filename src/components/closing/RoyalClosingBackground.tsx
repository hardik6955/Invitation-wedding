import React from 'react';

interface RoyalClosingBackgroundProps {
  className?: string;
}

/**
 * Rich royal burgundy-maroon radial backdrop with subtle silk damask relief
 * and a soft top feather blending seamlessly out of the preceding ivory Venue chapter.
 */
export const RoyalClosingBackground: React.FC<RoyalClosingBackgroundProps> = ({
  className = '',
}) => {
  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {/* Base Deep Emerald Ambient Hearth Gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 64% at 50% 44%, rgba(11, 107, 80, 0.94) 0%, rgba(6, 78, 59, 0.98) 44%, rgba(2, 44, 34, 1) 100%)',
        }}
      />

      {/* Barely Visible Handcrafted Silk Damask Weave Texture */}
      <div
        className="absolute inset-0 opacity-[0.065]"
        style={{
          backgroundImage: `
            radial-gradient(circle at 24px 24px, rgba(245, 217, 139, 0.45) 1px, transparent 1.2px),
            radial-gradient(circle at 0px 0px, rgba(248, 246, 239, 0.35) 0.8px, transparent 1px)
          `,
          backgroundSize: '48px 48px',
        }}
      />

      {/* Subtle Side Wing Mughal Damask Silhouettes (Desktop/Tablet) */}
      <svg
        viewBox="0 0 1200 620"
        preserveAspectRatio="xMidYMid slice"
        className="hidden sm:block absolute inset-0 w-full h-full opacity-[0.055]"
        fill="none"
      >
        <g stroke="#F5D98B" strokeWidth="1.2">
          <circle cx="58" cy="310" r="110" strokeDasharray="4 6" />
          <circle cx="58" cy="310" r="76" />
          <path d="M58 190 Q96 250 58 310 Q20 250 58 190 Z" />
          <path d="M58 430 Q96 370 58 310 Q20 370 58 430 Z" />
          <circle cx="1142" cy="310" r="110" strokeDasharray="4 6" />
          <circle cx="1142" cy="310" r="76" />
          <path d="M1142 190 Q1180 250 1142 310 Q1104 250 1142 190 Z" />
          <path d="M1142 430 Q1180 370 1142 310 Q1104 370 1142 430 Z" />
        </g>
      </svg>

      {/* Seamless Top Edge Feather Transitioning Cleanly from Ivory Venue Chapter */}
      <div
        className="absolute inset-x-0 top-0 h-8"
        style={{
          background:
            'linear-gradient(180deg, rgba(255, 251, 240, 0.14) 0%, rgba(184, 134, 11, 0.10) 24%, rgba(2, 44, 34, 0) 100%)',
        }}
      />
      <div
        className="absolute inset-x-0 top-0 h-px opacity-55"
        style={{
          background:
            'linear-gradient(90deg, transparent 4%, #B8860B 28%, #F5D98B 50%, #B8860B 72%, transparent 96%)',
        }}
      />

      {/* Warm Central Hearth Luminance Halo */}
      <div
        className="absolute inset-x-0 top-[10%] bottom-[16%] mx-auto max-w-3xl blur-3xl opacity-30"
        style={{
          background:
            'radial-gradient(ellipse at 50% 42%, rgba(245, 217, 139, 0.28) 0%, rgba(11, 107, 80, 0.12) 48%, transparent 74%)',
        }}
      />
    </div>
  );
};
