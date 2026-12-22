import React from 'react';

interface WeddingMonogramProps {
  enableShimmer?: boolean;
  className?: string;
}

/**
 * Hardik & Vandana royal gold-foil filigree monogram crest with crimson lotus motifs
 * rendered transparently over the closing burgundy invitation background.
 */
export const WeddingMonogram: React.FC<WeddingMonogramProps> = ({
  enableShimmer = true,
  className = '',
}) => {
  return (
    <div
      className={`relative inline-flex items-center justify-center w-[128px] h-[128px] sm:w-[148px] sm:h-[148px] md:w-[164px] md:h-[164px] ${className}`}
      aria-label="Hardik & Vandana Wedding Monogram"
    >
      {/* Subtle warm radial medallion halo */}
      <div
        className={`pointer-events-none absolute inset-3 rounded-full ${
          enableShimmer ? 'animate-mandala-core' : ''
        }`}
        style={{
          background:
            'radial-gradient(circle, rgba(245, 217, 139, 0.28) 0%, rgba(245, 217, 139, 0.08) 54%, transparent 74%)',
        }}
        aria-hidden="true"
      />

      <img
        src="/assets/ornaments/ap-wedding-monogram.webp"
        alt="Hardik & Vandana Wedding Monogram"
        width={480}
        height={480}
        loading="lazy"
        decoding="async"
        className="relative z-10 w-full h-full object-contain select-none drop-shadow-[0_10px_24px_rgba(2,44,34,0.52)]"
      />
    </div>
  );
};
