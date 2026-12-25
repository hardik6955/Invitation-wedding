import React, { useEffect, useRef, useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { weddingConfig, type Language } from '../../config/weddingConfig';
import { HeritageVenueFrame } from './HeritageVenueFrame';
import { VenueMapFallbackBackdrop } from './VenueMapFallbackBackdrop';

interface InteractiveVenueMapProps {
  lang: Language;
  enableOrbit?: boolean;
  onExpand: () => void;
  expandBtnRef: React.RefObject<HTMLButtonElement | null>;
}

/**
 * Framed interactive Google Map panel with IntersectionObserver lazy loading,
 * styled heritage offline backdrop + fallback directions link, and an accessible
 * expand-map trigger. Never scales, skews, or intercepts cross-origin iframe controls.
 */
export const InteractiveVenueMap: React.FC<InteractiveVenueMapProps> = ({
  lang,
  enableOrbit = true,
  onExpand,
  expandBtnRef,
}) => {
  const { venue } = weddingConfig;
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [shouldLoadMap, setShouldLoadMap] = useState(false);

  useEffect(() => {
    const target = hostRef.current;
    if (!target || typeof IntersectionObserver === 'undefined') {
      setShouldLoadMap(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoadMap(true);
          observer.disconnect();
        }
      },
      { rootMargin: '250px' }
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={hostRef} className="venue-map-shell venue-arch-mask h-full">
      <HeritageVenueFrame
        transparentBody={true}
        enableOrbit={enableOrbit}
        orbitDelaySec={-2}
        className="h-full min-h-[290px] sm:min-h-[330px] lg:min-h-[420px]"
        surfaceClassName="p-[10px] h-full"
      >
        <div className="relative h-full min-h-[270px] sm:min-h-[310px] lg:min-h-[400px] w-full overflow-hidden bg-[#F7F1DF]">
          {/* Styled Heritage Venue Map Backdrop & Fallback Link (if offline or blocked) */}
          <VenueMapFallbackBackdrop lang={lang} />

          {/* Native Interactive Cross-Origin Google Map (zero transform/scale applied to iframe) */}
          {shouldLoadMap && (
            <iframe
              title={
                lang === 'gu'
                  ? 'સહજાનંદ સોસાયટી, ભાવનગર રોડ, બોટાદ નકશો'
                  : 'Map of Sahajanand Society, Bhavnagar Road, Botad'
              }
              src={venue.googleMapsEmbedUrl}
              loading="eager"
              referrerPolicy="no-referrer-when-downgrade"
              className="relative z-10 h-full w-full min-h-[270px] sm:min-h-[310px] lg:min-h-[400px] border-0"
            />
          )}

          {/* Unobtrusive Top-Right Expand Map Trigger (preserves map attribution & zoom controls) */}
          <button
            ref={expandBtnRef}
            type="button"
            onClick={onExpand}
            aria-label={lang === 'gu' ? 'નકશો પૂર્ણ સ્ક્રીનમાં જુઓ' : 'Expand interactive venue map'}
            className="cursor-pointer absolute top-3 right-3 z-20 inline-flex items-center gap-1.5 min-h-[44px] min-w-[44px] px-3.5 py-2 rounded-full bg-[#FFFBF0]/95 text-[#163B30] border border-[#B8860B] shadow-[0_6px_16px_rgba(22,59,48,0.18)] font-gu-sans text-xs font-semibold transition-colors hover:bg-[#F7F1DF] hover:text-[#064E3B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064E3B]"
          >
            <Maximize2 className="w-3.5 h-3.5 text-[#064E3B] shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">{lang === 'gu' ? 'નકશો મોટો કરો' : 'Expand Map'}</span>
          </button>
        </div>
      </HeritageVenueFrame>
    </div>
  );
};
