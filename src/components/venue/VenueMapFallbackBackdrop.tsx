import React from 'react';
import { ExternalLink } from 'lucide-react';
import { weddingConfig, type Language } from '../../config/weddingConfig';

interface VenueMapFallbackBackdropProps {
  lang: Language;
}

/**
 * Styled editorial SVG venue pin backdrop rendered behind the lazy-loaded Google Maps
 * iframe so visitors immediately see location context before tiles stream or if offline.
 */
export const VenueMapFallbackBackdrop: React.FC<VenueMapFallbackBackdropProps> = ({ lang }) => {
  const { venue } = weddingConfig;

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center p-5 text-center bg-gradient-to-br from-[#FFFBF0] via-[#F7F1DF] to-[#EFE6CC]">
      <svg
        viewBox="0 0 400 220"
        className="w-full max-w-xs h-auto opacity-75 mb-2.5"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M20 155 Q130 130 220 95 T380 45"
          stroke="#B8860B"
          strokeWidth="3"
          strokeDasharray="6 4"
        />
        <path
          d="M55 20 Q120 105 200 112 T340 195"
          stroke="#064E3B"
          strokeOpacity="0.35"
          strokeWidth="2.5"
        />
        <circle
          cx="205"
          cy="108"
          r="24"
          fill="#064E3B"
          fillOpacity="0.12"
          stroke="#B8860B"
          strokeWidth="1.5"
        />
        <circle cx="205" cy="108" r="8" fill="#064E3B" />
      </svg>
      <p className="font-gu-display text-lg font-bold text-[#163B30]">
        {venue.name[lang]}
      </p>
      <p className="mt-1 font-gu-sans text-xs text-[#345B4E] max-w-xs">
        {venue.address[lang]}
      </p>
      <a
        href={venue.googleMapsDirectionsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-full border border-[#B8860B] bg-[#FFFBF0] text-xs font-gu-sans font-semibold text-[#064E3B] hover:bg-[#F7F1DF]"
      >
        <span>{lang === 'gu' ? 'Google મેપ્સ પર ખોલો' : 'Open on Google Maps'}</span>
        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
      </a>
    </div>
  );
};
