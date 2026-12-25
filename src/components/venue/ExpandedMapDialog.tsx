import React, { useEffect, useId, useRef } from 'react';
import { MapPin, Navigation, X } from 'lucide-react';
import { weddingConfig, type Language } from '../../config/weddingConfig';
import { VenueMapFallbackBackdrop } from './VenueMapFallbackBackdrop';

interface ExpandedMapDialogProps {
  lang: Language;
  isOpen: boolean;
  onClose: () => void;
  restoreFocusTo: React.RefObject<HTMLButtonElement | null>;
}

/**
 * Accessible enlarged Google Maps modal preserving full map interactivity,
 * Escape/backdrop dismissal, background scroll lock, and trigger focus return.
 */
export const ExpandedMapDialog: React.FC<ExpandedMapDialogProps> = ({
  lang,
  isOpen,
  onClose,
  restoreFocusTo,
}) => {
  const { venue } = weddingConfig;
  const headingId = useId();
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (!isOpen) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        restoreFocusTo.current?.focus();
      }
      return undefined;
    }

    wasOpenRef.current = true;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const rafId = requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onClose, restoreFocusTo]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={headingId}
      onClick={onClose}
      className="fixed inset-0 z-[85] bg-[#022C22]/85 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl rounded-2xl border border-[#B8860B] bg-[#FFFBF0] shadow-[0_32px_80px_rgba(2,44,34,0.65)] overflow-hidden"
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between gap-3 px-4 py-3.5 sm:px-6 border-b border-[#B8860B]/40 bg-[#FFFBF0]">
          <div className="flex items-center gap-3 min-w-0">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#F7F1DF] border border-[#B8860B]/75 shrink-0">
              <MapPin className="w-4 h-4 text-[#064E3B]" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h3
                id={headingId}
                className="font-gu-display text-lg sm:text-xl font-bold text-[#163B30] truncate"
              >
                {venue.name[lang]}
              </h3>
              <p className="font-gu-sans text-xs text-[#345B4E] truncate">
                {venue.address[lang]}
              </p>
            </div>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label={lang === 'gu' ? 'નકશો બંધ કરો' : 'Close expanded map'}
            className="cursor-pointer inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#F7F1DF] text-[#064E3B] border border-[#B8860B]/65 hover:bg-[#064E3B] hover:text-[#F8F6EF] transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064E3B]"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Enlarged Interactive Map Container */}
        <div className="relative h-[58vh] min-h-[320px] max-h-[580px] w-full bg-[#F7F1DF]">
          <VenueMapFallbackBackdrop lang={lang} />
          <iframe
            title={
              lang === 'gu'
                ? 'સહજાનંદ સોસાયટી, ભાવનગર રોડ, બોટાદ — પૂર્ણ નકશો'
                : 'Expanded Map of Sahajanand Society, Bhavnagar Road, Botad'
            }
            src={venue.googleMapsEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="relative z-10 h-full w-full border-0"
          />
        </div>

        {/* Modal Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 border-t border-[#B8860B]/35 bg-[#FFFBF0]">
          <p className="font-gu-sans text-xs text-[#345B4E]">
            {venue.directionsNote[lang]}
          </p>
          <a
            href={venue.googleMapsDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="cursor-pointer inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2 rounded-full bg-[#064E3B] text-[#F8F6EF] font-gu-sans text-xs sm:text-sm font-semibold hover:bg-[#022C22] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064E3B]"
          >
            <Navigation className="w-4 h-4 text-[#F5D98B]" aria-hidden="true" />
            <span>{lang === 'gu' ? 'દિશા નિર્દેશ મેળવો' : 'Get Directions'}</span>
          </a>
        </div>
      </div>
    </div>
  );
};
